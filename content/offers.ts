// Offers page (/offers): items the owner wants to push, such as one-off stock, limited offers
// and featured products. Each offer's video is uploaded to the YouTube channel
// (@allstarproductionsriyadh) and plays inside the page (components/site/youtube-player.tsx).
// An offer disappears by itself the day after `endsOn`.

export type OfferCopy = {
  title: string
  text: string
  /** Shown as a badge, e.g. "395 SAR + VAT". Leave out to show no price. */
  price?: string
}

export type Offer = {
  slug: string
  /** The ID from the YouTube link, e.g. youtube.com/shorts/<id> or youtube.com/watch?v=<id>. */
  youtubeId: string
  /** true for vertical videos (YouTube Shorts). */
  vertical: boolean
  /** Date the video was uploaded to YouTube, YYYY-MM-DD. */
  uploaded: string
  durationSeconds: number
  /** Last day of the offer, YYYY-MM-DD (Riyadh time). Leave out for no end date. */
  endsOn?: string
  /** Slug of a related product page in content/products.ts. */
  product?: string
  en: OfferCopy
  ar: OfferCopy
}

export const offers: Offer[] = [
  {
    slug: "new-year-2027-desk-display",
    youtubeId: "e1i8wgL3TwY",
    vertical: true,
    uploaded: "2026-12-11",
    durationSeconds: 9,
    endsOn: "2026-12-31",
    product: "corporate-gifts",
    en: {
      title: "2027 New Year acrylic desk display",
      price: "395 SAR + VAT",
      text: "Silver 3D “2027” numbers in a clear acrylic case on a black base, with gold “Happy New Year 2027” lettering and a gold bow. A New Year gift for clients and staff, and we can add your company logo. 395 SAR per piece for 1–10 pieces, with lower prices for larger orders. Prices exclude 15% VAT.",
    },
    ar: {
      title: "مجسم سنة 2027 المكتبي من الأكريليك",
      price: "395 ريالاً + الضريبة",
      text: "أرقام «2027» فضية بارزة داخل صندوق أكريليك شفاف بقاعدة سوداء، مع عبارة «Happy New Year 2027» ذهبية وفيونكة ذهبية. هدية رأس السنة للعملاء والموظفين، ويمكننا إضافة شعار شركتك. السعر 395 ريالاً للقطعة لطلبات 1 إلى 10 قطع، وأسعار أقل للكميات الأكبر. الأسعار لا تشمل ضريبة القيمة المضافة 15%.",
    },
  },
]

const riyadhToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(new Date())

export const activeOffers = () => {
  const today = riyadhToday()
  return offers.filter((o) => !o.endsOn || o.endsOn >= today)
}

export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`
export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
