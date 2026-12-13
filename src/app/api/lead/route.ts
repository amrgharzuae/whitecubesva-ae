import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface LeadPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  purpose?: unknown;
  emirate?: unknown;
  propertyDetails?: unknown;
  locale?: unknown;
  source?: unknown;
}

const VALID_PURPOSES = new Set([
  "Selling / Buying Decision",
  "Bank Financing / Mortgage",
  "RICS Commercial & Residential Valuation",
  "Plant, Machinery & Business Valuation",
  "RERA / DLD Advisory",
]);

const VALID_EMIRATES = new Set([
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Northern Emirates",
]);

function cleanString(value: unknown, maxLength = 240): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadPayload;

    const fullName = cleanString(body.fullName, 140);
    const phone = cleanString(body.phone, 40);
    const email = cleanString(body.email, 140);
    const purpose = cleanString(body.purpose, 120);
    const emirate = cleanString(body.emirate, 60);
    const propertyDetails = cleanString(body.propertyDetails, 1200);
    const locale = body.locale === "ar" ? "ar" : "en";
    const source = cleanString(body.source, 80) || "hero-quick-form";

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName =
        locale === "ar"
          ? "يرجى إدخال الاسم الكامل أو اسم المؤسسة."
          : "Please enter your full name or organization.";
    }

    const phoneDigits = phone.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 7) {
      errors.phone =
        locale === "ar"
          ? "يرجى إدخال رقم هاتف أو واتساب صحيح."
          : "Please enter a valid UAE or international phone / WhatsApp number.";
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email =
        locale === "ar"
          ? "صيغة البريد الإلكتروني غير صحيحة."
          : "Please provide a valid email address.";
    }

    if (!purpose || !VALID_PURPOSES.has(purpose)) {
      errors.purpose =
        locale === "ar"
          ? "يرجى اختيار الغرض من التقييم."
          : "Please select a valuation purpose.";
    }

    if (!emirate || !VALID_EMIRATES.has(emirate)) {
      errors.emirate =
        locale === "ar"
          ? "يرجى اختيار الإمارة."
          : "Please select an emirate.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, errors },
        { status: 400 }
      );
    }

    const referenceId = `WC-${Date.now().toString(36).toUpperCase()}`;
    const leadRecord = {
      referenceId,
      fullName,
      phone,
      email: email || undefined,
      purpose,
      emirate,
      propertyDetails: propertyDetails || undefined,
      locale,
      source,
      receivedAt: new Date().toISOString(),
    };

    // Optional server-side CRM/webhook forward if configured in environment
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
        signal: AbortSignal.timeout(4000),
      }).catch(() => undefined);
    }

    console.info("[WhiteCubes Lead]", JSON.stringify(leadRecord));

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          locale === "ar"
            ? "تم استلام طلب التقييم بنجاح. سيتواصل معك مستشار التقييم خلال ساعات العمل."
            : "Your valuation request has been received. A senior valuation advisor will contact you shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process request payload.",
      },
      { status: 400 }
    );
  }
}
