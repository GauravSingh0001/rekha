import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers placeholder page for The Flour Garden Bakery.",
  alternates: { canonical: "/careers" },
  openGraph: {
    type: "website",
    title: "Careers | The Flour Garden Bakery",
    description: "Careers placeholder page for The Flour Garden Bakery.",
    url: `${siteConfig.siteUrl}/careers`,
    images: [{ url: "/images/og/home.jpg", width: 1200, height: 630 }],
  },
};

export default function CareersPage() {
  return (
    <section className="section-pad bg-[var(--color-cream)]">
      <div className="container-site max-w-[680px] text-center flex flex-col items-center gap-4">
        <p className="type-eyebrow text-[var(--color-cocoa-600)]">Placeholder</p>
        <h1 className="type-h2 text-[var(--color-cocoa-800)]">Careers</h1>
        <p className="type-body-lg text-[var(--color-cocoa-600)]">
          This placeholder page will list open bakery and front-of-house roles
          once supplied by the owner.
        </p>
        <Button href="/" variant="primary" size="md" className="mt-2">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
