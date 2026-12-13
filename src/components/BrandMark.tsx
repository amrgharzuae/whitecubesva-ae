import Image from "next/image";
import type { Locale } from "@/lib/i18n";

export function CubeMarker({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-2 h-2 rounded-full shrink-0 bg-[#C49A45] ${className}`}
    />
  );
}

export function BrandMark({
  locale,
  inverted = false,
  size = "md",
}: {
  locale: Locale;
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const src = inverted
    ? "/images/white-cubes-light.png"
    : "/images/white-cubes-dark.png";

  const heightClass =
    size === "sm"
      ? "h-7 w-auto"
      : size === "lg"
      ? "h-10 sm:h-11 w-auto"
      : "h-8 sm:h-9 w-auto";

  return (
    <span className="inline-flex items-center select-none">
      <Image
        src={src}
        alt={
          locale === "ar"
            ? "وايت كيوبس للتقييم والاستشارات"
            : "White Cubes Valuation & Advisory"
        }
        width={1672}
        height={668}
        loading="eager"
        style={{ width: "auto" }}
        className={`${heightClass} object-contain`}
      />
    </span>
  );
}
