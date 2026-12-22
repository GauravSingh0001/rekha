import { describe, expect, it } from "vitest";
import { products } from "@/content/products";
import { dailyCategories } from "@/content/daily";
import { reviews } from "@/content/reviews";
import { buildOrderUrl, formatPrice, siteConfig } from "@/content/site";
import { imageManifest } from "@/lib/images";

describe("Product data", () => {
  it("contains the four required products in order", () => {
    expect(products.map((p) => p.name)).toEqual([
      "Warm Sourdough",
      "Strawberry Tart",
      "Cinnamon Rolls",
      "Chocolate Fudge Cake",
    ]);
  });

  it("uses minor-unit integer prices and concise descriptions (<= 140 chars)", () => {
    for (const product of products) {
      expect(Number.isInteger(product.priceMinor)).toBe(true);
      expect(product.priceMinor).toBeGreaterThan(0);
      expect(product.description.length).toBeLessThanOrEqual(140);
      expect(product.rating.average).toBeGreaterThanOrEqual(1);
      expect(product.rating.average).toBeLessThanOrEqual(5);
      expect(imageManifest[product.image]).toBeDefined();
    }
  });

  it("has expected daily categories and placeholder reviews", () => {
    expect(dailyCategories).toHaveLength(3);
    expect(reviews).toHaveLength(3);
    for (const r of reviews) {
      expect(r.quote).toContain("PLACEHOLDER");
    }
  });

  it("formats prices using SiteConfig currency and builds order URLs", () => {
    expect(formatPrice(2500, { ...siteConfig, currency: "USD", locale: "en-US" })).toBe(
      "$25.00"
    );
    expect(buildOrderUrl({ item: "combo" })).toContain("item=combo");
    expect(buildOrderUrl({ category: "artisanal-pastries" })).toContain(
      "category=artisanal-pastries"
    );
  });
});
