import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "outline";
export type ButtonSize = "sm" | "md";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

type AnchorButtonProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = CommonProps & {
  href?: never;
  external?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = ""
): string {
  const base =
    "type-button inline-flex items-center justify-center rounded-full whitespace-nowrap transition-colors duration-150 ease-out cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes: Record<ButtonSize, string> = {
    sm: "min-h-[44px] px-5 py-2.5 text-[14px]",
    md: "min-h-[48px] px-7 py-3 text-[15px]",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--color-coral-button)] text-white hover:bg-[var(--color-coral-button-hover)] active:bg-[var(--color-coral-button-hover)]",
    outline:
      "border-2 border-[var(--color-cocoa-800)] bg-transparent text-[var(--color-cocoa-800)] hover:bg-[var(--color-cocoa-800)] hover:text-[var(--color-cream)]",
  };

  return `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children, ariaLabel } = props;
  const classes = getButtonClasses(variant, size, className);

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      aria-label={ariaLabel}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
