// Offers page (/offers): items the owner wants to push, such as one-off stock, limited offers
// and featured products. An offer shows either a video or a picture. Videos are uploaded to the
// YouTube channel (@allstarproductionsriyadh) and play inside the page
// (components/site/youtube-player.tsx). Pictures live in public/images/offers.
// An offer disappears by itself the day after `endsOn`.

export type OfferCopy = {
  title: string
  text: string
  /** Short gold badge, e.g. a price ("395 SAR + VAT") or a minimum order. Leave out for none. */
  badge?: string
  /** Describes the picture for screen readers and Google. Picture offers only. */
  alt?: string
}

export type OfferVideo = {
  kind: "video"
  /** The ID from the YouTube link, e.g. youtube.com/shorts/<id> or youtube.com/watch?v=<id>. */
  youtubeId: string
  /** true for vertical videos (YouTube Shorts). */
  vertical: boolean
  /** Date the video was uploaded to YouTube, YYYY-MM-DD. */
  uploaded: string
  durationSeconds: number
}

export type OfferImage = {
  kind: "image"
  /** Path under public/, e.g. /images/offers/name.webp. */
  src: string
  width: number
  height: number
}

export type Offer = {
  slug: string
  media: OfferVideo | OfferImage
  /** Last day of the offer, YYYY-MM-DD (Riyadh time). Leave out for no end date. */
  endsOn?: string
  /** Slug of a related product page in content/products.ts. */
  product?: string
  en: OfferCopy
  ar: OfferCopy
}

export const offers: Offer[] = [
  {
    slug: "ramadan-eid-gift-box",
    media: { kind: "image", src: "/images/offers/ramadan-eid-gift-box.webp", width: 1152, height: 864 },
    product: "ramadan-eid-giveaway-bags",
    en: {
      title: "Ramadan & Eid gift boxes",
      alt: "Dark green Ramadan and Eid al-Fitr gift box with gold print and ribbon, divided inside for dates, sweets and a small lantern",
      text: "Rigid gift boxes for Ramadan and Eid with gold print, printed ribbon and dividers sized to what goes inside. We print your logo, family name or greeting in Arabic, English or both, with matching bags, stickers and cards. The box in the picture is an example design. Message us with your quantity and date for a price.",
    },
    ar: {
      title: "بوكسات هدايا رمضان والعيد",
      alt: "بوكس هدايا أخضر داكن لرمضان وعيد الفطر بطباعة ذهبية وشريط ذهبي، مقسّم من الداخل للتمر والحلويات وفانوس صغير",
      text: "بوكسات هدايا صلبة لرمضان والعيد بطباعة ذهبية وشريط مطبوع وفواصل داخلية بمقاس ما تضعه فيها. نطبع شعارك أو اسم العائلة أو عبارة التهنئة بالعربية أو الإنجليزية أو باللغتين، مع أكياس وستيكرات وبطاقات مطابقة. البوكس في الصورة تصميم توضيحي. راسلنا بالكمية والتاريخ لمعرفة السعر.",
    },
  },
  {
    slug: "vacuum-flask-gift-set",
    media: { kind: "image", src: "/images/offers/vacuum-flask-gift-set.webp", width: 1024, height: 1280 },
    product: "corporate-gifts",
    en: {
      title: "Custom vacuum flask gift set",
      alt: "Vacuum flask gift set with two steel cups and a matching printed gift box, shown in four Arabian designs with camels, palms and mosques",
      text: "One vacuum flask, two 80 ml cups and a printed gift box, all in a matching design. The flask is double-wall with a 304 stainless steel inside and comes in 700 ml, 1000 ml or 1200 ml. Choose one of four designs or have the set printed with your own artwork and logo. Message us for a price.",
    },
    ar: {
      title: "طقم هدايا ترمس بطباعة مخصصة",
      alt: "طقم هدايا ترمس مع كوبين من الستيل وعلبة هدايا مطبوعة بنفس التصميم، بأربعة تصاميم عربية فيها جمال ونخيل ومساجد",
      text: "ترمس وكوبان سعة 80 مل وعلبة هدايا مطبوعة، كلها بتصميم واحد متناسق. الترمس بجدار مزدوج ومن الداخل ستانلس ستيل 304، ومتوفر بسعة 700 أو 1000 أو 1200 مل. اختر أحد التصاميم الأربعة أو نطبع الطقم بتصميمك وشعار شركتك. راسلنا لمعرفة السعر.",
    },
  },
  {
    slug: "new-year-2027-desk-display",
    media: { kind: "video", youtubeId: "e1i8wgL3TwY", vertical: true, uploaded: "2026-12-11", durationSeconds: 9 },
    endsOn: "2026-12-31",
    product: "corporate-gifts",
    en: {
      title: "2027 New Year acrylic desk display",
      badge: "395 SAR + VAT",
      text: "Silver 3D “2027” numbers in a clear acrylic case on a black base, with gold “Happy New Year 2027” lettering and a gold bow. A New Year gift for clients and staff, and we can add your company logo. 395 SAR per piece for 1–10 pieces, with lower prices for larger orders. Prices exclude 15% VAT.",
    },
    ar: {
      title: "مجسم سنة 2027 المكتبي من الأكريليك",
      badge: "395 ريالاً + الضريبة",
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

/** The active offers that have a video, with the video's details typed. */
export const videoOffers = () =>
  activeOffers().flatMap((o) => (o.media.kind === "video" ? [{ ...o, media: o.media }] : []))
