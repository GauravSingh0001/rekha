import type { ImageSlotId } from "@/lib/images";

export type DailyCategory = {
  id: string;
  title: string;
  description: string;
  priceMinor: number;
  image: ImageSlotId;
  ctaLabel: string;
};

// TODO: Confirm prices and copy with the owner before launch.
export const dailyCategories: DailyCategory[] = [
  {
    id: "artisanal-pastries",
    title: "Artisanal Pastries",
    description: "Flaky croissants and pastries, baked each morning.",
    priceMinor: 2500,
    image: "card-croissants",
    ctaLabel: "Taste Now",
  },
  {
    id: "handcrafted-cakes",
    title: "Handcrafted Cakes",
    description:
      "Layered sponge with fresh berries and whipped cream, made to order.",
    priceMinor: 2900,
    image: "card-layer-cake",
    ctaLabel: "Taste Now",
  },
  {
    id: "signature-treats",
    title: "Signature Treats",
    description: "Tarts and macarons in small batches, ideal for gifts.",
    priceMinor: 790,
    image: "card-tarts-macarons",
    ctaLabel: "Taste Now",
  },
];
