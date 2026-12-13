"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceItem } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";
import { CubeMarker } from "./BrandMark";
import { useValuationDrawer } from "./ValuationDrawer";

interface ServicesExplorerProps {
  locale: Locale;
  services: ServiceItem[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
}

export function ServicesExplorer({
  locale,
  services,
  eyebrow,
  heading,
  subheading,
}: ServicesExplorerProps) {
  const isAr = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const { openDrawer } = useValuationDrawer();

  const activeService = services[activeIndex] || services[0];
  if (!activeService) return null;

  return (
    <section
      id="services-explorer"
      className="bg-[#F7F8FA] py-24 lg:py-32 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Editorial Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-[#13285B]">
            <CubeMarker />
            <span>
              {eyebrow ||
                (isAr
                  ? "مجالات التقييم والاستشارات"
                  : "Advisory Practice Areas")}
            </span>
          </div>
          <h2 className="font-display mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#13285B] tracking-tight">
            {heading ||
              (isAr
                ? "استكشف خدمات التقييم المعتمدة"
                : "Explore Our Valuation Practices")}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {subheading ||
              (isAr
                ? "اختر التخصص المطلوب للاطلاع على حالات الاستخدام والوثائق المطلوبة وطلب التقييم مباشرة."
                : "Select a practice discipline to review typical mandates, required documentation, and initiate a scoping request.")}
          </p>
        </div>

        {/* Interactive Two-Pane Service Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (5 cols): Selectable Service Tabs */}
          <div
            role="tablist"
            aria-label={isAr ? "خدمات التقييم" : "Valuation Services"}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-start rounded-2xl px-6 py-5 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 border ${
                    isSelected
                      ? "bg-[#FFFFFF] border-slate-200/90 shadow-sm text-[#13285B]"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-[#FFFFFF]/60 hover:text-[#13285B]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full shrink-0 transition-colors ${
                        isSelected ? "bg-[#C49A45]" : "bg-slate-300"
                      }`}
                    />
                    <div>
                      <span className="block text-base sm:text-lg font-semibold text-[#13285B]">
                        {service.shortLabel[locale]}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {service.standards.join(" • ")}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`text-sm transition-transform ${
                      isSelected
                        ? "text-[#C49A45] translate-x-0.5 rtl:-translate-x-0.5"
                        : "text-slate-400"
                    }`}
                  >
                    {isAr ? "←" : "→"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Large #FFFFFF Detail Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-8 lg:p-12 shadow-sm border border-slate-200/80"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                <CubeMarker />
                <span>
                  {isAr ? "تفاصيل الخدمة المعتمدة" : "PRACTICE BRIEF"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeService.standards.map((std) => (
                  <span
                    key={std}
                    dir="ltr"
                    className="rounded-full bg-[#F7F8FA] border border-slate-200/80 px-3 py-1 text-[11px] font-semibold text-[#13285B]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-[#13285B]">
              {activeService.title[locale]}
            </h3>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {activeService.summary[locale]}
            </p>

            {/* Typical Use Cases (Pills) */}
            <div className="mt-7">
              <h4 className="text-xs font-semibold uppercase text-slate-500">
                {isAr ? "حالات الاستخدام الشائعة" : "Typical Use Cases"}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeService.useCases[locale].map((useCase) => (
                  <span
                    key={useCase}
                    className="rounded-full bg-[#F7F8FA] border border-slate-200/70 px-3.5 py-1.5 text-xs font-medium text-[#13285B]"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>

            {/* Required Documents Checklist */}
            <div className="mt-7 rounded-2xl bg-[#F7F8FA] p-6 border border-slate-200/60">
              <h4 className="text-xs font-semibold uppercase text-[#13285B]">
                {isAr ? "المستندات المطلوبة للبدء" : "Required Documents Checklist"}
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {activeService.requiredDocuments[locale].map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#C49A45]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openDrawer(activeService.drawerPurpose)}
                className="inline-flex items-center justify-center rounded-full bg-[#13285B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f204a] cursor-pointer"
              >
                {isAr ? "اطلب هذا التقييم" : "Request This Valuation"}
              </button>

              <Link
                href={`/${locale}/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F7F8FA] px-5 py-3 text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
              >
                <span>
                  {isAr ? "عرض الدليل الكامل" : "Full Service Overview"}
                </span>
                <span aria-hidden="true">{isAr ? "←" : "→"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
