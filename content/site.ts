export type NavItem = {
  label: string;
  href: string;
  kind: "anchor" | "route" | "external";
  sectionId?: string;
};

export type OpeningHours = {
  days: string;
  opens: string;
  closes: string;
  label: string;
};

export type SocialLink = {
  id: "facebook" | "instagram" | "youtube";
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  currency: string;
  locale: string;
  siteUrl: string;
  orderUrl: string;
  shopUrl: string;
  announcement: string;
  nav: NavItem[];
  footerMenu: { label: string; href: string }[];
  hours: OpeningHours[];
  socials: SocialLink[];
  copyright: string;
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    ctaLabel: string;
  };
};

const baseOrderUrl =
  process.env.NEXT_PUBLIC_ORDER_URL?.trim() || "https://example.com/order";
const baseSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.example.com";

export const siteConfig: SiteConfig = {
  name: "The Flour Garden Bakery",
  shortName: "The Flour Garden",
  tagline: "Freshly baked every day.",
  // TODO: Confirm currency code with the owner (Open Question 7).
  currency: "USD",
  locale: "en-US",
  siteUrl: baseSiteUrl.replace(/\/$/, ""),
  // TODO: Confirm external ordering URL and query parameter names (Open Question 3).
  orderUrl: baseOrderUrl,
  // TODO: Confirm external shop URL (Open Question 1).
  shopUrl: "https://example.com/shop",
  // TODO: Confirm same-day pickup cut-off time (Open Question 10).
  announcement:
    "Fresh bakes every morning. Order before 4 pm for same-day pickup.",
  nav: [
    { label: "Home", href: "/", kind: "route" },
    { label: "Menu", href: "/#menu", kind: "anchor", sectionId: "menu" },
    { label: "About Us", href: "/about", kind: "route" },
    {
      label: "Our Story",
      href: "/#story",
      kind: "anchor",
      sectionId: "story",
    },
    {
      label: "Reviews",
      href: "/#reviews",
      kind: "anchor",
      sectionId: "reviews",
    },
    { label: "Shop", href: "https://example.com/shop", kind: "external" },
  ],
  footerMenu: [
    { label: "Menu", href: "/#menu" },
    { label: "Catering", href: "/catering" },
    { label: "Deliveries", href: "/deliveries" },
    { label: "Careers", href: "/careers" },
  ],
  // TODO: Confirm opening hours with the owner (Open Question 10).
  hours: [
    {
      days: "Monday to Friday",
      opens: "07:00",
      closes: "19:00",
      label: "Monday to Friday, 7 am to 7 pm.",
    },
    {
      days: "Saturday",
      opens: "08:00",
      closes: "18:00",
      label: "Saturday, 8 am to 6 pm.",
    },
    {
      days: "Sunday",
      opens: "08:00",
      closes: "14:00",
      label: "Sunday, 8 am to 2 pm.",
    },
  ],
  // TODO: Replace placeholder social URLs with approved profiles (Open Question 9).
  socials: [
    {
      id: "facebook",
      label: "The Flour Garden Bakery on Facebook (placeholder link)",
      href: "https://facebook.com",
    },
    {
      id: "instagram",
      label: "The Flour Garden Bakery on Instagram (placeholder link)",
      href: "https://instagram.com",
    },
    {
      id: "youtube",
      label: "The Flour Garden Bakery on YouTube (placeholder link)",
      href: "https://youtube.com",
    },
  ],
  copyright: `© ${new Date().getFullYear()} The Flour Garden Bakery. All rights reserved.`,
  story: {
    eyebrow: "Our Story",
    heading: "Behind the Oven",
    // TODO: Placeholder copy pending owner approval.
    paragraphs: [
      "Before sunrise our bakers shape each loaf by hand. The first trays go in before the doors open.",
    ],
    ctaLabel: "Learn more",
  },
};

export function formatPrice(priceMinor: number, config: SiteConfig = siteConfig): string {
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceMinor / 100);
}

export function buildOrderUrl(params?: {
  item?: string;
  category?: string;
}): string {
  const base = siteConfig.orderUrl;
  try {
    const url = new URL(base);
    if (params?.item) {
      url.searchParams.set("item", params.item);
    }
    if (params?.category) {
      url.searchParams.set("category", params.category);
    }
    return url.toString();
  } catch {
    const qs = new URLSearchParams();
    if (params?.item) qs.set("item", params.item);
    if (params?.category) qs.set("category", params.category);
    const query = qs.toString();
    return query ? `${base}?${query}` : base;
  }
}
