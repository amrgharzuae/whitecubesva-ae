import { unstable_cache } from "next/cache";
import type { Locale } from "./i18n";

export const WORDPRESS_API_URL =
  process.env.WORDPRESS_API_URL || "https://cms.whitecubesva.ae/graphql";

/**
 * Custom WordPress `Page` fields registered by White Cubes `mu-plugin`.
 */
export interface WpPageCustomFields {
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
}

export interface WpPageNode extends WpPageCustomFields {
  id: string;
  databaseId: number;
  slug: string;
  uri: string;
  title: string;
  content?: string | null;
  excerpt?: string | null;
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
  title: string;
  description: string;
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
}

export interface HomeContent {
  heroEyebrow: Record<Locale, string>;
  heroTitle: Record<Locale, string>;
  heroSubtitle: Record<Locale, string>;
  pillars: Record<Locale, PillarItem[]>;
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
};

const DEFAULT_HOME: HomeContent = {
  heroEyebrow: {
    en: "CERTIFIED RICS & BANK-APPROVED VALUATIONS • UAE",
    ar: "تقييمات معتمدة وفق معايير RICS والبنوك • الإمارات",
  },
  heroTitle: {
    en: "Before You Sell, Value First — Certified Property & Asset Valuations",
    ar: "قبل أن تبيع، قيّم أولاً — تقييمات عقارية وأصول معتمدة",
  },
  heroSubtitle: {
    en: "Independent RICS-regulated and UAE bank-approved valuation & advisory reports for property sellers, buyers, financial institutions, and corporate asset portfolios.",
    ar: "تقارير تقييم واستشارات مستقلة معتمدة وفق معايير RICS والبنوك الإماراتية لمُلّاك العقارات والبائعين والمشترين والمؤسسات المالية ومحافظ الأصول المؤسسية.",
  },
  pillars: {
    en: [
      {
        title: "Accurate Market Data",
        description:
          "Verified DLD, ADM, and institutional transaction benchmarks calibrated to live UAE sub-market liquidity.",
      },
      {
        title: "Certified RICS Reports",
        description:
          "Red Book compliant valuation opinions authored and peer-reviewed by RICS Registered Valuers.",
      },
      {
        title: "Bank-Approved Appraisals",
        description:
          "Accepted across leading UAE commercial, retail, and Islamic banking credit committees.",
      },
      {
        title: "Data-Driven Pricing",
        description:
          "Empirical yield, comparable sales, and replacement-cost modeling to protect capital before you transact.",
      },
    ],
    ar: [
      {
        title: "بيانات سوقية دقيقة",
        description:
          "مؤشرات صفقات موثّقة من دائرة الأراضي والأملاك والجهات الرسمية تعكس السيولة الفعلية في السوق الإماراتي.",
      },
      {
        title: "تقارير RICS معتمدة",
        description:
          "تقارير تقييم متوافقة مع الكتاب الأحمر (Red Book) صادرة ومراجعة من مقيّمين مسجّلين لدى RICS.",
      },
      {
        title: "تقييمات معتمدة لدى البنوك",
        description:
          "مقبولة لدى لجان الائتمان في البنوك التجارية والإسلامية الرائدة في دولة الإمارات.",
      },
      {
        title: "تسعير مبني على البيانات",
        description:
          "نمذجة دقيقة للعوائد والمقارنات السوقية وتكلفة الاستبدال لحماية رأس المال قبل اتخاذ قرار البيع أو الشراء.",
      },
    ],
  },
};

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

const WP_PAGES_QUERY = /* GraphQL */ `
  query WhiteCubesPages {
    pages(first: 100, where: { status: PUBLISH }) {
      nodes {
        id
        databaseId
        slug
        uri
        title
        content
        excerpt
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
      }
    }
  }
`;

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
                const [title, desc] = entry.split("::").map((s) => s.trim());
                return {
                  title: title || fallback[idx]?.title || "",
                  description: desc || fallback[idx]?.description || "",
                };
              }
              if (entry && typeof entry === "object") {
                const obj = entry as { title?: string; description?: string };
                return {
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
        // Fall through to delimiter parsing
      }
    }

    entries = trimmed
      .split(/\r?\n|\s*\|\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  if (entries.length === 0) return fallback;

  return entries.slice(0, 4).map((line, idx) => {
    const [titlePart, descPart] = line.split("::").map((s) => s.trim());
    return {
      title: titlePart || fallback[idx]?.title || "",
      description: descPart || fallback[idx]?.description || "",
    };
  });
}

function stripHtmlParagraphs(html: string | null | undefined): string[] {
  if (!html) return [];
  const cleaned = html
    .replace(/<\/p>/gi, "\n")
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
    wpNodes.find((n) => n.wcHeroTitleEn || n.wcHeroTitleAr);

  const contactNode = bySlug.get("contact") || bySlug.get("contact-us");
  const settingsNode = homeNode || contactNode || wpNodes[0];

  const phoneDisplay =
    settingsNode?.wcPhoneDisplay?.trim() || DEFAULT_SETTINGS.phoneDisplay;
  const rawWhatsapp =
    settingsNode?.wcWhatsappNumber?.trim() || DEFAULT_SETTINGS.whatsappNumber;
  const whatsappNumber =
    normalizeWhatsappDigits(rawWhatsapp) || DEFAULT_SETTINGS.whatsappNumber;
  const emailAddress =
    settingsNode?.wcEmailAddress?.trim() || DEFAULT_SETTINGS.emailAddress;

  const settings: SiteSettings = {
    phoneDisplay,
    phoneHref: `tel:+${normalizeWhatsappDigits(phoneDisplay) || "971542992261"}`,
    whatsappNumber,
    whatsappHref: `https://wa.me/${whatsappNumber}`,
    emailAddress,
    emailHref: `mailto:${emailAddress}`,
    officeAddress: {
      en:
        settingsNode?.wcOfficeAddressEn?.trim() ||
        DEFAULT_SETTINGS.officeAddress.en,
      ar:
        settingsNode?.wcOfficeAddressAr?.trim() ||
        DEFAULT_SETTINGS.officeAddress.ar,
    },
  };

  const home: HomeContent = {
    heroEyebrow: {
      en:
        homeNode?.wcHeroEyebrowEn?.trim() || DEFAULT_HOME.heroEyebrow.en,
      ar:
        homeNode?.wcHeroEyebrowAr?.trim() || DEFAULT_HOME.heroEyebrow.ar,
    },
    heroTitle: {
      en: homeNode?.wcHeroTitleEn?.trim() || DEFAULT_HOME.heroTitle.en,
      ar: homeNode?.wcHeroTitleAr?.trim() || DEFAULT_HOME.heroTitle.ar,
    },
    heroSubtitle: {
      en:
        homeNode?.wcHeroSubtitleEn?.trim() || DEFAULT_HOME.heroSubtitle.en,
      ar:
        homeNode?.wcHeroSubtitleAr?.trim() || DEFAULT_HOME.heroSubtitle.ar,
    },
    pillars: {
      en: parsePillars(homeNode?.wcPillarsEn, DEFAULT_HOME.pillars.en),
      ar: parsePillars(homeNode?.wcPillarsAr, DEFAULT_HOME.pillars.ar),
    },
  };

  const services: ServiceItem[] = DEFAULT_SERVICES.map((baseService) => {
    const matched =
      bySlug.get(baseService.slug) ||
      (baseService.wpSlug ? bySlug.get(baseService.wpSlug) : undefined);

    if (!matched) return baseService;

    const wpParagraphs = stripHtmlParagraphs(matched.content);
    return {
      ...baseService,
      order:
        typeof matched.wcServiceOrder === "number" && matched.wcServiceOrder > 0
          ? matched.wcServiceOrder
          : baseService.order,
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
        en: wpParagraphs.length > 0 ? wpParagraphs : baseService.body.en,
        ar: baseService.body.ar,
      },
      image:
        matched.featuredImage?.node?.sourceUrl?.trim() || baseService.image,
      modified: matched.modified || undefined,
    };
  });

  // Also append any additional WordPress service child pages published under /services/
  for (const node of wpNodes) {
    const parentSlug = node.parent?.node?.slug?.toLowerCase();
    const isServiceChild =
      parentSlug === "services" ||
      (typeof node.wcServiceOrder === "number" && node.wcServiceOrder > 0);
    const alreadyMapped = services.some(
      (s) => s.slug === node.slug.toLowerCase() || s.wpSlug === node.slug.toLowerCase()
    );
    if (isServiceChild && !alreadyMapped && node.slug) {
      const wpParagraphs = stripHtmlParagraphs(node.content);
      services.push({
        slug: node.slug.toLowerCase(),
        wpSlug: node.slug.toLowerCase(),
        order: node.wcServiceOrder ?? services.length + 1,
        code: String(node.wcServiceOrder ?? services.length + 1).padStart(
          2,
          "0"
        ),
        drawerPurpose: DEFAULT_SERVICES[0].drawerPurpose,
        shortLabel: {
          en: node.wcHeroTitleEn?.trim() || node.title || node.slug,
          ar: node.wcHeroTitleAr?.trim() || node.title || node.slug,
        },
        title: {
          en: node.wcHeroTitleEn?.trim() || node.title || node.slug,
          ar: node.wcHeroTitleAr?.trim() || node.title || node.slug,
        },
        summary: {
          en:
            node.wcServiceSummaryEn?.trim() ||
            node.wcHeroSubtitleEn?.trim() ||
            stripHtmlParagraphs(node.excerpt)[0] ||
            DEFAULT_SERVICES[0].summary.en,
          ar:
            node.wcServiceSummaryAr?.trim() ||
            node.wcHeroSubtitleAr?.trim() ||
            DEFAULT_SERVICES[0].summary.ar,
        },
        body: {
          en: wpParagraphs.length > 0 ? wpParagraphs : DEFAULT_SERVICES[0].body.en,
          ar: DEFAULT_SERVICES[0].body.ar,
        },
        deliverables: DEFAULT_SERVICES[0].deliverables,
        useCases: DEFAULT_SERVICES[0].useCases,
        requiredDocuments: DEFAULT_SERVICES[0].requiredDocuments,
        standards: ["RICS", "IVSC"],
        image:
          node.featuredImage?.node?.sourceUrl?.trim() ||
          "/images/hero-commercial.png",
        modified: node.modified || undefined,
      });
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

    const wpParagraphs = stripHtmlParagraphs(node.content);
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
          wpParagraphs.length > 0
            ? [{ heading: node.title || base.title.en, paragraphs: wpParagraphs }]
            : base.sections.en,
        ar: base.sections.ar,
      },
      rawHtml: node.content,
      modified: node.modified || undefined,
    };
  };

  return {
    source: wpNodes.length > 0 ? "wordpress" : "fallback",
    settings,
    home,
    services,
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

async function fetchWordPressPages(): Promise<WpPageNode[]> {
  try {
    const response = await fetch(WORDPRESS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query: WP_PAGES_QUERY }),
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as {
      data?: { pages?: { nodes?: WpPageNode[] | null } | null } | null;
      errors?: Array<{ message: string }>;
    };

    if (!payload.data?.pages?.nodes) {
      return [];
    }

    return payload.data.pages.nodes.filter(Boolean);
  } catch {
    return [];
  }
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
