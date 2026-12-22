import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { SlotImage } from "@/components/ui/SlotImage";

export const metadata: Metadata = {
  title: "Our Story — Behind the Oven",
  description:
    "Before sunrise our bakers shape each loaf by hand. Learn about The Flour Garden Bakery.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    title: "Our Story — Behind the Oven | The Flour Garden Bakery",
    description:
      "Before sunrise our bakers shape each loaf by hand. Learn about The Flour Garden Bakery.",
    url: `${siteConfig.siteUrl}/about`,
    images: [
      {
        url: "/images/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "The Flour Garden Bakery assorted pastries and cakes",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <section className="story-gradient section-pad">
      <div className="container-site grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 gap-3">
          <div className="row-span-2 relative aspect-square lg:aspect-auto lg:h-full overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-rolls-large"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              imgClassName="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-loaf"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              imgClassName="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-kneading"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="h-full w-full"
              imgClassName="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-start-8 lg:col-span-5 flex flex-col items-start gap-4">
          <p className="type-eyebrow text-[var(--color-cocoa-800)]">
            {siteConfig.story.eyebrow}
          </p>
          <h1 className="type-h2 text-[var(--color-cocoa-800)]">
            {siteConfig.story.heading}
          </h1>
          {siteConfig.story.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="type-body-lg text-[var(--color-cocoa-800)]"
            >
              {paragraph}
            </p>
          ))}
          <p className="type-small text-[var(--color-cocoa-600)]">
            Placeholder stub page — full About page content is planned for phase
            2.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button href="/#menu" variant="primary" size="md">
              View Menu
            </Button>
            <Button href="/" variant="outline" size="md">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
