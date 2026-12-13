import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ValuationDrawerProvider } from "@/components/ValuationDrawer";
import { getCmsSnapshot } from "@/lib/cms";
import {
  buildAlternatesMetadata,
  getDirection,
  isValidLocale,
  SITE_URL,
} from "@/lib/i18n";

const cormorant = localFont({
  src: "../../fonts/cormorant-garamond-latin-500-700.woff2",
  variable: "--font-cormorant",
  weight: "500 700",
  style: "normal",
  display: "swap",
});

const dmSans = localFont({
  src: "../../fonts/dm-sans-latin-400-700.woff2",
  variable: "--font-dm-sans",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const ibmArabic = localFont({
  src: [
    {
      path: "../../fonts/ibm-plex-sans-arabic-arabic-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-arabic-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-arabic-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-arabic-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../fonts/ibm-plex-sans-arabic-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ibm-arabic",
  display: "swap",
});

export const revalidate = 3600;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "en";
  const isAr = locale === "ar";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: isAr
        ? "وايت كيوبس للتقييم والاستشارات | تقييمات عقارية وأصول معتمدة في الإمارات"
        : "White Cubes Valuation & Advisory | Certified RICS & Bank-Approved Valuations UAE",
      template: isAr
        ? "%s | وايت كيوبس للتقييم والاستشارات"
        : "%s | White Cubes Valuation & Advisory",
    },
    description: isAr
      ? "خدمات تقييم عقاري وأصول معتمدة وفق معايير RICS والبنوك في دبي والإمارات العربية المتحدة."
      : "Independent RICS-regulated and UAE bank-approved real estate, mortgage, plant & machinery, and business valuations across Dubai and the UAE.",
    alternates: buildAlternatesMetadata("", locale),
    openGraph: {
      type: "website",
      locale: isAr ? "ar_AE" : "en_AE",
      siteName: isAr
        ? "وايت كيوبس للتقييم والاستشارات"
        : "White Cubes Valuation & Advisory",
    },
  };
}

export default async function LocalizedRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dir = getDirection(lang);
  const snapshot = await getCmsSnapshot();

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${cormorant.variable} ${dmSans.variable} ${ibmArabic.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#13285B] font-sans selection:bg-[#C49A45]/20 selection:text-[#13285B]">
        <ValuationDrawerProvider locale={lang}>
          <SiteHeader locale={lang} />
          <main className="flex-1">{children}</main>
          <SiteFooter
            locale={lang}
            settings={snapshot.settings}
            services={snapshot.services}
          />
        </ValuationDrawerProvider>
      </body>
    </html>
  );
}
