import { z } from "zod";

export const NEWSLETTER_MESSAGES = {
  success: "Thanks, you are on the list.",
  invalid: "Please enter a valid email address.",
  rateLimited: "Too many attempts. Try again later.",
  error: "Something went wrong. Please try again.",
} as const;

export const emailSchema = z
  .string({ required_error: NEWSLETTER_MESSAGES.invalid })
  .trim()
  .toLowerCase()
  .min(1, NEWSLETTER_MESSAGES.invalid)
  .max(254, NEWSLETTER_MESSAGES.invalid)
  .email(NEWSLETTER_MESSAGES.invalid);

export const subscribeSchema = z.object({
  email: emailSchema,
  website: z.string().optional().default(""),
});

export type SubscribeInput = z.input<typeof subscribeSchema>;
export type SubscribePayload = z.output<typeof subscribeSchema>;
