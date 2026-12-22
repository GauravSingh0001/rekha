import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section-pad bg-[var(--color-blush)]">
      <div className="container-site max-w-[600px] text-center flex flex-col items-center gap-4">
        <p className="type-eyebrow text-[var(--color-cocoa-800)]">404</p>
        <h1 className="type-display text-[var(--color-cocoa-800)]">
          Page not found
        </h1>
        <p className="type-body-lg text-[var(--color-cocoa-800)]">
          We could not find that page. Head back to the bakery to browse our
          freshly baked menu.
        </p>
        <Button href="/" variant="primary" size="md" className="mt-2">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
