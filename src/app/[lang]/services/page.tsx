import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CubeMarker } from "@/components/BrandMark";
import { PageHeader } from "@/components/PageHeader";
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
  const page = snapshot.pages.services;

  return {
    title: page.title[locale],
    description: page.lead[locale],
    alternates: buildAlternatesMetadata("/services", locale),
  };
}

export default async function ServicesPage({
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
  const page = snapshot.pages.services;

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={page.eyebrow[locale]}
        title={page.title[locale]}
        lead={page.lead[locale]}
        breadcrumbCurrent={isAr ? "الخدمات" : "Services"}
      />

      {/* Interactive Two-Pane Explorer */}
      <ServicesExplorer
        locale={locale}
        services={snapshot.services}
        eyebrow={page.eyebrow[locale]}
        heading={page.title[locale]}
        subheading={page.lead[locale]}
      />

      {/* Practice Directory Bento Cards */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-semibold text-[#13285B]">
              {isAr
                ? "الأدلة التفصيلية لكل تخصص"
                : "Individual Practice Briefs"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {snapshot.services.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 50}>
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#FFFFFF] hover:bg-[#F7F8FA] p-8 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {service.standards.map((std) => (
                          <span
                            key={std}
                            dir="ltr"
                            className="rounded-full bg-[#F7F8FA] group-hover:bg-white border border-slate-200/70 px-3 py-1 text-[11px] font-medium text-[#13285B]"
                          >
                            {std}
                          </span>
                        ))}
                      </div>
                      <CubeMarker />
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-semibold text-[#13285B]">
                      {service.title[locale]}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {service.summary[locale]}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#13285B]">
                    <span>
                      {isAr ? "استعراض المنهجية والمخرجات" : "Read Practice Brief"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#C49A45] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    >
                      {isAr ? "←" : "→"}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
