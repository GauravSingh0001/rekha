"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import type { DailyCategory } from "@/content/daily";
import { buildOrderUrl, formatPrice } from "@/content/site";
import { SlotImage } from "@/components/ui/SlotImage";
import { Button } from "@/components/ui/Button";
import { trackCtaClick } from "@/lib/analytics";

export function DailyCreationCard({ item }: { item: DailyCategory }) {
  const [saved, setSaved] = useState(false);
  const href = buildOrderUrl({ category: item.id });

  return (
    <article className="card-surface flex h-full flex-col p-4 text-center">
      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[var(--radius-image)] bg-[var(--color-peach-soft)]">
        <SlotImage
          slot={item.image}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          imgClassName="object-cover"
        />

        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-pressed={saved}
          aria-label={`Save ${item.title} to favourites`}
          className="absolute right-2.5 top-2.5 inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white/95 text-[var(--color-cocoa-800)] shadow-sm transition-colors duration-150 hover:bg-white cursor-pointer"
        >
          <Heart
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
            className={
              saved
                ? "fill-[var(--color-coral-button)] text-[var(--color-coral-button)]"
                : "text-[var(--color-cocoa-800)]"
            }
          />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col items-center">
        <h3 className="type-h3 text-[var(--color-cocoa-800)]">{item.title}</h3>
        <p className="type-body mt-2 line-clamp-2 max-w-[30ch] text-[var(--color-cocoa-600)]">
          {item.description}
        </p>

        <div className="mt-auto pt-4 flex flex-col items-center gap-3 w-full">
          <p className="text-[18px] font-bold text-[var(--color-cocoa-800)] tabular-nums">
            {formatPrice(item.priceMinor)}
          </p>
          <Button
            href={href}
            external
            variant="primary"
            size="sm"
            onClick={() => trackCtaClick("card", item.ctaLabel)}
          >
            {item.ctaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}
