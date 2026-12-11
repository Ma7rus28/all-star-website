// Single source of truth for business details shown in the footer, contact page
// and legal pages. A value in [square brackets] is treated as a placeholder
// and is shown without a link.
export const site = {
  name: "All Star Productions",
  nameAr: "أول ستار للإنتاج",
  // Matches the Google Business Profile exactly (see seo/BRIEF.md). Change both together.
  address: "As Sanabel Street, As Salhiyah, Riyadh 12662, Saudi Arabia",
  addressAr: "شارع السنابل، حي الصالحية، الرياض 12662، المملكة العربية السعودية",
  street: "As Sanabel Street, As Salhiyah",
  streetAr: "شارع السنابل، حي الصالحية",
  city: "Riyadh",
  cityAr: "الرياض",
  postalCode: "12662",
  countryCode: "SA",
  /** Google Business Profile share link. */
  googleProfile: "https://share.google/jsYogD8vO5lHHy6s2",
  /** Google Maps listing and map pin (seo/BRIEF.md). */
  mapsUrl: "https://maps.google.com/?cid=10262380881990550896",
  /** Company pages on other sites, used in the footer and in schema sameAs. */
  linkedin: "https://www.linkedin.com/company/all-star-productions",
  instagram: "https://www.instagram.com/allstarproductions.sa/",
  threads: "https://www.threads.com/@allstarproductions.sa",
  tiktok: "https://www.tiktok.com/@allstarproductions.sa",
  x: "https://x.com/AllStarProdSA",
  youtube: "https://www.youtube.com/@allstarproductionsriyadh",
  geo: { latitude: 24.6310646, longitude: 46.7354642 },
  whatsapp: "+966 57 895 2076",
  hours: "Sat–Thu, 9:00–21:00 (AST)",
  hoursAr: "السبت – الخميس، 9:00 – 21:00",
  legalUpdated: "2026-12-11",
} as const

export const isSet = (value: string) => !value.startsWith("[")

export const waHref = (value: string) =>
  `https://wa.me/${value.replace(/\D/g, "")}`

/** Phone link for the same number (it takes calls as well as WhatsApp). */
export const telHref = (value: string) => `tel:+${value.replace(/\D/g, "")}`
