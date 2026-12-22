import { dailyCategories } from "@/content/daily";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { DailyCreationCard } from "@/components/sections/DailyCreationCard";

export function DailyCreations() {
  return (
    <section
      aria-labelledby="daily-creations-heading"
      className="bg-[var(--color-cream)] section-pad"
    >
      <div className="container-site">
        <SectionTitle
          id="daily-creations-heading"
          title="Our Daily Creations"
          className="mb-10 lg:mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dailyCategories.map((item) => (
            <DailyCreationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
