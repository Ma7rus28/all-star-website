import type { Locale } from "@/lib/i18n"

// The Riyadh service page each product belongs to. Every product page links back to it, so Google can tell
// which page is the main one for the service.
type Hub = "advertising-signage-printing" | "exhibition-stand-builders" | "event-management-company"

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
  "stage-venue-branding",
]
/** No Riyadh page covers these yet, so they get no link. */
const none = ["digital-marketing", "digital-menu-social-link-websites", "graphic-design", "landscaping", "web-development"]

const copy: Record<Hub, Record<Locale, { lead: string; link: string }>> = {
  "advertising-signage-printing": {
    en: { lead: "Part of our work in", link: "advertising, signage and printing in Riyadh" },
    ar: { lead: "ضمن أعمالنا في", link: "الدعاية والإعلان واللوحات والطباعة في الرياض" },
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
      : "advertising-signage-printing"
  return hubLink(hub, lang)
}
