import { Star } from "lucide-react";

type StarRatingProps = {
  average: number;
  count?: number;
  showText?: boolean;
  className?: string;
};

export function StarRating({
  average,
  count,
  showText = false,
  className = "",
}: StarRatingProps) {
  const filledCount = Math.round(Math.max(0, Math.min(5, average)));
  const label =
    typeof count === "number"
      ? `Rated ${average.toFixed(1)} out of 5 from ${count} reviews`
      : `Rated ${average.toFixed(1)} out of 5`;

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < filledCount;
          return (
            <Star
              key={index}
              size={16}
              strokeWidth={1.75}
              className={
                filled
                  ? "fill-[var(--color-star)] text-[var(--color-star)]"
                  : "fill-none text-[var(--color-cocoa-600)] opacity-50"
              }
            />
          );
        })}
      </span>
      {showText && (
        <span
          aria-hidden="true"
          className="type-small font-semibold text-[var(--color-cocoa-600)] tabular-nums"
        >
          {average.toFixed(1)}
          {typeof count === "number" && count > 0 ? ` (${count})` : ""}
        </span>
      )}
    </div>
  );
}
