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
  /** Set when the page covers more than one city. */
  areas?: { en: string[]; ar: string[] }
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
        { q: "Which advertising agency services do you offer in Jeddah?", a: "Design, signs, vehicle wraps, displays, billboards and printing. We make the work in Riyadh and install it in Jeddah." },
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
        { q: "ما خدمات الدعاية والإعلان التي تقدّمونها في جدة؟", a: "التصميم واللوحات وتجليد المركبات وستاندات العرض واللوحات الإعلانية والطباعة. ننفّذ العمل في الرياض ونركّبه في جدة." },
        { q: "هل لديكم فرع في جدة؟", a: "لا. ورشتنا في الرياض، ونوصل ونركّب في جدة. وتتعامل مع فريق واحد على واتساب من أول سؤال حتى التركيب." },
        { q: "هل تقدّمون تركيب لوحات محلات في جدة؟", a: "نعم. أرسل الموقع والصور والمقاسات، فنصنع اللوحة في الرياض ونوصلها ونركّبها في الموقع." },
        { q: "أبحث عن مطابع في جدة، هل أطلب الطباعة فقط بدون تركيب؟", a: "نعم. نطبع الكروت والبروشورات والستيكرات والبنرات وغيرها في الرياض ونشحنها إليك في جدة." },
        { q: "ماذا تحتاجون لعرض سعر في جدة؟", a: "نوع العمل والمقاس والكمية والموقع في جدة والتاريخ المطلوب. ونرد عليك بعرض سعر مفصّل بالريال مع بيان الضريبة منفصلة." },
      ],
      linkLead: "في المنطقة الغربية؟ شاهد",
      link: "أعمالنا المنفّذة في جدة",
    },
  },
  {
    slug: "dammam-khobar",
    target: { ar: "لوحات الدمام", en: "advertising agency khobar" },
    areas: { en: ["Dammam", "Khobar"], ar: ["الدمام", "الخبر"] },
    works: [
      {
        ...img("dammam-factory-sign", 685, 426),
        product: "halo-lit-arabic-illuminated-letters",
        en: { title: "Halo-lit factory sign", text: "Dark letters and a large logo with white light behind them, high on an industrial building and readable from outside the fence at night.", alt: "Halo-lit company name and round logo on a factory wall in Dammam at night, with an installer on a boom lift" },
        ar: { title: "لوحة مصنع بإضاءة خلفية", text: "حروف داكنة وشعار كبير بإضاءة بيضاء من الخلف، في أعلى مبنى صناعي وتُقرأ ليلاً من خارج السور.", alt: "اسم شركة وشعار دائري بإضاءة خلفية على جدار مصنع في الدمام ليلاً، وفنّي على رافعة" },
      },
      {
        ...img("dammam-office-letters", 780, 474),
        product: "3d-led-letter-signage",
        en: { title: "Free-standing lit letters", text: "Red and white illuminated letters with a heart, standing on a low base inside a workplace as a photo spot for staff and visitors.", alt: "Free-standing red and white illuminated letters with a heart on a low base inside an office in Dammam" },
        ar: { title: "حروف مضيئة قائمة على قاعدة", text: "حروف مضيئة بالأحمر والأبيض مع قلب، على قاعدة منخفضة داخل مقر العمل، ركناً للتصوير للموظفين والزوار.", alt: "حروف مضيئة حمراء وبيضاء مع قلب على قاعدة منخفضة داخل مكتب في الدمام" },
      },
      {
        ...img("dammam-kiosk-hoarding", 580, 361),
        product: "building-wraps-hoarding-graphics",
        en: { title: "Kiosk sign and “coming soon” hoarding", text: "Printed graphics around a gelato kiosk before its opening, with the shop sign fitted above.", alt: "Gelato kiosk in Dammam behind a printed coming soon hoarding while two installers fit the sign above" },
        ar: { title: "لوحة كشك وسور «قريباً»", text: "جرافيك مطبوع حول كشك جيلاتو قبل افتتاحه، مع تركيب لوحة المحل في الأعلى.", alt: "كشك جيلاتو في الدمام خلف سور مطبوع يعلن الافتتاح قريباً، وفنّيان يركّبان اللوحة في الأعلى" },
      },
      {
        ...img("dammam-office-logo-panel", 750, 316),
        product: "entrance-arches-reception-branding",
        en: { title: "Backlit office logo panel", text: "Gold mirror-finish letters on a dark panel, with warm light around the edges, on the wall behind a desk.", alt: "Dark logo panel with gold mirror-finish letters and warm backlight on an office wall in Dammam" },
        ar: { title: "لوحة شعار مكتبية بإضاءة خلفية", text: "حروف ذهبية بلمعة المرآة على لوح داكن بإضاءة دافئة حول الأطراف، على الجدار خلف المكتب.", alt: "لوح شعار داكن بحروف ذهبية لامعة وإضاءة خلفية دافئة على جدار مكتب في الدمام" },
      },
    ],
    products: ["halo-lit-arabic-illuminated-letters", "3d-led-letter-signage", "stainless-steel-signage", "wayfinding-safety-signage", "road-parking-signs", "custom-branded-safety-sets", "building-wraps-hoarding-graphics", "kiosks", "entrance-arches-reception-branding", "lama-stands", "custom-wallpaper", "signage-maintenance"],
    en: {
      city: "Dammam & Khobar",
      title: "Signs & Advertising Agency for Dammam and Khobar",
      description: "Signs for factories, offices and shops in Dammam and Khobar: halo-lit letters, logo panels, kiosk signs, hoardings and safety signs, made and installed.",
      h1: "Signs and advertising in Dammam and Khobar",
      intro: [
        "From a factory name that has to be read at night to a logo behind a manager’s desk, All Star Productions makes and installs signs for companies in the Eastern Province.",
        "We are a Riyadh company. The sign is built and tested in our workshop, then our team brings it to Dammam or Khobar and fits it.",
      ],
      worksTitle: "Signs we finished in Dammam",
      adviceTitle: "Which sign suits your site?",
      advice: [
        { t: "Factories and warehouses", d: "Size the letters for the road, not for the gate. Tell us how far away drivers will be, and we suggest a letter height and show it on a photo of your building." },
        { t: "Industrial site access", d: "Many plants ask for permits, safety gear and a booked time for lifting equipment. Send us the site rules early so they are in the plan before the team travels." },
        { t: "Offices and receptions", d: "A backlit panel needs a power point behind it. Choose the place before painting or cladding the wall, so no cable shows." },
        { t: "Shops and kiosks before opening", d: "A printed hoarding hides the work and announces the opening. Order it with the shop sign so the colours and logo match." },
      ],
      productsTitle: "Signs and branding to order",
      faq: [
        { q: "Do you work as an advertising agency in Khobar, or only make signs?", a: "Both. We can design the artwork, print banners, stickers and vehicle graphics, and make the signs, then install them in Khobar or Dammam." },
        { q: "Is All Star Productions based in Dammam or Khobar?", a: "No, we are based in Riyadh. We make the work there and travel to the Eastern Province to install it." },
        { q: "Can you put a sign on a high factory wall?", a: "Yes. We need photos of the wall, its height and what it is made of, and whether a lift can reach it. The lifting equipment is included in the plan and the quote." },
        { q: "Do you make safety and parking signs for industrial sites?", a: "Yes. We make wayfinding, safety, road and parking signs, and they can be ordered together with the main company sign." },
        { q: "Do you work in Khobar and Dhahran too?", a: "Yes, we can deliver and install there. Tell us the exact location so transport is right in the quote." },
      ],
      linkLead: "In the Eastern Province? See",
      link: "the signs we finished in Dammam",
    },
    ar: {
      city: "الدمام والخبر",
      title: "لوحات الدمام والخبر: حروف مضيئة ولوحات مصانع",
      description: "لوحات في الدمام والخبر للمصانع والمكاتب والمحلات: حروف بإضاءة خلفية ولوحات شعار وأكشاك وأسوار مطبوعة ولوحات سلامة، تصنيع وتركيب.",
      h1: "لوحات ودعاية وإعلان في الدمام والخبر",
      intro: [
        "من اسم مصنع يجب أن يُقرأ ليلاً إلى شعار خلف مكتب المدير، تصنع أول ستار للإنتاج اللوحات وتركّبها للشركات في المنطقة الشرقية.",
        "نحن شركة في الرياض. تُصنع اللوحة وتُختبر في ورشتنا، ثم ينقلها فريقنا إلى الدمام أو الخبر ويركّبها.",
      ],
      worksTitle: "لوحات نفّذناها في الدمام",
      adviceTitle: "أي لوحة تناسب موقعك؟",
      advice: [
        { t: "المصانع والمستودعات", d: "اختر حجم الحروف بحسب بُعد الطريق لا البوابة. أخبرنا بالمسافة بين السائقين والمبنى، فنقترح ارتفاع الحروف ونعرضه على صورة مبناك." },
        { t: "دخول المواقع الصناعية", d: "تطلب مصانع كثيرة تصاريح ومعدات سلامة وموعداً محجوزاً لمعدات الرفع. أرسل اشتراطات الموقع مبكراً لتدخل في الخطة قبل سفر الفريق." },
        { t: "المكاتب والاستقبال", d: "تحتاج اللوحة ذات الإضاءة الخلفية إلى نقطة كهرباء خلفها. حدّد مكانها قبل دهان الجدار أو تكسيته حتى لا يظهر أي سلك." },
        { t: "المحلات والأكشاك قبل الافتتاح", d: "السور المطبوع يخفي الأعمال ويعلن عن الافتتاح. اطلبه مع لوحة المحل لتتطابق الألوان والشعار." },
      ],
      productsTitle: "لوحات وهوية يمكنك طلبها",
      faq: [
        { q: "هل مقر أول ستار في الدمام أو الخبر؟", a: "لا، مقرنا في الرياض. ننفّذ العمل هناك ونسافر إلى المنطقة الشرقية لتركيبه." },
        { q: "هل تركّبون لوحة على جدار مصنع مرتفع؟", a: "نعم. نحتاج إلى صور الجدار وارتفاعه ومادته، ومعرفة إن كانت الرافعة تصل إليه. وتدخل معدات الرفع في الخطة وعرض السعر." },
        { q: "هل تصنعون لوحات السلامة والمواقف للمواقع الصناعية؟", a: "نعم. نصنع اللوحات الإرشادية ولوحات السلامة والطرق والمواقف، ويمكن طلبها مع لوحة الشركة الرئيسية." },
        { q: "هل تعملون في الخبر والظهران أيضاً؟", a: "نعم، يمكننا التوصيل والتركيب هناك. أخبرنا بالموقع بالضبط ليكون النقل صحيحاً في عرض السعر." },
      ],
      linkLead: "في المنطقة الشرقية؟ شاهد",
      link: "اللوحات التي نفّذناها في الدمام",
    },
  },
]

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
/** Cities where we have finished this kind of work. */
export const citiesFor = (product: string) => cities.filter((c) => c.works.some((w) => w.product === product))
