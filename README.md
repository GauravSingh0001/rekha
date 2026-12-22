# The Flour Garden Bakery

Single-page marketing website built with Next.js (App Router), TypeScript strict mode, Tailwind CSS v4, and pnpm.

## Setup

### Requirements
- Node.js LTS
- pnpm

### Install and run
```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

### Build and verify
```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm start
```

### End-to-end and accessibility tests
Make sure Chromium is installed for Playwright once:
```bash
pnpm exec playwright install chromium
```
Then build and run:
```bash
pnpm build
pnpm test:e2e
pnpm test:a11y
```

## Environment Variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical base URL for metadata, Open Graph, JSON-LD, sitemap, and robots.txt |
| `NEXT_PUBLIC_ORDER_URL` | Public | Base URL for all external order buttons (`item=` / `category=` params appended) |
| `EMAIL_PROVIDER_API_KEY` | Server only | API key for the newsletter provider (never prefix with `NEXT_PUBLIC_`) |
| `NEWSLETTER_LIST_ID` | Server only | Target audience/list ID for newsletter sign-ups |

## How to Edit Content

All site copy, prices, navigation links, opening hours, and reviews live in typed modules under `/content`:

- `content/site.ts` — Brand name, currency (`USD` default), order/shop URLs, announcement bar, nav items, opening hours, socials, Our Story copy, and copyright.
- `content/daily.ts` — Three Daily Creations category cards.
- `content/products.ts` — Four "What's Baking Today?" menu cards (prices are minor-unit integers, e.g. `2500` = `25.00`).
- `content/features.ts` — Why Choose Us features and checklist.
- `content/promo.ts` — Artisan Bread and Soup Combo banner.
- `content/reviews.ts` — Testimonial carousel items (currently 3 placeholder entries).
- `lib/images.ts` — Maps each image slot ID to its file in `/public/images`. Slots set to `null` render a labelled placeholder (never a broken image).

## Newsletter API

`POST /api/subscribe` runs on the Node.js runtime:
- Shared Zod schema (`lib/validate.ts`) trims/lowercases email, max 254 characters.
- Honeypot field `website`: returns `201` silently without calling the provider if filled.
- In-memory IP rate limit: 5 requests per 10 minutes per IP (`429` when exceeded). Swap to a shared store (Redis/KV) for multi-instance production hosting.
- Logs only outcome and HTTP status code — never email addresses or IP addresses.
- Uses a stub provider adapter (`lib/newsletter.ts`) until the email provider is selected.

## Open Questions (Before Launch)

1. Shop URL and new-tab behavior.
2. Email provider selection and single vs double opt-in.
3. External ordering URL and exact query parameter names.
4. Confirm dropping the mockup's small note above the hero headline.
5. Supply real customer reviews (first name and last initial) with permission to publish.
6. Confirm whether Hero "View Menu" (per mockup) or "Order Now" should be the filled button.
7. Confirm currency code (`USD` default).
8. Approve or replace the vector logo mark (`public/images/brand/logo-mark.svg`).
9. Replace placeholder social profile URLs (Facebook, Instagram, YouTube).
10. Confirm opening hours and same-day pickup cut-off (`4 pm`).
11. Confirm claims ("100% Organic Flour", family recipes, etc.).
12. Approve fonts (`Pacifico`, `Playfair Display`, `Nunito`).
13. Supply real copy for `/privacy`, `/catering`, `/deliveries`, and `/careers`.
14. Confirm production domain and Vercel hosting ownership.
15. Confirm product names, prices, badges, and verified ratings/counts.
16. Supply remaining missing/substituted photos (`story-kneading`, `review-avatar-1..3`, and studio photos for substituted `/assets` slots).
17. Confirm whether `/about` remains a stub for v1.
18. Confirm whether "Taste Now" links to ordering URL or `#menu`.
