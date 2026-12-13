"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Locale } from "@/lib/i18n";

interface DrawerContextValue {
  isOpen: boolean;
  selectedPurpose: string;
  setSelectedPurpose: (purpose: string) => void;
  openDrawer: (purpose?: string) => void;
  closeDrawer: () => void;
}

const DEFAULT_PURPOSE = "Selling / Buying Decision";

const ValuationDrawerContext = createContext<DrawerContextValue>({
  isOpen: false,
  selectedPurpose: DEFAULT_PURPOSE,
  setSelectedPurpose: () => {},
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useValuationDrawer() {
  return useContext(ValuationDrawerContext);
}

const PURPOSES = [
  {
    value: "Selling / Buying Decision",
    en: "Selling / Buying Decision",
    ar: "قرار بيع / شراء عقار",
  },
  {
    value: "Bank Financing / Mortgage",
    en: "Bank Financing / Mortgage",
    ar: "تمويل بنكي / رهن عقاري",
  },
  {
    value: "RICS Commercial & Residential Valuation",
    en: "RICS Commercial & Residential Valuation",
    ar: "تقييم عقاري تجاري وسكني (RICS)",
  },
  {
    value: "Plant, Machinery & Business Valuation",
    en: "Plant, Machinery & Business Valuation",
    ar: "تقييم مصانع ومعدات وأعمال",
  },
  {
    value: "RERA / DLD Advisory",
    en: "RERA / DLD Advisory",
    ar: "استشارات ريرا ودائرة الأراضي والأملاك",
  },
] as const;

const EMIRATES = [
  { value: "Dubai", en: "Dubai", ar: "دبي" },
  { value: "Abu Dhabi", en: "Abu Dhabi", ar: "أبوظبي" },
  { value: "Sharjah", en: "Sharjah", ar: "الشارقة" },
  {
    value: "Northern Emirates",
    en: "Northern Emirates",
    ar: "الإمارات الشمالية",
  },
] as const;

export function ValuationDrawerProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState(DEFAULT_PURPOSE);

  const openDrawer = useCallback((purpose?: string) => {
    if (purpose) {
      setSelectedPurpose(purpose);
    }
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <ValuationDrawerContext.Provider
      value={{
        isOpen,
        selectedPurpose,
        setSelectedPurpose,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
      <ValuationDrawer locale={locale} />
    </ValuationDrawerContext.Provider>
  );
}

export function BookValuationButton({
  purpose,
  className = "",
  children,
}: {
  purpose?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { openDrawer } = useValuationDrawer();

  return (
    <button
      type="button"
      onClick={() => openDrawer(purpose)}
      className={className}
    >
      {children}
    </button>
  );
}

function ValuationDrawer({ locale }: { locale: Locale }) {
  const { isOpen, selectedPurpose, setSelectedPurpose, closeDrawer } =
    useValuationDrawer();
  const isAr = locale === "ar";

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [emirate, setEmirate] = useState("Dubai");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setSubmitError(null);

    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      localErrors.fullName = isAr
        ? "يرجى إدخال الاسم الكامل أو اسم المؤسسة."
        : "Please enter your full name or organization.";
    }
    if (phone.replace(/[^0-9]/g, "").length < 7) {
      localErrors.phone = isAr
        ? "يرجى إدخال رقم هاتف أو واتساب صحيح."
        : "Please enter a valid phone or WhatsApp number.";
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          purpose: selectedPurpose,
          emirate,
          propertyDetails: notes.trim() || undefined,
          locale,
          source: "slide-over-drawer",
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(
            data.message ||
              (isAr
                ? "تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى."
                : "Unable to submit right now. Please try again.")
          );
        }
        return;
      }

      setConfirmation({
        referenceId: data.referenceId || "WC-CONFIRMED",
        message:
          data.message ||
          (isAr
            ? "تم استلام طلب التقييم بنجاح."
            : "Your valuation request has been logged."),
      });
    } catch {
      setSubmitError(
        isAr
          ? "حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى."
          : "Network error. Please retry or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-[#13285B]/25 backdrop-blur-xs"
      />

      {/* Slide-Over Panel (Right in LTR, Left in RTL) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? "حجز تقييم معتمد" : "Book a Certified Valuation"}
        className={`absolute inset-y-0 end-0 flex w-full max-w-lg flex-col bg-[#FFFFFF] shadow-2xl border-s border-slate-200 transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        {/* Subtle Gold Hairline Accent */}
        <div className="h-[2px] w-full bg-[#C49A45]" />

        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase text-[#C49A45]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C49A45]" />
              <span>
                {isAr ? "مكتب التقييم المباشر" : "ADVISORY BOOKING DESK"}
              </span>
            </div>
            <h2 className="font-display mt-1 text-2xl sm:text-3xl font-semibold text-[#13285B]">
              {isAr ? "اطلب تقييماً معتمداً" : "Book a Certified Valuation"}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label={isAr ? "إغلاق" : "Close booking drawer"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-[#F7F8FA] text-[#13285B] hover:border-[#C49A45] transition-colors cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {confirmation ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#C49A45] border border-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C49A45]" />
                {isAr ? "تم التأكيد" : "Confirmed"}
              </span>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#13285B]">
                {isAr
                  ? "شكراً لتواصلكم مع وايت كيوبس"
                  : "Valuation Desk Notified"}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {confirmation.message}
              </p>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-3 border border-slate-200">
                <span className="text-xs font-medium text-slate-500">
                  {isAr ? "الرقم المرجعي" : "Reference"}
                </span>
                <span
                  dir="ltr"
                  className="text-sm font-semibold text-[#13285B] font-mono"
                >
                  {confirmation.referenceId}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setFullName("");
                    setPhone("");
                    setNotes("");
                  }}
                  className="rounded-full bg-[#13285B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f204a] transition-colors cursor-pointer"
                >
                  {isAr ? "طلب جديد" : "New Request"}
                </button>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors cursor-pointer"
                >
                  {isAr ? "إغلاق" : "Done"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr
                  ? "شاركنا تفاصيل الأصل والغرض من التقييم ليقوم مستشار التقييم المعتمد بالتواصل معك بخطة العمل والمدة الزمنية."
                  : "Share your asset category and valuation purpose. A senior RICS-aligned advisor will respond with scope, fee, and turnaround."}
              </p>

              <div>
                <label
                  htmlFor="drawer-full-name"
                  className="block text-xs font-semibold text-[#13285B] mb-2"
                >
                  {isAr
                    ? "الاسم الكامل / المؤسسة *"
                    : "Full Name / Organization *"}
                </label>
                <input
                  id="drawer-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={
                    isAr ? "الاسم أو اسم الشركة" : "e.g. Tariq Al Mansoori"
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="drawer-phone"
                  className="block text-xs font-semibold text-[#13285B] mb-2"
                >
                  {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp *"}
                </label>
                <input
                  id="drawer-phone"
                  type="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 54 299 2261"
                  className={`w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:bg-white focus:outline-none ${
                    isAr ? "text-right" : "text-left"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="drawer-purpose"
                  className="block text-xs font-semibold text-[#13285B] mb-2"
                >
                  {isAr ? "نوع خدمة التقييم" : "Service Type"}
                </label>
                <select
                  id="drawer-purpose"
                  value={selectedPurpose}
                  onChange={(e) => setSelectedPurpose(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm text-[#13285B] focus:border-[#C49A45] focus:bg-white focus:outline-none"
                >
                  {PURPOSES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {isAr ? item.ar : item.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="drawer-emirate"
                  className="block text-xs font-semibold text-[#13285B] mb-2"
                >
                  {isAr ? "الإمارة" : "Emirate"}
                </label>
                <select
                  id="drawer-emirate"
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm text-[#13285B] focus:border-[#C49A45] focus:bg-white focus:outline-none"
                >
                  {EMIRATES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {isAr ? item.ar : item.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="drawer-notes"
                  className="block text-xs font-semibold text-[#13285B] mb-2"
                >
                  {isAr
                    ? "ملاحظات أو موقع العقار (اختياري)"
                    : "Asset Notes & District (Optional)"}
                </label>
                <textarea
                  id="drawer-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? "المنطقة، نوع العقار أو المصنع، والبنك المستفيد..."
                      : "Community, asset size, or lending institution..."
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:bg-white focus:outline-none"
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                >
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#13285B] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0f204a] disabled:opacity-60 cursor-pointer"
              >
                {submitting
                  ? isAr
                    ? "جاري الإرسال..."
                    : "Submitting..."
                  : isAr
                  ? "تأكيد طلب التقييم"
                  : "Submit Valuation Request"}
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
