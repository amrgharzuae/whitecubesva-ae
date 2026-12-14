import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BrandMark, CubeMarker } from "@/components/BrandMark";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { BookValuationButton } from "@/components/ValuationDrawer";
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
  const page = snapshot.pages.about;

  return {
    title: page.title[locale],
    description: page.lead[locale],
    alternates: buildAlternatesMetadata("/about", locale),
  };
}

export default async function AboutPage({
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
  const page = snapshot.pages.about;
  const sections = page.sections[locale];
  const pillars = snapshot.home.pillars[locale];

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={page.eyebrow[locale]}
        title={page.title[locale]}
        lead={page.lead[locale]}
        breadcrumbCurrent={isAr ? "عن المكتب" : "About"}
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Editorial Narrative Cards */}
            <div className="lg:col-span-7 space-y-6">
              {sections.map((section, idx) => (
                <Reveal key={section.heading} delayMs={idx * 70}>
                  <article className="rounded-2xl border border-slate-200/80 bg-[#FFFFFF] p-8 lg:p-10">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                      <CubeMarker className="w-1.5 h-1.5" />
                      <span>{isAr ? "منظورنا المهني" : "OUR PERSPECTIVE"}</span>
                    </div>
                    <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-base text-slate-600 leading-relaxed">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Bento Architectural Showcase & Advisory Pillars */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delayMs={100}>
                <div className="rounded-2xl bg-[#F7F8FA] border border-slate-200/70 p-3">
                  <div className="relative h-64 w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/hero-commercial.jpg"
                      alt={
                        isAr
                          ? "وايت كيوبس للتقييم والاستشارات - دبي"
                          : "White Cubes Valuation & Advisory commercial towers in Dubai"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={140}>
                <div className="rounded-2xl bg-[#13285B] text-white p-8">
                  <div className="mb-5">
                    <BrandMark locale={locale} inverted size="sm" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {isAr ? "مرتكزات عملنا" : "Studio Principles"}
                  </h3>
                  <ul className="mt-5 space-y-4 border-t border-white/15 pt-5">
                    {pillars.map((pillar) => (
                      <li key={pillar.title}>
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <CubeMarker className="w-1.5 h-1.5" />
                          <span>{pillar.title}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                          {pillar.description}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <BookValuationButton className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#13285B] hover:bg-[#F7F8FA] transition-colors cursor-pointer">
                      {isAr
                        ? "احجز استشارة تقييم"
                        : "Book an Advisory Consultation"}
                    </BookValuationButton>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
