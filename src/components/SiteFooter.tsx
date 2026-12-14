import Link from "next/link";
import type { ServiceItem, SiteSettings } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";
import {
  BrandMark,
  CubeMarker,
  PhoneIcon,
  WhatsAppIcon,
} from "./BrandMark";
import { BookValuationButton } from "./ValuationDrawer";

interface SiteFooterProps {
  locale: Locale;
  settings: SiteSettings;
  services: ServiceItem[];
}

export function SiteFooter({ locale, settings, services }: SiteFooterProps) {
  const isAr = locale === "ar";
  const currentYear = 2026;

  return (
    <footer className="bg-[#FFFFFF] border-t border-slate-200 text-[#13285B] pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Clean Light Consultation Strip */}
        <div className="bg-[#F7F8FA] rounded-2xl p-8 lg:p-12 mb-16 border border-slate-200/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C49A45]">
                <CubeMarker />
                <span>{settings.footerCtaEyebrow[locale]}</span>
              </div>
              <h2 className="font-display mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#13285B] tracking-tight">
                {settings.footerCtaTitle[locale]}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl">
                {isAr ? "دبي:" : "Dubai:"} {settings.officeAddress[locale]}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-xl">
                {isAr ? "أبوظبي:" : "Abu Dhabi:"}{" "}
                {settings.abuDhabiOfficeAddress[locale]}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5">
              <BookValuationButton className="inline-flex items-center justify-center rounded-full bg-[#13285B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0f204a] transition-colors cursor-pointer">
                {isAr ? "احجز تقييماً" : "Book Valuation"}
              </BookValuationButton>

              <a
                href={settings.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
              >
                <PhoneIcon className="h-4 w-4 text-[#C49A45]" />
                <span dir="ltr">{settings.phoneDisplay}</span>
              </a>

              <a
                href={settings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#C49A45]" />
                <span>{isAr ? "واتساب" : "WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Clean Navigation & Contact Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
          {/* Col 1: Brand Summary */}
          <div className="lg:col-span-4">
            <BrandMark locale={locale} size="lg" />
            <p className="mt-5 text-sm text-slate-600 max-w-sm leading-relaxed">
              {settings.footerSummary[locale]}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <div className="h-[1.5px] w-6 bg-[#C49A45]" />
            <h3 className="mt-3.5 text-xs font-semibold uppercase text-[#13285B]">
              {isAr ? "الاستوديو" : "Studio"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link
                  href={`/${locale}`}
                  className="hover:text-[#13285B] transition-colors"
                >
                  {isAr ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="hover:text-[#13285B] transition-colors"
                >
                  {isAr ? "عن المكتب" : "About"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/services`}
                  className="hover:text-[#13285B] transition-colors"
                >
                  {isAr ? "الخدمات" : "Services"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/accreditations`}
                  className="hover:text-[#13285B] transition-colors"
                >
                  {isAr ? "الاعتمادات" : "Accreditations"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="hover:text-[#13285B] transition-colors"
                >
                  {isAr ? "اتصل بنا" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Practice Areas */}
          <div className="lg:col-span-3">
            <div className="h-[1.5px] w-6 bg-[#C49A45]" />
            <h3 className="mt-3.5 text-xs font-semibold uppercase text-[#13285B]">
              {isAr ? "مجالات الممارسة" : "Practices"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${locale}/services/${service.slug}`}
                    className="hover:text-[#13285B] transition-colors"
                  >
                    {service.shortLabel[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="lg:col-span-3">
            <div className="h-[1.5px] w-6 bg-[#C49A45]" />
            <h3 className="mt-3.5 text-xs font-semibold uppercase text-[#13285B]">
              {isAr ? "مكاتبنا" : "Offices"}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={settings.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#13285B] hover:text-[#C49A45] transition-colors"
                >
                  <PhoneIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                  <span>{settings.phoneDisplay}</span>
                </a>
                <a
                  href={settings.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#13285B] hover:text-[#C49A45] transition-colors"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#C49A45]" />
                  <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                </a>
              </div>
              <p>
                <a
                  href={settings.emailHref}
                  dir="ltr"
                  className="font-medium text-[#13285B] hover:text-[#C49A45] transition-colors"
                >
                  {settings.emailAddress}
                </a>
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong className="text-[#13285B]">
                  {isAr ? "دبي:" : "Dubai:"}
                </strong>{" "}
                {settings.officeAddress[locale]}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong className="text-[#13285B]">
                  {isAr ? "أبوظبي:" : "Abu Dhabi:"}
                </strong>{" "}
                {settings.abuDhabiOfficeAddress[locale]}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear}{" "}
            {isAr
              ? "وايت كيوبس للتقييم والاستشارات. جميع الحقوق محفوظة."
              : "White Cubes Valuation & Advisory. All rights reserved."}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/en"
              className="hover:text-[#13285B] transition-colors"
            >
              English (UAE)
            </Link>
            <Link
              href="/ar"
              className="hover:text-[#13285B] transition-colors"
            >
              العربية (الإمارات)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
