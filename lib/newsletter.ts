export interface NewsletterProviderResult {
  ok: boolean;
}

export interface NewsletterProvider {
  subscribe(email: string): Promise<NewsletterProviderResult>;
}

/**
 * Stub adapter for v1 single opt-in newsletter sign-ups.
 * Replace with a real email provider SDK/HTTP call once Open Question 2 is resolved.
 * Uses server-only EMAIL_PROVIDER_API_KEY and NEWSLETTER_LIST_ID.
 */
class StubNewsletterProvider implements NewsletterProvider {
  async subscribe(email: string): Promise<NewsletterProviderResult> {
    // Intentionally never logs email address or PII.
    void email;
    const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
    const listId = process.env.NEWSLETTER_LIST_ID;

    if (process.env.NODE_ENV === "production" && apiKey && listId) {
      // TODO: Wire actual provider API call when provider is selected (Open Question 2).
      return { ok: true };
    }

    return { ok: true };
  }
}

let activeProvider: NewsletterProvider = new StubNewsletterProvider();

export function getNewsletterProvider(): NewsletterProvider {
  return activeProvider;
}

export function setNewsletterProviderForTesting(provider: NewsletterProvider): void {
  activeProvider = provider;
}

export function resetNewsletterProvider(): void {
  activeProvider = new StubNewsletterProvider();
}
