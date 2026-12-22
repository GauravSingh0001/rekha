import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { NEWSLETTER_MESSAGES, subscribeSchema } from "@/lib/validate";
import { checkRateLimit, resetRateLimits } from "@/lib/rate-limit";
import {
  resetNewsletterProvider,
  setNewsletterProviderForTesting,
} from "@/lib/newsletter";
import { POST } from "@/app/api/subscribe/route";

describe("Newsletter validation schema", () => {
  it("trims and lowercases a valid email", () => {
    const parsed = subscribeSchema.safeParse({
      email: "  Baker@Example.COM  ",
      website: "",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.email).toBe("baker@example.com");
      expect(parsed.data.website).toBe("");
    }
  });

  it("rejects empty and malformed emails", () => {
    for (const bad of ["", "   ", "not-an-email", "a@b", "user@.com"]) {
      const parsed = subscribeSchema.safeParse({ email: bad });
      expect(parsed.success).toBe(false);
      if (!parsed.success) {
        expect(parsed.error.issues[0]?.message).toBe(
          NEWSLETTER_MESSAGES.invalid
        );
      }
    }
  });

  it("rejects emails longer than 254 characters", () => {
    const longEmail = `${"a".repeat(250)}@example.com`;
    expect(longEmail.length).toBeGreaterThan(254);
    const parsed = subscribeSchema.safeParse({ email: longEmail });
    expect(parsed.success).toBe(false);
  });
});

describe("Rate limiter", () => {
  beforeEach(() => resetRateLimits());

  it("allows 5 requests per IP per 10-minute window and blocks the 6th", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit("203.0.113.10", t0 + i * 1000).allowed).toBe(true);
    }
    const sixth = checkRateLimit("203.0.113.10", t0 + 6000);
    expect(sixth.allowed).toBe(false);
    expect(sixth.remaining).toBe(0);

    // Different IP is unaffected
    expect(checkRateLimit("203.0.113.11", t0 + 6000).allowed).toBe(true);

    // Window resets after 10 minutes
    expect(
      checkRateLimit("203.0.113.10", t0 + 10 * 60 * 1000 + 1).allowed
    ).toBe(true);
  });
});

describe("POST /api/subscribe", () => {
  beforeEach(() => {
    resetRateLimits();
    resetNewsletterProvider();
  });

  afterEach(() => {
    resetRateLimits();
    resetNewsletterProvider();
  });

  function makeReq(body: unknown, ip = "198.51.100.5") {
    return new NextRequest("http://localhost:3000/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": ip,
      },
      body: JSON.stringify(body),
    });
  }

  it("returns 201 for valid email and calls provider with normalised email", async () => {
    const captured: string[] = [];
    setNewsletterProviderForTesting({
      async subscribe(email) {
        captured.push(email);
        return { ok: true };
      },
    });

    const res = await POST(makeReq({ email: "  Test@Bakery.com ", website: "" }));
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.message).toBe(NEWSLETTER_MESSAGES.success);
    expect(captured).toEqual(["test@bakery.com"]);
  });

  it("returns 201 and does not call provider when honeypot is filled", async () => {
    let called = false;
    setNewsletterProviderForTesting({
      async subscribe() {
        called = true;
        return { ok: true };
      },
    });

    const res = await POST(
      makeReq({ email: "spam@bot.test", website: "https://spam.example" })
    );
    expect(res.status).toBe(201);
    expect(called).toBe(false);
  });

  it("returns 400 for invalid email", async () => {
    const res = await POST(makeReq({ email: "bad-email" }));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.message).toBe(NEWSLETTER_MESSAGES.invalid);
  });

  it("returns 429 on 6th request from same IP within 10 minutes", async () => {
    for (let i = 0; i < 5; i++) {
      const okRes = await POST(makeReq({ email: "a@example.com" }, "192.0.2.42"));
      expect(okRes.status).toBe(201);
    }
    const blocked = await POST(makeReq({ email: "a@example.com" }, "192.0.2.42"));
    expect(blocked.status).toBe(429);
    const json = await blocked.json();
    expect(json.message).toBe(NEWSLETTER_MESSAGES.rateLimited);
  });

  it("returns 502 when provider fails", async () => {
    setNewsletterProviderForTesting({
      async subscribe() {
        return { ok: false };
      },
    });

    const res = await POST(makeReq({ email: "fail@example.com" }, "192.0.2.99"));
    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.message).toBe(NEWSLETTER_MESSAGES.error);
  });
});
