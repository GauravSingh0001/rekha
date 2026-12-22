import Image from "next/image";
import { imageManifest, type ImageSlotId } from "@/lib/images";

type DecorSvgProps = {
  slot: Extract<
    ImageSlotId,
    | "logo-mark"
    | "decor-florals"
    | "decor-clouds"
    | "decor-wave-edge"
    | "decor-sparkle"
    | "decor-leaves"
  >;
  className?: string;
  width?: number;
  height?: number;
};

export function DecorSvg({ slot, className = "", width, height }: DecorSvgProps) {
  const asset = imageManifest[slot];
  if (!asset.src) return null;

  return (
    <Image
      src={asset.src}
      alt=""
      aria-hidden="true"
      width={width ?? asset.width}
      height={height ?? asset.height}
      unoptimized
      className={`pointer-events-none select-none ${className}`.trim()}
    />
  );
}
