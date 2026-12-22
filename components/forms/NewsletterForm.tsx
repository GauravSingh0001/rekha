"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  NEWSLETTER_MESSAGES,
  subscribeSchema,
  type SubscribeInput,
} from "@/lib/validate";
import { trackNewsletterSubmit } from "@/lib/analytics";

export function NewsletterForm() {
  const emailId = useId();
  const errorId = useId();
  const honeypotId = useId();
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusKind, setStatusKind] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SubscribeInput>({
    resolver: zodResolver(subscribeSchema),
    mode: "onBlur",
    defaultValues: { email: "", website: "" },
  });

  const onValid = async (values: SubscribeInput) => {
    setStatusMessage("");
    setStatusKind("idle");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
      };

      if (response.status === 201) {
        setStatusKind("success");
        setStatusMessage(data.message || NEWSLETTER_MESSAGES.success);
        trackNewsletterSubmit("success");
        reset({ email: "", website: "" });
        return;
      }

      if (response.status === 400) {
        setStatusKind("error");
        setStatusMessage(data.message || NEWSLETTER_MESSAGES.invalid);
        trackNewsletterSubmit("invalid");
        return;
      }

      if (response.status === 429) {
        setStatusKind("error");
        setStatusMessage(data.message || NEWSLETTER_MESSAGES.rateLimited);
        trackNewsletterSubmit("rate_limited");
        return;
      }

      setStatusKind("error");
      setStatusMessage(data.message || NEWSLETTER_MESSAGES.error);
      trackNewsletterSubmit("error");
    } catch {
      setStatusKind("error");
      setStatusMessage(NEWSLETTER_MESSAGES.error);
      trackNewsletterSubmit("error");
    }
  };

  const onInvalid = () => {
    setStatusKind("idle");
    setStatusMessage("");
    trackNewsletterSubmit("invalid");
  };

  const fieldError = errors.email?.message;

  return (
    <form
      onSubmit={handleSubmit(onValid, onInvalid)}
      noValidate
      className="flex flex-col gap-3"
    >
      {/* Honeypot field — visually hidden, must remain empty */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={emailId}
          className="text-[14px] font-bold text-[var(--color-cocoa-900)]"
        >
          Email address
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={fieldError ? "true" : "false"}
            aria-describedby={fieldError ? errorId : undefined}
            className="min-h-[44px] flex-1 min-w-0 rounded-full bg-white px-4 text-[15px] text-[var(--color-cocoa-900)] placeholder:text-[var(--color-cocoa-600)] border border-[var(--color-cocoa-900)]/20"
            {...register("email")}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="type-button min-h-[44px] rounded-full bg-[var(--color-cocoa-900)] px-5 text-white hover:bg-[var(--color-cocoa-800)] transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
          >
            {isSubmitting ? "Sending..." : "Subscribe"}
          </button>
        </div>

        {fieldError && (
          <p
            id={errorId}
            className="text-[13px] font-bold text-[var(--color-cocoa-900)]"
          >
            {fieldError}
          </p>
        )}
      </div>

      <p className="type-small text-[var(--color-cocoa-900)] leading-[18px]">
        By subscribing you agree to receive offers by email. You can unsubscribe
        at any time.{" "}
        <Link
          href="/privacy"
          className="underline font-semibold text-[var(--color-cocoa-900)] hover:opacity-80"
        >
          Privacy policy
        </Link>
        .
      </p>

      <div
        role="status"
        aria-live="polite"
        className="min-h-[20px] text-[14px] font-bold text-[var(--color-cocoa-900)]"
      >
        {statusMessage && (
          <span
            data-status={statusKind}
            className={
              statusKind === "success"
                ? "underline decoration-2 underline-offset-4"
                : ""
            }
          >
            {statusMessage}
          </span>
        )}
      </div>
    </form>
  );
}
