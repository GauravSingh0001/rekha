"use client";

import { comboPromoContent } from "@/content/promo";
import { buildOrderUrl } from "@/content/site";
import { SlotImage } from "@/components/ui/SlotImage";
import { Button } from "@/components/ui/Button";
import { trackCtaClick } from "@/lib/analytics";

export function ComboPromo() {
  const orderHref = buildOrderUrl({ item: comboPromoContent.orderItem });

  return (
    <section
      id="combo"
      aria-labelledby="combo-promo-heading"
      className="bg-[var(--color-cream)] pt-6 pb-20 lg:pt-8 lg:pb-28"
    >
      <div className="container-site">
        <div className="relative mx-auto max-w-[1000px] rounded-[28px] bg-[var(--color-sage)] text-[var(--color-cocoa-900)] p-6 lg:p-12 shadow-[var(--shadow-card)]">
          {/* Decorative organic wave along the top inside the rounded panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[18px] overflow-hidden rounded-t-[28px]"
          >
            <svg
              viewBox="0 0 1000 18"
              preserveAspectRatio="none"
              className="block w-full h-full"
              fill="none"
            >
              <path
                d="M0 0H1000V9C910 17 820 3 720 10C620 17 520 2 410 10C300 18 190 4 90 11C45 14 15 11 0 9V0Z"
                fill="#9AB79F"
                opacity="0.55"
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7 flex flex-col items-start gap-3">
              <h2
                id="combo-promo-heading"
                className="font-serif font-bold text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] text-[var(--color-cocoa-900)]"
              >
                {comboPromoContent.title}
              </h2>
              <h3 className="type-h3 text-[var(--color-cocoa-900)]">
                {comboPromoContent.subtitle}
              </h3>

              <div className="mt-3">
                <Button
                  href={orderHref}
                  external
                  variant="primary"
                  size="md"
                  onClick={() =>
                    trackCtaClick("combo", comboPromoContent.ctaLabel)
                  }
                >
                  {comboPromoContent.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card-hover)] aspect-[4/3] lg:-mb-[72px] lg:-mr-2">
                <SlotImage
                  slot={comboPromoContent.image}
                  sizes="(min-width: 1024px) 440px, 100vw"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
