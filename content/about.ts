import type { Locale } from "@/lib/i18n"
import { reviewStats } from "@/content/reviews"

// The company facts page (/about): plain facts in one place for customers, Google and AI assistants.
// Only facts the owner has confirmed (seo/BRIEF.md). No prices, client names, CR or VAT numbers.

type Copy = {
  title: string
  description: string
  h1: string
  sub: string
  factsTitle: string
  facts: { k: string; v: string }[]
  makeTitle: string
  makeSub: string
  /** One line per catalogue group, keyed by its filter id. */
  makes: { id: string; text: string }[]
  whereTitle: string
  where: string[]
  orderTitle: string
  order: { t: string; d: string }[]
  termsTitle: string
  terms: string[]
  linksTitle: string
  links: { projects: string; contact: string; refund: string; reviews: string; sitemap: string }
}

export const about: Record<Locale, Copy> = {
  en: {
    title: "About All Star Productions: Company Facts",
    description:
      "Company facts about All Star Productions in Riyadh: what we make, where we work in Saudi Arabia, opening hours, contact details and how to order.",
    h1: "About All Star Productions",
    sub: "All Star Productions (أول ستار للإنتاج) is an events, exhibitions and advertising company and a printing company in Riyadh. We design, print, build and install, and we deliver across Saudi Arabia.",
    factsTitle: "Company facts",
    facts: [
      { k: "Name", v: "All Star Productions" },
      { k: "Arabic name", v: "أول ستار للإنتاج" },
      { k: "What we do", v: "Event management, exhibition stands, signs, printing, branded clothing and corporate gifts" },
      { k: "Workshop", v: "Riyadh. We have no branch in other cities" },
      { k: "We deliver to", v: "All of Saudi Arabia" },
      { k: "Opening hours", v: "Saturday to Thursday, 9:00–21:00. Closed on Friday" },
      { k: "First reply", v: "Within 1 hour in opening hours" },
      { k: "Languages", v: "Arabic and English, for messages and for artwork" },
      { k: "Customers", v: "Companies, shops, schools, clinics, restaurants, event organisers and families" },
      { k: "Google reviews", v: `${reviewStats.rating} out of 5 from ${reviewStats.count} reviews (${reviewStats.month.en})` },
    ],
    makeTitle: "What we make",
    makeSub: "Each group opens in our catalogue, where every product has its own page.",
    makes: [
      { id: "custom", text: "T-shirts, hoodies, uniforms, sportswear, bags, caps, mugs, key tags and name badges with your logo." },
      { id: "print", text: "Banners, stickers, business cards, flyers, booklets, menus, invitations and food packaging." },
      { id: "signage", text: "3D letters, light boxes, neon, stainless steel signs, façades, and safety and parking signs." },
      { id: "display", text: "Roll-ups, counters, lama and forex stands, kiosks, stage branding and LED screen rental." },
      { id: "outdoor", text: "Vehicle wraps, building wraps, flags, unipoles and billboards." },
      { id: "gifts", text: "Corporate gift sets, giveaways, gift boxes, and Ramadan, Eid, Founding Day and National Day gifts." },
      { id: "fitout", text: "Wallpaper, glass partitions, CNC and laser cutting, decorative panels and landscaping." },
      { id: "services", text: "Graphic design, 3D visuals, installation, sign maintenance, websites and digital marketing." },
    ],
    whereTitle: "Where we work",
    where: [
      "You find us on As Sanabel Street in As Salhiyah, Riyadh. We make the work in our Riyadh workshop, then deliver and install it at your site.",
      "We have finished jobs in Riyadh, Jeddah and Dammam. For jobs outside Riyadh, transport and accommodation are separate lines in the quote.",
    ],
    orderTitle: "How to order",
    order: [
      { t: "Send the details", d: "Tell us on WhatsApp or in the quote form what you need, the size or quantity, the city and the date." },
      { t: "Get a quote", d: "We send an itemised quote in SAR. Delivery and installation have their own lines." },
      { t: "Approve the design", d: "You see the artwork before printing. For clothing we make a sample piece before a bulk order." },
      { t: "We make and deliver it", d: "We produce the work, then deliver it, and install it when your quote includes installation." },
    ],
    termsTitle: "Good to know before you order",
    terms: [
      "Quantity discounts apply to banners and stickers over 100 m², signs over 10 metres, and small items over 500 pieces.",
      "Stickers and banners can sometimes be printed the same day. Send your print-ready design and ask us.",
      "You pay by bank transfer, in the stages written on your quote.",
      "If something arrives defective or does not match what you approved, send photos within 7 days of delivery. We repair or remake it at our cost, or refund the item if we cannot.",
      "We print official emblems and other companies' logos only when you have permission to use them.",
    ],
    linksTitle: "See more",
    links: {
      projects: "Finished projects",
      contact: "Contact and quote form",
      refund: "Refund Policy",
      reviews: "Reviews on Google",
      sitemap: "All pages on this site",
    },
  },
  ar: {
    title: "من نحن: معلومات عن أول ستار للإنتاج",
    description:
      "معلومات عن شركة أول ستار للإنتاج في الرياض: ماذا ننفّذ، وأين نعمل في السعودية، وأوقات العمل وبيانات التواصل وخطوات الطلب.",
    h1: "عن أول ستار للإنتاج",
    sub: "أول ستار للإنتاج (All Star Productions) شركة فعاليات ومعارض ودعاية وإعلان ومطبعة في الرياض. نصمّم ونطبع ونصنّع ونركّب، ونوصل إلى جميع أنحاء السعودية.",
    factsTitle: "معلومات الشركة",
    facts: [
      { k: "الاسم", v: "أول ستار للإنتاج" },
      { k: "الاسم بالإنجليزية", v: "All Star Productions" },
      { k: "ماذا نقدّم", v: "تنظيم الفعاليات وأجنحة المعارض واللوحات والطباعة والملابس المطبوعة وهدايا الشركات" },
      { k: "الورشة", v: "الرياض، وليس لدينا فروع في مدن أخرى" },
      { k: "التوصيل", v: "جميع أنحاء المملكة العربية السعودية" },
      { k: "أوقات العمل", v: "من السبت إلى الخميس، 9:00 – 21:00. مغلق يوم الجمعة" },
      { k: "أول رد", v: "خلال ساعة واحدة في أوقات العمل" },
      { k: "اللغات", v: "العربية والإنجليزية، في المراسلات والتصاميم" },
      { k: "عملاؤنا", v: "شركات ومتاجر ومدارس وعيادات ومطاعم ومنظّمو فعاليات وعائلات" },
      { k: "تقييمات Google", v: `${reviewStats.rating} من 5 بناءً على ${reviewStats.count} تقييماً (${reviewStats.month.ar})` },
    ],
    makeTitle: "ماذا ننفّذ",
    makeSub: "كل مجموعة تفتح في قسم المنتجات، ولكل منتج صفحته الخاصة.",
    makes: [
      { id: "custom", text: "تيشيرتات وهوديات ويونيفورم وملابس رياضية وحقائب وكابات وأكواب وميداليات مفاتيح وبطاقات أسماء بشعارك." },
      { id: "print", text: "بنرات وستيكرات وكروت عمل وفلايرات وكتيبات وقوائم طعام ودعوات وتغليف أطعمة." },
      { id: "signage", text: "حروف بارزة ولوحات مضيئة ونيون ولوحات ستانلس ستيل وواجهات ولوحات السلامة والمواقف." },
      { id: "display", text: "رول أب وكاونترات وستاندات لاما وفوركس وأكشاك وتجهيز المسارح وتأجير شاشات LED." },
      { id: "outdoor", text: "تغليف السيارات والمباني والأعلام واليونيبول واللوحات الإعلانية." },
      { id: "gifts", text: "أطقم هدايا للشركات وتوزيعات وعلب هدايا، وهدايا رمضان والعيد ويوم التأسيس واليوم الوطني." },
      { id: "fitout", text: "ورق جدران وقواطع زجاجية وقص CNC وليزر وألواح زخرفية وتنسيق حدائق." },
      { id: "services", text: "تصميم جرافيك وتصاميم ثلاثية الأبعاد وتركيب وصيانة لوحات ومواقع إلكترونية وتسويق رقمي." },
    ],
    whereTitle: "أين نعمل",
    where: [
      "تجدنا في شارع السنابل بحي الصالحية في الرياض. ننفّذ العمل في ورشتنا بالرياض، ثم نوصله ونركّبه في موقعك.",
      "لدينا أعمال منجزة في الرياض وجدة والدمام. وفي الأعمال خارج الرياض، يظهر النقل والإقامة في بنود مستقلة ضمن عرض السعر.",
    ],
    orderTitle: "خطوات الطلب",
    order: [
      { t: "أرسل التفاصيل", d: "أخبرنا على واتساب أو في نموذج عرض السعر بما تحتاجه والمقاس أو الكمية والمدينة والموعد." },
      { t: "استلم عرض السعر", d: "نرسل عرض سعر مفصّلاً بالريال، والتوصيل والتركيب فيه بنود مستقلة." },
      { t: "اعتمد التصميم", d: "ترى التصميم قبل الطباعة. وفي الملابس ننفّذ قطعة عينة قبل طلب الكمية." },
      { t: "ننفّذ ونوصل", d: "ننفّذ العمل ثم نوصله، ونركّبه إذا كان التركيب ضمن عرض السعر." },
    ],
    termsTitle: "معلومات تهمك قبل الطلب",
    terms: [
      "يوجد خصم كمية للبنرات والستيكرات فوق 100 متر مربع، وللوحات فوق 10 أمتار، وللقطع الصغيرة فوق 500 قطعة.",
      "يمكن أحياناً طباعة الستيكرات والبنرات في اليوم نفسه. أرسل تصميمك الجاهز للطباعة واسألنا.",
      "الدفع بتحويل بنكي على المراحل المكتوبة في عرض السعر.",
      "إذا وصلك شيء فيه عيب أو لا يطابق ما اعتمدته، أرسل الصور خلال 7 أيام من التسليم. نصلحه أو نعيد تنفيذه على حسابنا، أو نعيد قيمته إذا تعذّر ذلك.",
      "نطبع الشعارات الرسمية وشعارات الشركات الأخرى فقط عندما يكون لديك إذن باستخدامها.",
    ],
    linksTitle: "المزيد",
    links: {
      projects: "أعمالنا المنجزة",
      contact: "التواصل وطلب عرض سعر",
      refund: "سياسة الاسترداد",
      reviews: "تقييماتنا على Google",
      sitemap: "جميع صفحات الموقع",
    },
  },
}

export const sitemapPage = {
  en: {
    title: "Sitemap: All Pages by Service and Product",
    description: "Every page on the All Star Productions website in one list: services in Riyadh, work in other cities, industries, products by group and policies.",
    h1: "Sitemap",
    sub: "Every page on this website in one list. Pick a service, a city, an industry or a product.",
    main: "Main pages",
    home: "Home",
    services: "Services in Riyadh",
    cities: "Other cities",
    policies: "Policies",
  },
  ar: {
    title: "خريطة الموقع: جميع الصفحات والخدمات والمنتجات",
    description: "جميع صفحات موقع أول ستار للإنتاج في قائمة واحدة: خدماتنا في الرياض، وأعمالنا في المدن الأخرى، والقطاعات، والمنتجات حسب المجموعة، والسياسات.",
    h1: "خريطة الموقع",
    sub: "جميع صفحات هذا الموقع في قائمة واحدة. اختر خدمة أو مدينة أو قطاعاً أو منتجاً.",
    main: "الصفحات الرئيسية",
    home: "الرئيسية",
    services: "خدماتنا في الرياض",
    cities: "مدن أخرى",
    policies: "السياسات",
  },
} satisfies Record<Locale, unknown>
