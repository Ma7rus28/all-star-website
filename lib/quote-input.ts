import type { Locale } from "@/lib/i18n"

// Shared by the two forms that end in a WhatsApp message: quote-steps.tsx and gift-order.tsx.

/** Arabic keyboards type ٠-٩: turn them into 0-9. */
export const latinDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))

/** Today in the visitor's time zone, as YYYY-MM-DD. */
export const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

/** "1 February 2027" for a YYYY-MM-DD date, or "" when there is none. */
export const longDate = (date: string, lang: Locale) =>
  date
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))
    : ""
