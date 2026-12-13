import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { CubeMarker } from "./BrandMark";

interface PageHeaderProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead: string;
  breadcrumbCurrent: string;
  parentCrumb?: {
    label: string;
    href: string;
  };
}

export function PageHeader({
  locale,
  eyebrow,
  title,
  lead,
  breadcrumbCurrent,
  parentCrumb,
}: PageHeaderProps) {
  const isAr = locale === "ar";

  return (
    <section className="bg-[#FFFFFF] pt-14 pb-12 lg:pt-20 lg:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav
          aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-6"
        >
          <Link
            href={`/${locale}`}
            className="hover:text-[#13285B] transition-colors"
          >
            {isAr ? "الرئيسية" : "Home"}
          </Link>
          <span aria-hidden="true">/</span>
          {parentCrumb && (
            <>
              <Link
                href={parentCrumb.href}
                className="hover:text-[#13285B] transition-colors"
              >
                {parentCrumb.label}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-[#13285B] font-semibold">
            {breadcrumbCurrent}
          </span>
        </nav>

        <div className="rounded-2xl bg-[#F7F8FA] border border-slate-200/70 p-8 sm:p-12 lg:p-14">
          <div
            className={`inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-[#13285B] ${
              isAr ? "tracking-normal" : "tracking-wider uppercase"
            }`}
          >
            <CubeMarker />
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#13285B] tracking-tight leading-[1.12]">
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-base sm:text-lg text-slate-600 leading-relaxed">
            {lead}
          </p>
        </div>
      </div>
    </section>
  );
}
