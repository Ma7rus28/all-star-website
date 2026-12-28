import type { Locale } from "@/lib/i18n"

// The print quote page (/print-quote): six questions about a print job, sent as one WhatsApp message.
// Only products, materials and finishes that the product pages already offer. No prices.

type Label = Record<Locale, string>
const l = (en: string, ar: string): Label => ({ en, ar })
const help = l("Not sure, please advise", "لست متأكداً، أحتاج إلى نصيحة")

export const printProducts = {
  cards: l("Business cards", "كروت شخصية"),
  boxes: l("Boxes", "علب"),
  bags: l("Paper bags", "أكياس ورقية"),
  stickers: l("Stickers & labels", "ستيكرات وليبل"),
  menus: l("Menus", "منيو"),
  brochures: l("Brochures & flyers", "بروشورات وفلايرات"),
  banners: l("Banners & roll-ups", "بنرات ورول أب"),
  books: l("Booklets & catalogues", "كتيّبات وكتالوجات"),
  other: l("Something else", "شيء آخر"),
}
export type PrintProduct = keyof typeof printProducts

export const printUses = {
  shop: l("Shop or restaurant", "محل أو مطعم"),
  gift: l("Gifts", "هدايا"),
  event: l("Event or exhibition", "فعالية أو معرض"),
  office: l("Office", "مكتب"),
  launch: l("New product", "منتج جديد"),
  wedding: l("Wedding or occasion", "زواج أو مناسبة"),
  personal: l("Personal", "شخصي"),
}

export const printSizes = {
  c1: l("9 × 5 cm", "9 × 5 سم"),
  c2: l("8.5 × 5.5 cm", "8.5 × 5.5 سم"),
  sm: l("Small", "صغير"),
  md: l("Medium", "وسط"),
  lg: l("Large", "كبير"),
  a3: l("A3", "A3"),
  a4: l("A4", "A4"),
  a5: l("A5", "A5"),
  s5: l("5 × 5 cm", "5 × 5 سم"),
  s8: l("8 × 8 cm", "8 × 8 سم"),
  r1: l("85 × 200 cm roll-up", "رول أب 85 × 200 سم"),
  b1: l("100 × 200 cm", "100 × 200 سم"),
  b2: l("300 × 100 cm", "300 × 100 سم"),
  help,
}

export const printMaterials = {
  std: l("Standard card", "كرتون عادي"),
  thick: l("Thick card", "كرتون سميك"),
  folding: l("Folding box", "علبة قابلة للطي"),
  rigid: l("Rigid gift box", "علبة صلبة"),
  magnetic: l("Magnetic box", "علبة مغناطيسية"),
  white: l("White paper", "ورق أبيض"),
  kraft: l("Brown kraft", "كرافت بني"),
  vinyl: l("Vinyl", "فينيل"),
  roll: l("Labels on a roll", "ليبل على رول"),
  frosted: l("Frosted film for glass", "تغشية زجاج"),
  matt: l("Matt paper", "ورق مطفي"),
  gloss: l("Glossy paper", "ورق لامع"),
  wproof: l("Waterproof", "مقاوم للماء"),
  flex: l("Flex banner", "بنر فلكس"),
  blockout: l("Blockout banner", "بنر بلوك أوت"),
  mesh: l("Mesh banner", "بنر مِش"),
  help,
}

export const printFinishes = {
  foil: l("Gold or silver foil", "بصمة ذهبية أو فضية"),
  emb: l("Raised print (emboss)", "طباعة بارزة"),
  matt: l("Matt lamination", "سلفنة مطفية"),
  gloss: l("Gloss lamination", "سلفنة لامعة"),
  die: l("Special shape cut", "قص بشكل خاص"),
  pack: l("Pack items into sets", "تجهيز وتغليف كأطقم"),
}

export type PrintSize = keyof typeof printSizes
export type PrintMaterial = keyof typeof printMaterials

/** What each product asks: quick quantities, sizes and materials. */
export const printSpecs: Record<PrintProduct, { qty: number[]; size: PrintSize[]; mat: PrintMaterial[] }> = {
  cards: { qty: [100, 250, 500, 1000], size: ["c1", "c2", "help"], mat: ["std", "thick", "help"] },
  boxes: { qty: [50, 100, 500, 1000], size: ["sm", "md", "lg", "help"], mat: ["folding", "rigid", "magnetic", "help"] },
  bags: { qty: [50, 100, 500, 1000], size: ["sm", "md", "lg", "help"], mat: ["white", "kraft", "help"] },
  stickers: { qty: [100, 250, 500, 1000], size: ["s5", "s8", "help"], mat: ["vinyl", "roll", "frosted", "help"] },
  menus: { qty: [10, 25, 50, 100], size: ["a5", "a4", "a3", "help"], mat: ["matt", "gloss", "wproof", "help"] },
  brochures: { qty: [100, 250, 500, 1000], size: ["a5", "a4", "a3", "help"], mat: ["matt", "gloss", "help"] },
  banners: { qty: [1, 2, 5, 10], size: ["r1", "b1", "b2", "help"], mat: ["flex", "blockout", "mesh", "help"] },
  books: { qty: [25, 50, 100, 500], size: ["a5", "a4", "help"], mat: ["matt", "gloss", "help"] },
  other: { qty: [50, 100, 500, 1000], size: ["sm", "md", "lg", "help"], mat: ["help"] },
}

/** Product pages that link here, and the product each one picks. Pages with the gift order link are left out. */
export const printQuoteFor: Record<string, PrintProduct> = {
  "business-cards-stationery-printing": "cards",
  "premium-business-cards": "cards",
  "sticker-label-printing": "stickers",
  "die-cut-stickers": "stickers",
  "restaurant-menu-printing": "menus",
  "flyers-brochures-printing": "brochures",
  "large-format-banner-printing": "banners",
  "roll-up-pop-up-banner-stands": "banners",
  "booklet-catalogue-printing": "books",
}

export const printCities: Label[] = [
  l("Riyadh", "الرياض"), l("Jeddah", "جدة"), l("Makkah", "مكة المكرمة"), l("Madinah", "المدينة المنورة"), l("Dammam", "الدمام"),
  l("Khobar", "الخبر"), l("Dhahran", "الظهران"), l("Jubail", "الجبيل"), l("Al Ahsa", "الأحساء"), l("Taif", "الطائف"),
  l("Tabuk", "تبوك"), l("Buraydah", "بريدة"), l("Hail", "حائل"), l("Abha", "أبها"), l("Khamis Mushait", "خميس مشيط"),
  l("Jazan", "جازان"), l("Najran", "نجران"), l("Yanbu", "ينبع"), l("Al Baha", "الباحة"), l("Arar", "عرعر"), l("Sakaka", "سكاكا"),
]

const en = {
  title: "Request a Printing Quote in Riyadh | All Star Productions",
  description: "Tell us what you want to print in six short questions: product, quantity, size, material, date and city. Your request opens in WhatsApp, ready to send.",
  h1: "Tell us what you want to print",
  sub: "Six short questions. Your request opens in WhatsApp, ready to send.",
  linkLead: "Know what you need?",
  link: "Build a print request",
  form: {
    product: "1. What do you need?",
    which: "Tell us what it is",
    use: "2. What is it for?",
    qty: "3. How many?",
    qtyOther: "Or type a number",
    size: "4. What size?",
    sizeOther: "Or type your size",
    sizeHint: "Example: 20 × 10 × 5 cm",
    mat: "5. Which paper or material?",
    fin: "Any special finish? Choose as many as you like.",
    when: "6. When do you need it, and in which city?",
    date: "Date needed",
    dateHint: "Leave empty if you're flexible.",
    city: "City",
    you: "Your details",
    name: "Your name or company",
    phone: "Mobile number",
    notes: "Anything else?",
    optional: "optional",
    summary: "Your request",
    none: "Not chosen yet",
    flexible: "Flexible",
    send: "Open in WhatsApp",
    copy: "Copy the request",
    copied: "Copied. Paste it into any chat.",
    copyBlocked: "Your browser blocked copying. Select the text below and copy it.",
    after: "Nothing is sent until you press send in WhatsApp. You can attach your design file there.",
    clear: "Clear the form",
    undo: "Undo clear",
    message: "Hello All Star Productions, I'd like a printing quote:",
    rows: { product: "Product", use: "For", qty: "Quantity", size: "Size", mat: "Material", fin: "Finish", date: "Needed by", city: "City", name: "Name", phone: "Mobile", notes: "Notes" },
    errors: {
      product: "Choose a product.",
      other: "Tell us which product you need.",
      qty: "Choose or type a quantity.",
      date: "Choose today or a later date.",
      city: "Type your city.",
      name: "Type your name or company.",
      all: "Some answers are missing. They are marked in the form.",
    },
  },
}

export type PrintQuoteCopy = typeof en

const ar: PrintQuoteCopy = {
  title: "طلب عرض سعر طباعة في الرياض | أول ستار للإنتاج",
  description: "أخبرنا ماذا تريد أن تطبع في ستة أسئلة قصيرة: المنتج والكمية والمقاس والخامة والتاريخ والمدينة، ثم يفتح طلبك في واتساب جاهزاً للإرسال.",
  h1: "أخبرنا ماذا تريد أن تطبع",
  sub: "ستة أسئلة قصيرة، ثم يفتح طلبك في واتساب جاهزاً للإرسال.",
  linkLead: "تعرف ما تحتاجه؟",
  link: "جهّز طلب الطباعة",
  form: {
    product: "1. ماذا تحتاج؟",
    which: "اكتب نوع المنتج",
    use: "2. ما الغرض منه؟",
    qty: "3. كم الكمية؟",
    qtyOther: "أو اكتب العدد",
    size: "4. ما المقاس؟",
    sizeOther: "أو اكتب المقاس",
    sizeHint: "مثال: 20 × 10 × 5 سم",
    mat: "5. ما نوع الورق أو الخامة؟",
    fin: "هل تريد تشطيباً خاصاً؟ يمكنك اختيار أكثر من واحد.",
    when: "6. متى تحتاجه، وفي أي مدينة؟",
    date: "التاريخ المطلوب",
    dateHint: "اتركه فارغاً إذا كان الموعد مرناً.",
    city: "المدينة",
    you: "بياناتك",
    name: "اسمك أو اسم الشركة",
    phone: "رقم الجوال",
    notes: "هل لديك ملاحظات؟",
    optional: "اختياري",
    summary: "طلبك",
    none: "لم يُحدد بعد",
    flexible: "مرن",
    send: "افتح الطلب في واتساب",
    copy: "نسخ الطلب",
    copied: "تم النسخ. الصقه في أي محادثة.",
    copyBlocked: "منع المتصفح النسخ. حدّد النص أدناه وانسخه.",
    after: "لن يُرسل شيء حتى تضغط إرسال في واتساب. ويمكنك إرفاق ملف التصميم هناك.",
    clear: "مسح النموذج",
    undo: "تراجع عن المسح",
    message: "مرحباً أول ستار للإنتاج، أرغب في عرض سعر للطباعة:",
    rows: { product: "المنتج", use: "الغرض", qty: "الكمية", size: "المقاس", mat: "الخامة", fin: "التشطيب", date: "التاريخ المطلوب", city: "المدينة", name: "الاسم", phone: "الجوال", notes: "ملاحظات" },
    errors: {
      product: "اختر المنتج.",
      other: "اكتب نوع المنتج الذي تحتاجه.",
      qty: "اختر الكمية أو اكتبها.",
      date: "اختر تاريخ اليوم أو تاريخاً لاحقاً.",
      city: "اكتب المدينة.",
      name: "اكتب اسمك أو اسم الشركة.",
      all: "بعض الإجابات ناقصة، وهي موضّحة في النموذج.",
    },
  },
}

export const printQuote: Record<Locale, PrintQuoteCopy> = { en, ar }
