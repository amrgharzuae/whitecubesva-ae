import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  purpose?: unknown;
  emirate?: unknown;
  message?: unknown;
  propertyDetails?: unknown;
  locale?: unknown;
  source?: unknown;
  website?: unknown; // Honeypot field
}

const VALID_SERVICES = new Set([
  "Residential & Commercial Real Estate",
  "Bank & Mortgage Collateral",
  "Plant & Machinery",
  "Business & Intangible Assets",
  "RERA / DLD Advisory",
  "General Valuation Inquiry",
]);

const VALID_PURPOSES = new Set([
  "Selling / Buying Decision",
  "Bank Financing / Mortgage",
  "IFRS / Audit Reporting",
  "Golden Visa / RERA / Legal",
  "Insurance / Reinstatement",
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const locale = body.locale === "ar" ? "ar" : "en";
  const isAr = locale === "ar";

  // Honeypot spam trap: silently succeed without dispatching email
  const honeypot = cleanString(body.website, 200);
  if (honeypot.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        referenceId: `WC-${Date.now().toString(36).toUpperCase()}`,
        message: isAr
          ? "تم استلام طلب التقييم بنجاح."
          : "Your valuation request has been received.",
      },
      { status: 200 }
    );
  }

  const name = cleanString(body.name ?? body.fullName, 140);
  const email = cleanString(body.email, 160);
  const phone = cleanString(body.phone, 40);
  const service =
    cleanString(body.service, 120) || "Residential & Commercial Real Estate";
  const purpose = cleanString(body.purpose, 120) || "Selling / Buying Decision";
  const emirate = cleanString(body.emirate, 80);
  const message = cleanString(body.message ?? body.propertyDetails, 2000);
  const source = cleanString(body.source, 80) || "website-form";

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = isAr
      ? "يرجى إدخال الاسم الكامل أو اسم المؤسسة."
      : "Please enter your full name or organization.";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = isAr
      ? "يرجى إدخال بريد إلكتروني صحيح."
      : "Please enter a valid email address.";
  }

  const phoneDigits = phone.replace(/[^0-9]/g, "");
  if (phoneDigits.length < 7) {
    errors.phone = isAr
      ? "يرجى إدخال رقم هاتف أو واتساب صحيح."
      : "Please enter a valid UAE or international phone / WhatsApp number.";
  }

  if (!VALID_SERVICES.has(service)) {
    errors.service = isAr
      ? "يرجى اختيار نوع الخدمة أو الأصل."
      : "Please select a valid service or asset type.";
  }

  if (!VALID_PURPOSES.has(purpose)) {
    errors.purpose = isAr
      ? "يرجى اختيار الغرض من التقييم."
      : "Please select a valid valuation purpose.";
  }

  if (!emirate || !VALID_EMIRATES.has(emirate)) {
    errors.emirate = isAr
      ? "يرجى اختيار الإمارة."
      : "Please select a location / emirate.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        errors,
        message: isAr
          ? "يرجى مراجعة الحقول المطلوبة والمحاولة مرة أخرى."
          : "Please check the highlighted fields and try again.",
      },
      { status: 400 }
    );
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!smtpUser || !smtpPass) {
    console.error("[WhiteCubes Contact] Missing SMTP_USER or SMTP_PASS env vars.");
    return NextResponse.json(
      {
        ok: false,
        message: isAr
          ? "خدمة البريد غير مفعلة حالياً على الخادم. يرجى التواصل معنا عبر الهاتف أو واتساب."
          : "Email dispatch is not configured on the server. Please reach us directly by phone or WhatsApp.",
      },
      { status: 500 }
    );
  }

  const referenceId = `WC-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const normalizedWaDigits = phoneDigits.startsWith("00")
    ? phoneDigits.slice(2)
    : phoneDigits;
  const telHref = `tel:+${normalizedWaDigits}`;
  const waHref = `https://wa.me/${normalizedWaDigits}`;
  const langBadge = locale.toUpperCase();

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL ||
    `White Cubes Valuation & Advisory <${smtpUser}>`;
  const toAddress = process.env.CONTACT_TO_EMAIL || "info@whitecubesva.ae";
  const subject = sanitizeHeaderText(
    `New Valuation Inquiry — ${name} (${service || "General"})`
  );

  const textBody = [
    `White Cubes Valuation & Advisory — New Inquiry (${referenceId})`,
    `Language: ${langBadge} | Source: ${source} | Submitted: ${submittedAt}`,
    ``,
    `Name / Organization: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Call Link: ${telHref}`,
    `WhatsApp Link: ${waHref}`,
    `Service / Asset Type: ${service}`,
    `Purpose of Valuation: ${purpose}`,
    `Location / Emirate: ${emirate}`,
    `Message / Details: ${message || "—"}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#F7F8FA; padding:32px 16px; color:#13285B;">
      <div style="max-width:620px; margin:0 auto; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:12px; overflow:hidden;">
        <div style="background:#13285B; padding:24px 28px; border-bottom:3px solid #C49A45;">
          <p style="margin:0; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:#C49A45; font-weight:600;">
            WHITE CUBES VALUATION &amp; ADVISORY • ${escapeHtml(langBadge)}
          </p>
          <h1 style="margin:8px 0 0; font-size:20px; font-weight:600; color:#FFFFFF;">
            New Valuation Inquiry (${escapeHtml(referenceId)})
          </h1>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B; width:180px;">Name / Organization</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; font-weight:600; color:#13285B;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Email</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9;">
                <a href="mailto:${escapeHtml(email)}" style="color:#13285B; font-weight:600;">${escapeHtml(email)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Phone / WhatsApp</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9;">
                <a href="${escapeHtml(telHref)}" style="color:#13285B; font-weight:600; text-decoration:none; margin-right:12px;">${escapeHtml(phone)}</a>
                <a href="${escapeHtml(waHref)}" style="display:inline-block; background:#13285B; color:#FFFFFF; font-size:12px; font-weight:600; padding:4px 10px; border-radius:999px; text-decoration:none;">Open WhatsApp</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Service / Asset Type</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; font-weight:600; color:#13285B;">${escapeHtml(service)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Valuation Purpose</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#13285B;">${escapeHtml(purpose)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Location / Emirate</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#13285B;">${escapeHtml(emirate)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#64748B;">Page Language</td>
              <td style="padding:10px 0; border-bottom:1px solid #F1F5F9; color:#13285B;">${escapeHtml(langBadge)} (${escapeHtml(source)})</td>
            </tr>
          </table>

          <div style="margin-top:18px; background:#F7F8FA; border:1px solid #E2E8F0; border-radius:8px; padding:14px 16px;">
            <p style="margin:0 0 6px; font-size:12px; font-weight:600; text-transform:uppercase; color:#64748B;">Client Message / Details</p>
            <p style="margin:0; font-size:14px; line-height:1.6; color:#13285B; white-space:pre-line;">${escapeHtml(message || "No additional notes provided.")}</p>
          </div>

          <p style="margin:18px 0 0; font-size:11px; color:#94A3B8;">
            Reference: ${escapeHtml(referenceId)} • Received at ${escapeHtml(submittedAt)}
          </p>
        </div>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: isAr
          ? "تم إرسال طلب التقييم بنجاح إلى فريقنا. سيتواصل معك مستشار التقييم المختص قريباً."
          : "Your valuation inquiry has been sent to our advisory team. A senior valuer will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[WhiteCubes Contact SMTP Error]", err);
    return NextResponse.json(
      {
        ok: false,
        message: isAr
          ? "تعذر إرسال الطلب عبر البريد حالياً. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب."
          : "Unable to send your inquiry right now. Please try again or contact us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
