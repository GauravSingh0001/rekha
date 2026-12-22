import type { ImageSlotId } from "@/lib/images";

export type Review = {
  id: string;
  quote: string;
  author: string;
  source: string;
  rating: 1 | 2 | 3 | 4 | 5;
  avatar: ImageSlotId;
};

// TODO: Do not publish placeholder testimonials. Replace all three entries with
// owner-approved real customer reviews (first name and last initial only) — Open Question 5.
export const reviews: Review[] = [
  {
    id: "review-1",
    quote: "PLACEHOLDER: replace with an approved review",
    author: "Reviewer 1 (placeholder)",
    source: "Verified source pending",
    rating: 5,
    avatar: "review-avatar-1",
  },
  {
    id: "review-2",
    quote: "PLACEHOLDER: replace with an approved review",
    author: "Reviewer 2 (placeholder)",
    source: "Verified source pending",
    rating: 5,
    avatar: "review-avatar-2",
  },
  {
    id: "review-3",
    quote: "PLACEHOLDER: replace with an approved review",
    author: "Reviewer 3 (placeholder)",
    source: "Verified source pending",
    rating: 5,
    avatar: "review-avatar-3",
  },
];
