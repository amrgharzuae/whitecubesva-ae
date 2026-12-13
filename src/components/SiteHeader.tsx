"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getAlternateLocale } from "@/lib/i18n";
import { BrandMark, CubeMarker } from "./BrandMark";
import { useValuationDrawer } from "./ValuationDrawer";

interface SiteHeaderProps {
  locale: Locale;
}

const NAV_ITEMS = [
  {
    slug: "/about",
    en: "About",
    ar: "عن المكتب",
  },
  {
    slug: "/services",
    en: "Services",
    ar: "الخدمات",
  },
  {
    slug: "/accreditations",
    en: "Accreditations",
    ar: "الاعتمادات",
  },
  {
    slug: "/contact",
    en: "Contact",
    ar: "اتصل بنا",
  },
] as const;

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useValuationDrawer();

  const alternateLocale = getAlternateLocale(locale);
  const switchHref = pathname.replace(
    /^\/(en|ar)(?=\/|$)/,
    `/${alternateLocale}`
  );
  const resolvedSwitchHref = switchHref.startsWith(`/${alternateLocale}`)
    ? switchHref
    : `/${alternateLocale}`;

  const isActive = (slug: string) => {
    const target = `/${locale}${slug}`;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <div className="sticky top-4 z-40 px-4 sm:px-6 pointer-events-none">
      <header className="pointer-events-auto max-w-6xl mx-auto mt-4 rounded-full bg-[#FFFFFF]/90 backdrop-blur-md border border-slate-200/80 px-5 sm:px-6 py-3 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <Link
            href={`/${locale}`}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] rounded-full"
            aria-label={
              locale === "ar"
                ? "وايت كيوبس للتقييم والاستشارات - الرئيسية"
                : "White Cubes Valuation & Advisory - Home"
            }
          >
            <BrandMark locale={locale} />
          </Link>

          {/* Minimal Center Navigation */}
          <nav
            aria-label={
              locale === "ar" ? "التنقل الرئيسي" : "Primary Navigation"
            }
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.slug);
              return (
                <Link
                  key={item.slug}
                  href={`/${locale}${item.slug}`}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-[#13285B] font-semibold"
                      : "text-slate-600 hover:text-[#13285B]"
                  }`}
                >
                  {active && <CubeMarker className="w-1.5 h-1.5" />}
                  <span>{locale === "ar" ? item.ar : item.en}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: EN/AR Pill + Book Valuation Drawer CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href={resolvedSwitchHref}
              hrefLang={alternateLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F8FA] px-3.5 py-2 text-xs font-semibold text-[#13285B] transition-colors hover:border-[#C49A45] hover:bg-white"
              aria-label={
                locale === "ar"
                  ? "Switch language to English"
                  : "تبديل اللغة إلى العربية"
              }
            >
              <CubeMarker className="w-1.5 h-1.5" />
              <span>{locale === "ar" ? "EN" : "العربية"}</span>
            </Link>

            <button
              type="button"
              onClick={() => openDrawer()}
              className="inline-flex items-center justify-center rounded-full bg-[#13285B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0f204a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] cursor-pointer"
            >
              {locale === "ar" ? "احجز تقييماً" : "Book Valuation"}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href={resolvedSwitchHref}
              hrefLang={alternateLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#13285B]"
            >
              <CubeMarker className="w-1.5 h-1.5" />
              <span>{locale === "ar" ? "EN" : "عربي"}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={locale === "ar" ? "فتح القائمة" : "Toggle menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F7F8FA] text-[#13285B] hover:border-[#C49A45]"
            >
              {mobileOpen ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-slate-200 bg-[#FFFFFF]/95 backdrop-blur-md p-4 shadow-lg">
          <nav className="flex flex-col gap-1.5">
            <Link
              href={`/${locale}`}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[#13285B] hover:bg-[#F7F8FA]"
            >
              <CubeMarker className="w-1.5 h-1.5" />
              <span>{locale === "ar" ? "الرئيسية" : "Home"}</span>
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.slug);
              return (
                <Link
                  key={item.slug}
                  href={`/${locale}${item.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#F7F8FA] text-[#13285B] font-semibold"
                      : "text-slate-600 hover:bg-[#F7F8FA] hover:text-[#13285B]"
                  }`}
                >
                  {active ? (
                    <CubeMarker className="w-1.5 h-1.5" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  )}
                  <span>{locale === "ar" ? item.ar : item.en}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#13285B] px-5 py-3 text-sm font-semibold text-white"
            >
              {locale === "ar" ? "احجز تقييماً" : "Book Valuation"}
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
