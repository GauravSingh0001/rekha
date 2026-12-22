import { reviews } from "@/content/reviews";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ReviewCarousel } from "@/components/sections/ReviewCarousel";

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[var(--color-blush)] section-pad"
    >
      <div className="container-site">
        <SectionTitle
          id="reviews-heading"
          title="What Our Customers Say"
          className="mb-10 lg:mb-12"
        />

        <ReviewCarousel reviews={reviews} />
      </div>
    </section>
  );
}
