import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/content";

type BrandLogoProps = {
  /**
   * "horizontal" = symbol + wordmark side-by-side (the nav lockup);
   * "full" = the primary stacked lockup — symbol over wordmark over tagline;
   * "mark" = symbol only.
   */
  variant?: "horizontal" | "full" | "mark";
  /** "reversed" = white "Aligner" + tagline, for dark backgrounds ("full" only). */
  tone?: "color" | "reversed";
  /** sizing utilities applied to the image, e.g. "h-9" */
  className?: string;
  priority?: boolean;
};

const SRC = {
  horizontal: { src: "/images/brand/logo-horizontal.webp", width: 652, height: 96 },
  full: { src: "/images/brand/logo-primary.webp", width: 500, height: 240 },
  fullReversed: { src: "/images/brand/logo-primary-reversed.webp", width: 500, height: 240 },
  mark: { src: "/images/brand/logo-mark.webp", width: 261, height: 160 },
} as const;

/**
 * The brand logo, linking home. Crops of the same master artwork (full kit in
 * `/brand`): `horizontal` for the nav bar where width is available but height is
 * tight, `full` where there's vertical room, and `mark` (symbol only).
 */
export function BrandLogo({
  variant = "horizontal",
  tone = "color",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const { src, width, height } =
    variant === "full" && tone === "reversed" ? SRC.fullReversed : SRC[variant];
  return (
    <Link href="/" aria-label={`${SITE.name} — home`} className="inline-flex items-center">
      <Image
        src={src}
        alt={SITE.name}
        width={width}
        height={height}
        priority={priority}
        className={`w-auto select-none ${className}`}
        draggable={false}
      />
    </Link>
  );
}
