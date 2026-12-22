import type { ImageSlotId } from "@/lib/images";

export type ProductBadge = "Fresh" | "Seasonal" | "Best Seller" | "Popular";

export type Product = {
  id: string;
  name: string;
  description: string; // 140 characters at most
  priceMinor: number; // 2500 means 25.00 in the site currency
  badge?: ProductBadge;
  rating: { average: number; count: number };
  image: ImageSlotId; // slot ID from the asset manifest
  orderParam: string; // value sent to the ordering URL
};

// TODO: Confirm product prices and copy, and replace placeholder ratings and review
// counts with verified customer data before launch (Open Question 15 & Publishing rules).
export const products: Product[] = [
  {
    id: "warm-sourdough",
    name: "Warm Sourdough",
    description: "Crusty loaf with an open crumb, fermented for 24 hours.",
    priceMinor: 1400,
    badge: "Fresh",
    // TODO: Placeholder rating — replace with real verified data.
    rating: { average: 4.8, count: 0 },
    image: "product-sourdough",
    orderParam: "warm-sourdough",
  },
  {
    id: "strawberry-tart",
    name: "Strawberry Tart",
    description:
      "Buttery shortcrust with vanilla custard and glazed strawberries.",
    priceMinor: 2700,
    badge: "Seasonal",
    // TODO: Placeholder rating — replace with real verified data.
    rating: { average: 4.9, count: 0 },
    image: "product-strawberry-tart",
    orderParam: "strawberry-tart",
  },
  {
    id: "cinnamon-rolls",
    name: "Cinnamon Rolls",
    description: "Soft spiral rolls with brown sugar and a cinnamon glaze.",
    priceMinor: 900,
    badge: "Best Seller",
    // TODO: Placeholder rating — replace with real verified data.
    rating: { average: 4.9, count: 0 },
    image: "product-cinnamon-rolls",
    orderParam: "cinnamon-rolls",
  },
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate Fudge Cake",
    description: "Dense chocolate layers under a glossy ganache.",
    priceMinor: 2300,
    badge: "Popular",
    // TODO: Placeholder rating — replace with real verified data.
    rating: { average: 4.7, count: 0 },
    image: "product-chocolate-cake",
    orderParam: "chocolate-fudge-cake",
  },
];
