import Image from "next/image";
import { imageManifest, type ImageSlotId } from "@/lib/images";

type SlotImageProps = {
  slot: ImageSlotId;
  className?: string;
  imgClassName?: string;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
  alt?: string;
};

export function SlotImage({
  slot,
  className = "",
  imgClassName = "",
  sizes,
  priority = false,
  fill = false,
  alt,
}: SlotImageProps) {
  const asset = imageManifest[slot];
  const resolvedAlt = alt ?? asset.alt;

  if (!asset.src) {
    const isSmall = asset.width <= 64 || asset.height <= 64;
    return (
      <div
        role="img"
        aria-label={`Placeholder for missing image slot ${slot}`}
        data-slot-placeholder={slot}
        className={`flex flex-col items-center justify-center bg-[var(--color-peach-soft)] border border-dashed border-[var(--color-cocoa-600)] text-[var(--color-cocoa-800)] text-center overflow-hidden ${
          isSmall ? "p-0.5" : "px-2 py-2"
        } ${className}`}
      >
        <span
          className={
            isSmall
              ? "text-[8px] font-bold leading-[9px] tracking-tight break-words"
              : "text-[11px] font-bold tracking-wide leading-tight break-all"
          }
        >
          {slot}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={asset.src}
        alt={resolvedAlt}
        fill
        sizes={sizes}
        priority={priority}
        className={imgClassName || className}
      />
    );
  }

  return (
    <Image
      src={asset.src}
      alt={resolvedAlt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      priority={priority}
      className={imgClassName || className}
    />
  );
}
