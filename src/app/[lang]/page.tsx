import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark, CubeMarker } from "@/components/BrandMark";
import { HeroSlider } from "@/components/HeroSlider";
import { QuickValuationForm } from "@/components/QuickValuationForm";
import { Reveal } from "@/components/Reveal";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { getCmsSnapshot } from "@/lib/cms";
import { buildAlternatesMetadata, isValidLocale, type Locale } from "@/lib/i18n";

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
    title: isAr
      ? "قبل أن تبيع، قيّم أولاً | وايت كيوبس للتقييم والاستشارات"
      : "Before You Sell, Value First | White Cubes Valuation & Advisory",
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
  const { home, settings, services } = snapshot;

  const heroTitle =
    snapshot.source === "wordpress"
      ? home.heroTitle[locale]
      : isAr
      ? "قبل أن تبيع، قيّم أولاً."
      : "Before You Sell, Value First.";

  const heroBadge =
    snapshot.source === "wordpress"
      ? home.heroEyebrow[locale]
      : isAr
      ? "معتمد وفق RICS • استشارات تقييم مقبولة لدى البنوك في الإمارات"
      : "RICS Regulated • Bank-Approved UAE Valuation Advisory";

  return (
    <>
      {/* 1. Architectural Editorial Hero with Interactive Slider & Valuation Form */}
      <section className="bg-[#FFFFFF] pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Editorial Top Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div
                className={`inline-flex items-center gap-2 bg-[#F7F8FA] border border-slate-200 text-[#13285B] rounded-full px-4 py-1.5 text-xs font-medium ${
                  isAr ? "tracking-normal" : "tracking-wider uppercase"
                }`}
              >
                <CubeMarker />
                <span>{heroBadge}</span>
              </div>

              <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#13285B] leading-[1.08] tracking-tight">
                {heroTitle}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {home.heroSubtitle[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="#services-explorer"
                className="inline-flex items-center justify-center rounded-full bg-[#F7F8FA] border border-slate-200/80 px-5 py-3 text-xs sm:text-sm font-semibold text-[#13285B] transition-colors hover:border-[#C49A45] hover:bg-white"
              >
                {isAr ? "استكشف الخدمات" : "Explore Services"}
              </Link>
              <a
                href={settings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
              >
                <CubeMarker className="w-1.5 h-1.5" />
                <span dir="ltr">{settings.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* 12-Col Hero Grid: Interactive Architectural Slider (7 cols) + Studio Quick Form (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <HeroSlider locale={locale} />
            </div>

            <div className="lg:col-span-5">
              <QuickValuationForm locale={locale} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Bento Grid ("Why White Cubes") */}
      <section className="bg-[#FFFFFF] pb-24 lg:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                  <CubeMarker />
                  <span>{isAr ? "لماذا وايت كيوبس" : "WHY WHITE CUBES"}</span>
                </div>
                <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#13285B] tracking-tight">
                  {isAr
                    ? "وضوح القيمة قبل اتخاذ القرار"
                    : "Clarity Before Capital Moves"}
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
            {/* Card 1: 7 Cols — Data-Driven Market Intelligence */}
            <Reveal delayMs={40} className="md:col-span-7">
              <div className="h-full bg-[#F7F8FA] p-8 lg:p-10 rounded-2xl border border-slate-200/60 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                    <CubeMarker className="w-1.5 h-1.5" />
                    {isAr ? "ذكاء السوق" : "Market Intelligence"}
                  </span>
                  <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                    {isAr
                      ? "معلومات سوقية مبنية على البيانات الفعلية"
                      : "Data-Driven Market Intelligence"}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {isAr
                      ? "نستند إلى بيانات الصفقات المسجلة لدى دائرة الأراضي والأملاك والجهات الرسمية لتحليل السيولة الفعلية والأسعار الحقيقية بعيداً عن الأسعار المعلنة."
                      : "Every valuation is anchored in verified Dubai Land Department (DLD) and Abu Dhabi transaction comparables—separating true clearing prices from speculative listing asks."}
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

            {/* Card 2: 5 Cols — Single Focal #13285B Card: Bank-Approved RICS Reports (Light Logo) */}
            <Reveal delayMs={80} className="md:col-span-5">
              <div className="h-full bg-[#13285B] text-white p-8 lg:p-10 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <BrandMark locale={locale} inverted size="sm" />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#C49A45] border border-white/15">
                      <CubeMarker className="w-1.5 h-1.5" />
                      {isAr ? "RICS" : "RICS"}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-white">
                    {isAr
                      ? "تقارير RICS معتمدة لدى البنوك"
                      : "Bank-Approved RICS Reports"}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {isAr
                      ? "تقارير متوافقة مع الكتاب الأحمر (Red Book) ومعايير التقييم الدولية ومقبولة لدى لجان الائتمان في البنوك التجارية والإسلامية."
                      : "Red Book and IVS compliant appraisal reports accepted by UAE retail mortgages, corporate credit committees, and financial auditors."}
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

            {/* Card 3: 5 Cols — Independent Seller & Buyer Advisory */}
            <Reveal delayMs={120} className="md:col-span-5">
              <div className="h-full bg-[#FFFFFF] border border-slate-200 p-8 lg:p-10 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F8FA] px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                    <CubeMarker className="w-1.5 h-1.5" />
                    {isAr ? "استقلالية تامة" : "Zero Brokerage Conflict"}
                  </span>
                  <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                    {isAr
                      ? "استشارات مستقلة للبائع والمشتري"
                      : "Independent Seller & Buyer Advisory"}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {isAr
                      ? "نحن لا نعمل في الوساطة العقارية ولا نتقاضى عمولات بيع؛ مما يضمن لك رأياً مهنياً محايداً يحمي قرارك الاستثماري."
                      : "We operate exclusively as valuation and advisory specialists—never taking brokerage commissions—protecting your position before negotiation."}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 4: 7 Cols — Fast Turnaround Across All 7 Emirates */}
            <Reveal delayMs={160} className="md:col-span-7">
              <div className="h-full bg-[#F7F8FA] p-8 lg:p-10 rounded-2xl border border-slate-200/60 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-8">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-[#13285B] border border-slate-200/70">
                      <CubeMarker className="w-1.5 h-1.5" />
                      {isAr ? "تغطية إماراتية شاملة" : "UAE-Wide Coverage"}
                    </span>
                    <h3 className="font-display mt-5 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                      {isAr
                        ? "إنجاز سريع عبر جميع الإمارات السبع"
                        : "Fast Turnaround Across All 7 Emirates"}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {isAr
                        ? "معاينة ميدانية سريعة وتسليم منضبط للتقارير في دبي وأبوظبي والشارقة والإمارات الشمالية للعقارات والمصانع والأعمال."
                        : "Streamlined site inspections and disciplined reporting timelines spanning Dubai, Abu Dhabi, Sharjah, and the Northern Emirates."}
                    </p>
                  </div>
                  <div className="sm:col-span-4 relative h-40 rounded-xl overflow-hidden border border-slate-200/80 bg-white">
                    <Image
                      src="/images/hero-industrial.jpg"
                      alt={
                        isAr
                          ? "تقييم الأصول الصناعية والتجارية في الإمارات"
                          : "UAE commercial and industrial valuation coverage"
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Interactive Split-View Services Explorer */}
      <ServicesExplorer locale={locale} services={services} />
    </>
  );
}
