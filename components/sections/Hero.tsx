"use client";

import { buildOrderUrl } from "@/content/site";
import { SlotImage } from "@/components/ui/SlotImage";
import { DecorSvg } from "@/components/ui/DecorSvg";
import { Button } from "@/components/ui/Button";
import { trackCtaClick, trackMenuClick } from "@/lib/analytics";

export function Hero() {
  const orderHref = buildOrderUrl();

  return (
    <section
      aria-label="Welcome"
      className="relative overflow-hidden bg-[var(--color-blush)] pt-16 pb-20 lg:pt-20 lg:pb-28 lg:min-h-[640px] flex items-center"
    >
      {/* Decorative florals in top corners */}
      <DecorSvg
        slot="decor-florals"
        width={260}
        height={204}
        className="absolute -left-14 -top-12 w-[150px] sm:-left-10 sm:-top-8 sm:w-[220px] lg:w-[270px] opacity-85 lg:opacity-90"
      />
      <DecorSvg
        slot="decor-florals"
        width={260}
        height={204}
        className="absolute -right-14 -top-10 w-[150px] sm:-right-10 sm:-top-6 sm:w-[220px] lg:w-[270px] -scale-x-100 opacity-85 lg:opacity-90"
      />
      <DecorSvg
        slot="decor-leaves"
        width={96}
        height={96}
        className="hidden md:block absolute left-[42%] top-6 w-20 opacity-75"
      />

      <div className="container-site relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left column: 5 of 12 */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <h1 className="flex flex-col gap-2 text-[var(--color-cocoa-800)]">
            <span className="type-h1 block">Delightful Sweet Treats</span>
            <span className="type-display block text-[var(--color-cocoa-800)]">
              Freshly Baked
              <br />
              Every Day
            </span>
          </h1>

          <p className="type-body-lg mt-5 max-w-[38ch] text-[var(--color-cocoa-800)]">
            Artisanal pastries, handcrafted cakes and sourdough made with love.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              href="#menu"
              variant="primary"
              size="md"
              onClick={() => trackMenuClick("hero")}
            >
              View Menu
            </Button>
            <Button
              href={orderHref}
              external
              variant="outline"
              size="md"
              onClick={() => trackCtaClick("hero", "Order Now")}
            >
              Order Now
            </Button>
          </div>
        </div>

        {/* Right column: 7 of 12 */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="w-full max-w-[360px] lg:max-w-[700px]">
            <SlotImage
              slot="hero-pastry-platter"
              sizes="(min-width: 1024px) 58vw, 360px"
              priority
              imgClassName="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(59,34,25,0.16)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom clouds overlapping into cream section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 leading-none"
      >
        <DecorSvg
          slot="decor-clouds"
          width={1440}
          height={110}
          className="block w-full h-[56px] sm:h-[78px] lg:h-[96px] object-cover object-top"
        />
      </div>
    </section>
  );
}
