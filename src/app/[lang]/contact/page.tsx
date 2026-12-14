import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CubeMarker, PhoneIcon, WhatsAppIcon } from "@/components/BrandMark";
import { PageHeader } from "@/components/PageHeader";
import { QuickValuationForm } from "@/components/QuickValuationForm";
import { Reveal } from "@/components/Reveal";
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
  const page = snapshot.pages.contact;

  return {
    title: page.title[locale],
    description: page.lead[locale],
    alternates: buildAlternatesMetadata("/contact", locale),
  };
}

export default async function ContactPage({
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
  const page = snapshot.pages.contact;
  const { settings } = snapshot;

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={page.eyebrow[locale]}
        title={page.title[locale]}
        lead={page.lead[locale]}
        breadcrumbCurrent={isAr ? "اتصل بنا" : "Contact"}
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Advisory Channels */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl bg-[#13285B] text-white p-8 sm:p-10">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                    <CubeMarker className="w-1.5 h-1.5" />
                    <span>
                      {isAr
                        ? "قنوات التواصل المباشرة"
                        : "DIRECT ADVISORY DESK"}
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-white">
                    {page.sections[locale][0]?.heading}
                  </h2>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {page.sections[locale][0]?.paragraphs[0]}
                  </p>

                  <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                    <div>
                      <span className="block text-xs uppercase text-slate-400">
                        {isAr ? "الهاتف المباشر" : "Direct Phone"}
                      </span>
                      <a
                        href={settings.phoneHref}
                        dir="ltr"
                        className="mt-1 inline-block text-lg font-semibold text-white hover:text-[#C49A45] transition-colors"
                      >
                        {settings.phoneDisplay}
                      </a>
                    </div>

                    <div>
                      <span className="block text-xs uppercase text-slate-400">
                        {isAr ? "البريد الإلكتروني" : "Advisory Email"}
                      </span>
                      <a
                        href={settings.emailHref}
                        dir="ltr"
                        className="mt-1 inline-block text-base font-semibold text-white hover:text-[#C49A45] transition-colors"
                      >
                        {settings.emailAddress}
                      </a>
                    </div>

                    <div>
                      <span className="block text-xs uppercase text-slate-400">
                        {isAr ? "مكتب دبي" : "Dubai Office"}
                      </span>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                        {settings.officeAddress[locale]}
                      </p>
                    </div>

                    <div>
                      <span className="block text-xs uppercase text-slate-400">
                        {isAr ? "مكتب أبوظبي" : "Abu Dhabi Office"}
                      </span>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                        {settings.abuDhabiOfficeAddress[locale]}
                      </p>
                    </div>

                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={settings.phoneHref}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#13285B] hover:bg-[#F7F8FA] transition-colors"
                      >
                        <PhoneIcon className="h-4 w-4 text-[#C49A45]" />
                        <span>{isAr ? "اتصل الآن" : "Call Now"}</span>
                      </a>
                      <a
                        href={settings.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:border-[#C49A45] transition-colors"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-[#C49A45]" />
                        <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Full Valuation Request Form */}
            <div className="lg:col-span-7">
              <Reveal delayMs={100}>
                <QuickValuationForm locale={locale} variant="full" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
