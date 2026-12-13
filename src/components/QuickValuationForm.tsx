"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { CubeMarker } from "./BrandMark";

interface QuickValuationFormProps {
  locale: Locale;
  variant?: "hero" | "full";
  defaultPurpose?: string;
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

export function QuickValuationForm({
  locale,
  variant = "full",
  defaultPurpose = "Selling / Buying Decision",
}: QuickValuationFormProps) {
  const isAr = locale === "ar";
  const isHero = variant === "hero";

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState(defaultPurpose);
  const [emirate, setEmirate] = useState("Dubai");
  const [propertyDetails, setPropertyDetails] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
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
      setFieldErrors(localErrors);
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
          email: email.trim() || undefined,
          purpose,
          emirate,
          propertyDetails: propertyDetails.trim() || undefined,
          locale,
          source: isHero ? "hero-quick-form" : "contact-page-form",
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
          setFieldErrors(data.errors);
        } else {
          setSubmitError(
            data.message ||
              (isAr
                ? "تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى."
                : "Unable to submit your request right now. Please try again.")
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
            : "Your valuation request has been received."),
      });
    } catch {
      setSubmitError(
        isAr
          ? "حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى."
          : "Network error. Please retry or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="h-full rounded-2xl border border-slate-200 bg-[#F7F8FA] p-7 sm:p-9 flex flex-col justify-center">
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-semibold text-[#C49A45]">
          <CubeMarker className="w-1.5 h-1.5" />
          <span>{isAr ? "تم تأكيد الاستلام" : "INQUIRY LOGGED"}</span>
        </div>
        <h3 className="font-display mt-4 text-2xl sm:text-3xl font-semibold text-[#13285B]">
          {isAr
            ? "شكراً لتواصلكم مع وايت كيوبس"
            : "Thank You — Advisory Desk Notified"}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {confirmation.message}
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-500">
            {isAr ? "الرقم المرجعي" : "Reference ID"}
          </span>
          <span
            dir="ltr"
            className="text-sm font-semibold text-[#13285B] font-mono"
          >
            {confirmation.referenceId}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setFullName("");
            setPhone("");
            setEmail("");
            setPropertyDetails("");
          }}
          className="mt-6 inline-flex w-fit items-center justify-center rounded-full bg-[#13285B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f204a] cursor-pointer"
        >
          {isAr ? "إرسال طلب تقييم آخر" : "Submit Another Request"}
        </button>
      </div>
    );
  }

  return (
    <form
      id="quick-valuation"
      onSubmit={handleSubmit}
      noValidate
      className={`h-full rounded-2xl border border-slate-200/80 bg-[#F7F8FA] flex flex-col justify-between ${
        isHero ? "p-6 sm:p-8" : "p-7 sm:p-10"
      }`}
    >
      <div>
        <div className="pb-5 border-b border-slate-200/80">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase text-[#C49A45]">
            <CubeMarker className="w-1.5 h-1.5" />
            <span>
              {isHero
                ? isAr
                  ? "طلب تقييم سريع"
                  : "QUICK VALUATION REQUEST"
                : isAr
                ? "تحديد نطاق التقييم"
                : "VALUATION SCOPING"}
            </span>
          </div>
          <h2 className="font-display mt-2 text-2xl sm:text-[1.75rem] font-semibold text-[#13285B] leading-tight">
            {isAr
              ? "احصل على عرض تقييم معتمد"
              : "Scope Your Certified Valuation"}
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor={`wc-name-${variant}`}
              className="block text-xs font-semibold text-[#13285B] mb-1.5"
            >
              {isAr
                ? "الاسم الكامل / المؤسسة *"
                : "Full Name / Organization *"}
            </label>
            <input
              id={`wc-name-${variant}`}
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={
                isAr
                  ? "مثال: شركة النور العقارية"
                  : "e.g. Tariq Al Mansoori / Holding LLC"
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:outline-none"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div
            className={
              isHero
                ? "space-y-4"
                : "grid grid-cols-1 sm:grid-cols-2 gap-4"
            }
          >
            <div>
              <label
                htmlFor={`wc-phone-${variant}`}
                className="block text-xs font-semibold text-[#13285B] mb-1.5"
              >
                {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp *"}
              </label>
              <input
                id={`wc-phone-${variant}`}
                name="phone"
                type="tel"
                dir="ltr"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 54 299 2261"
                className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:outline-none ${
                  isAr ? "text-right" : "text-left"
                }`}
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
              )}
            </div>

            {!isHero && (
              <div>
                <label
                  htmlFor="wc-email-full"
                  className="block text-xs font-semibold text-[#13285B] mb-1.5"
                >
                  {isAr
                    ? "البريد الإلكتروني (اختياري)"
                    : "Work Email (Optional)"}
                </label>
                <input
                  id="wc-email-full"
                  name="email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.ae"
                  className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:outline-none ${
                    isAr ? "text-right" : "text-left"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`wc-purpose-${variant}`}
                className="block text-xs font-semibold text-[#13285B] mb-1.5"
              >
                {isAr ? "الغرض من التقييم" : "Valuation Purpose"}
              </label>
              <select
                id={`wc-purpose-${variant}`}
                name="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#13285B] focus:border-[#C49A45] focus:outline-none"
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
                htmlFor={`wc-emirate-${variant}`}
                className="block text-xs font-semibold text-[#13285B] mb-1.5"
              >
                {isAr ? "الإمارة" : "Emirate"}
              </label>
              <select
                id={`wc-emirate-${variant}`}
                name="emirate"
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#13285B] focus:border-[#C49A45] focus:outline-none"
              >
                {EMIRATES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {isAr ? item.ar : item.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!isHero && (
            <div>
              <label
                htmlFor="wc-details-full"
                className="block text-xs font-semibold text-[#13285B] mb-1.5"
              >
                {isAr
                  ? "تفاصيل الأصل أو العقار (اختياري)"
                  : "Property / Asset Details (Optional)"}
              </label>
              <textarea
                id="wc-details-full"
                name="propertyDetails"
                rows={3}
                value={propertyDetails}
                onChange={(e) => setPropertyDetails(e.target.value)}
                placeholder={
                  isAr
                    ? "الموقع، نوع العقار أو الأصل، والمساحة التقديرية أو البنك المستفيد..."
                    : "District, asset type, approximate built-up area, or lending bank..."
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#13285B] placeholder:text-slate-400 focus:border-[#C49A45] focus:outline-none"
              />
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
            >
              {submitError}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#13285B] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0f204a] disabled:opacity-60 cursor-pointer"
        >
          {submitting
            ? isAr
              ? "جاري الإرسال..."
              : "Submitting Request..."
            : isAr
            ? "إرسال طلب التقييم"
            : "Request Certified Valuation"}
        </button>

        <p className="mt-3 text-center text-[11px] text-slate-500">
          {isAr
            ? "استشارة سرية • استجابة في نفس اليوم عبر جميع الإمارات"
            : "Confidential scoping • Same-day UAE advisory response"}
        </p>
      </div>
    </form>
  );
}
