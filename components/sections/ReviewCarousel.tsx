"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Review } from "@/content/reviews";
import { ReviewCard } from "@/components/sections/ReviewCard";
import { trackReviewNavigate } from "@/lib/analytics";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(3);
  const [activePage, setActivePage] = useState(0);

  const pageCount = Math.max(1, Math.ceil(reviews.length / perView));

  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerView(3);
      else if (w >= 640) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    setActivePage((current) => Math.min(current, pageCount - 1));
  }, [pageCount]);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || pageCount <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActivePage(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const nextPage = Math.round(ratio * (pageCount - 1));
    setActivePage(Math.max(0, Math.min(pageCount - 1, nextPage)));
  }, [pageCount]);

  const scrollToPage = (pageIndex: number) => {
    const clamped = Math.max(0, Math.min(pageCount - 1, pageIndex));
    setActivePage(clamped);
    trackReviewNavigate(clamped + 1);

    const el = trackRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft =
      pageCount <= 1 ? 0 : (maxScroll * clamped) / (pageCount - 1);

    el.scrollTo({
      left: targetLeft,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Previous button */}
        <button
          type="button"
          onClick={() => scrollToPage(activePage - 1)}
          disabled={activePage === 0}
          aria-label="Previous reviews"
          className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-cocoa-800)] shadow-[var(--shadow-card)] hover:bg-[var(--color-peach-soft)] transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>

        {/* Native scroll-snap track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          className="carousel-track flex-1 py-2"
        >
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Next button */}
        <button
          type="button"
          onClick={() => scrollToPage(activePage + 1)}
          disabled={activePage >= pageCount - 1}
          aria-label="Next reviews"
          className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-cocoa-800)] shadow-[var(--shadow-card)] hover:bg-[var(--color-peach-soft)] transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Pagination dots */}
      <div
        className="flex items-center justify-center gap-2"
        role="group"
        aria-label="Review pages"
      >
        {Array.from({ length: pageCount }).map((_, index) => {
          const isCurrent = index === activePage;
          return (
            <button
              key={index}
              type="button"
              onClick={() => scrollToPage(index)}
              aria-label={`Go to page ${index + 1} of ${pageCount}`}
              aria-current={isCurrent ? "true" : undefined}
              className="inline-flex h-[44px] w-[32px] items-center justify-center cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full transition-all duration-150 ${
                  isCurrent
                    ? "w-6 bg-[var(--color-cocoa-800)]"
                    : "w-2.5 bg-[var(--color-cocoa-600)]/45"
                }`}
              />
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing page {activePage + 1} of {pageCount}
      </p>
    </div>
  );
}
