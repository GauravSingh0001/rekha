import { NextRequest, NextResponse } from "next/server";
import { NEWSLETTER_MESSAGES, subscribeSchema } from "@/lib/validate";
import { checkRateLimit } from "@/lib/rate-limit";
import { getNewsletterProvider } from "@/lib/newsletter";

export const runtime = "nodejs";

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function logOutcome(outcome: string, status: number): void {
  // Never log email addresses or IP addresses.
  console.info(JSON.stringify({ event: "newsletter_subscribe", outcome, status }));
}

export async function POST(request: NextRequest) {
  const clientKey = getClientKey(request);
  const limit = checkRateLimit(clientKey);

  if (!limit.allowed) {
    logOutcome("rate_limited", 429);
    return NextResponse.json(
      { ok: false, message: NEWSLETTER_MESSAGES.rateLimited },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    logOutcome("invalid_json", 400);
    return NextResponse.json(
      { ok: false, message: NEWSLETTER_MESSAGES.invalid },
      { status: 400 }
    );
  }

  // Honeypot check before validation: if "website" is filled, return 201 silently
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    logOutcome("honeypot_discarded", 201);
    return NextResponse.json(
      { ok: true, message: NEWSLETTER_MESSAGES.success },
      { status: 201 }
    );
  }

  const parsed = subscribeSchema.safeParse(rawBody);
  if (!parsed.success) {
    logOutcome("invalid", 400);
    return NextResponse.json(
      { ok: false, message: NEWSLETTER_MESSAGES.invalid },
      { status: 400 }
    );
  }

  try {
    const provider = getNewsletterProvider();
    const result = await provider.subscribe(parsed.data.email);

    if (!result.ok) {
      logOutcome("provider_error", 502);
      return NextResponse.json(
        { ok: false, message: NEWSLETTER_MESSAGES.error },
        { status: 502 }
      );
    }

    logOutcome("success", 201);
    return NextResponse.json(
      { ok: true, message: NEWSLETTER_MESSAGES.success },
      { status: 201 }
    );
  } catch {
    logOutcome("provider_exception", 502);
    return NextResponse.json(
      { ok: false, message: NEWSLETTER_MESSAGES.error },
      { status: 502 }
    );
  }
}
