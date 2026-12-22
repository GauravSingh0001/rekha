export type ImageSlotId =
  | "hero-pastry-platter"
  | "card-croissants"
  | "card-layer-cake"
  | "card-tarts-macarons"
  | "feature-tart-slice"
  | "product-sourdough"
  | "product-strawberry-tart"
  | "product-cinnamon-rolls"
  | "product-chocolate-cake"
  | "promo-bread-soup"
  | "story-rolls-large"
  | "story-loaf"
  | "story-kneading"
  | "review-avatar-1"
  | "review-avatar-2"
  | "review-avatar-3"
  | "logo-mark"
  | "decor-florals"
  | "decor-clouds"
  | "decor-wave-edge"
  | "decor-sparkle"
  | "decor-leaves"
  | "og-image";

export type ImageAssetEntry = {
  src: string | null; // null when file is intentionally missing -> renders labelled placeholder
  width: number;
  height: number;
  alt: string;
  decorative?: boolean;
};

export const imageManifest: Record<ImageSlotId, ImageAssetEntry> = {
  "hero-pastry-platter": {
    src: "/images/hero/pastry-platter.webp",
    width: 720,
    height: 640,
    alt: "Assorted pastries, cakes and tarts on a pastel platter",
  },
  "card-croissants": {
    src: "/images/daily/croissants.webp",
    width: 400,
    height: 320,
    alt: "Golden croissants on a pale green cloth",
  },
  "card-layer-cake": {
    src: "/images/daily/layer-cake.webp",
    width: 400,
    height: 320,
    alt: "Layered cake with strawberries and cream",
  },
  "card-tarts-macarons": {
    src: "/images/daily/tarts-macarons.webp",
    width: 400,
    height: 320,
    alt: "Berry tart beside pastel macarons",
  },
  "feature-tart-slice": {
    src: "/images/feature/tart-slice.webp",
    width: 560,
    height: 480,
    alt: "Slice of raspberry tart with pistachio crumbs",
  },
  "product-sourdough": {
    src: "/images/menu/sourdough.webp",
    width: 360,
    height: 270,
    alt: "Round sourdough loaf with a scored top",
  },
  "product-strawberry-tart": {
    src: "/images/menu/strawberry-tart.webp",
    width: 360,
    height: 270,
    alt: "Strawberry tart with glazed fruit",
  },
  "product-cinnamon-rolls": {
    src: "/images/menu/cinnamon-rolls.webp",
    width: 360,
    height: 270,
    alt: "Cinnamon rolls with glaze",
  },
  "product-chocolate-cake": {
    src: "/images/menu/chocolate-cake.webp",
    width: 360,
    height: 270,
    alt: "Slice of chocolate fudge cake",
  },
  "promo-bread-soup": {
    src: "/images/promo/bread-soup.webp",
    width: 480,
    height: 360,
    alt: "Bowl of creamy soup beside sliced artisan bread",
  },
  "story-rolls-large": {
    src: "/images/story/rolls.webp",
    width: 560,
    height: 560,
    alt: "Freshly baked bread rolls on a wooden board",
  },
  "story-loaf": {
    src: "/images/story/loaf.webp",
    width: 280,
    height: 280,
    alt: "Sourdough loaf with an open crumb",
  },
  "story-kneading": {
    // Missing asset in library — renders labelled placeholder per AC-21
    src: null,
    width: 280,
    height: 280,
    alt: "Hands kneading dough on a floured counter",
  },
  "review-avatar-1": {
    // Missing asset pending approved reviewer photo — renders labelled placeholder per AC-21
    src: null,
    width: 48,
    height: 48,
    alt: "Reviewer 1 placeholder avatar",
  },
  "review-avatar-2": {
    // Missing asset pending approved reviewer photo — renders labelled placeholder per AC-21
    src: null,
    width: 48,
    height: 48,
    alt: "Reviewer 2 placeholder avatar",
  },
  "review-avatar-3": {
    // Missing asset pending approved reviewer photo — renders labelled placeholder per AC-21
    src: null,
    width: 48,
    height: 48,
    alt: "Reviewer 3 placeholder avatar",
  },
  "logo-mark": {
    src: "/images/brand/logo-mark.svg",
    width: 48,
    height: 48,
    alt: "",
    decorative: true,
  },
  "decor-florals": {
    src: "/images/decor/florals.svg",
    width: 280,
    height: 220,
    alt: "",
    decorative: true,
  },
  "decor-clouds": {
    src: "/images/decor/clouds.svg",
    width: 1440,
    height: 110,
    alt: "",
    decorative: true,
  },
  "decor-wave-edge": {
    src: "/images/decor/wave-edge.svg",
    width: 1440,
    height: 40,
    alt: "",
    decorative: true,
  },
  "decor-sparkle": {
    src: "/images/decor/sparkle.svg",
    width: 48,
    height: 48,
    alt: "",
    decorative: true,
  },
  "decor-leaves": {
    src: "/images/decor/leaves.svg",
    width: 120,
    height: 120,
    alt: "",
    decorative: true,
  },
  "og-image": {
    src: "/images/og/home.jpg",
    width: 1200,
    height: 630,
    alt: "The Flour Garden Bakery assorted pastries and cakes",
  },
};
