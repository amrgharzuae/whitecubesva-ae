import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CubeMarker } from "@/components/BrandMark";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { BookValuationButton } from "@/components/ValuationDrawer";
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
  const page = snapshot.pages.accreditations;

  return {
    title: page.title[locale],
    description: page.lead[locale],
    alternates: buildAlternatesMetadata("/accreditations", locale),
  };
}

const FRAMEWORKS = [
  {
    code: "RICS",
    titleEn: "RICS Valuation — Global Standards (Red Book)",
    titleAr: "معايير التقييم العالمية للمعهد الملكي للمساحين القانونيين (RICS)",
    detailEn:
      "Every real estate and asset valuation adheres to RICS Red Book mandatory ethics, conflict-of-interest checks, basis of value definitions, and peer-review sign-off protocols.",
    detailAr:
      "يلتزم كل تقييم عقاري وأصولي بأخلاقيات الكتاب الأحمر (Red Book) وفحص تعارض المصالح وتحديد أساس القيمة وبروتوكولات المراجعة الفنية المعتمدة.",
  },
  {
    code: "DLD",
    titleEn: "Dubai Land Department (DLD) Benchmarks",
    titleAr: "مؤشرات ومعايير دائرة الأراضي والأملاك في دبي (DLD)",
    detailEn:
      "Valuations are calibrated using verified Dubai transaction registries, master-community title records, and DLD Golden Visa & regulatory valuation thresholds.",
    detailAr:
      "تستند التقييمات إلى سجلات الصفقات الموثقة في دبي وسندات الملكية المعتمدة ومتطلبات التقييم التنظيمية بما في ذلك الإقامة الذهبية.",
  },
  {
    code: "RERA",
    titleEn: "Real Estate Regulatory Agency (RERA)",
    titleAr: "مؤسسة التنظيم العقاري (RERA)",
    detailEn:
      "Rental index benchmarking, escrow project monitoring alignment, and jointly owned property (JOP) valuation compliance across regulated Dubai developments.",
    detailAr:
      "تطبيق مؤشرات الإيجار المعتمدة ومواءمة متطلبات حسابات الضمان والملكية المشتركة عبر المشاريع العقارية المنظمة في دبي.",
  },
  {
    code: "IVSC",
    titleEn: "International Valuation Standards (IVS)",
    titleAr: "معايير التقييم الدولية (IVSC)",
    detailEn:
      "Full compliance with IVS 100–500 across real property, plant & equipment (IVS 300), and business & intangible asset engagements (IVS 200 / 210) for IFRS 13 and IAS 36.",
    detailAr:
      "امتثال كامل لمعايير التقييم الدولية عبر العقارات والمصانع والمعدات والأعمال والأصول غير الملموسة لأغراض المعايير المحاسبية الدولية IFRS.",
  },
] as const;

export default async function AccreditationsPage({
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
  const page = snapshot.pages.accreditations;
  const sections = page.sections[locale];

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={page.eyebrow[locale]}
        title={page.title[locale]}
        lead={page.lead[locale]}
        breadcrumbCurrent={isAr ? "الاعتمادات" : "Accreditations"}
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FRAMEWORKS.map((item, idx) => (
              <Reveal key={item.code} delayMs={idx * 60}>
                <div
                  className={`h-full rounded-2xl p-8 lg:p-10 border ${
                    idx === 1
                      ? "bg-[#13285B] text-white border-[#13285B]"
                      : idx % 2 === 0
                      ? "bg-[#F7F8FA] text-[#13285B] border-slate-200/70"
                      : "bg-[#FFFFFF] text-[#13285B] border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      dir="ltr"
                      className={`font-display text-3xl font-semibold tracking-tight ${
                        idx === 1 ? "text-white" : "text-[#13285B]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <CubeMarker />
                  </div>
                  <h2
                    className={`mt-5 text-lg font-semibold ${
                      idx === 1 ? "text-white" : "text-[#13285B]"
                    }`}
                  >
                    {isAr ? item.titleAr : item.titleEn}
                  </h2>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      idx === 1 ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {isAr ? item.detailAr : item.detailEn}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={140}>
            <div className="mt-10 rounded-2xl border border-slate-200/80 bg-[#F7F8FA] p-8 sm:p-12">
              {sections.map((section) => (
                <div key={section.heading}>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                    <CubeMarker className="w-1.5 h-1.5" />
                    <span>{isAr ? "حوكمة الجودة" : "GOVERNANCE PROTOCOL"}</span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base text-slate-600 leading-relaxed max-w-4xl">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="mt-8">
                <BookValuationButton className="inline-flex items-center justify-center rounded-full bg-[#13285B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f204a] transition-colors cursor-pointer">
                  {isAr
                    ? "طلب تقرير تقييم معتمد"
                    : "Request a Certified Valuation Report"}
                </BookValuationButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
