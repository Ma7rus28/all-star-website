/**
 * Google Ads conversion measurement. The Google tag loads only after the visitor
 * accepts optional cookies (see ConsentedAnalytics), so `gtag` is undefined otherwise
 * and these calls send nothing.
 */
export const ADS_ID = "AW-18638432254"

export const ADS_CONVERSIONS = {
  whatsapp: "Kj6GCKWcwM8dEP7Pv7dF",
  quoteForm: "uFDECKKcwM8dEP7Pv7dF",
} as const

type Gtag = (...args: unknown[]) => void

export function adsConversion(kind: keyof typeof ADS_CONVERSIONS) {
  if (typeof window === "undefined") return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag !== "function") return
  gtag("event", "conversion", { send_to: `${ADS_ID}/${ADS_CONVERSIONS[kind]}` })
}
