import type { Review } from "@/content/reviews";
import { SlotImage } from "@/components/ui/SlotImage";
import { StarRating } from "@/components/ui/StarRating";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card-surface flex h-full flex-col gap-4 p-6 snap-start">
      <StarRating average={review.rating} showText={false} />

      <blockquote className="type-body text-[var(--color-cocoa-800)] flex-1">
        <p>&ldquo;{review.quote}&rdquo;</p>
      </blockquote>

      <div className="flex items-center gap-3 pt-2">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--color-peach-soft)]">
          <SlotImage
            slot={review.avatar}
            fill
            sizes="48px"
            className="h-full w-full rounded-full"
            imgClassName="object-cover"
          />
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-[15px] font-bold text-[var(--color-cocoa-800)] truncate">
            {review.author}
          </p>
          <p className="type-small text-[var(--color-cocoa-600)] truncate">
            {review.source}
          </p>
        </div>
      </div>
    </article>
  );
}
