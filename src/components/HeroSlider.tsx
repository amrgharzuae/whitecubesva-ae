"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlideItem } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";
import { BrandMark, CubeMarker } from "./BrandMark";

export function HeroSlider({
  locale,
  slides,
}: {
  locale: Locale;
  slides: HeroSlideItem[];
}) {
  const isAr = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeSlides = slides.length > 0 ? slides : [];

  useEffect(() => {
    if (safeSlides.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, safeSlides.length]);

  if (safeSlides.length === 0) return null;

  const safeIndex = activeIndex % safeSlides.length;

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + safeSlides.length) % safeSlides.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
  };

  const currentSlide = safeSlides[safeIndex];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col justify-between h-full min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] w-full rounded-2xl overflow-hidden bg-[#13285B] border border-slate-200/80 shadow-sm"
    >
      {/* Slides Stack */}
      {safeSlides.map((slide, idx) => {
        const isCurrent = idx === safeIndex;
        return (
          <div
            key={`${slide.hrefSlug}-${idx}`}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              isCurrent
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title[locale]}
              fill
              loading={idx === 0 ? "eager" : "lazy"}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#13285B]/95 via-[#13285B]/35 to-[#13285B]/25" />
          </div>
        );
      })}

      {/* Top Overlay: Light Brand Logo Badge on Dark Glass + Accreditation Pill */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-7">
        <div className="inline-flex items-center rounded-xl bg-[#13285B]/80 backdrop-blur-md border border-white/15 px-3.5 py-2">
          <BrandMark locale={locale} inverted size="sm" />
        </div>

        <div
          dir="ltr"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF]/95 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#13285B] shadow-sm"
        >
          <CubeMarker className="w-1.5 h-1.5" />
          <span>RICS • DLD • RERA • IVSC</span>
        </div>
      </div>

      {/* Bottom Overlay: Slide Narrative + Slider Controls */}
      <div className="relative z-10 mt-auto flex flex-col justify-end p-5 sm:p-7 lg:p-8 pt-20 sm:pt-28">
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1 text-xs font-medium text-white">
          <CubeMarker className="w-1.5 h-1.5" />
          <span>{currentSlide.tag[locale]}</span>
        </div>

        <h2 className="font-display mt-3.5 text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-white leading-[1.18] max-w-xl">
          {currentSlide.title[locale]}
        </h2>

        <p className="mt-2.5 text-sm text-slate-200 leading-relaxed max-w-lg">
          {currentSlide.subtitle[locale]}
        </p>

        {/* Bottom Controls Row */}
        <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/${locale}/services/${currentSlide.hrefSlug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#13285B] hover:bg-[#F7F8FA] transition-colors"
          >
            <span>{isAr ? "تفاصيل التخصص" : "Explore Practice"}</span>
            <span aria-hidden="true">{isAr ? "←" : "→"}</span>
          </Link>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label={isAr ? "شرائح العرض" : "Hero slides"}
            >
              {safeSlides.map((slide, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={`${slide.hrefSlug}-dot-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`${isAr ? "شريحة" : "Slide"} ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      selected
                        ? "w-7 bg-[#C49A45]"
                        : "w-2 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={isAr ? "الشريحة السابقة" : "Previous slide"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#13285B] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">{isAr ? "→" : "←"}</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={isAr ? "الشريحة التالية" : "Next slide"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#13285B] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">{isAr ? "←" : "→"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
