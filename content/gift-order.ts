import type { Locale } from "@/lib/i18n"
import { orderTerms } from "@/lib/order-terms"
import { offers } from "./offers"
import { getProduct, type Product } from "./products"

// The gift order page (/gift-order): pick gifts, set quantities, send the list on WhatsApp.
// No prices, totals or discount percentages: the owner does not want them on the site.

export type Gift = {
  slug: string
  name: string
  /** What the "which item" box suggests for this gift. */
  example: string
  photo: Product["photo"]
  cat: Product["cat"]
  /** True when the owner's quantity discount covers this gift (lib/order-terms.ts). */
  bulk: boolean
}

/** In the order shown. `offer` takes the name and picture from content/offers.ts, the rest from the product page. */
const list: { slug: string; offer?: true; en: string; ar: string }[] = [
  { slug: "corporate-gifts", en: "Notebook and pen set, black", ar: "طقم دفتر وقلم، أسود" },
  { slug: "vacuum-flask-gift-set", offer: true, en: "1000 ml, our own design", ar: "1000 مل، بتصميمنا" },
  { slug: "gift-boxes-packaging", en: "Magnetic box, 30 × 20 × 10 cm", ar: "علبة مغناطيسية، 30 × 20 × 10 سم" },
  { slug: "ramadan-eid-giveaway-bags", en: "Paper bags, medium", ar: "أكياس ورقية، مقاس وسط" },
  { slug: "founding-day-national-day-gifts", en: "Mug, notebook and bag", ar: "كوب ودفتر وكيس" },
  { slug: "custom-bags-caps-mugs", en: "White mugs", ar: "أكواب بيضاء" },
  { slug: "custom-key-tags", en: "Round, blue, two sides", ar: "دائرية، زرقاء، وجهان" },
  { slug: "event-giveaways-lanyards", en: "Lanyards with card holders", ar: "شرائط بطاقات مع حوامل" },
  { slug: "notebooks-notepads-folders", en: "A5 notebooks, hard cover", ar: "دفاتر A5 بغلاف صلب" },
]

/** Product pages that link to the gift order page. */
export const inGiftOrder = (slug: string) => list.some((g) => g.slug === slug && !g.offer)

export function giftsFor(lang: Locale): Gift[] {
  return list.map((g) => {
    const offer = g.offer && offers.find((o) => o.slug === g.slug)
    const slug = offer ? offer.product : g.slug
    const product = slug ? getProduct(slug) : undefined
    if (!product || (offer && offer.media.kind !== "image")) throw new Error(`gift-order: ${g.slug} has no product or picture`)
    return {
      slug: g.slug,
      name: offer ? offer[lang].title : product[lang].name,
      example: g[lang],
      photo: offer && offer.media.kind === "image" ? { src: offer.media.src } : product.photo,
      cat: product.cat,
      bulk: orderTerms(product.slug).bulk === "pieces",
    }
  })
}

const en = {
  title: "Order Branded Gifts in Bulk in Riyadh | All Star Productions",
  description: "Build a branded gift order in Riyadh: pick gift sets, mugs, keychains, lanyards or boxes, set each quantity and send the list to us on WhatsApp for a quote.",
  h1: "Build your gift order",
  sub: "Pick the gifts, set the quantities and send us the list on WhatsApp. We reply with an itemised quote.",
  /** Link on the Offers page and on gift product pages. */
  linkLead: "Ordering several gifts, or a large quantity?",
  link: "Build a gift order",
  form: {
    pick: "1. Pick your gifts",
    pickNote: "Choose as many as you need.",
    qty: "2. Set the quantities",
    qtyEmpty: "The gifts you pick appear here.",
    qtyLabel: "Quantity (pieces)",
    item: "Which item, colour or size?",
    optional: "optional",
    example: "Example:",
    remove: "Remove",
    bulk: "Quantity discount applies. We'll include it in your quote.",
    details: "3. Add details",
    detailsNote: "All optional. They help us quote faster.",
    logo: "Your logo or design",
    logoOptions: ["Ready", "I need a design"],
    date: "Date needed",
    city: "Delivery city",
    name: "Your name",
    notes: "Anything else?",
    summary: "Your order",
    empty: "Nothing picked yet.",
    noQty: "quantity missing",
    pieces: "{n} pieces",
    bulkShort: "quantity discount",
    send: "Send order on WhatsApp",
    copy: "Copy",
    copied: "Copied. Paste it into any chat.",
    copyBlocked: "Your browser blocked copying. Select the text below and copy it.",
    after: "This is a request, not a confirmed order. We reply with an itemised quote, and work starts only after you approve it.",
    errors: {
      none: "Pick at least one gift.",
      qty: "Enter a quantity of 1 or more.",
      date: "Choose today or a later date.",
    },
    message: "Hello All Star Productions, I'd like a quote for this gift order:",
    rows: { logo: "Logo or design", date: "Needed by", city: "City", name: "Name", notes: "Notes" },
  },
}

export type GiftOrderCopy = typeof en

const ar: GiftOrderCopy = {
  title: "طلب هدايا بالجملة بشعارك في الرياض | أول ستار للإنتاج",
  description: "جهّز طلب الهدايا بشعارك في الرياض: اختر أطقم الهدايا والأكواب والميداليات وشرائط البطاقات والعلب، وحدّد الكميات، وأرسل القائمة عبر واتساب لعرض السعر.",
  h1: "جهّز طلب الهدايا",
  sub: "اختر الهدايا وحدّد الكميات وأرسل لنا القائمة عبر واتساب، ونرد عليك بعرض سعر مفصّل.",
  linkLead: "تطلب عدة هدايا أو كمية كبيرة؟",
  link: "جهّز طلب الهدايا",
  form: {
    pick: "1. اختر الهدايا",
    pickNote: "يمكنك اختيار أكثر من هدية.",
    qty: "2. حدّد الكميات",
    qtyEmpty: "تظهر هنا الهدايا التي تختارها.",
    qtyLabel: "الكمية (بالقطعة)",
    item: "أي منتج أو لون أو مقاس؟",
    optional: "اختياري",
    example: "مثال:",
    remove: "إزالة",
    bulk: "يشملك خصم الكمية، وسنضيفه إلى عرض السعر.",
    details: "3. أضف التفاصيل",
    detailsNote: "كلها اختيارية، وتساعدنا على تجهيز السعر أسرع.",
    logo: "الشعار أو التصميم",
    logoOptions: ["جاهز", "أحتاج إلى تصميم"],
    date: "التاريخ المطلوب",
    city: "مدينة التوصيل",
    name: "الاسم",
    notes: "هل لديك ملاحظات؟",
    summary: "طلبك",
    empty: "لم تختر شيئاً بعد.",
    noQty: "الكمية غير محددة",
    pieces: "العدد {n}",
    bulkShort: "خصم كمية",
    send: "أرسل الطلب عبر واتساب",
    copy: "نسخ",
    copied: "تم النسخ. الصقه في أي محادثة.",
    copyBlocked: "منع المتصفح النسخ. حدّد النص أدناه وانسخه.",
    after: "هذا طلب عرض سعر وليس طلباً مؤكداً. نرد عليك بعرض سعر مفصّل، ولا يبدأ العمل إلا بعد موافقتك.",
    errors: {
      none: "اختر هدية واحدة على الأقل.",
      qty: "أدخل كمية من 1 فأكثر.",
      date: "اختر تاريخ اليوم أو تاريخاً لاحقاً.",
    },
    message: "مرحباً أول ستار للإنتاج، أرغب في عرض سعر لطلب الهدايا التالي:",
    rows: { logo: "الشعار أو التصميم", date: "التاريخ المطلوب", city: "المدينة", name: "الاسم", notes: "ملاحظات" },
  },
}

export const giftOrder: Record<Locale, GiftOrderCopy> = { en, ar }
