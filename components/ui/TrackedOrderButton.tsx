"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { trackCtaClick, type CtaLocation } from "@/lib/analytics";

type OrderLinkButtonProps = {
  href: string;
  location: CtaLocation;
  label: string;
  productId?: string;
  variant?: "primary" | "outline";
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
  external?: boolean;
  onTrackExtra?: () => void;
};

export function TrackedOrderButton({
  href,
  location,
  label,
  variant = "primary",
  size = "sm",
  className,
  ariaLabel,
  external = true,
  onTrackExtra,
}: OrderLinkButtonProps) {
  return (
    <Button
      href={href}
      external={external}
      variant={variant}
      size={size}
      className={className}
      ariaLabel={ariaLabel}
      onClick={() => {
        trackCtaClick(location, label);
        onTrackExtra?.();
      }}
    >
      {label}
    </Button>
  );
}

export function TrackedInternalLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
