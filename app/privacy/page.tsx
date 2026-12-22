import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy placeholder for The Flour Garden Bakery.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy Policy | The Flour Garden Bakery",
    description: "Privacy policy placeholder for The Flour Garden Bakery.",
    url: `${siteConfig.siteUrl}/privacy`,
    images: [{ url: "/images/og/home.jpg", width: 1200, height: 630 }],
  },
};

export default function PrivacyPage() {
  return (
    <section className="section-pad bg-[var(--color-cream)]">
      <div className="container-site max-w-[680px] text-center flex flex-col items-center gap-4">
        <p className="type-eyebrow text-[var(--color-cocoa-600)]">Placeholder</p>
        <h1 className="type-h2 text-[var(--color-cocoa-800)]">Privacy Policy</h1>
        <p className="type-body-lg text-[var(--color-cocoa-600)]">
          This placeholder page will publish the approved privacy policy and
          newsletter unsubscribe terms before launch (Open Question 13).
        </p>
        <Button href="/" variant="primary" size="md" className="mt-2">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
