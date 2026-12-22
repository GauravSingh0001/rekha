import { CheckCircle2 } from "lucide-react";
import { whyChooseUsContent } from "@/content/features";
import { SlotImage } from "@/components/ui/SlotImage";
import { DecorSvg } from "@/components/ui/DecorSvg";
import { WaveEdge } from "@/components/ui/WaveEdge";

export function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-choose-us-heading"
      className="relative bg-[var(--color-sage)] text-[var(--color-cocoa-900)] mt-10 mb-10 py-16 lg:py-24"
    >
      <WaveEdge position="top" color="var(--color-sage)" />

      {/* Subtle corner blossom accent */}
      <DecorSvg
        slot="decor-florals"
        width={190}
        height={150}
        className="pointer-events-none hidden lg:block absolute -right-12 -top-10 w-[190px] opacity-80"
      />
      <DecorSvg
        slot="decor-leaves"
        width={96}
        height={96}
        className="pointer-events-none hidden lg:block absolute left-6 bottom-6 w-[88px] opacity-60"
      />

      <div className="container-site relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left column: 4 of 12 */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <h2
            id="why-choose-us-heading"
            className="type-h2 text-[var(--color-cocoa-900)]"
          >
            {whyChooseUsContent.heading}
          </h2>
          <p className="type-body-lg text-[var(--color-cocoa-900)]">
            {whyChooseUsContent.lead}
          </p>

          <div className="mt-1 flex flex-col gap-4">
            {whyChooseUsContent.features.map((feature) => (
              <div key={feature.title} className="flex flex-col gap-1">
                <h3 className="type-h3 text-[var(--color-cocoa-900)]">
                  {feature.title}
                </h3>
                <p className="type-body text-[var(--color-cocoa-900)]">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Centre column: 4 of 12 */}
        <div className="lg:col-span-4 relative flex items-center justify-center">
          <DecorSvg
            slot="decor-florals"
            width={220}
            height={176}
            className="pointer-events-none absolute -top-6 -right-4 sm:-right-8 w-[180px] sm:w-[210px] opacity-75"
          />
          <div className="relative z-10 w-full max-w-[440px] lg:max-w-[560px]">
            <SlotImage
              slot="feature-tart-slice"
              sizes="(min-width: 1024px) 34vw, 90vw"
              imgClassName="w-full h-auto object-contain drop-shadow-[0_16px_28px_rgba(59,34,25,0.2)]"
            />
          </div>
        </div>

        {/* Right column: 4 of 12 */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h3 className="type-h3 text-[24px] leading-[32px] font-bold text-[var(--color-cocoa-900)]">
            {whyChooseUsContent.sideHeading}
          </h3>
          <p className="type-body text-[var(--color-cocoa-900)]">
            {whyChooseUsContent.sideParagraph}
          </p>

          <ul className="mt-2 flex flex-col gap-3 list-none m-0 p-0">
            {whyChooseUsContent.checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[16px] font-bold text-[var(--color-cocoa-900)]"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-sage-deep)] text-white">
                  <CheckCircle2
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WaveEdge position="bottom" color="var(--color-sage)" />
    </section>
  );
}
