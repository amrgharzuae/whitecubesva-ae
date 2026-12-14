import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CubeMarker, PhoneIcon, WhatsAppIcon } from "@/components/BrandMark";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { BookValuationButton } from "@/components/ValuationDrawer";
import {
  getAllServiceSlugs,
  getCmsSnapshot,
  getServiceBySlug,
} from "@/lib/cms";
import { buildAlternatesMetadata, isValidLocale, type Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs();
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of ["en", "ar"]) {
    for (const slug of slugs) {
      params.push({ lang, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "en";
  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: locale === "ar" ? "الخدمة غير موجودة" : "Service Not Found",
    };
  }

  return {
    title: service.title[locale],
    description: service.summary[locale],
    alternates: buildAlternatesMetadata(`/services/${service.slug}`, locale),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const isAr = locale === "ar";
  const snapshot = await getCmsSnapshot();
  const service = snapshot.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = snapshot.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={service.standards.join(" • ")}
        title={service.title[locale]}
        lead={service.summary[locale]}
        breadcrumbCurrent={service.shortLabel[locale]}
        parentCrumb={{
          label: isAr ? "الخدمات" : "Services",
          href: `/${locale}/services`,
        }}
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Advisory Content */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="rounded-2xl bg-[#F7F8FA] border border-slate-200/70 p-3">
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src={service.image}
                      alt={service.title[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={70}>
                <div className="rounded-2xl border border-slate-200/80 bg-[#FFFFFF] p-8 lg:p-10">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                    <CubeMarker className="w-1.5 h-1.5" />
                    <span>
                      {isAr
                        ? "نطاق العمل والمنهجية"
                        : "SCOPE & METHODOLOGY"}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-[#13285B]">
                    {isAr
                      ? "كيف نعد التقييم المعتمد"
                      : "How We Structure This Valuation"}
                  </h2>
                  <div className="mt-4 space-y-4 text-base text-slate-600 leading-relaxed">
                    {service.body[locale].map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <div className="rounded-2xl border border-slate-200/70 bg-[#F7F8FA] p-8 lg:p-10">
                  <h3 className="font-display text-2xl font-semibold text-[#13285B]">
                    {isAr ? "مخرجات التقرير المعتمدة" : "Key Deliverables"}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {service.deliverables[locale].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#C49A45]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Sidebar: Scoping CTA Card + Required Docs + Sibling Services */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delayMs={90}>
                <div className="rounded-2xl bg-[#13285B] text-white p-8">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                    <CubeMarker className="w-1.5 h-1.5" />
                    <span>
                      {isAr ? "تكليف جديد" : "COMMISSION THIS VALUATION"}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-white">
                    {isAr
                      ? "اطلب عرض أتعاب ومدة إنجاز"
                      : "Request Scope & Fee Proposal"}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {isAr
                      ? "تواصل مع مستشار التقييم المختص لتحديد متطلبات المعاينة وتسليم التقرير."
                      : "Open the booking drawer pre-configured for this practice area for rapid fee scoping."}
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <BookValuationButton
                      purpose={service.drawerPurpose}
                      className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#13285B] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                    >
                      {isAr ? "اطلب هذا التقييم" : "Request This Valuation"}
                    </BookValuationButton>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={snapshot.settings.phoneHref}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:border-[#C49A45] transition-colors"
                      >
                        <PhoneIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                        <span>{isAr ? "اتصل الآن" : "Call Now"}</span>
                      </a>
                      <a
                        href={snapshot.settings.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:border-[#C49A45] transition-colors"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                        <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={130}>
                <div className="rounded-2xl border border-slate-200/80 bg-[#FFFFFF] p-7">
                  <h3 className="text-xs font-semibold uppercase text-[#13285B]">
                    {isAr ? "المستندات المطلوبة" : "Required Documents"}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.requiredDocuments[locale].map((doc) => (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#C49A45]" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <div className="rounded-2xl border border-slate-200/70 bg-[#F7F8FA] p-7">
                <h3 className="text-xs font-semibold uppercase text-[#13285B]">
                  {isAr ? "تخصصات أخرى" : "Other Practices"}
                </h3>
                <ul className="mt-4 space-y-2">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/${locale}/services/${other.slug}`}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-white hover:text-[#13285B] transition-colors"
                      >
                        <span>{other.shortLabel[locale]}</span>
                        <span aria-hidden="true" className="text-[#C49A45]">
                          {isAr ? "←" : "→"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
