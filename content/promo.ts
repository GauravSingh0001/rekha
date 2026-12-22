import type { ImageSlotId } from "@/lib/images";

export type PromoContent = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  orderItem: string;
  image: ImageSlotId;
};

export const comboPromoContent: PromoContent = {
  title: "Warm Up with Our Baker's Special",
  subtitle: "Artisan Bread and Soup Combo",
  ctaLabel: "Order Today",
  orderItem: "combo",
  image: "promo-bread-soup",
};
