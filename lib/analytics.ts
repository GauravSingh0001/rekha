import { track } from "@vercel/analytics";

export type CtaLocation = "nav" | "hero" | "card" | "menu" | "combo" | "footer";
export type NewsletterResult = "success" | "invalid" | "rate_limited" | "error";

export function trackCtaClick(location: CtaLocation, label: string): void {
  try {
    track("cta_click", { location, label });
  } catch {
    // Analytics must never break user interactions
  }
}

export function trackMenuClick(source: string): void {
  try {
    track("menu_click", { source });
  } catch {
    // No-op
  }
}

export function trackProductOrderClick(productId: string): void {
  try {
    track("product_order_click", { product_id: productId });
  } catch {
    // No-op
  }
}

export function trackNewsletterSubmit(result: NewsletterResult): void {
  try {
    track("newsletter_submit", { result });
  } catch {
    // No-op
  }
}

export function trackReviewNavigate(page: number): void {
  try {
    track("review_navigate", { page });
  } catch {
    // No-op
  }
}
