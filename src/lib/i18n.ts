export const SUPPORTED_LOCALES = ["en", "ar"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://whitecubesva.ae";

export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export function buildLocalizedUrl(locale: Locale, path = ""): string {
  const normalized = path.startsWith("/") ? path : path ? `/${path}` : "";
  return `${SITE_URL}/${locale}${normalized}`;
}

export function buildAlternatesMetadata(path = "", currentLocale: Locale = "en") {
  const normalized = path.startsWith("/") ? path : path ? `/${path}` : "";
  const enUrl = `${SITE_URL}/en${normalized}`;
  const arUrl = `${SITE_URL}/ar${normalized}`;

  return {
    canonical: currentLocale === "ar" ? arUrl : enUrl,
    languages: {
      en: enUrl,
      "en-AE": enUrl,
      ar: arUrl,
      "ar-AE": arUrl,
      "x-default": enUrl,
    },
  };
}
