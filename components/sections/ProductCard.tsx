"use client";

import type { Product } from "@/content/products";
import { buildOrderUrl, formatPrice } from "@/content/site";
import { SlotImage } from "@/components/ui/SlotImage";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { trackCtaClick, trackProductOrderClick } from "@/lib/analytics";

export function ProductCard({ product }: { product: Product }) {
  const orderHref = buildOrderUrl({ item: product.orderParam });

  return (
    <article className="card-surface flex h-full flex-col p-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-[var(--color-peach-soft)]">
        <SlotImage
          slot={product.image}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="object-cover"
        />

        {product.badge && (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full bg-[var(--color-peach-soft)] px-3 py-1 text-[12px] font-bold tracking-[0.02em] text-[var(--color-cocoa-800)] shadow-sm">
            {product.badge}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col px-1">
        <h3 className="type-h3 text-[var(--color-cocoa-800)]">{product.name}</h3>
        <p className="type-small mt-1.5 text-[14px] leading-[20px] text-[var(--color-cocoa-600)]">
          {product.description}
        </p>

        <div className="mt-auto pt-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <StarRating
              average={product.rating.average}
              count={product.rating.count}
              showText={false}
            />
            <span className="text-[18px] font-bold text-[var(--color-cocoa-800)] tabular-nums">
              {formatPrice(product.priceMinor)}
            </span>
          </div>

          <Button
            href={orderHref}
            external
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => {
              trackCtaClick("menu", "Order Now");
              trackProductOrderClick(product.id);
            }}
          >
            Order Now
            <span className="sr-only"> — {product.name}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
