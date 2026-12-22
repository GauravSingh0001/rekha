"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/content/site";
import { DecorSvg } from "@/components/ui/DecorSvg";
import { getButtonClasses } from "@/components/ui/Button";
import { trackCtaClick, trackMenuClick } from "@/lib/analytics";

type SiteHeaderProps = {
  shortName: string;
  navItems: NavItem[];
  orderUrl: string;
};

export function SiteHeader({ shortName, navItems, orderUrl }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [sheetOpen, setSheetOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Scrolled state after 80 px
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section IntersectionObserver (50% threshold)
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const ids = navItems
      .map((item) => item.sectionId)
      .filter((id): id is string => Boolean(id));

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: 0.5 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname, navItems]);

  // Mobile sheet focus management, scroll lock, and Escape handler
  useEffect(() => {
    if (!sheetOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSheetOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && sheetRef.current) {
        const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sheetOpen]);

  const closeSheet = () => {
    setSheetOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

  const isActiveLink = (item: NavItem) => {
    if (item.kind === "anchor" && item.sectionId) {
      return activeSection === item.sectionId;
    }
    if (item.kind === "route" && item.href === "/about") {
      return pathname === "/about";
    }
    if (item.kind === "route" && item.href === "/") {
      return pathname === "/" && !activeSection;
    }
    return false;
  };

  const handleNavClick = (item: NavItem, source: "desktop" | "mobile") => {
    if (item.sectionId === "menu") {
      trackMenuClick(`${source}_nav`);
    }
    if (source === "mobile") {
      setSheetOpen(false);
    }
  };

  return (
    <header
      className={`site-header-bar sticky top-0 z-40 w-full ${
        scrolled
          ? "bg-[var(--color-cream)]/92 backdrop-blur-[12px] shadow-[var(--shadow-card)]"
          : "bg-[var(--color-cream)]"
      }`}
    >
      <div className="container-site flex h-[64px] lg:h-[80px] items-center justify-between gap-4">
        {/* Logo lockup */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 rounded-md py-1"
        >
          <DecorSvg
            slot="logo-mark"
            width={44}
            height={44}
            className="h-[38px] w-[38px] lg:h-[44px] lg:w-[44px] shrink-0"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[11px] lg:text-[12px] font-bold tracking-[0.04em] text-[var(--color-cocoa-800)] leading-[14px]">
              {shortName}{" "}
            </span>
            <span className="type-logo text-[var(--color-cocoa-800)] -mt-0.5">
              Bakery
            </span>
          </span>
          <span className="sr-only"> home</span>
        </Link>

        {/* Desktop navigation (>= 1024px) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6"
        >
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {navItems.map((item) => {
              const active = isActiveLink(item);
              const linkClasses = `relative inline-flex items-center py-2 text-[15px] font-semibold transition-colors duration-150 ${
                active
                  ? "text-[var(--color-cocoa-900)]"
                  : "text-[var(--color-cocoa-800)] hover:text-[var(--color-coral-button)]"
              }`;

              const underline = active ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[var(--color-coral)]"
                />
              ) : null;

              if (item.kind === "external") {
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClasses}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    onClick={() => handleNavClick(item, "desktop")}
                    className={linkClasses}
                  >
                    {item.label}
                    {underline}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick("nav", "Order Online")}
            className={getButtonClasses("primary", "sm", "min-h-[44px] px-5")}
          >
            Order Online
          </a>
        </nav>

        {/* Mobile / tablet compact controls (< 1024px) */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick("nav", "Order")}
            className={getButtonClasses("primary", "sm", "min-h-[44px] px-4 text-[14px]")}
          >
            Order
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label="Open menu"
            aria-expanded={sheetOpen}
            aria-controls="mobile-nav-sheet"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[var(--color-cocoa-800)] hover:bg-[var(--color-peach-soft)] transition-colors duration-150 cursor-pointer"
          >
            <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          id="mobile-nav-sheet"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[var(--color-cocoa-900)]/45"
            aria-hidden="true"
            onClick={closeSheet}
          />

          {/* Slide-over panel */}
          <div
            ref={sheetRef}
            className="mobile-sheet-panel fixed right-0 top-0 bottom-0 flex w-[min(340px,90vw)] flex-col bg-[var(--color-cream)] shadow-2xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <span className="type-logo text-[var(--color-cocoa-800)]">
                Menu
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSheet}
                aria-label="Close menu"
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[var(--color-cocoa-800)] hover:bg-[var(--color-peach-soft)] transition-colors duration-150 cursor-pointer"
              >
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex-1">
              <ul className="flex flex-col gap-2 list-none m-0 p-0">
                {navItems.map((item) => {
                  const active = isActiveLink(item);
                  const classes = `flex min-h-[48px] items-center rounded-xl px-4 text-[17px] font-bold transition-colors ${
                    active
                      ? "bg-[var(--color-peach-soft)] text-[var(--color-cocoa-900)]"
                      : "text-[var(--color-cocoa-800)] hover:bg-[var(--color-peach-soft)]/70"
                  }`;

                  if (item.kind === "external") {
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSheetOpen(false)}
                          className={classes}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => handleNavClick(item, "mobile")}
                        className={classes}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 border-t border-[var(--color-border)] pt-5">
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackCtaClick("nav", "Order Online");
                  setSheetOpen(false);
                }}
                className={getButtonClasses("primary", "md", "w-full")}
              >
                Order Online
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
