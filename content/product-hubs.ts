import type { Locale } from "@/lib/i18n"

// The Riyadh service page each product belongs to. Every product page links back to it, so Google can tell
// which page is the main one for the service.
type Hub = "signage-company" | "advertising-signage-printing" | "printing-press" | "exhibition-stand-builders" | "event-management-company"

const stand = [
  "3d-design-visuals",
  "fabric-light-boxes",
  "forex-stands",
  "kiosks",
  "poster-stands-posters",
  "promotion-counters-display-cubes",
  "roll-up-pop-up-banner-stands",
]
const event = [
  "backdrop-printing-media-walls",
  "delegate-press-kits",
  "entrance-arches-reception-branding",
  "event-giveaways-lanyards",
  "led-screen-rental",
  "name-badges-name-tags",
  "photo-booth-setup",
  "projector-av-rental",
  "speaker-sound-rental",
  "stage-venue-branding",
]
const print = [
  "3d-printing",
  "booklet-catalogue-printing",
  "business-cards-stationery-printing",
  "calendars",
  "canvas-prints",
  "certificates-vouchers-tickets",
  "cups-food-packaging",
  "danglers-pos-displays",
  "die-cut-stickers",
  "flyers-brochures-printing",
  "holographic-stickers",
  "invitation-greeting-cards",
  "invoice-books-receipts",
  "large-format-banner-printing",
  "notebooks-notepads-folders",
  "premium-business-cards",
  "restaurant-menu-printing",
  "rubber-stamps",
  "sticker-label-printing",
  "vinyl-lettering-cut-stickers",
]
const signage = [
  "3d-led-letter-signage",
  "acp-cladding-facades",
  "halo-lit-arabic-illuminated-letters",
  "installation-removal",
  "led-neon-signs",
  "light-box-signage",
  "road-parking-signs",
  "signage-maintenance",
  "stainless-steel-signage",
  "wayfinding-safety-signage",
]
/** No Riyadh page covers these yet, so they get no link. */
const none = ["digital-menu-social-link-websites", "landscaping", "web-development"]

const copy: Record<Hub, Record<Locale, { lead: string; link: string }>> = {
  "advertising-signage-printing": {
    en: { lead: "Part of our work in", link: "advertising, signage and printing in Riyadh" },
    ar: { lead: "ضمن أعمالنا في", link: "الدعاية والإعلان واللوحات والطباعة في الرياض" },
  },
  "signage-company": {
    en: { lead: "Need the whole sign made and fitted? See our", link: "signage company page for Riyadh" },
    ar: { lead: "تحتاج اللوحة كاملة مع التركيب؟ شاهد صفحة", link: "محل لوحات في الرياض" },
  },
  "printing-press": {
    en: { lead: "Part of our work as a", link: "printing company in Riyadh" },
    ar: { lead: "ضمن أعمالنا", link: "كمطبعة في الرياض" },
  },
  "exhibition-stand-builders": {
    en: { lead: "Building a stand? See", link: "exhibition stand design and build in Riyadh" },
    ar: { lead: "تجهّز جناحاً؟ شاهد", link: "تصميم وتنفيذ أجنحة المعارض في الرياض" },
  },
  "event-management-company": {
    en: { lead: "Planning an event? See", link: "event management in Riyadh" },
    ar: { lead: "تخطط لفعالية؟ شاهد خدمة", link: "تنظيم الفعاليات في الرياض" },
  },
}

export const hubLink = (hub: Hub, lang: Locale) => ({ href: `/${lang}/riyadh/${hub}`, ...copy[hub][lang] })

export function hubFor(slug: string, lang: Locale) {
  if (none.includes(slug)) return null
  const hub: Hub = stand.includes(slug)
    ? "exhibition-stand-builders"
    : event.includes(slug)
      ? "event-management-company"
      : print.includes(slug)
        ? "printing-press"
        : signage.includes(slug)
          ? "signage-company"
          : "advertising-signage-printing"
  return hubLink(hub, lang)
}
