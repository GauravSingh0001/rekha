import { siteConfig } from "@/content/site";
import { SlotImage } from "@/components/ui/SlotImage";
import { WaveEdge } from "@/components/ui/WaveEdge";
import { Button } from "@/components/ui/Button";

export function OurStory() {
  return (
    <section
      id="story"
      aria-labelledby="our-story-heading"
      className="relative story-gradient mt-10 py-16 lg:py-24"
    >
      <WaveEdge position="top" color="var(--color-peach-soft)" />

      <div className="container-site grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Collage: columns 1 to 6 */}
        <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 gap-3">
          <div className="row-span-2 relative aspect-square lg:aspect-auto lg:h-full overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-rolls-large"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              imgClassName="object-cover"
            />
          </div>

          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-loaf"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              imgClassName="object-cover"
            />
          </div>

          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-image)] bg-white/60 shadow-[var(--shadow-card)]">
            <SlotImage
              slot="story-kneading"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="h-full w-full"
              imgClassName="object-cover"
            />
          </div>
        </div>

        {/* Text: columns 8 to 12 */}
        <div className="lg:col-start-8 lg:col-span-5 flex flex-col items-start gap-4">
          <p className="type-eyebrow text-[var(--color-cocoa-800)]">
            {siteConfig.story.eyebrow}
          </p>
          <h2
            id="our-story-heading"
            className="type-h2 text-[var(--color-cocoa-800)]"
          >
            {siteConfig.story.heading}
          </h2>
          {siteConfig.story.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="type-body-lg text-[var(--color-cocoa-800)]"
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-2">
            <Button href="/about" variant="outline" size="md">
              {siteConfig.story.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
