import type { SearchEntry } from "@/lib/search"

// Folds case, Arabic diacritics and letter variants so "اعلان" finds "إعلان".
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٰٟـ̀-ͯ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")

// Words that say nothing about the product. Written as `fold` leaves them.
const ignore = new Set(
  fold(
    "a an the and or for of in on at to with my our your we us i me you is are be am im it this that some need needs want would like please make made print printed printing custom new have has get order company business riyadh saudi hello hi logo something staff " +
      "من في على الى عن مع او و انا نحن هذا هذه اريد نريد احتاج نحتاج ابغى ابي نبغى لو سمحت طباعه مطبوع مطبوعه تصميم عمل شركه شركتي شركتنا الرياض السعوديه مرحبا السلام عليكم جديد عندي لدي شعار الشعار بشعار بشعارنا بشعارك شعارنا"
  ).split(/\s+/)
)

// What customers call things, next to the words the product pages use.
const alsoCalled: Record<string, string> = Object.fromEntries(
  Object.entries({
    opening: "shop signs flyers menu",
    opened: "shop signs flyers menu",
    cafe: "cups menu shop",
    coffee: "cups menu shop",
    restaurant: "menu food packaging uniforms",
    leaflet: "flyers",
    pamphlet: "flyers brochures",
    signboard: "signage letters",
    sign: "signage letters",
    car: "vehicle",
    van: "vehicle",
    truck: "vehicle",
    tshirt: "shirt",
    tee: "shirt",
    flag: "flags",
    diary: "notebooks",
    wedding: "invitation",
    lanyard: "lanyards badges",
    "كافيه": "اكواب منيو",
    "كوفي": "اكواب منيو",
    "مطعم": "منيو تغليف",
    "قائمه": "منيو",
    "يونيفورم": "زي موحد",
    "سياره": "مركبات سيارات",
    "سيارات": "مركبات",
    "كروت": "كروت بطاقات",
    "لوحه": "لوحات حروف",
    "زواج": "دعوات دعوة اعراس",
    "عرس": "دعوات دعوة اعراس",
    "دفتر": "دفاتر",
    "شنط": "اكياس حقائب",
    "بنر": "بنرات",
  }).map(([k, v]) => [fold(k).trim(), v])
)

/** The root used for matching: no plural "s", no Arabic article or joined preposition. */
const root = (w: string) =>
  /[a-z]/.test(w) ? (w.length > 3 ? w.replace(/(?<!s)s$/, "") : w) : w.length > 4 ? w.replace(/^(وال|بال|لل|ال)/, "") : w

const words = (s: string) =>
  fold(s)
    .split(/\s+/)
    .filter((w) => w.length > 1 && !ignore.has(w))
    .map(root)

/**
 * Products that fit a job described in the customer's own words, best first. Unlike site search, not
 * every word has to match, because people write sentences here. Plain word matching: no AI, no server.
 */
export function suggestProducts(products: SearchEntry[], text: string, limit = 5): SearchEntry[] {
  const asked = [...new Set(words(text))]
  if (!asked.length) return []
  const terms = new Map<string, number>()
  for (const w of asked) {
    terms.set(w, 1)
    for (const extra of words(alsoCalled[w] ?? "")) if (!terms.has(extra)) terms.set(extra, 0.8)
  }
  return products
    .map((p) => {
      const title = words(p.title)
      const body = words(`${p.snippet} ${p.terms} ${p.options?.join(" ") ?? ""}`)
      let score = 0
      for (const [w, weight] of terms) {
        // A word still being typed may match the start of a longer one.
        const hit = (list: string[]) => (list.includes(w) ? 1 : w.length > 2 && list.some((x) => x.startsWith(w)) ? 0.7 : 0)
        score += weight * Math.max(hit(title) * 5, hit(body) * 1.5)
      }
      return { p, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.p)
}
