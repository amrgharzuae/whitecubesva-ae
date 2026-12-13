declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function pushLeadConversionEvent(payload: {
  source: string;
  service: string;
  purpose: string;
  emirate: string;
  locale: string;
  referenceId: string;
}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "valuation_inquiry_submitted",
    inquiry_source: payload.source,
    service_type: payload.service,
    valuation_purpose: payload.purpose,
    emirate: payload.emirate,
    language: payload.locale,
    reference_id: payload.referenceId,
  });
}
