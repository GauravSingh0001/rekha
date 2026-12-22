"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "fgb_announcement_dismissed_at";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function AnnouncementBar({ message }: { message: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ts = Number(raw);
        if (Number.isFinite(ts) && Date.now() - ts < SEVEN_DAYS_MS) {
          setVisible(false);
        } else {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {
      // Storage blocked or unavailable — keep bar visible without throwing
    }
  }, []);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Storage blocked — dismiss for current page view only
    }
  };

  return (
    <div
      role="region"
      aria-label="Store announcement"
      className="relative bg-[var(--color-cocoa-800)] text-[var(--color-cream)]"
    >
      <div className="container-site flex min-h-[40px] items-center justify-between gap-2 py-1">
        <p className="type-small flex-1 text-center font-semibold leading-[18px] pl-2 sm:pl-11">
          {message}
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-[var(--color-cream)] transition-colors duration-150 hover:bg-white/10 cursor-pointer"
        >
          <X size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
