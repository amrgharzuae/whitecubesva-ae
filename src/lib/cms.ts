import { unstable_cache } from "next/cache";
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
    en: "Business Bay, Dubai, United Arab Emirates — Serving Dubai, Abu Dhabi, Sharjah & Northern Emirates",
    ar: "الخليج التجاري، دبي، الإمارات العربية المتحدة — نخدم دبي وأبوظبي والشارقة والإمارات الشمالية",
  },
  footerCtaEyebrow: {
    en: "DIRECT UAE VALUATION DESK",
    ar: "استشارة تقييم مباشرة • الإمارات",
  },
  footerCtaTitle: {
    en: "Ready to establish certified value before you transact?",
    ar: "هل تحتاج لتقييم معتمد قبل البيع أو التمويل؟",
  },
  footerSummary: {
    en: "Independent RICS & IVSC aligned property, banking, machinery, and corporate valuation studio serving all seven UAE Emirates.",
    ar: "مكتب تقييم واستشارات مستقل معتمد وفق معايير RICS والبنوك في دولة الإمارات العربية المتحدة.",
  },
};

const DEFAULT_SLIDES: HeroSlideItem[] = [
  {
    image: "/images/hero-residential.jpg",
    tag: {
      en: "Residential & Luxury Villas",
      ar: "العقارات السكنية والفلل الفاخرة",
    },
    title: {
      en: "Independent Market Value Before You List or Acquire",
      ar: "تحديد القيمة السوقية العادلة قبل البيع أو الاستحواذ",
    },
    subtitle: {
      en: "Verified DLD & ADM comparable transaction analysis for penthouses, villas, and residential portfolios.",
      ar: "تحليل صفقات موثقة من دائرة الأراضي والأملاك للشقق الفاخرة والفلل والمحافظ السكنية.",
    },
    hrefSlug: "residential-commercial-real-estate-valuation",
  },
  {
    image: "/images/hero-commercial.jpg",
    tag: {
      en: "Commercial & Bank Collateral",
      ar: "العقارات التجارية والتمويل البنكي",
    },
    title: {
      en: "Credit-Grade RICS Appraisals Approved by UAE Banks",
      ar: "تقارير RICS معتمدة لدى البنوك ومؤسسات التمويل الإماراتية",
    },
    subtitle: {
      en: "Red Book and IVS compliant valuations for office towers, retail hubs, and mortgage underwriting.",
      ar: "تقييمات متوافقة مع الكتاب الأحمر وIVS للأبراج المكتبية ومراكز التجزئة والتمويل العقاري.",
    },
    hrefSlug: "bank-mortgage-valuations",
  },
  {
    image: "/images/hero-industrial.jpg",
    tag: {
      en: "Plant, Machinery & Industrial",
      ar: "المصانع والآلات والأصول الصناعية",
    },
    title: {
      en: "Technical Asset & IFRS Valuations Across 7 Emirates",
      ar: "تقييم فني للمصانع والمعدات وفق معايير IFRS عبر الإمارات",
    },
    subtitle: {
      en: "Line-by-line fixed asset audits, depreciated replacement cost, and industrial facility appraisals.",
      ar: "تدقيق تفصيلي للأصول الثابتة وحساب تكلفة الاستبدال وتقييم المنشآت الصناعية.",
    },
    hrefSlug: "plant-machinery-valuation",
  },
];

const DEFAULT_HOME: HomeContent = {
  heroEyebrow: {
    en: "RICS Regulated • Bank-Approved UAE Valuation Advisory",
    ar: "معتمد وفق RICS • استشارات تقييم مقبولة لدى البنوك في الإمارات",
  },
  heroTitle: {
    en: "Before You Sell, Value First.",
    ar: "قبل أن تبيع، قيّم أولاً.",
  },
  heroSubtitle: {
    en: "Independent RICS-regulated and UAE bank-approved valuation & advisory reports for property sellers, buyers, financial institutions, and corporate asset portfolios.",
    ar: "تقارير تقييم واستشارات مستقلة معتمدة وفق معايير RICS والبنوك الإماراتية لمُلّاك العقارات والبائعين والمشترين والمؤسسات المالية ومحافظ الأصول المؤسسية.",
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
          "Every valuation is anchored in verified Dubai Land Department (DLD) and Abu Dhabi transaction comparables—separating true clearing prices from speculative listing asks.",
      },
      {
        badge: "Institutional Standard",
        title: "Bank-Approved RICS Reports",
        description:
          "Red Book and IVS compliant appraisal reports accepted by UAE retail mortgages, corporate credit committees, and financial auditors.",
      },
      {
        badge: "Zero Brokerage Conflict",
        title: "Independent Seller & Buyer Advisory",
        description:
          "We operate exclusively as valuation and advisory specialists—never taking brokerage commissions—protecting your position before negotiation.",
      },
      {
        badge: "UAE-Wide Coverage",
        title: "Fast Turnaround Across All 7 Emirates",
        description:
          "Streamlined site inspections and disciplined reporting timelines spanning Dubai, Abu Dhabi, Sharjah, and the Northern Emirates.",
      },
    ],
    ar: [
      {
        badge: "ذكاء السوق",
        title: "معلومات سوقية مبنية على البيانات الفعلية",
        description:
          "نستند إلى بيانات الصفقات المسجلة لدى دائرة الأراضي والأملاك والجهات الرسمية لتحليل السيولة الفعلية والأسعار الحقيقية بعيداً عن الأسعار المعلنة.",
      },
      {
        badge: "معايير مؤسسية",
        title: "تقارير RICS معتمدة لدى البنوك",
        description:
          "تقارير متوافقة مع الكتاب الأحمر (Red Book) ومعايير التقييم الدولية ومقبولة لدى لجان الائتمان في البنوك التجارية والإسلامية.",
      },
      {
        badge: "استقلالية تامة",
        title: "استشارات مستقلة للبائع والمشتري",
        description:
          "نحن لا نعمل في الوساطة العقارية ولا نتقاضى عمولات بيع؛ مما يضمن لك رأياً مهنياً محايداً يحمي قرارك الاستثماري.",
      },
      {
        badge: "تغطية إماراتية شاملة",
        title: "إنجاز سريع عبر جميع الإمارات السبع",
        description:
          "معاينة ميدانية سريعة وتسليم منضبط للتقارير في دبي وأبوظبي والشارقة والإمارات الشمالية للعقارات والمصانع والأعمال.",
      },
    ],
  },
  slides: DEFAULT_SLIDES,
};

const DEFAULT_ACCREDITATIONS: AccreditationItem[] = [
  {
    code: "RICS",
    title: {
      en: "RICS Valuation — Global Standards (Red Book)",
      ar: "معايير التقييم العالمية للمعهد الملكي للمساحين القانونيين (RICS)",
    },
    detail: {
      en: "Every real estate and asset valuation adheres to RICS Red Book mandatory ethics, conflict-of-interest checks, basis of value definitions, and peer-review sign-off protocols.",
      ar: "يلتزم كل تقييم عقاري وأصولي بأخلاقيات الكتاب الأحمر (Red Book) وفحص تعارض المصالح وتحديد أساس القيمة وبروتوكولات المراجعة الفنية المعتمدة.",
    },
  },
  {
    code: "DLD",
    title: {
      en: "Dubai Land Department (DLD) Benchmarks",
      ar: "مؤشرات ومعايير دائرة الأراضي والأملاك في دبي (DLD)",
    },
    detail: {
      en: "Valuations are calibrated using verified Dubai transaction registries, master-community title records, and DLD Golden Visa & regulatory valuation thresholds.",
      ar: "تستند التقييمات إلى سجلات الصفقات الموثقة في دبي وسندات الملكية المعتمدة ومتطلبات التقييم التنظيمية بما في ذلك الإقامة الذهبية.",
    },
  },
  {
    code: "RERA",
    title: {
      en: "Real Estate Regulatory Agency (RERA)",
      ar: "مؤسسة التنظيم العقاري (RERA)",
    },
    detail: {
      en: "Rental index benchmarking, escrow project monitoring alignment, and jointly owned property (JOP) valuation compliance across regulated Dubai developments.",
      ar: "تطبيق مؤشرات الإيجار المعتمدة ومواءمة متطلبات حسابات الضمان والملكية المشتركة عبر المشاريع العقارية المنظمة في دبي.",
    },
  },
  {
    code: "IVSC",
    title: {
      en: "International Valuation Standards (IVS)",
      ar: "معايير التقييم الدولية (IVSC)",
    },
    detail: {
      en: "Full compliance with IVS 100–500 across real property, plant & equipment (IVS 300), and business & intangible asset engagements (IVS 200 / 210) for IFRS 13 and IAS 36.",
      ar: "امتثال كامل لمعايير التقييم الدولية عبر العقارات والمصانع والمعدات والأعمال والأصول غير الملموسة لأغراض المعايير المحاسبية الدولية IFRS.",
    },
  },
];

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    slug: "residential-commercial-real-estate-valuation",
    wpSlug: "residential-commercial-real-estate-valuation",
    order: 1,
    code: "01",
    drawerPurpose: "RICS Commercial & Residential Valuation",
    shortLabel: {
      en: "Real Estate Valuation",
      ar: "تقييم العقارات",
    },
    title: {
      en: "Residential & Commercial Real Estate Valuation",
      ar: "تقييم العقارات السكنية والتجارية",
    },
    summary: {
      en: "Independent market value and market rent appraisals for villas, apartments, office towers, retail hubs, hospitality assets, and mixed-use developments across the UAE.",
      ar: "تقييمات مستقلة للقيمة السوقية والقيمة الإيجارية للفلل والشقق والأبراج المكتبية ومراكز التجزئة والأصول الفندقية والمشاريع متعددة الاستخدامات في الإمارات.",
    },
    body: {
      en: [
        "Whether establishing an asking price before listing an asset, structuring a family-office acquisition, or supporting IFRS financial reporting, our real estate valuations deliver defensible market clarity.",
        "Every assignment combines physical site inspection, title and Oqood/Ejari document verification, comparable transaction analysis, and discounted cash-flow (DCF) modeling tailored to the micro-location.",
      ],
      ar: [
        "سواء كنت تحدد السعر العادل قبل طرح العقار للبيع، أو تهيكل صفقة استحواذ لمكتب عائلي، أو تعد تقارير مالية وفق معايير IFRS، توفر تقييماتنا العقارية رؤية سوقية دقيقة وموثوقة.",
        "يجمع كل تكليف بين المعاينة الميدانية والتحقق من سندات الملكية وعقود الإيجار، وتحليل الصفقات المماثلة، ونمذجة التدفقات النقدية المخصومة بما يتناسب مع خصائص الموقع.",
      ],
    },
    deliverables: {
      en: [
        "RICS Red Book & IVS compliant valuation report",
        "Physical inspection with photographic & area audit",
        "Comparable transaction & rental evidence schedule",
        "Income capitalization / DCF & residual land sensitivity",
      ],
      ar: [
        "تقرير تقييم متوافق مع معايير RICS والكتاب الأحمر وIVS",
        "معاينة ميدانية وتوثيق فوتوغرافي وتدقيق للمساحات",
        "جدول مقارنة الصفقات والأدلة الإيجارية الفعلية",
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
    standards: ["RICS Red Book", "IVSC", "DLD / RERA"],
    image: "/images/hero-residential.jpg",
  },
  {
    slug: "bank-mortgage-valuations",
    wpSlug: "bank-mortgage-valuations",
    order: 2,
    code: "02",
    drawerPurpose: "Bank Financing / Mortgage",
    shortLabel: {
      en: "Bank & Mortgage Appraisals",
      ar: "تقييمات البنوك والتمويل",
    },
    title: {
      en: "Bank & Mortgage Valuations",
      ar: "تقييمات البنوك والتمويل العقاري",
    },
    summary: {
      en: "Rapid, credit-grade collateral appraisals structured for UAE retail mortgages, corporate syndicated facilities, Islamic Murabaha/Ijara structuring, and loan-to-value reviews.",
      ar: "تقييمات ضمانات سريعة ومعتمدة للتمويل السكني للأفراد، والتسهيلات البنكية للشركات، وهيكلة التمويل الإسلامي (المرابحة والإجارة)، ومراجعات نسبة التمويل إلى القيمة.",
    },
    body: {
      en: [
        "White Cubes serves as an approved valuation partner for financial institutions requiring objective collateral risk assessment across residential, commercial, industrial, and development portfolios.",
        "Our turnaround protocols balance institutional speed with rigorous compliance checks—verifying marketability, forced-sale indicators, lease covenants, and asset liquidity.",
      ],
      ar: [
        "تعمل وايت كيوبس كشريك تقييم معتمد للمؤسسات المالية التي تتطلب تقييماً موضوعياً لمخاطر الضمانات عبر المحافظ السكنية والتجارية والصناعية والتطويرية.",
        "توازن إجراءاتنا بين سرعة الإنجاز المؤسسي والتدقيق التنظيمي الصارم، بما يشمل قابلية التسويق، ومؤشرات البيع القسري، وشروط الإيجار، وسيولة الأصل.",
      ],
    },
    deliverables: {
      en: [
        "Bank-panel formatted collateral valuation certificate",
        "Market Value & Forced Sale Value (FSV) benchmarks",
        "Reinstatement cost assessment for insurance coverage",
        "Marketability, liquidity & tenant concentration review",
      ],
      ar: [
        "شهادة تقييم ضمانات بصيغة معتمدة لدى البنوك",
        "تحديد القيمة السوقية وقيمة البيع القسري المرجعية",
        "تقدير تكلفة إعادة البناء لأغراض التأمين",
        "مراجعة قابلية التسويق والسيولة وتركّز المستأجرين",
      ],
    },
    useCases: {
      en: [
        "Retail Home Mortgages",
        "Refinancing & Equity Release",
        "Corporate Credit Facilities",
        "Islamic Ijara / Murabaha",
      ],
      ar: [
        "التمويل العقاري للأفراد",
        "إعادة التمويل وفك الرهن",
        "التسهيلات الائتمانية للشركات",
        "هيكلة الإجارة والمرابحة",
      ],
    },
    requiredDocuments: {
      en: [
        "Bank valuation instruction or offer letter reference",
        "Title Deed / SPA & site plan",
        "Lease agreements or construction cost schedule (if under development)",
      ],
      ar: [
        "خطاب تكليف البنك أو مرجع طلب التمويل",
        "سند الملكية أو اتفاقية البيع والمخطط الهندسي",
        "عقود الإيجار أو جدول تكاليف الإنشاء للمشاريع قيد التطوير",
      ],
    },
    standards: ["UAE Central Bank", "RICS", "IVS"],
    image: "/images/hero-commercial.jpg",
  },
  {
    slug: "plant-machinery-valuation",
    wpSlug: "plant-machinery-valuation",
    order: 3,
    code: "03",
    drawerPurpose: "Plant, Machinery & Business Valuation",
    shortLabel: {
      en: "Plant & Machinery Valuation",
      ar: "تقييم المصانع والآلات",
    },
    title: {
      en: "Plant & Machinery Valuation",
      ar: "تقييم المصانع والآلات والمعدات",
    },
    summary: {
      en: "Technical asset appraisals for manufacturing lines, logistics fleets, MEP infrastructure, medical equipment, and industrial facilities for IFRS, M&A, and lending.",
      ar: "تقييمات فنية متخصصة لخطوط الإنتاج، وأساطيل النقل والخدمات اللوجستية، والأنظمة الكهروميكانيكية، والمعدات الطبية، والمنشآت الصناعية لأغراض IFRS والدمج والاستحواذ والتمويل.",
    },
    body: {
      en: [
        "Industrial and operating businesses rely on specialized valuation engineering to capture the true economic worth of specialized machinery, production lines, and fixed plant installations.",
        "Our technical valuers verify serial registries, nameplate capacities, remaining useful life, technological obsolescence, and global secondary-market benchmarks.",
      ],
      ar: [
        "تعتمد الشركات الصناعية والتشغيلية على هندسة تقييم متخصصة لقياس القيمة الاقتصادية الحقيقية للآلات وخطوط الإنتاج والتجهيزات المصنعية الثابتة.",
        "يتحقق خبراؤنا الفنيون من السجلات التسلسلية والقدرات الإنتاجية والعمر الاقتصادي المتبقي والتقادم التقني ومقارنات الأسواق الثانوية العالمية.",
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
        "Asset-Backed Industrial Lending",
        "IAS 16 Revaluation & Insurance",
        "Fleet & Heavy Equipment Audits",
      ],
      ar: [
        "المصانع ومرافق المناطق الحرة",
        "التمويل بضمان المعدات الصناعية",
        "إعادة التقييم والتأمين (IAS 16)",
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
    standards: ["IVS 300", "IAS 16 / IFRS 13", "RICS"],
    image: "/images/hero-industrial.jpg",
  },
  {
    slug: "business-intangible-asset-valuation",
    wpSlug: "business-intangible-asset-valuation",
    order: 4,
    code: "04",
    drawerPurpose: "Plant, Machinery & Business Valuation",
    shortLabel: {
      en: "Business & Intangible Assets",
      ar: "تقييم الأعمال والأصول غير الملموسة",
    },
    title: {
      en: "Business & Intangible Asset Valuation",
      ar: "تقييم الأعمال والأصول غير الملموسة",
    },
    summary: {
      en: "Enterprise equity valuations, Purchase Price Allocation (PPA), goodwill impairment testing, brand equity, and shareholder buyout opinions for UAE corporations and SMEs.",
      ar: "تقييم حصص الملكية والشركات، وتخصيص سعر الشراء (PPA)، واختبارات انخفاض قيمة الشهرة، وقيمة العلامات التجارية، وتقارير تخارج الشركاء للشركات في الإمارات.",
    },
    body: {
      en: [
        "Strategic transactions, partner restructurings, and UAE corporate tax or audit mandates require objective enterprise valuation grounded in verifiable cash flows and sector multiples.",
        "We apply income, market, and asset-based methodologies across operating entities, holding structures, intellectual property, customer contracts, and trademarks.",
      ],
      ar: [
        "تتطلب الصفقات الاستراتيجية وإعادة هيكلة الشركاء ومتطلبات التدقيق وضريبة الشركات في الإمارات تقييماً موضوعياً للأعمال يستند إلى التدفقات النقدية ومضاعفات القطاع.",
        "نطبق مناهج الدخل والسوق والأصول عبر الشركات التشغيلية والكيانات القابضة والملكية الفكرية وعقود العملاء والعلامات التجارية.",
      ],
    },
    deliverables: {
      en: [
        "Enterprise & Equity Value DCF + trading/transaction multiples",
        "IFRS 3 Purchase Price Allocation (PPA) & IAS 36 impairment",
        "Intangible asset valuation (brands, IP, software, licenses)",
        "Shareholder dispute & M&A fairness opinion support",
      ],
      ar: [
        "تقييم قيمة المنشأة وحقوق الملكية بالتدفقات المخصومة والمضاعفات",
        "تخصيص سعر الشراء (IFRS 3) واختبارات انخفاض القيمة (IAS 36)",
        "تقييم الأصول غير الملموسة (العلامات التجارية والتراخيص والبرمجيات)",
        "دعم تقارير العدالة المالية وفض نزاعات الشركاء والاندماج والاستحواذ",
      ],
    },
    useCases: {
      en: [
        "M&A & Shareholder Buyouts",
        "UAE Corporate Tax Structuring",
        "Purchase Price Allocation (PPA)",
        "Brand & IP Valuation",
      ],
      ar: [
        "الاندماج وتخارج الشركاء",
        "هيكلة ضريبة الشركات الإماراتية",
        "تخصيص سعر الشراء (PPA)",
        "تقييم العلامات التجارية والملكية الفكرية",
      ],
    },
    requiredDocuments: {
      en: [
        "Audited financial statements (last 3 fiscal years)",
        "Management projections, cap table & debt schedule",
        "Trade license, key customer/supplier contracts & IP filings",
      ],
      ar: [
        "القوائم المالية المدققة لآخر ثلاث سنوات مالية",
        "التوقعات المالية وهيكل الملكية وجدول المديونية",
        "الرخصة التجارية وعقود العملاء الرئيسيين وتسجيلات العلامة التجارية",
      ],
    },
    standards: ["IVS 200 / 210", "IFRS 3 / IAS 36", "RICS"],
    image: "/images/hero-commercial.jpg",
  },
  {
    slug: "rera-dld-advisory",
    wpSlug: "rera-dld-advisory",
    order: 5,
    code: "05",
    drawerPurpose: "RERA / DLD Advisory",
    shortLabel: {
      en: "RERA & DLD Advisory",
      ar: "استشارات ريرا ودائرة الأراضي",
    },
    title: {
      en: "RERA / DLD Advisory",
      ar: "استشارات ريرا ودائرة الأراضي والأملاك",
    },
    summary: {
      en: "Regulatory valuation advisory for Dubai Golden Visa property thresholds, RERA rental disputes, DLD escrow/development compliance, and strata or jointly owned property reviews.",
      ar: "استشارات تقييم تنظيمية لمتطلبات الإقامة الذهبية العقارية في دبي، والمنازعات الإيجارية لدى ريرا، والامتثال لحسابات الضمان والمشاريع لدى دائرة الأراضي والأملاك.",
    },
    body: {
      en: [
        "Navigating Dubai Land Department (DLD) and RERA regulatory frameworks requires precise documentation authored by recognized valuation specialists.",
        "White Cubes advises developers, property owners, and legal counsel on Golden Visa valuation submissions, rental index benchmarking, project completion audits, and litigation support.",
      ],
      ar: [
        "يتطلب التعامل مع أطر دائرة الأراضي والأملاك (DLD) ومؤسسة التنظيم العقاري (RERA) تقارير دقيقة صادرة عن متخصصين معتمدين.",
        "تقدم وايت كيوبس الاستشارات للمطورين ومُلّاك العقارات والمستشارين القانونيين في طلبات تقييم الإقامة الذهبية، ومؤشرات الإيجار، وتدقيق نسب إنجاز المشاريع، ودعم الدعاوى العقارية.",
      ],
    },
    deliverables: {
      en: [
        "DLD-compliant property valuation for Golden Visa & gifting",
        "RERA rental valuation & market rent benchmarking",
        "Jointly Owned Property (JOP) & service charge advisory",
        "Development feasibility & highest-and-best-use studies",
      ],
      ar: [
        "تقييم عقاري متوافق مع دائرة الأراضي للإقامة الذهبية والهبات",
        "تقييمات القيمة الإيجارية وفق مؤشرات ريرا والسوق",
        "استشارات الملكية المشتركة ورسوم الخدمات",
        "دراسات الجدوى التطويرية وأعلى وأفضل استخدام للأراضي",
      ],
    },
    useCases: {
      en: [
        "UAE Golden Visa Thresholds",
        "RERA Rental Dispute Evidence",
        "DLD Gifting & Inheritance",
        "Highest & Best Use Studies",
      ],
      ar: [
        "متطلبات الإقامة الذهبية العقارية",
        "إثبات القيمة الإيجارية لدى ريرا",
        "تقييمات الهبة ونقل الملكية",
        "دراسات أعلى وأفضل استخدام",
      ],
    },
    requiredDocuments: {
      en: [
        "DLD Title Deed / Oqood certificate",
        "Emirates ID / Passport copy for regulatory submission",
        "Existing Ejari contract or RDC dispute reference (if applicable)",
      ],
      ar: [
        "سند الملكية أو شهادة عقود من دائرة الأراضي والأملاك",
        "صورة الهوية الإماراتية أو جواز السفر لأغراض التقديم",
        "عقد إيجاري الحالي أو رقم ملف المنازعة الإيجارية (إن وجد)",
      ],
    },
    standards: ["DLD", "RERA", "RICS"],
    image: "/images/hero-residential.jpg",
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
      en: "INSTITUTIONAL ADVISORY • DUBAI & UAE",
      ar: "استشارات مؤسسية • دبي والإمارات",
    },
    lead: {
      en: "An independent UAE valuation and advisory practice built on empirical market intelligence, RICS regulatory rigor, and uncompromising objectivity.",
      ar: "مكتب تقييم واستشارات مستقل في دولة الإمارات يرتكز على البيانات السوقية الموثّقة والالتزام الصارم بمعايير RICS والموضوعية الكاملة.",
    },
    sections: {
      en: [
        {
          heading: "Why Value First Before You Transact",
          paragraphs: [
            "Real estate and corporate asset decisions in the UAE move rapidly, yet headline listing prices rarely reflect true transactional clearing levels. White Cubes bridges that gap with verified evidence before sellers list, buyers commit capital, or lenders underwrite credit.",
            "Headquartered in Dubai and operating across all seven Emirates, our multidisciplinary team brings together RICS-qualified real estate surveyors, plant & machinery engineers, and corporate finance valuation analysts.",
          ],
        },
        {
          heading: "Independence Without Conflict of Interest",
          paragraphs: [
            "We do not operate brokerage desks or take sales commissions. Our sole mandate is objective valuation and strategic advisory—ensuring every report stands up to scrutiny by UAE banks, Big-Four auditors, regulatory authorities, and investment committees.",
          ],
        },
      ],
      ar: [
        {
          heading: "لماذا تبدأ بالتقييم قبل اتخاذ قرار البيع أو الشراء",
          paragraphs: [
            "تتسارع قرارات الأصول والعقارات في دولة الإمارات، إلا أن الأسعار المعروضة نادراً ما تعكس القيم الفعلية للصفقات المنفذة. تسد وايت كيوبس هذه الفجوة بأدلة سوقية موثقة قبل طرح العقار للبيع أو ضخ رأس المال أو منح التمويل.",
            "انطلاقاً من مقرنا في دبي وتغطيتنا لجميع إمارات الدولة السبع، يضم فريقنا مقيّمين عقاريين مسجّلين لدى RICS ومهندسين متخصصين في تقييم المصانع والمعدات ومحللين ماليين لتقييم الأعمال.",
          ],
        },
        {
          heading: "استقلالية تامة دون تعارض مصالح",
          paragraphs: [
            "نحن لا نعمل في الوساطة العقارية ولا نتقاضى عمولات بيع. تقتصر رسالتنا على التقييم الموضوعي والاستشارات الاستراتيجية، مما يضمن صمود كل تقرير أمام تدقيق البنوك الإماراتية ومكاتب التدقيق العالمية والجهات التنظيمية ولجان الاستثمار.",
          ],
        },
      ],
    },
  },
  services: {
    slug: "services",
    wpSlug: "services",
    title: {
      en: "Valuation & Strategic Advisory Services",
      ar: "خدمات التقييم والاستشارات الاستراتيجية",
    },
    eyebrow: {
      en: "PRACTICE AREAS • RICS & IVSC",
      ar: "مجالات الممارسة • RICS وIVSC",
    },
    lead: {
      en: "Comprehensive valuation coverage across real estate, banking collateral, industrial plant & machinery, business equity, and Dubai regulatory mandates.",
      ar: "تغطية شاملة للتقييم عبر العقارات والضمانات البنكية والمصانع والآلات وتقييم الشركات والاستشارات التنظيمية في دبي.",
    },
    sections: {
      en: [
        {
          heading: "Tailored to Purpose, Jurisdiction, and Reporting Standard",
          paragraphs: [
            "Every valuation instruction begins with clear scope definition—identifying the basis of value, statutory context, inspection requirements, and reporting format required by your bank, auditor, court, or investment committee.",
          ],
        },
      ],
      ar: [
        {
          heading: "منهجية مصممة وفق الغرض والاختصاص ومعايير الإفصاح",
          paragraphs: [
            "يبدأ كل تكليف تقييم بتحديد دقيق لنطاق العمل، بما يشمل أساس القيمة والسياق التنظيمي ومتطلبات المعاينة وصيغة التقرير المعتمدة لدى البنك أو المدقق المالي أو الجهة القضائية أو لجنة الاستثمار.",
          ],
        },
      ],
    },
  },
  accreditations: {
    slug: "accreditations",
    wpSlug: "accreditations",
    title: {
      en: "Accreditations, Standards & Governance",
      ar: "الاعتمادات والمعايير والحوكمة",
    },
    eyebrow: {
      en: "REGULATORY COMPLIANCE • UAE & GLOBAL",
      ar: "الامتثال التنظيمي • محلياً وعالمياً",
    },
    lead: {
      en: "Every White Cubes valuation report is governed by internationally recognized Red Book and IVS frameworks alongside UAE federal and emirate-level regulations.",
      ar: "يخضع كل تقرير تقييم صادر عن وايت كيوبس لأعلى المعايير الدولية (الكتاب الأحمر وIVS) جنباً إلى جنب مع اللوائح الاتحادية والمحلية في دولة الإمارات.",
    },
    sections: {
      en: [
        {
          heading: "Quality Assurance & Peer Review Protocol",
          paragraphs: [
            "Each valuation undergoes a two-tier technical and compliance review prior to sign-off: primary inspection and modeling by a sector specialist, followed by independent verification of comparable evidence, assumptions, and RICS/IVSC compliance.",
            "Our governance framework maintains strict client confidentiality, conflict-of-interest screening prior to engagement, and full audit trails across all supporting market evidence.",
          ],
        },
      ],
      ar: [
        {
          heading: "بروتوكول ضمان الجودة والمراجعة الفنية",
          paragraphs: [
            "يمر كل تقرير تقييم بمراجعة فنية وتنظيمية من مستويين قبل الاعتماد النهائي: المعاينة والنمذجة الأساسية بواسطة خبير القطاع، يليها تدقيق مستقل للأدلة المقارنة والافتراضات والامتثال لمعايير RICS وIVSC.",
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
      en: "DIRECT ADVISORY DESK • DUBAI, UAE",
      ar: "مكتب الاستشارات المباشر • دبي، الإمارات",
    },
    lead: {
      en: "Speak directly with our UAE valuation specialists to scope your residential, commercial, banking, industrial, or corporate valuation assignment.",
      ar: "تواصل مباشرة مع خبراء التقييم في الإمارات لتحديد نطاق تقييم العقارات السكنية أو التجارية أو الضمانات البنكية أو المصانع أو الشركات.",
    },
    sections: {
      en: [
        {
          heading: "Rapid Scoping & Transparent Fee Proposals",
          paragraphs: [
            "Share your property location, asset category, and valuation purpose using the request form, or reach our advisory desk directly via phone or WhatsApp for immediate turnaround estimates.",
          ],
        },
      ],
      ar: [
        {
          heading: "تحديد سريع لنطاق العمل وعروض أتعاب واضحة",
          paragraphs: [
            "شاركنا موقع الأصل وفئته والغرض من التقييم عبر النموذج المرفق، أو تواصل مع مكتب الاستشارات مباشرة عبر الهاتف أو واتساب للحصول على تقدير فوري لمدة الإنجاز.",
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
    wpNodes.find((n) => n.wcHeroTitleEn || n.wcHeroTitleAr);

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

  // Append any additional WordPress service child pages published under /services/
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
                    node.wcHeroTitleAr?.trim() || base.sections.ar[0]?.heading || base.title.ar,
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

  // Guard against empty settingsNode unused warning if all overrides matched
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
      cache: "no-store",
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

  // Fallback to the core 16-field query if extended mu-plugin fields are not yet deployed
  if (fullResult.hasFieldError) {
    const coreResult = await executeGraphqlQuery(WP_PAGES_QUERY_CORE);
    if (coreResult.nodes) {
      return coreResult.nodes;
    }
  }

  return [];
}

export const getCmsSnapshot = unstable_cache(
  async (): Promise<CmsSnapshot> => {
    const wpNodes = await fetchWordPressPages();
    return mergeCmsSnapshot(wpNodes);
  },
  ["whitecubes-cms-snapshot"],
  {
    tags: ["cms", "cms-pages"],
    revalidate: 3600,
  }
);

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
