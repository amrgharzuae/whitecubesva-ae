import { cache } from "react";
import type { Locale } from "./i18n";

export const WORDPRESS_API_URL =
  process.env.WORDPRESS_API_URL || "https://cms.whitecubesva.ae/graphql";

/**
 * Custom WordPress `Page` fields registered by White Cubes `mu-plugin`.
 * Core 16 fields are always queried; extended fields are queried with
 * automatic fallback to the core query if the mu-plugin hasn't been updated yet.
 */
export interface WpPageCustomFields {
  // Core 16 fields
  wcHeroEyebrowEn?: string | null;
  wcHeroEyebrowAr?: string | null;
  wcHeroTitleEn?: string | null;
  wcHeroTitleAr?: string | null;
  wcHeroSubtitleEn?: string | null;
  wcHeroSubtitleAr?: string | null;
  wcPillarsEn?: string | string[] | null;
  wcPillarsAr?: string | string[] | null;
  wcPhoneDisplay?: string | null;
  wcWhatsappNumber?: string | null;
  wcEmailAddress?: string | null;
  wcOfficeAddressEn?: string | null;
  wcOfficeAddressAr?: string | null;
  wcServiceSummaryEn?: string | null;
  wcServiceSummaryAr?: string | null;
  wcServiceOrder?: number | null;

  // Extended bilingual fields for full-site WordPress editing
  wcBodyAr?: string | null;
  wcAbuDhabiAddressEn?: string | null;
  wcAbuDhabiAddressAr?: string | null;
  wcHeroSlidesEn?: string | null;
  wcHeroSlidesAr?: string | null;
  wcPillarsHeadingEn?: string | null;
  wcPillarsHeadingAr?: string | null;
  wcServiceShortLabelEn?: string | null;
  wcServiceShortLabelAr?: string | null;
  wcServiceDeliverablesEn?: string | null;
  wcServiceDeliverablesAr?: string | null;
  wcServiceUseCasesEn?: string | null;
  wcServiceUseCasesAr?: string | null;
  wcServiceDocsEn?: string | null;
  wcServiceDocsAr?: string | null;
  wcServiceStandards?: string | null;
  wcServiceDrawerPurpose?: string | null;
  wcAccreditationsEn?: string | null;
  wcAccreditationsAr?: string | null;
  wcFooterCtaEyebrowEn?: string | null;
  wcFooterCtaEyebrowAr?: string | null;
  wcFooterCtaTitleEn?: string | null;
  wcFooterCtaTitleAr?: string | null;
  wcFooterSummaryEn?: string | null;
  wcFooterSummaryAr?: string | null;
}

export interface WpPageNode extends WpPageCustomFields {
  id: string;
  databaseId: number;
  slug: string;
  uri: string;
  title: string;
  content?: string | null;
  modified?: string | null;
  status?: string | null;
  featuredImage?: {
    node?: {
      sourceUrl?: string | null;
      altText?: string | null;
    } | null;
  } | null;
  parent?: {
    node?: {
      slug?: string | null;
    } | null;
  } | null;
}

export interface PillarItem {
  badge?: string;
  title: string;
  description: string;
}

export interface HeroSlideItem {
  image: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  hrefSlug: string;
}

export interface AccreditationItem {
  code: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface ServiceItem {
  slug: string;
  order: number;
  code: string;
  drawerPurpose: string;
  shortLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  body: Record<Locale, string[]>;
  deliverables: Record<Locale, string[]>;
  useCases: Record<Locale, string[]>;
  requiredDocuments: Record<Locale, string[]>;
  standards: string[];
  image: string;
  wpSlug?: string;
  modified?: string;
}

export interface SiteSettings {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  emailAddress: string;
  emailHref: string;
  officeAddress: Record<Locale, string>;
  abuDhabiOfficeAddress: Record<Locale, string>;
  footerCtaEyebrow: Record<Locale, string>;
  footerCtaTitle: Record<Locale, string>;
  footerSummary: Record<Locale, string>;
}

export interface HomeContent {
  heroEyebrow: Record<Locale, string>;
  heroTitle: Record<Locale, string>;
  heroSubtitle: Record<Locale, string>;
  pillarsEyebrow: Record<Locale, string>;
  pillarsHeading: Record<Locale, string>;
  pillars: Record<Locale, PillarItem[]>;
  slides: HeroSlideItem[];
}

export interface PageContent {
  slug: string;
  wpSlug: string;
  title: Record<Locale, string>;
  eyebrow: Record<Locale, string>;
  lead: Record<Locale, string>;
  sections: Record<
    Locale,
    Array<{
      heading: string;
      paragraphs: string[];
    }>
  >;
  rawHtml?: string | null;
  modified?: string;
}

export interface CmsSnapshot {
  source: "wordpress" | "fallback";
  settings: SiteSettings;
  home: HomeContent;
  services: ServiceItem[];
  accreditations: AccreditationItem[];
  pages: Record<
    "about" | "services" | "accreditations" | "contact",
    PageContent
  >;
  publishedSlugs: string[];
}

const DEFAULT_SETTINGS: SiteSettings = {
  phoneDisplay: "+971 54 299 2261",
  phoneHref: "tel:+971542992261",
  whatsappNumber: "971542992261",
  whatsappHref: "https://wa.me/971542992261",
  emailAddress: "info@whitecubesva.ae",
  emailHref: "mailto:info@whitecubesva.ae",
  officeAddress: {
    en: "Burjuman Business Tower, Mankhool, Dubai — Office No. 40, Floor 18",
    ar: "برج برجمان للأعمال، المنخول، دبي — مكتب رقم 40، الطابق 18",
  },
  abuDhabiOfficeAddress: {
    en: "Al Mireejib St, Al Khalidiyah, 3, Abu Dhabi 20029 — Al Sawari Tower - B, Office No. 15",
    ar: "شارع المريجب، الخالدية، 3، أبوظبي 20029 — برج الصواري - B، مكتب رقم 15",
  },
  footerCtaEyebrow: {
    en: "DIRECT VALUATION DESK • DUBAI & ABU DHABI",
    ar: "مكتب الاستشارات المباشر • دبي وأبوظبي",
  },
  footerCtaTitle: {
    en: "Ready to establish certified value before you transact?",
    ar: "هل تحتاج لتقييم معتمد قبل اتخاذ قرار البيع أو الشراء؟",
  },
  footerSummary: {
    en: "Independent Real Estate and Plant & Machinery valuation advisory aligned with DLD (Dubai) and ADREC (Abu Dhabi).",
    ar: "مكتب تقييم واستشارات مستقل متخصص في تقييم العقارات والمصانع والآلات وفق معايير DLD وADREC في دبي وأبوظبي.",
  },
};

const DEFAULT_SLIDES: HeroSlideItem[] = [
  {
    image: "/images/hero-residential.jpg",
    tag: {
      en: "Residential Real Estate Valuation",
      ar: "تقييم العقارات السكنية",
    },
    title: {
      en: "Independent Market Value Before You List or Acquire",
      ar: "تحديد القيمة السوقية العادلة قبل البيع أو الاستحواذ",
    },
    subtitle: {
      en: "Verified DLD & ADREC comparable transaction analysis for villas, apartments, and residential portfolios in Dubai and Abu Dhabi.",
      ar: "تحليل صفقات موثقة من دائرة الأراضي والأملاك (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC) للفلل والشقق في دبي وأبوظبي.",
    },
    hrefSlug: "residential-commercial-real-estate-valuation",
  },
  {
    image: "/images/hero-commercial.jpg",
    tag: {
      en: "Commercial Real Estate Valuation",
      ar: "تقييم العقارات التجارية",
    },
    title: {
      en: "Commercial Property Appraisals Across Dubai & Abu Dhabi",
      ar: "تقييمات العقارات التجارية والاستثمارية في دبي وأبوظبي",
    },
    subtitle: {
      en: "Empirical yield, rental evidence, and discounted cash-flow appraisals for office towers, retail spaces, and commercial assets.",
      ar: "تحليل دقيق للعوائد الإيجارية والتدفقات النقدية للأبراج المكتبية ومراكز التجزئة والأصول التجارية في دبي وأبوظبي.",
    },
    hrefSlug: "residential-commercial-real-estate-valuation",
  },
  {
    image: "/images/plant-machinery.jpg",
    tag: {
      en: "Plant & Machinery Valuation",
      ar: "تقييم المصانع والآلات والمعدات",
    },
    title: {
      en: "Technical Plant & Machinery Valuations in Dubai & Abu Dhabi",
      ar: "تقييم فني للمصانع والآلات والمعدات في دبي وأبوظبي",
    },
    subtitle: {
      en: "Line-by-line fixed asset audits, depreciated replacement cost, and industrial equipment appraisals for IFRS and insurance.",
      ar: "تدقيق تفصيلي للأصول الثابتة وحساب تكلفة الاستبدال وتقييم المعدات الصناعية لأغراض IFRS والتأمين.",
    },
    hrefSlug: "plant-machinery-valuation",
  },
];

const DEFAULT_HOME: HomeContent = {
  heroEyebrow: {
    en: "DLD & ADREC ACCREDITED • DUBAI & ABU DHABI VALUATION ADVISORY",
    ar: "معتمد لدى DLD و ADREC • استشارات التقييم في دبي وأبوظبي",
  },
  heroTitle: {
    en: "Before You Sell, Value First.",
    ar: "قبل أن تبيع، قيّم أولاً.",
  },
  heroSubtitle: {
    en: "Independent Real Estate and Plant & Machinery valuation advisory aligned with Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC).",
    ar: "خدمات تقييم واستشارات مستقلة للعقارات والمصانع والآلات والمعدات متوافقة مع دائرة الأراضي والأملاك (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC) في دبي وأبوظبي.",
  },
  pillarsEyebrow: {
    en: "WHY WHITE CUBES",
    ar: "لماذا وايت كيوبس",
  },
  pillarsHeading: {
    en: "Clarity Before Capital Moves",
    ar: "وضوح القيمة قبل اتخاذ القرار",
  },
  pillars: {
    en: [
      {
        badge: "Market Intelligence",
        title: "Data-Driven Market Intelligence",
        description:
          "Every valuation is anchored in verified Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC) transaction comparables—separating true clearing prices from speculative listing asks.",
      },
      {
        badge: "DLD • ADREC",
        title: "DLD & ADREC Regulatory Alignment",
        description:
          "Real estate and asset valuation reports structured to meet Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC) regulatory frameworks.",
      },
      {
        badge: "Zero Brokerage Conflict",
        title: "Independent Seller & Buyer Advisory",
        description:
          "We operate exclusively as valuation and advisory specialists—never taking brokerage commissions—protecting your position before negotiation.",
      },
      {
        badge: "Dubai & Abu Dhabi",
        title: "Real Estate & Plant Machinery Specialists",
        description:
          "Focused site inspections and disciplined reporting timelines from our offices in Burjuman (Dubai) and Al Khalidiyah (Abu Dhabi).",
      },
    ],
    ar: [
      {
        badge: "ذكاء السوق",
        title: "معلومات سوقية مبنية على البيانات الفعلية",
        description:
          "نستند إلى بيانات الصفقات الموثقة لدى دائرة الأراضي والأملاك في دبي (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC) لتحليل القيم الفعلية بعيداً عن الأسعار المعلنة.",
      },
      {
        badge: "DLD • ADREC",
        title: "توافق تنظيمي مع DLD وADREC",
        description:
          "تقارير تقييم عقارية وصناعية مصممة وفق متطلبات دائرة الأراضي والأملاك في دبي (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC).",
      },
      {
        badge: "استقلالية تامة",
        title: "استشارات مستقلة للبائع والمشتري",
        description:
          "نحن لا نعمل في الوساطة العقارية ولا نتقاضى عمولات بيع؛ مما يضمن لك رأياً مهنياً محايداً يحمي قرارك الاستثماري.",
      },
      {
        badge: "دبي وأبوظبي",
        title: "متخصصون في العقارات والمصانع والآلات",
        description:
          "معاينة ميدانية دقيقة وتسليم منضبط للتقارير عبر مكتبينا في برجمان بدبي والخالدية بأبوظبي.",
      },
    ],
  },
  slides: DEFAULT_SLIDES,
};

const DEFAULT_ACCREDITATIONS: AccreditationItem[] = [
  {
    code: "DLD",
    title: {
      en: "Dubai Land Department (DLD)",
      ar: "دائرة الأراضي والأملاك في دبي (DLD)",
    },
    detail: {
      en: "Dubai valuations are calibrated using verified DLD transaction registries, master-community title records, and DLD Golden Visa & regulatory valuation thresholds.",
      ar: "تستند تقييمات دبي إلى سجلات الصفقات الموثقة لدى دائرة الأراضي والأملاك وسندات الملكية المعتمدة ومتطلبات الإقامة الذهبية والتنظيم العقاري.",
    },
  },
  {
    code: "ADREC",
    title: {
      en: "Abu Dhabi Real Estate Centre (ADREC)",
      ar: "هيئة اعتماد تقرير أبوظبي (ADREC)",
    },
    detail: {
      en: "Abu Dhabi property valuations are aligned with Abu Dhabi Real Estate Centre (ADREC) transaction data, title verification standards, and regulatory reporting requirements.",
      ar: "تتوافق تقييمات عقارات أبوظبي مع بيانات الصفقات ومعايير التحقق من الملكية ومتطلبات التقارير التنظيمية المعتمدة لدى هيئة اعتماد تقرير أبوظبي (ADREC).",
    },
  },
];

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    slug: "residential-commercial-real-estate-valuation",
    wpSlug: "residential-commercial-real-estate-valuation",
    order: 1,
    code: "01",
    drawerPurpose: "Real Estate Valuation",
    shortLabel: {
      en: "Real Estate Valuation",
      ar: "تقييم العقارات السكنية والتجارية",
    },
    title: {
      en: "Real Estate Valuation (Residential & Commercial)",
      ar: "تقييم العقارات السكنية والتجارية",
    },
    summary: {
      en: "Independent market value and market rent appraisals for villas, apartments, office towers, retail hubs, hospitality assets, and mixed-use developments across Dubai and Abu Dhabi.",
      ar: "تقييمات مستقلة للقيمة السوقية والقيمة الإيجارية للفلل والشقق والأبراج المكتبية ومراكز التجزئة والأصول الفندقية والمشاريع متعددة الاستخدامات في دبي وأبوظبي.",
    },
    body: {
      en: [
        "Whether establishing an asking price before listing an asset, structuring a family-office acquisition, or supporting IFRS financial reporting, our real estate valuations deliver defensible market clarity across Dubai and Abu Dhabi.",
        "Every assignment combines physical site inspection, title and Oqood/Tawtheeq document verification, DLD/ADREC comparable transaction analysis, and discounted cash-flow (DCF) modeling tailored to the micro-location.",
      ],
      ar: [
        "سواء كنت تحدد السعر العادل قبل طرح العقار للبيع، أو تهيكل صفقة استحواذ لمكتب عائلي، أو تعد تقارير مالية وفق معايير IFRS، توفر تقييماتنا العقارية رؤية سوقية دقيقة وموثوقة في دبي وأبوظبي.",
        "يجمع كل تكليف بين المعاينة الميدانية والتحقق من سندات الملكية وعقود الإيجار، وتحليل الصفقات المماثلة لدى DLD وADREC، ونمذجة التدفقات النقدية المخصومة بما يتناسب مع خصائص الموقع.",
      ],
    },
    deliverables: {
      en: [
        "Comprehensive property valuation report aligned with DLD & ADREC",
        "Physical inspection with photographic & area audit",
        "DLD / ADREC comparable transaction & rental evidence schedule",
        "Income capitalization / DCF & residual land sensitivity",
      ],
      ar: [
        "تقرير تقييم عقاري شامل متوافق مع متطلبات DLD وADREC",
        "معاينة ميدانية وتوثيق فوتوغرافي وتدقيق للمساحات",
        "جدول مقارنة الصفقات والأدلة الإيجارية الفعلية في دبي وأبوظبي",
        "تحليل رسملة الدخل والتدفقات النقدية المخصومة وحساسية الأرض",
      ],
    },
    useCases: {
      en: [
        "Pre-Sale Pricing Strategy",
        "Acquisition Due Diligence",
        "IFRS Fair Value Audit",
        "Family Office Portfolios",
      ],
      ar: [
        "تسعير العقار قبل البيع",
        "الفحص النافي للجهالة",
        "التدقيق المالي وفق IFRS",
        "محافظ المكاتب العائلية",
      ],
    },
    requiredDocuments: {
      en: [
        "Title Deed / Oqood / Affection Plan",
        "Floor plans & built-up area schedule",
        "Tenancy contracts (Ejari / Tawtheeq) & service charge bills",
      ],
      ar: [
        "سند الملكية أو عقد البيع المبدئي (عقود) والمخطط المساحي",
        "المخططات الطابقية وجدول المساحات",
        "عقود الإيجار (إيجاري / توثيق) وفواتير رسوم الخدمات",
      ],
    },
    standards: ["DLD", "ADREC", "IFRS"],
    image: "/images/hero-residential.jpg",
  },
  {
    slug: "plant-machinery-valuation",
    wpSlug: "plant-machinery-valuation",
    order: 2,
    code: "02",
    drawerPurpose: "Plant & Machinery Valuation",
    shortLabel: {
      en: "Plant & Machinery Valuation",
      ar: "تقييم المصانع والآلات والمعدات",
    },
    title: {
      en: "Plant & Machinery Valuation",
      ar: "تقييم المصانع والآلات والمعدات",
    },
    summary: {
      en: "Technical asset appraisals for manufacturing lines, logistics fleets, MEP infrastructure, medical equipment, and industrial facilities across Dubai and Abu Dhabi for IFRS, audits, and insurance.",
      ar: "تقييمات فنية متخصصة لخطوط الإنتاج، وأساطيل النقل والخدمات اللوجستية، والأنظمة الكهروميكانيكية، والمعدات الطبية، والمنشآت الصناعية في دبي وأبوظبي لأغراض IFRS والتدقيق والتأمين.",
    },
    body: {
      en: [
        "Industrial and operating enterprises across Dubai and Abu Dhabi rely on specialized valuation engineering to capture the true economic worth of production lines, heavy machinery, and fixed plant installations.",
        "Our technical valuers verify serial registries, nameplate capacities, remaining useful life, technological obsolescence, and secondary-market benchmarks.",
      ],
      ar: [
        "تعتمد الشركات الصناعية والتشغيلية في دبي وأبوظبي على هندسة تقييم متخصصة لقياس القيمة الاقتصادية الحقيقية للآلات وخطوط الإنتاج والتجهيزات المصنعية الثابتة.",
        "يتحقق خبراؤنا الفنيون من السجلات التسلسلية والقدرات الإنتاجية والعمر الاقتصادي المتبقي والتقادم التقني ومقارنات الأسواق الثانوية.",
      ],
    },
    deliverables: {
      en: [
        "Line-by-line fixed asset & serial register verification",
        "Fair Value, Depreciated Replacement Cost (DRC) & OLV",
        "Remaining useful life & obsolescence analysis",
        "IFRS 13 / IAS 16 audit-ready valuation schedules",
      ],
      ar: [
        "حصر وتدقيق تفصيلي للأصول الثابتة والأرقام التسلسلية",
        "تحديد القيمة العادلة وتكلفة الاستبدال المستهلكة وقيمة التصفية",
        "تحليل العمر الإنتاجي المتبقي والتقادم الفني والاقتصادي",
        "جداول تقييم جاهزة للتدقيق المحاسبي وفق معياري IFRS 13 وIAS 16",
      ],
    },
    useCases: {
      en: [
        "Manufacturing & Free Zone Plants",
        "IAS 16 Revaluation & Insurance",
        "Industrial Asset Audits",
        "Fleet & Heavy Equipment Valuations",
      ],
      ar: [
        "المصانع ومرافق المناطق الحرة",
        "إعادة التقييم والتأمين (IAS 16)",
        "تدقيق الأصول الصناعية",
        "تقييم الأساطيل والمعدات الثقيلة",
      ],
    },
    requiredDocuments: {
      en: [
        "Fixed Asset Register (FAR) with acquisition dates & costs",
        "Equipment invoices, OEM specifications & serial numbers",
        "Maintenance logs & plant layout drawings",
      ],
      ar: [
        "سجل الأصول الثابتة شاملاً تواريخ وتكاليف الشراء",
        "فواتير المعدات والمواصفات الفنية والأرقام التسلسلية",
        "سجلات الصيانة ومخططات توزيع خطوط الإنتاج",
      ],
    },
    standards: ["IAS 16", "IFRS 13", "DRC / OLV"],
    image: "/images/plant-machinery.jpg",
  },
  {
    slug: "dld-adrec-advisory",
    wpSlug: "dld-adrec-advisory",
    order: 3,
    code: "03",
    drawerPurpose: "DLD & ADREC Advisory",
    shortLabel: {
      en: "DLD & ADREC Advisory",
      ar: "استشارات DLD وADREC",
    },
    title: {
      en: "DLD & ADREC Regulatory Advisory",
      ar: "استشارات دائرة الأراضي (DLD) وهيئة أبوظبي (ADREC)",
    },
    summary: {
      en: "Regulatory valuation advisory aligned with Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC) for Golden Visa property thresholds, gifting, inheritance, and feasibility reviews.",
      ar: "استشارات تقييم تنظيمية متوافقة مع دائرة الأراضي والأملاك في دبي (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC) لمتطلبات الإقامة الذهبية والهبة والميراث ودراسات الجدوى.",
    },
    body: {
      en: [
        "Navigating Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC) regulatory frameworks requires precise documentation authored by recognized valuation specialists.",
        "White Cubes advises developers, property owners, and legal counsel on Golden Visa valuation submissions, gifting and inheritance valuations, market rent benchmarking, and highest-and-best-use studies.",
      ],
      ar: [
        "يتطلب التعامل مع أطر دائرة الأراضي والأملاك في دبي (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC) تقارير دقيقة صادرة عن متخصصين معتمدين.",
        "تقدم وايت كيوبس الاستشارات للمطورين ومُلّاك العقارات والمستشارين القانونيين في طلبات تقييم الإقامة الذهبية، وتقييمات الهبة والميراث، ومؤشرات القيمة الإيجارية، ودراسات أعلى وأفضل استخدام.",
      ],
    },
    deliverables: {
      en: [
        "DLD & ADREC aligned property valuation for Golden Visa & gifting",
        "Market rent benchmarking & lease renewal advisory",
        "Inheritance, portfolio split & litigation support valuations",
        "Development feasibility & highest-and-best-use studies",
      ],
      ar: [
        "تقييم عقاري متوافق مع DLD وADREC للإقامة الذهبية والهبات",
        "تقييمات القيمة الإيجارية السوقية ومراجعة تجديد العقود",
        "تقييمات تقسيم المحافظ والميراث ودعم الدعاوى العقارية",
        "دراسات الجدوى التطويرية وأعلى وأفضل استخدام للأراضي",
      ],
    },
    useCases: {
      en: [
        "Golden Visa Property Thresholds",
        "DLD & ADREC Gifting & Inheritance",
        "Market Rent Benchmarking",
        "Highest & Best Use Studies",
      ],
      ar: [
        "متطلبات الإقامة الذهبية العقارية",
        "تقييمات الهبة ونقل الملكية",
        "تقييم القيمة الإيجارية السوقية",
        "دراسات أعلى وأفضل استخدام",
      ],
    },
    requiredDocuments: {
      en: [
        "DLD or ADREC Title Deed / Oqood certificate",
        "Emirates ID / Passport copy for regulatory submission",
        "Existing Ejari / Tawtheeq contract (if applicable)",
      ],
      ar: [
        "سند الملكية أو شهادة عقود من DLD أو ADREC",
        "صورة الهوية الإماراتية أو جواز السفر لأغراض التقديم",
        "عقد إيجاري أو توثيق الحالي (إن وجد)",
      ],
    },
    standards: ["DLD", "ADREC"],
    image: "/images/hero-commercial.jpg",
  },
];

const DEFAULT_PAGES: CmsSnapshot["pages"] = {
  about: {
    slug: "about",
    wpSlug: "about",
    title: {
      en: "About White Cubes Valuation & Advisory",
      ar: "عن وايت كيوبس للتقييم والاستشارات",
    },
    eyebrow: {
      en: "INSTITUTIONAL ADVISORY • DUBAI & ABU DHABI",
      ar: "استشارات مؤسسية • دبي وأبوظبي",
    },
    lead: {
      en: "An independent Real Estate and Plant & Machinery valuation practice in Dubai and Abu Dhabi built on empirical market intelligence and DLD / ADREC alignment.",
      ar: "مكتب تقييم واستشارات مستقل في دبي وأبوظبي متخصص في تقييم العقارات والمصانع والآلات ويرتكز على البيانات السوقية الموثّقة والتوافق مع DLD وADREC.",
    },
    sections: {
      en: [
        {
          heading: "Why Value First Before You Transact",
          paragraphs: [
            "Real estate and industrial asset decisions in Dubai and Abu Dhabi move rapidly, yet headline listing prices rarely reflect true transactional clearing levels. White Cubes bridges that gap with verified evidence before sellers list or buyers commit capital.",
            "With offices in Burjuman Business Tower (Dubai) and Al Sawari Tower (Abu Dhabi), our team brings together specialized real estate surveyors and plant & machinery valuation engineers.",
          ],
        },
        {
          heading: "Independence Without Conflict of Interest",
          paragraphs: [
            "We do not operate brokerage desks or take sales commissions. Our sole mandate is objective valuation and strategic advisory—ensuring every report stands up to scrutiny by auditors, regulatory authorities, and investment committees.",
          ],
        },
      ],
      ar: [
        {
          heading: "لماذا تبدأ بالتقييم قبل اتخاذ قرار البيع أو الشراء",
          paragraphs: [
            "تتسارع قرارات الأصول والعقارات في دبي وأبوظبي، إلا أن الأسعار المعروضة نادراً ما تعكس القيم الفعلية للصفقات المنفذة. تسد وايت كيوبس هذه الفجوة بأدلة سوقية موثقة قبل طرح العقار للبيع أو ضخ رأس المال.",
            "من خلال مكتبينا في برج برجمان للأعمال بدبي وبرج الصواري في الخالدية بأبوظبي، يضم فريقنا مقيّمين عقاريين ومهندسين متخصصين في تقييم المصانع والآلات والمعدات.",
          ],
        },
        {
          heading: "استقلالية تامة دون تعارض مصالح",
          paragraphs: [
            "نحن لا نعمل في الوساطة العقارية ولا نتقاضى عمولات بيع. تقتصر رسالتنا على التقييم الموضوعي والاستشارات الاستراتيجية، مما يضمن صمود كل تقرير أمام تدقيق مكاتب التدقيق والجهات التنظيمية ولجان الاستثمار.",
          ],
        },
      ],
    },
  },
  services: {
    slug: "services",
    wpSlug: "services",
    title: {
      en: "Real Estate & Plant Machinery Valuation Services",
      ar: "خدمات تقييم العقارات والمصانع والآلات",
    },
    eyebrow: {
      en: "CORE PRACTICES • DUBAI & ABU DHABI",
      ar: "التخصصات الأساسية • دبي وأبوظبي",
    },
    lead: {
      en: "Focused valuation coverage across residential & commercial real estate, industrial plant & machinery, and DLD / ADREC regulatory mandates in Dubai and Abu Dhabi.",
      ar: "تغطية متخصصة لتقييم العقارات السكنية والتجارية والمصانع والآلات والمعدات والاستشارات التنظيمية لدى DLD وADREC في دبي وأبوظبي.",
    },
    sections: {
      en: [
        {
          heading: "Tailored to Purpose, Jurisdiction, and Reporting Standard",
          paragraphs: [
            "Every valuation instruction begins with clear scope definition—identifying the basis of value, statutory context, inspection requirements, and reporting format required in Dubai or Abu Dhabi.",
          ],
        },
      ],
      ar: [
        {
          heading: "منهجية مصممة وفق الغرض والاختصاص ومعايير الإفصاح",
          paragraphs: [
            "يبدأ كل تكليف تقييم بتحديد دقيق لنطاق العمل، بما يشمل أساس القيمة والسياق التنظيمي ومتطلبات المعاينة وصيغة التقرير المعتمدة في دبي أو أبوظبي.",
          ],
        },
      ],
    },
  },
  accreditations: {
    slug: "accreditations",
    wpSlug: "accreditations",
    title: {
      en: "Accreditations & Regulatory Approvals",
      ar: "الاعتمادات والموافقات التنظيمية",
    },
    eyebrow: {
      en: "REGULATORY APPROVALS • DLD (DUBAI) & ADREC (ABU DHABI)",
      ar: "الاعتمادات التنظيمية • DLD (دبي) وADREC (أبوظبي)",
    },
    lead: {
      en: "White Cubes operates in alignment with Dubai Land Department (DLD) in Dubai and Abu Dhabi Real Estate Centre (ADREC) in Abu Dhabi.",
      ar: "تعمل وايت كيوبس وفق الاعتمادات والأطر التنظيمية لدائرة الأراضي والأملاك في دبي (DLD) وهيئة اعتماد تقرير أبوظبي (ADREC).",
    },
    sections: {
      en: [
        {
          heading: "Quality Assurance & Peer Review Protocol",
          paragraphs: [
            "Each valuation undergoes a two-tier technical and compliance review prior to sign-off: primary inspection and modeling by a sector specialist, followed by independent verification of comparable evidence, assumptions, and DLD / ADREC compliance.",
            "Our governance framework maintains strict client confidentiality, conflict-of-interest screening prior to engagement, and full audit trails across all supporting market evidence.",
          ],
        },
      ],
      ar: [
        {
          heading: "بروتوكول ضمان الجودة والمراجعة الفنية",
          paragraphs: [
            "يمر كل تقرير تقييم بمراجعة فنية وتنظيمية من مستويين قبل الاعتماد النهائي: المعاينة والنمذجة الأساسية بواسطة خبير القطاع، يليها تدقيق مستقل للأدلة المقارنة والافتراضات والامتثال لمتطلبات DLD وADREC.",
            "تلتزم حوكمة المكتب بالسرية التامة للعملاء، وفحص تعارض المصالح قبل قبول أي تكليف، وحفظ سجل تدقيق كامل لجميع الأدلة السوقية الداعمة.",
          ],
        },
      ],
    },
  },
  contact: {
    slug: "contact",
    wpSlug: "contact",
    title: {
      en: "Request a Valuation or Advisory Consultation",
      ar: "اطلب تقييماً أو استشارة متخصصة",
    },
    eyebrow: {
      en: "DIRECT ADVISORY DESK • DUBAI & ABU DHABI",
      ar: "مكتب الاستشارات المباشر • دبي وأبوظبي",
    },
    lead: {
      en: "Speak directly with our Dubai and Abu Dhabi valuation specialists to scope your real estate or plant & machinery valuation assignment.",
      ar: "تواصل مباشرة مع خبراء التقييم في دبي وأبوظبي لتحديد نطاق تقييم العقارات أو المصانع والآلات والمعدات.",
    },
    sections: {
      en: [
        {
          heading: "Rapid Scoping & Transparent Fee Proposals",
          paragraphs: [
            "Share your property location, asset category, and valuation purpose using the request form, or reach our Dubai and Abu Dhabi offices directly via phone or WhatsApp.",
          ],
        },
      ],
      ar: [
        {
          heading: "تحديد سريع لنطاق العمل وعروض أتعاب واضحة",
          paragraphs: [
            "شاركنا موقع الأصل وفئته والغرض من التقييم عبر النموذج المرفق، أو تواصل مع مكتبينا في دبي وأبوظبي مباشرة عبر الهاتف أو واتساب.",
          ],
        },
      ],
    },
  },
};

const CORE_PAGE_FIELDS = /* GraphQL */ `
  id
  databaseId
  slug
  uri
  title
  content
  modified
  status
  featuredImage {
    node {
      sourceUrl
      altText
    }
  }
  parent {
    node {
      slug
    }
  }
  wcHeroEyebrowEn
  wcHeroEyebrowAr
  wcHeroTitleEn
  wcHeroTitleAr
  wcHeroSubtitleEn
  wcHeroSubtitleAr
  wcPillarsEn
  wcPillarsAr
  wcPhoneDisplay
  wcWhatsappNumber
  wcEmailAddress
  wcOfficeAddressEn
  wcOfficeAddressAr
  wcServiceSummaryEn
  wcServiceSummaryAr
  wcServiceOrder
`;

const EXTENDED_PAGE_FIELDS = /* GraphQL */ `
  ${CORE_PAGE_FIELDS}
  wcBodyAr
  wcAbuDhabiAddressEn
  wcAbuDhabiAddressAr
  wcHeroSlidesEn
  wcHeroSlidesAr
  wcPillarsHeadingEn
  wcPillarsHeadingAr
  wcServiceShortLabelEn
  wcServiceShortLabelAr
  wcServiceDeliverablesEn
  wcServiceDeliverablesAr
  wcServiceUseCasesEn
  wcServiceUseCasesAr
  wcServiceDocsEn
  wcServiceDocsAr
  wcServiceStandards
  wcServiceDrawerPurpose
  wcAccreditationsEn
  wcAccreditationsAr
  wcFooterCtaEyebrowEn
  wcFooterCtaEyebrowAr
  wcFooterCtaTitleEn
  wcFooterCtaTitleAr
  wcFooterSummaryEn
  wcFooterSummaryAr
`;

const WP_PAGES_QUERY_CORE = /* GraphQL */ `
  query WhiteCubesPagesCore {
    pages(first: 100, where: { status: PUBLISH }) {
      nodes {
        ${CORE_PAGE_FIELDS}
      }
    }
  }
`;

const WP_PAGES_QUERY_FULL = /* GraphQL */ `
  query WhiteCubesPagesFull {
    pages(first: 100, where: { status: PUBLISH }) {
      nodes {
        ${EXTENDED_PAGE_FIELDS}
      }
    }
  }
`;

function parseLines(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parsePillars(
  raw: string | string[] | null | undefined,
  fallback: PillarItem[]
): PillarItem[] {
  if (!raw) return fallback;

  let entries: string[] = [];
  if (Array.isArray(raw)) {
    entries = raw.map((item) => String(item).trim()).filter(Boolean);
  } else if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return fallback;

    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        if (Array.isArray(parsed)) {
          return parsed
            .slice(0, 4)
            .map((entry, idx) => {
              if (typeof entry === "string") {
                const parts = entry.split("::").map((s) => s.trim());
                return {
                  badge:
                    parts.length >= 3 ? parts[0] : fallback[idx]?.badge || "",
                  title:
                    parts.length >= 3
                      ? parts[1]
                      : parts[0] || fallback[idx]?.title || "",
                  description:
                    parts.length >= 3
                      ? parts[2]
                      : parts[1] || fallback[idx]?.description || "",
                };
              }
              if (entry && typeof entry === "object") {
                const obj = entry as {
                  badge?: string;
                  title?: string;
                  description?: string;
                };
                return {
                  badge: obj.badge || fallback[idx]?.badge || "",
                  title: obj.title || fallback[idx]?.title || "",
                  description:
                    obj.description || fallback[idx]?.description || "",
                };
              }
              return fallback[idx] || { title: "", description: "" };
            })
            .filter((item) => item.title);
        }
      } catch {
        // Fall through to line/delimiter parsing
      }
    }

    entries = trimmed
      .split(/\r?\n|(?<!\|)\|(?!\|)/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  if (entries.length === 0) return fallback;

  return entries.slice(0, 4).map((line, idx) => {
    const parts = line.split("::").map((s) => s.trim());
    if (parts.length >= 3) {
      return {
        badge: parts[0] || fallback[idx]?.badge || "",
        title: parts[1] || fallback[idx]?.title || "",
        description: parts[2] || fallback[idx]?.description || "",
      };
    }
    return {
      badge: fallback[idx]?.badge || "",
      title: parts[0] || fallback[idx]?.title || "",
      description: parts[1] || fallback[idx]?.description || "",
    };
  });
}

function parseHeroSlides(
  rawEn: string | null | undefined,
  rawAr: string | null | undefined,
  fallback: HeroSlideItem[]
): HeroSlideItem[] {
  const linesEn = parseLines(rawEn);
  const linesAr = parseLines(rawAr);
  if (linesEn.length === 0 && linesAr.length === 0) {
    return fallback;
  }

  const count = Math.max(linesEn.length, linesAr.length, fallback.length);
  const slides: HeroSlideItem[] = [];

  for (let i = 0; i < count; i++) {
    const base = fallback[i] || fallback[0];
    const enParts = (linesEn[i] || "").split("::").map((s) => s.trim());
    const arParts = (linesAr[i] || "").split("::").map((s) => s.trim());

    slides.push({
      image: enParts[4] || arParts[4] || base.image,
      tag: {
        en: enParts[0] || base.tag.en,
        ar: arParts[0] || base.tag.ar,
      },
      title: {
        en: enParts[1] || base.title.en,
        ar: arParts[1] || base.title.ar,
      },
      subtitle: {
        en: enParts[2] || base.subtitle.en,
        ar: arParts[2] || base.subtitle.ar,
      },
      hrefSlug: enParts[3] || arParts[3] || base.hrefSlug,
    });
  }

  return slides;
}

function parseAccreditations(
  rawEn: string | null | undefined,
  rawAr: string | null | undefined,
  fallback: AccreditationItem[]
): AccreditationItem[] {
  const linesEn = parseLines(rawEn);
  const linesAr = parseLines(rawAr);
  if (linesEn.length === 0 && linesAr.length === 0) {
    return fallback;
  }

  const count = Math.max(linesEn.length, linesAr.length);
  const items: AccreditationItem[] = [];

  for (let i = 0; i < count; i++) {
    const base = fallback[i] || fallback[0];
    const enParts = (linesEn[i] || "").split("::").map((s) => s.trim());
    const arParts = (linesAr[i] || "").split("::").map((s) => s.trim());
    const code = enParts[0] || arParts[0] || base.code;

    items.push({
      code,
      title: {
        en: enParts[1] || base.title.en,
        ar: arParts[1] || base.title.ar,
      },
      detail: {
        en: enParts[2] || base.detail.en,
        ar: arParts[2] || base.detail.ar,
      },
    });
  }

  return items;
}

function stripHtmlParagraphs(html: string | null | undefined): string[] {
  if (!html) return [];
  const cleaned = html
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;/gi, "’")
    .replace(/&ldquo;|&rdquo;/gi, '"');

  return cleaned
    .split(/\n+/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 0);
}

function normalizeWhatsappDigits(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

const NON_SERVICE_SLUGS = new Set([
  "home",
  "front-page",
  "homepage",
  "about",
  "about-us",
  "services",
  "our-services",
  "accreditations",
  "standards",
  "governance",
  "contact",
  "contact-us",
  "business-intangible-asset-valuation",
  "business-valuation",
  "bank-mortgage-valuations",
  "bank-valuation",
]);

function mergeCmsSnapshot(wpNodes: WpPageNode[]): CmsSnapshot {
  const bySlug = new Map<string, WpPageNode>();
  for (const node of wpNodes) {
    if (node.slug) {
      bySlug.set(node.slug.toLowerCase(), node);
    }
  }

  const homeNode =
    bySlug.get("home") ||
    bySlug.get("front-page") ||
    bySlug.get("homepage") ||
    wpNodes.find((n) => n.uri === "/" || n.uri === "/home/") ||
    wpNodes.find(
      (n) =>
        n.wcHeroTitleEn ||
        n.wcHeroTitleAr ||
        n.wcHeroEyebrowEn ||
        n.wcHeroEyebrowAr
    );

  const contactNode = bySlug.get("contact") || bySlug.get("contact-us");
  const settingsNode = homeNode || contactNode || wpNodes[0];

  const findSetting = (
    pick: (n: WpPageNode) => string | null | undefined
  ): string | undefined => {
    if (homeNode && pick(homeNode)?.trim()) return pick(homeNode)?.trim();
    if (contactNode && pick(contactNode)?.trim())
      return pick(contactNode)?.trim();
    for (const node of wpNodes) {
      const val = pick(node)?.trim();
      if (val) return val;
    }
    return undefined;
  };

  const phoneDisplay =
    findSetting((n) => n.wcPhoneDisplay) || DEFAULT_SETTINGS.phoneDisplay;
  const rawWhatsapp =
    findSetting((n) => n.wcWhatsappNumber) || DEFAULT_SETTINGS.whatsappNumber;
  const whatsappNumber =
    normalizeWhatsappDigits(rawWhatsapp) || DEFAULT_SETTINGS.whatsappNumber;
  const emailAddress =
    findSetting((n) => n.wcEmailAddress) || DEFAULT_SETTINGS.emailAddress;

  const settings: SiteSettings = {
    phoneDisplay,
    phoneHref: `tel:+${normalizeWhatsappDigits(phoneDisplay) || "971542992261"}`,
    whatsappNumber,
    whatsappHref: `https://wa.me/${whatsappNumber}`,
    emailAddress,
    emailHref: `mailto:${emailAddress}`,
    officeAddress: {
      en:
        findSetting((n) => n.wcOfficeAddressEn) ||
        DEFAULT_SETTINGS.officeAddress.en,
      ar:
        findSetting((n) => n.wcOfficeAddressAr) ||
        DEFAULT_SETTINGS.officeAddress.ar,
    },
    abuDhabiOfficeAddress: {
      en:
        findSetting((n) => n.wcAbuDhabiAddressEn) ||
        DEFAULT_SETTINGS.abuDhabiOfficeAddress.en,
      ar:
        findSetting((n) => n.wcAbuDhabiAddressAr) ||
        DEFAULT_SETTINGS.abuDhabiOfficeAddress.ar,
    },
    footerCtaEyebrow: {
      en:
        findSetting((n) => n.wcFooterCtaEyebrowEn) ||
        DEFAULT_SETTINGS.footerCtaEyebrow.en,
      ar:
        findSetting((n) => n.wcFooterCtaEyebrowAr) ||
        DEFAULT_SETTINGS.footerCtaEyebrow.ar,
    },
    footerCtaTitle: {
      en:
        findSetting((n) => n.wcFooterCtaTitleEn) ||
        DEFAULT_SETTINGS.footerCtaTitle.en,
      ar:
        findSetting((n) => n.wcFooterCtaTitleAr) ||
        DEFAULT_SETTINGS.footerCtaTitle.ar,
    },
    footerSummary: {
      en:
        findSetting((n) => n.wcFooterSummaryEn) ||
        DEFAULT_SETTINGS.footerSummary.en,
      ar:
        findSetting((n) => n.wcFooterSummaryAr) ||
        DEFAULT_SETTINGS.footerSummary.ar,
    },
  };

  const pillarsHeadingPartsEn = (homeNode?.wcPillarsHeadingEn || "")
    .split("::")
    .map((s) => s.trim());
  const pillarsHeadingPartsAr = (homeNode?.wcPillarsHeadingAr || "")
    .split("::")
    .map((s) => s.trim());

  const home: HomeContent = {
    heroEyebrow: {
      en: homeNode?.wcHeroEyebrowEn?.trim() || DEFAULT_HOME.heroEyebrow.en,
      ar: homeNode?.wcHeroEyebrowAr?.trim() || DEFAULT_HOME.heroEyebrow.ar,
    },
    heroTitle: {
      en: homeNode?.wcHeroTitleEn?.trim() || DEFAULT_HOME.heroTitle.en,
      ar: homeNode?.wcHeroTitleAr?.trim() || DEFAULT_HOME.heroTitle.ar,
    },
    heroSubtitle: {
      en: homeNode?.wcHeroSubtitleEn?.trim() || DEFAULT_HOME.heroSubtitle.en,
      ar: homeNode?.wcHeroSubtitleAr?.trim() || DEFAULT_HOME.heroSubtitle.ar,
    },
    pillarsEyebrow: {
      en:
        (pillarsHeadingPartsEn.length > 1 ? pillarsHeadingPartsEn[0] : "") ||
        DEFAULT_HOME.pillarsEyebrow.en,
      ar:
        (pillarsHeadingPartsAr.length > 1 ? pillarsHeadingPartsAr[0] : "") ||
        DEFAULT_HOME.pillarsEyebrow.ar,
    },
    pillarsHeading: {
      en:
        (pillarsHeadingPartsEn.length > 1
          ? pillarsHeadingPartsEn[1]
          : pillarsHeadingPartsEn[0]) || DEFAULT_HOME.pillarsHeading.en,
      ar:
        (pillarsHeadingPartsAr.length > 1
          ? pillarsHeadingPartsAr[1]
          : pillarsHeadingPartsAr[0]) || DEFAULT_HOME.pillarsHeading.ar,
    },
    pillars: {
      en: parsePillars(homeNode?.wcPillarsEn, DEFAULT_HOME.pillars.en),
      ar: parsePillars(homeNode?.wcPillarsAr, DEFAULT_HOME.pillars.ar),
    },
    slides: parseHeroSlides(
      homeNode?.wcHeroSlidesEn,
      homeNode?.wcHeroSlidesAr,
      DEFAULT_SLIDES
    ),
  };

  const mergeServiceNode = (
    baseService: ServiceItem,
    matched: WpPageNode
  ): ServiceItem => {
    const wpParagraphsEn = stripHtmlParagraphs(matched.content);
    const wpParagraphsAr = parseLines(matched.wcBodyAr);
    const deliverablesEn = parseLines(matched.wcServiceDeliverablesEn);
    const deliverablesAr = parseLines(matched.wcServiceDeliverablesAr);
    const useCasesEn = parseLines(matched.wcServiceUseCasesEn);
    const useCasesAr = parseLines(matched.wcServiceUseCasesAr);
    const docsEn = parseLines(matched.wcServiceDocsEn);
    const docsAr = parseLines(matched.wcServiceDocsAr);
    const standards = (matched.wcServiceStandards || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      ...baseService,
      order:
        typeof matched.wcServiceOrder === "number" && matched.wcServiceOrder > 0
          ? matched.wcServiceOrder
          : baseService.order,
      drawerPurpose:
        matched.wcServiceDrawerPurpose?.trim() || baseService.drawerPurpose,
      shortLabel: {
        en:
          matched.wcServiceShortLabelEn?.trim() ||
          matched.wcHeroTitleEn?.trim() ||
          matched.title ||
          baseService.shortLabel.en,
        ar:
          matched.wcServiceShortLabelAr?.trim() ||
          matched.wcHeroTitleAr?.trim() ||
          baseService.shortLabel.ar,
      },
      title: {
        en: matched.wcHeroTitleEn?.trim() || matched.title || baseService.title.en,
        ar: matched.wcHeroTitleAr?.trim() || baseService.title.ar,
      },
      summary: {
        en:
          matched.wcServiceSummaryEn?.trim() ||
          matched.wcHeroSubtitleEn?.trim() ||
          baseService.summary.en,
        ar:
          matched.wcServiceSummaryAr?.trim() ||
          matched.wcHeroSubtitleAr?.trim() ||
          baseService.summary.ar,
      },
      body: {
        en: wpParagraphsEn.length > 0 ? wpParagraphsEn : baseService.body.en,
        ar: wpParagraphsAr.length > 0 ? wpParagraphsAr : baseService.body.ar,
      },
      deliverables: {
        en:
          deliverablesEn.length > 0 ? deliverablesEn : baseService.deliverables.en,
        ar:
          deliverablesAr.length > 0 ? deliverablesAr : baseService.deliverables.ar,
      },
      useCases: {
        en: useCasesEn.length > 0 ? useCasesEn : baseService.useCases.en,
        ar: useCasesAr.length > 0 ? useCasesAr : baseService.useCases.ar,
      },
      requiredDocuments: {
        en: docsEn.length > 0 ? docsEn : baseService.requiredDocuments.en,
        ar: docsAr.length > 0 ? docsAr : baseService.requiredDocuments.ar,
      },
      standards: standards.length > 0 ? standards : baseService.standards,
      image:
        matched.featuredImage?.node?.sourceUrl?.trim() || baseService.image,
      modified: matched.modified || undefined,
    };
  };

  const services: ServiceItem[] = DEFAULT_SERVICES.map((baseService) => {
    const matched =
      bySlug.get(baseService.slug) ||
      (baseService.wpSlug ? bySlug.get(baseService.wpSlug) : undefined);

    return matched ? mergeServiceNode(baseService, matched) : baseService;
  });

  for (const node of wpNodes) {
    const slugLower = node.slug?.toLowerCase();
    if (!slugLower || NON_SERVICE_SLUGS.has(slugLower)) continue;

    const parentSlug = node.parent?.node?.slug?.toLowerCase();
    const isServiceChild =
      parentSlug === "services" ||
      (typeof node.wcServiceOrder === "number" && node.wcServiceOrder > 0);
    const alreadyMapped = services.some(
      (s) => s.slug === slugLower || s.wpSlug === slugLower
    );

    if (isServiceChild && !alreadyMapped) {
      const orderNum = node.wcServiceOrder ?? services.length + 1;
      const baseTemplate: ServiceItem = {
        ...DEFAULT_SERVICES[0],
        slug: slugLower,
        wpSlug: slugLower,
        order: orderNum,
        code: String(orderNum).padStart(2, "0"),
        shortLabel: {
          en: node.title || slugLower,
          ar: node.wcHeroTitleAr?.trim() || node.title || slugLower,
        },
        title: {
          en: node.title || slugLower,
          ar: node.wcHeroTitleAr?.trim() || node.title || slugLower,
        },
        image: "/images/hero-commercial.jpg",
      };
      services.push(mergeServiceNode(baseTemplate, node));
    }
  }

  services.sort((a, b) => a.order - b.order);

  const mergeStaticPage = (
    key: keyof CmsSnapshot["pages"],
    aliases: string[]
  ): PageContent => {
    const base = DEFAULT_PAGES[key];
    const node = aliases.map((alias) => bySlug.get(alias)).find(Boolean);
    if (!node) return base;

    const wpParagraphsEn = stripHtmlParagraphs(node.content);
    const wpParagraphsAr = parseLines(node.wcBodyAr);

    return {
      ...base,
      wpSlug: node.slug,
      eyebrow: {
        en: node.wcHeroEyebrowEn?.trim() || base.eyebrow.en,
        ar: node.wcHeroEyebrowAr?.trim() || base.eyebrow.ar,
      },
      title: {
        en: node.wcHeroTitleEn?.trim() || node.title || base.title.en,
        ar: node.wcHeroTitleAr?.trim() || base.title.ar,
      },
      lead: {
        en: node.wcHeroSubtitleEn?.trim() || base.lead.en,
        ar: node.wcHeroSubtitleAr?.trim() || base.lead.ar,
      },
      sections: {
        en:
          wpParagraphsEn.length > 0
            ? [{ heading: node.title || base.title.en, paragraphs: wpParagraphsEn }]
            : base.sections.en,
        ar:
          wpParagraphsAr.length > 0
            ? [
                {
                  heading:
                    node.wcHeroTitleAr?.trim() ||
                    base.sections.ar[0]?.heading ||
                    base.title.ar,
                  paragraphs: wpParagraphsAr,
                },
              ]
            : base.sections.ar,
      },
      rawHtml: node.content,
      modified: node.modified || undefined,
    };
  };

  const accreditationsNode =
    bySlug.get("accreditations") ||
    bySlug.get("standards") ||
    bySlug.get("governance");

  const accreditations = parseAccreditations(
    accreditationsNode?.wcAccreditationsEn,
    accreditationsNode?.wcAccreditationsAr,
    DEFAULT_ACCREDITATIONS
  );

  void settingsNode;

  return {
    source: wpNodes.length > 0 ? "wordpress" : "fallback",
    settings,
    home,
    services,
    accreditations,
    pages: {
      about: mergeStaticPage("about", ["about", "about-us"]),
      services: mergeStaticPage("services", ["services", "our-services"]),
      accreditations: mergeStaticPage("accreditations", [
        "accreditations",
        "standards",
        "governance",
      ]),
      contact: mergeStaticPage("contact", ["contact", "contact-us"]),
    },
    publishedSlugs: wpNodes.map((n) => n.slug).filter(Boolean),
  };
}

async function executeGraphqlQuery(query: string): Promise<{
  nodes: WpPageNode[] | null;
  hasFieldError: boolean;
}> {
  try {
    const response = await fetch(WORDPRESS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query }),
      next: {
        revalidate: 300,
        tags: ["cms", "cms-pages"],
      },
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      return { nodes: null, hasFieldError: false };
    }

    const payload = (await response.json()) as {
      data?: { pages?: { nodes?: WpPageNode[] | null } | null } | null;
      errors?: Array<{ message: string }>;
    };

    const hasFieldError = Boolean(
      payload.errors?.some((err) =>
        err.message?.includes("Cannot query field")
      )
    );

    if (!payload.data?.pages?.nodes) {
      return { nodes: null, hasFieldError };
    }

    return {
      nodes: payload.data.pages.nodes.filter(Boolean),
      hasFieldError,
    };
  } catch {
    return { nodes: null, hasFieldError: false };
  }
}

async function fetchWordPressPages(): Promise<WpPageNode[]> {
  const fullResult = await executeGraphqlQuery(WP_PAGES_QUERY_FULL);
  if (fullResult.nodes) {
    return fullResult.nodes;
  }

  if (fullResult.hasFieldError) {
    const coreResult = await executeGraphqlQuery(WP_PAGES_QUERY_CORE);
    if (coreResult.nodes) {
      return coreResult.nodes;
    }
  }

  return [];
}

export const getCmsSnapshot = cache(async (): Promise<CmsSnapshot> => {
  const wpNodes = await fetchWordPressPages();
  return mergeCmsSnapshot(wpNodes);
});

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | undefined> {
  const snapshot = await getCmsSnapshot();
  return snapshot.services.find((s) => s.slug === slug);
}

export async function getAllServiceSlugs(): Promise<string[]> {
  const snapshot = await getCmsSnapshot();
  return snapshot.services.map((s) => s.slug);
}
