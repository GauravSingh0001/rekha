import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { DailyCreations } from "@/components/sections/DailyCreations";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { MenuGrid } from "@/components/sections/MenuGrid";
import { ComboPromo } from "@/components/sections/ComboPromo";
import { OurStory } from "@/components/sections/OurStory";
import { Reviews } from "@/components/sections/Reviews";

export const metadata: Metadata = {
  title: "The Flour Garden Bakery: Pastries, Cakes and Sourdough",
  description:
    "Artisanal pastries, handcrafted cakes and sourdough, baked fresh every day.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "The Flour Garden Bakery: Pastries, Cakes and Sourdough",
    description:
      "Artisanal pastries, handcrafted cakes and sourdough, baked fresh every day.",
    url: `${siteConfig.siteUrl}/`,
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

function buildBakeryJsonLd() {
  const dayMap: Record<string, string[]> = {
    "Monday to Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    Saturday: ["Saturday"],
    Sunday: ["Sunday"],
  };

  return {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/brand/logo-mark.svg`,
    image: `${siteConfig.siteUrl}/images/og/home.jpg`,
    openingHoursSpecification: siteConfig.hours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayMap[entry.days] ?? [entry.days],
      opens: entry.opens,
      closes: entry.closes,
    })),
    sameAs: siteConfig.socials.map((s) => s.href),
  };
}

export default function HomePage() {
  const jsonLd = buildBakeryJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <DailyCreations />
      <WhyChooseUs />
      <MenuGrid />
      <ComboPromo />
      <OurStory />
      <Reviews />
    </>
  );
}
