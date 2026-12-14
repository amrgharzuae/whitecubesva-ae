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

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function WhatsAppIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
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
