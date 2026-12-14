import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BrandMark,
  CubeMarker,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/BrandMark";
import { HeroSlider } from "@/components/HeroSlider";
import { QuickValuationForm } from "@/components/QuickValuationForm";
import { Reveal } from "@/components/Reveal";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { getCmsSnapshot } from "@/lib/cms";
import { buildAlternatesMetadata, isValidLocale, type Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "en";
  const snapshot = await getCmsSnapshot();
  const isAr = locale === "ar";

  return {
    title: snapshot.home.heroTitle[locale],
    description: snapshot.home.heroSubtitle[locale],
    alternates: buildAlternatesMetadata("", locale),
    openGraph: {
      title: snapshot.home.heroTitle[locale],
      description: snapshot.home.heroSubtitle[locale],
      locale: isAr ? "ar_AE" : "en_AE",
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const isAr = locale === "ar";
  const snapshot = await getCmsSnapshot();
  const { home, settings, services, pages } = snapshot;

  const pillars = home.pillars[locale];
  const pillar0 = pillars[0];
  const pillar1 = pillars[1];
  const pillar2 = pillars[2];
  const pillar3 = pillars[3];

  return (
    <>
      {/* 1. Architectural Editorial Hero with Interactive Slider & Valuation Form */}
      <section className="bg-[#FFFFFF] pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Editorial Top Header (100% CMS-driven) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div
                className={`inline-flex items-center gap-2 bg-[#F7F8FA] border border-slate-200 text-[#13285B] rounded-full px-4 py-1.5 text-xs font-medium ${
                  isAr ? "tracking-normal" : "tracking-wider uppercase"
                }`}
              >
                <CubeMarker />
                <span>{home.heroEyebrow[locale]}</span>
              </div>

              <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#13285B] leading-[1.08] tracking-tight">
                {home.heroTitle[locale]}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {home.heroSubtitle[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={settings.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#13285B] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0f204a] transition-colors"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                <span>{isAr ? "اتصل:" : "Call"}</span>
                <span dir="ltr">{settings.phoneDisplay}</span>
              </a>
              <a
                href={settings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                <span>{isAr ? "واتساب" : "WhatsApp"}</span>
              </a>
              <Link
                href="#services-explorer"
                className="inline-flex items-center justify-center rounded-full bg-[#F7F8FA] border border-slate-200/80 px-5 py-3 text-xs sm:text-sm font-semibold text-[#13285B] transition-colors hover:border-[#C49A45] hover:bg-white"
              >
                {isAr ? "الخدمات" : "Explore Services"}
              </Link>
            </div>
          </div>

          {/* 12-Col Hero Grid: Interactive Architectural Slider (7 cols) + Studio Quick Form (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <HeroSlider locale={locale} slides={home.slides} />
            </div>

            <div className="lg:col-span-5">
              <QuickValuationForm locale={locale} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Bento Grid ("Why White Cubes" — Wired to CMS Pillars) */}
      <section className="bg-[#FFFFFF] pb-24 lg:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                  <CubeMarker />
                  <span>{home.pillarsEyebrow[locale]}</span>
                </div>
                <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#13285B] tracking-tight">
                  {home.pillarsHeading[locale]}
                </h2>
              </div>
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#13285B] hover:text-[#C49A45] transition-colors"
              >
                <span>{isAr ? "تعرف على منهجيتنا" : "About Our Practice"}</span>
                <span aria-hidden="true">{isAr ? "←" : "→"}</span>
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1: 7 Cols */}
            {pillar0 && (
              <Reveal delayMs={40} className="md:col-span-7">
                <div className="h-full bg-[#F7F8FA] p-8 lg:p-10 rounded-2xl border border-slate-200/60 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                      <CubeMarker className="w-1.5 h-1.5" />
                      {pillar0.badge ||
                        (isAr ? "ذكاء السوق" : "Market Intelligence")}
                    </span>
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                      {pillar0.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                      {pillar0.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-slate-200/70 flex flex-wrap gap-3 text-xs font-medium text-slate-500">
                    <span>
                      {isAr
                        ? "• مقارنات صفقات DLD موثّقة"
                        : "• Verified DLD & ADM Comps"}
                    </span>
                    <span>
                      {isAr
                        ? "• تسعير شفاف ومحايد"
                        : "• Transparent Pricing Models"}
                    </span>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Card 2: 5 Cols — Single Focal #13285B Card (Light Logo) */}
            {pillar1 && (
              <Reveal delayMs={80} className="md:col-span-5">
                <div className="h-full bg-[#13285B] text-white p-8 lg:p-10 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <BrandMark locale={locale} inverted size="sm" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#C49A45] border border-white/15">
                        <CubeMarker className="w-1.5 h-1.5" />
                        {pillar1.badge || "DLD • ADREC"}
                      </span>
                    </div>
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-white">
                      {pillar1.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {pillar1.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-white/15">
                    <Link
                      href={`/${locale}/accreditations`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#C49A45] hover:text-white transition-colors"
                    >
                      <span>
                        {isAr
                          ? "مراجعة الاعتمادات والمعايير"
                          : "Explore Accreditations"}
                      </span>
                      <span aria-hidden="true">{isAr ? "←" : "→"}</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Card 3: 5 Cols */}
            {pillar2 && (
              <Reveal delayMs={120} className="md:col-span-5">
                <div className="h-full bg-[#FFFFFF] border border-slate-200 p-8 lg:p-10 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F8FA] px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                      <CubeMarker className="w-1.5 h-1.5" />
                      {pillar2.badge ||
                        (isAr ? "استقلالية تامة" : "Zero Brokerage Conflict")}
                    </span>
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                      {pillar2.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pillar2.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Card 4: 7 Cols */}
            {pillar3 && (
              <Reveal delayMs={160} className="md:col-span-7">
                <div className="h-full bg-[#F7F8FA] p-8 lg:p-10 rounded-2xl border border-slate-200/60 flex flex-col justify-between">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-8">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                        <CubeMarker className="w-1.5 h-1.5" />
                        {pillar3.badge ||
                          (isAr ? "دبي وأبوظبي" : "Dubai & Abu Dhabi")}
                      </span>
                      <h3 className="font-display mt-5 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                        {pillar3.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {pillar3.description}
                      </p>
                    </div>
                    <div className="sm:col-span-4 relative h-40 rounded-xl overflow-hidden border border-slate-200/80 bg-white">
                      <Image
                        src="/images/plant-machinery.jpg"
                        alt={
                          isAr
                            ? "تقييم المصانع والآلات والمعدات في دبي وأبوظبي"
                            : "Plant and machinery valuation in Dubai and Abu Dhabi"
                        }
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* 3. Interactive Split-View Services Explorer (Wired to CMS Services) */}
      <ServicesExplorer
        locale={locale}
        services={services}
        eyebrow={pages.services.eyebrow[locale]}
        heading={pages.services.title[locale]}
        subheading={pages.services.lead[locale]}
      />
    </>
  );
}
