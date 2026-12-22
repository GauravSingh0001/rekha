import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { siteConfig } from "@/content/site";
import { DecorSvg } from "@/components/ui/DecorSvg";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const socialIconMap = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-coral)] text-[var(--color-cocoa-900)] pt-16 pb-8">
      {/* Decorative sparkle top-right */}
      <DecorSvg
        slot="decor-sparkle"
        width={48}
        height={48}
        className="absolute right-6 top-6 h-12 w-12 opacity-90"
      />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand & socials */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 w-fit rounded-md py-1"
            >
              <DecorSvg
                slot="logo-mark"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-full bg-[var(--color-cream)]/85 p-1"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[12px] font-bold tracking-[0.04em] text-[var(--color-cocoa-900)]">
                  {siteConfig.shortName}{" "}
                </span>
                <span className="type-logo text-[var(--color-cocoa-900)] -mt-0.5">
                  Bakery
                </span>
              </span>
              <span className="sr-only"> home</span>
            </Link>

            <p className="type-body text-[var(--color-cocoa-900)]">
              {siteConfig.tagline}
            </p>

            <ul className="flex items-center gap-3 list-none m-0 p-0">
              {siteConfig.socials.map((social) => {
                const Icon = socialIconMap[social.id];
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[var(--color-cocoa-900)]/12 text-[var(--color-cocoa-900)] hover:bg-[var(--color-cocoa-900)] hover:text-[var(--color-cream)] transition-colors duration-150"
                    >
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Menu links */}
          <div className="flex flex-col gap-3">
            <h2 className="type-h3 text-[var(--color-cocoa-900)]">Menu</h2>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {siteConfig.footerMenu.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-[15px] font-semibold text-[var(--color-cocoa-900)] hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Opening Hours */}
          <div className="flex flex-col gap-3">
            <h2 className="type-h3 text-[var(--color-cocoa-900)]">
              Opening Hours
            </h2>
            <ul className="flex flex-col gap-2 list-none m-0 p-0 text-[15px] font-medium text-[var(--color-cocoa-900)]">
              {siteConfig.hours.map((entry) => (
                <li key={entry.days}>{entry.label}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col gap-3">
            <h2 className="type-h3 text-[var(--color-cocoa-900)]">
              Newsletter
            </h2>
            <p className="text-[15px] text-[var(--color-cocoa-900)]">
              Get seasonal bakes and offers by email.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 border-t border-[var(--color-cocoa-900)]/20 pt-6 text-center">
          <p className="type-small font-semibold text-[var(--color-cocoa-900)]">
            {siteConfig.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
