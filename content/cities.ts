import type { Target } from "@/lib/targets"

// One page per city outside Riyadh, at /{lang}/{slug}, only where we have finished jobs with photos.
// Never copy one city's text to another. The owner confirmed all six Jeddah jobs and that they may be shown
// (2026-12-25); the text still names no client. Always
// say the workshop is in Riyadh: there is no branch elsewhere.

export type CityWork = {
  src: string
  width: number
  height: number
  /** Product page for this kind of work. */
  product: string
  en: { title: string; text: string; alt: string }
  ar: { title: string; text: string; alt: string }
}

export type CityCopy = {
  city: string
  title: string
  description: string
  h1: string
  intro: string[]
  worksTitle: string
  adviceTitle: string
  advice: { t: string; d: string }[]
  productsTitle: string
  faq: { q: string; a: string }[]
  /** Link to this page from product and Riyadh pages. */
  linkLead: string
  link: string
}

export type City = {
  slug: string
  /** The search this page is written for. No two pages may share one: the build checks. */
  target: Target
  works: CityWork[]
  products: string[]
  en: CityCopy
  ar: CityCopy
}

const img = (name: string, width: number, height: number) => ({ src: `/images/projects/${name}.jpg`, width, height })

export const cities: City[] = [
  {
    slug: "jeddah",
    target: { ar: "دعاية واعلان جدة", en: "advertising agency jeddah" },
    works: [
      {
        ...img("jeddah-building-letters", 1575, 619),
        product: "3d-led-letter-signage",
        en: { title: "Illuminated letters on a building corner", text: "White lit letters in Arabic and English on a green façade, placed on two sides so the name reads from both streets.", alt: "Green building façade in Jeddah with white illuminated letters in English and Arabic on two sides" },
        ar: { title: "حروف مضيئة على زاوية مبنى", text: "حروف بيضاء مضيئة بالعربية والإنجليزية على واجهة خضراء، على جهتين ليُقرأ الاسم من الشارعين.", alt: "واجهة مبنى خضراء في جدة عليها حروف بيضاء مضيئة بالعربية والإنجليزية من جهتين" },
      },
      {
        ...img("jeddah-truck-wrap", 1263, 667),
        product: "vehicle-wrapping-fleet-branding",
        en: { title: "Delivery truck wrap", text: "Full graphics on the side and back of a delivery truck, with the artwork running across the panel joints.", alt: "Red delivery truck in Jeddah with large printed graphics on its side and back" },
        ar: { title: "تجليد شاحنة توصيل", text: "جرافيك كامل على جانب شاحنة التوصيل وخلفها، مع امتداد التصميم فوق فواصل الألواح.", alt: "شاحنة توصيل حمراء في جدة عليها جرافيك مطبوع كبير على الجانب والخلف" },
      },
      {
        ...img("jeddah-store-displays", 1245, 706),
        product: "promotion-counters-display-cubes",
        en: { title: "In-store product displays", text: "Shaped shelf units on round bases with light strips, set up on a supermarket floor for a promotion.", alt: "Red shaped shelf displays on round illuminated bases inside a store in Jeddah" },
        ar: { title: "ستاندات عرض داخل المتجر", text: "وحدات أرفف بأشكال خاصة على قواعد دائرية بأشرطة إضاءة، جُهّزت داخل متجر لحملة ترويجية.", alt: "ستاندات عرض حمراء بأشكال خاصة على قواعد دائرية مضيئة داخل متجر في جدة" },
      },
      {
        ...img("jeddah-clinic-counters", 882, 493),
        product: "entrance-arches-reception-branding",
        en: { title: "Clinic counters and entrance branding", text: "Two counters with lit logos, tall printed panels behind them and a framed entrance in the same dark blue.", alt: "Two dark blue counters with illuminated logos and printed panels in a clinic lobby in Jeddah" },
        ar: { title: "كاونترات وهوية مدخل عيادة", text: "كاونتران بشعار مضيء، وخلفهما ألواح مطبوعة طويلة، ومدخل بإطار باللون الكحلي نفسه.", alt: "كاونتران كحليان بشعار مضيء وألواح مطبوعة في بهو عيادة في جدة" },
      },
      {
        ...img("jeddah-cafe-sign", 1306, 470),
        product: "acrylic-fabrication",
        en: { title: "Illuminated café sign in a mall", text: "A red lit script logo on the low wall around a café's seating area.", alt: "Red illuminated script sign on a dark wall around a café seating area in a Jeddah mall" },
        ar: { title: "لوحة كافيه مضيئة في مول", text: "شعار أحمر مضيء بخط متصل على الجدار المنخفض حول جلسات الكافيه.", alt: "لوحة حمراء مضيئة على جدار داكن حول جلسات كافيه في أحد مولات جدة" },
      },
      {
        ...img("jeddah-billboard", 1291, 724),
        product: "unipoles-billboards",
        en: { title: "Billboard with a raised phone", text: "A printed billboard face with a lit phone shape that stands above the top edge.", alt: "Blue roadside billboard at night in Jeddah with an illuminated phone shape rising above the edge" },
        ar: { title: "لوحة إعلانية بمجسم جوال", text: "واجهة إعلانية مطبوعة مع مجسم جوال مضيء يرتفع فوق حافة اللوحة.", alt: "لوحة إعلانية زرقاء ليلاً في جدة مع مجسم جوال مضيء يرتفع فوق الحافة" },
      },
    ],
    products: ["3d-led-letter-signage", "light-box-signage", "acp-cladding-facades", "acrylic-fabrication", "vehicle-wrapping-fleet-branding", "large-format-banner-printing", "unipoles-billboards", "promotion-counters-display-cubes", "danglers-pos-displays", "installation-removal", "business-cards-stationery-printing", "sticker-label-printing"],
    en: {
      city: "Jeddah",
      title: "Advertising Agency in Jeddah: Signs, Wraps & Printing",
      description: "Advertising and signage in Jeddah: illuminated letters, shop signs, truck wraps, billboards, in-store displays and printing. See finished jobs in the city.",
      h1: "Advertising, signs and printing in Jeddah",
      intro: [
        "Looking for an advertising agency in Jeddah that also makes the work? All Star Productions designs, prints and builds signs, vehicle wraps, displays and billboards for businesses in the city.",
        "Our workshop is in As Salhiyah, Riyadh. We make the job there, then deliver it to Jeddah and install it where the job needs it.",
      ],
      worksTitle: "Finished work in Jeddah",
      adviceTitle: "Planning a sign for Jeddah",
      advice: [
        { t: "Sea air and humidity", d: "Salt and moisture near the coast wear out metal and wiring sooner than in Riyadh. For outdoor signs, ask for aluminium or suitable stainless steel, sealed LED lighting and rust-resistant fixings." },
        { t: "Measure before we make", d: "Send photos of the wall, its width and height, and the nearest power point. For large or high signs we agree a site survey first, because a mistake is slow to fix from another city." },
        { t: "Permits", d: "Outdoor signs generally need approval from the municipality, and malls have their own rules. We prepare the drawings and specifications the application asks for." },
        { t: "Delivery and installation", d: "Transport and installation have their own lines in the quote, so you see their cost before you approve." },
      ],
      productsTitle: "What Jeddah businesses can order",
      faq: [
        { q: "Do you have a branch in Jeddah?", a: "No. Our workshop is in Riyadh, and we deliver and install in Jeddah. You deal with one team on WhatsApp from the first question to the installation." },
        { q: "Can you install a shop sign in Jeddah?", a: "Yes. Send the location, photos and measurements. We make the sign in Riyadh, deliver it and install it on site." },
        { q: "Can I order only printing, without installation?", a: "Yes. We print business cards, flyers, stickers, banners and other items in Riyadh and ship them to you in Jeddah." },
        { q: "What do you need for a quote in Jeddah?", a: "The type of work, the size, the quantity, the location in Jeddah and the date you need it. We reply with an itemised quote in SAR, with VAT shown separately." },
      ],
      linkLead: "In the west of the Kingdom? See",
      link: "our finished work in Jeddah",
    },
    ar: {
      city: "جدة",
      title: "دعاية وإعلان جدة: لوحات وتجليد سيارات وطباعة",
      description: "دعاية وإعلان ولوحات في جدة: حروف مضيئة ولوحات محلات وتجليد شاحنات ولوحات إعلانية وستاندات عرض وطباعة. شاهد أعمالاً منفّذة في المدينة.",
      h1: "دعاية وإعلان ولوحات وطباعة في جدة",
      intro: [
        "تبحث عن شركة دعاية وإعلان في جدة تنفّذ العمل بنفسها؟ تصمّم أول ستار للإنتاج اللوحات وتجليد المركبات وستاندات العرض واللوحات الإعلانية وتطبعها وتصنعها للأنشطة في المدينة.",
        "ورشتنا في حي الصالحية بالرياض. ننفّذ العمل فيها ثم نوصله إلى جدة ونركّبه عند الحاجة.",
      ],
      worksTitle: "أعمال منفّذة في جدة",
      adviceTitle: "قبل أن تطلب لوحة في جدة",
      advice: [
        { t: "هواء البحر والرطوبة", d: "الأملاح والرطوبة قرب الساحل تُتلف المعادن والتوصيلات أسرع من الرياض. للوحات الخارجية اطلب الألمنيوم أو الستانلس ستيل المناسب، وإضاءة LED معزولة، ومثبّتات مقاومة للصدأ." },
        { t: "القياس قبل التصنيع", d: "أرسل صور الجدار وعرضه وارتفاعه وأقرب نقطة كهرباء. وللوحات الكبيرة أو المرتفعة نتفق على معاينة الموقع أولاً، لأن تصحيح الخطأ من مدينة أخرى يأخذ وقتاً." },
        { t: "التصاريح", d: "تحتاج اللوحات الخارجية عادةً إلى موافقة الأمانة، وللمولات اشتراطاتها الخاصة. ونجهّز المخططات والمواصفات التي يطلبها التقديم." },
        { t: "التوصيل والتركيب", d: "للنقل والتركيب بنود مستقلة في عرض السعر، فتعرف تكلفتهما قبل أن توافق." },
      ],
      productsTitle: "ما يمكن طلبه في جدة",
      faq: [
        { q: "هل لديكم فرع في جدة؟", a: "لا. ورشتنا في الرياض، ونوصل ونركّب في جدة. وتتعامل مع فريق واحد على واتساب من أول سؤال حتى التركيب." },
        { q: "هل تقدّمون تركيب لوحات محلات في جدة؟", a: "نعم. أرسل الموقع والصور والمقاسات، فنصنع اللوحة في الرياض ونوصلها ونركّبها في الموقع." },
        { q: "أبحث عن مطابع في جدة، هل أطلب الطباعة فقط بدون تركيب؟", a: "نعم. نطبع الكروت والبروشورات والستيكرات والبنرات وغيرها في الرياض ونشحنها إليك في جدة." },
        { q: "ماذا تحتاجون لعرض سعر في جدة؟", a: "نوع العمل والمقاس والكمية والموقع في جدة والتاريخ المطلوب. ونرد عليك بعرض سعر مفصّل بالريال مع بيان الضريبة منفصلة." },
      ],
      linkLead: "في المنطقة الغربية؟ شاهد",
      link: "أعمالنا المنفّذة في جدة",
    },
  },
]

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
/** Cities where we have finished this kind of work. */
export const citiesFor = (product: string) => cities.filter((c) => c.works.some((w) => w.product === product))
