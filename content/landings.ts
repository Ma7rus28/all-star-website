import type { Target } from "@/lib/targets"
import type { Product } from "./products"
import { reviewStats } from "./reviews"

// Riyadh landing pages, one per service line, at /{lang}/riyadh/{slug}.
// Each targets the phrases people type when looking for a supplier in Riyadh.
// Venues are named as places clients exhibit, not as past projects.

export type LandingCopy = {
  title: string
  description: string
  h1: string
  intro: string[]
  servicesTitle: string
  services: string[]
  whyTitle: string
  why: { t: string; d: string }[]
  /** Comparison table under the services; the first cell links to the product page, or to `href` (path without the language). `more` adds a last cell with a link. */
  table?: { title: string; head: string[]; rows: { slug: string; href?: string; cells: string[]; more?: { href: string; text: string } }[] }
  /** Helps the visitor pick the right kind of supplier; `href` is a path without the language. */
  choose?: { title: string; intro: string; items: { t: string; d: string; href?: string; link?: string }[] }
  areaTitle: string
  area: string
  faq: { q: string; a: string }[]
  /** A highlighted service shown right under the header. */
  spotlight?: {
    eyebrow: string
    title: string
    intro: string
    points: { t: string; d: string }[]
    cta: string
    /** Pre-filled in the quote form's message. */
    needs: string
    /** Link to a fuller page about this service; `href` is a path without the language. */
    more?: { href: string; text: string }
    /** Title and description of the demo video, for its label and Google's video results. */
    videoTitle?: string
    videoDescription?: string
  }
}

export type Landing = {
  slug: string
  /** The search this page is written for. No two pages may share one: the build checks. */
  target: Target
  pillar: "events" | "exhibitions" | "advertising"
  /** Header photo, when the service area's own photo does not fit. */
  photo?: { src: string; alt: { en: string; ar: string }; contain?: boolean }
  /** Catalogue categories linked from this page. */
  productCats: Product["cat"][]
  /** Product page for each line of `services` (same order, null for none), so the list links to them. */
  serviceLinks?: (string | null)[]
  /** Hand-picked product slugs to list instead of whole categories (pages for one kind of event). */
  productSlugs?: string[]
  quoteService: "event" | "stand" | "advertising"
  /** Product pages linked from the spotlight block. */
  spotlightProducts?: string[]
  /** Self-hosted demo video shown in the spotlight block (click to play). */
  spotlightVideo?: { src: string; poster: string; width: number; height: number; uploaded: string; durationSeconds: number }
  en: LandingCopy
  ar: LandingCopy
}

const whyEn = [
  { t: "One team, start to finish", d: "Design, production, installation and the day itself are handled by the same Riyadh team, so nothing is lost between suppliers." },
  { t: "Itemised quotes in SAR", d: "Every line is priced separately and 15% VAT is shown on its own line. Nothing is added after you approve." },
  { t: "Arabic and English", d: "Briefs, artwork, signage and on-site staff in both languages." },
]
const whyAr = [
  { t: "فريق واحد من البداية للنهاية", d: "التصميم والإنتاج والتركيب ويوم الحدث نفسه يتولاها فريق واحد في الرياض، فلا يضيع شيء بين الموردين." },
  { t: "عروض أسعار مفصّلة بالريال", d: "كل بند مسعّر على حدة والضريبة 15% في بند مستقل، ولا يُضاف شيء بعد موافقتك." },
  { t: "بالعربية والإنجليزية", d: "الطلبات والتصاميم واللوحات وفريق الموقع باللغتين." },
]

export const landings: Landing[] = [
  {
    slug: "event-management-company",
    target: { ar: "تنظيم فعاليات", en: "event management company riyadh" },
    pillar: "events",
    productCats: ["display", "print", "custom", "gifts"],
    quoteService: "event",
    spotlightProducts: ["name-badges-name-tags", "event-giveaways-lanyards"],
    en: {
      title: "Event Management Company in Riyadh | All Star Productions",
      description: "Event management company in Riyadh: corporate events, conferences, product launches, gala dinners and National Day activations, with stage, AV and branding.",
      h1: "Event management company in Riyadh",
      intro: [
        "All Star Productions is an event management company that plans and runs corporate and public events in Riyadh: conferences and forums, product launches and openings, gala dinners, award nights and National Day and Founding Day activations.",
        "We bring the stage, lighting, sound, LED screens, branding and print, registration and ushers together under one team, so you deal with one supplier and one itemised quote.",
      ],
      servicesTitle: "Event management services in Riyadh",
      services: [
        "Conference, forum and seminar production",
        "Product launches, openings and brand activations",
        "Gala dinners, award ceremonies and private occasions",
        "National Day and Founding Day events",
        "Stage, truss, lighting, sound and LED screens",
        "Backdrops, media walls, signage and event print",
        "Accreditation: badges, QR check-in and access control",
        "Registration desks, ushers and crowd flow",
        "Photo and video coverage",
      ],
      whyTitle: "Why work with us",
      why: whyEn,
      areaTitle: "Where we work",
      area: "We set up events in hotels, halls, malls and outdoor venues across Riyadh, including Olaya, King Abdullah Financial District (KAFD), Al Malqa, Hittin and Diriyah, and travel to other Saudi cities on request.",
      spotlight: {
        eyebrow: "For event organisers",
        title: "Event accreditation: badges, QR check-in and access control",
        intro: "Accreditation is the first thing every guest meets at your event. We print the badges, run the check-in and control who goes where, so the doors open on time and each area only lets in the people it should.",
        points: [
          { t: "A badge for every guest", d: "Name, company and category printed in your event branding, each with its own QR code or barcode. Lanyards and holders supplied." },
          { t: "Fast check-in at the door", d: "Guests scan their badge at the registration desk instead of waiting while names are found on a list. Our team staffs the desks." },
          { t: "Access control by zone", d: "Each badge category opens only its own areas, such as VIP, speaker, media, staff and visitor zones, and is checked by scanning at the entrances." },
          { t: "A record of who attended", d: "Every check-in scan is recorded, so after the event you know who came." },
        ],
        cta: "Get a quote",
        needs: "Event accreditation: badges, QR / barcode check-in and access control",
        more: { href: "/riyadh/event-accreditation", text: "How event accreditation works, with a demo video" },
      },
      faq: [
        { q: "What kinds of events do you manage in Riyadh?", a: "Corporate conferences and forums, product launches, openings, gala dinners, award ceremonies, mall activations and National Day or Founding Day events, for audiences from a meeting room to a full hall." },
        { q: "Can you handle the stage, sound and screens as well as the branding?", a: "Yes. Staging, lighting, sound, LED screens, backdrops, signage and printed material can all be in one quote, so one team is responsible for how the event looks and runs." },
        { q: "How do I get a price for an event in Riyadh?", a: "Send the quote form with the date, venue, expected guests and what you need. We reply with questions if anything is unclear, then send an itemised quote in SAR with VAT shown separately." },
        { q: "Do you work outside Riyadh?", a: "Yes. Tell us the city in the form; transport and accommodation for events outside Riyadh appear as separate lines in the quote." },
        { q: "Do you provide event accreditation and access control in Riyadh?", a: "Yes. For event organisers we print a badge for every guest with a QR code or barcode, run check-in at the entrance by scanning the badge, and control who can enter each area, such as VIP, speaker, media and staff zones." },
        { q: "What makes All Star Productions different from other event management companies in Riyadh?", a: "We design, build and run the event with our own Riyadh team, make the branding, print and signage ourselves, and quote every item separately in SAR, so one company is responsible from the first 3D visual to the last guest leaving." },
      ],
    },
    ar: {
      title: "شركة تنظيم فعاليات ومعارض ومؤتمرات في الرياض",
      description: "شركة تنظيم فعاليات في الرياض لفعاليات الشركات والمؤتمرات وحفلات التدشين والعشاء واليوم الوطني. مسرح وصوت وشاشات وهوية وفريق موقع مع عروض أسعار مفصّلة.",
      h1: "شركة تنظيم فعاليات في الرياض",
      intro: [
        "أول ستار للإنتاج شركة تنظيم فعاليات تخطّط لفعاليات الشركات والفعاليات العامة في الرياض وتديرها: تنظيم المعارض والمؤتمرات والمنتديات، وحفلات التدشين والافتتاح، وحفلات العشاء وتوزيع الجوائز، وفعاليات اليوم الوطني ويوم التأسيس.",
        "نجمع المسرح والإضاءة والصوت وشاشات LED والهوية والمطبوعات والتسجيل والمنظّمين تحت فريق واحد، فتتعامل مع مورّد واحد وعرض سعر واحد مفصّل.",
      ],
      servicesTitle: "خدمات تنظيم الفعاليات في الرياض",
      services: [
        "تنظيم المعارض والمؤتمرات والندوات",
        "حفلات التدشين والافتتاح والحملات الميدانية",
        "حفلات العشاء وتوزيع الجوائز والمناسبات الخاصة",
        "فعاليات اليوم الوطني ويوم التأسيس",
        "المسرح والهياكل والإضاءة والصوت وشاشات LED",
        "الخلفيات والجدران الإعلامية واللوحات ومطبوعات الفعالية",
        "الاعتماد: البطاقات وتسجيل الحضور بـQR والتحكم في الدخول",
        "مكاتب التسجيل والمنظّمون وتنظيم الحشود",
        "التصوير الفوتوغرافي والفيديو",
      ],
      whyTitle: "لماذا نحن",
      why: whyAr,
      areaTitle: "أين نعمل",
      area: "نجهّز الفعاليات في الفنادق والقاعات والمولات والمواقع الخارجية في أنحاء الرياض، ومنها العليا ومركز الملك عبدالله المالي والملقا وحطين والدرعية، وننتقل إلى مدن المملكة الأخرى عند الطلب.",
      spotlight: {
        eyebrow: "لمنظّمي الفعاليات",
        title: "اعتماد الفعاليات: البطاقات وتسجيل الحضور بـQR والتحكم في الدخول",
        intro: "الاعتماد أول ما يقابله كل ضيف في فعاليتك. نطبع البطاقات وندير تسجيل الحضور ونتحكم في من يدخل أين، فتُفتح الأبواب في موعدها ولا تدخل كل منطقة إلا الأشخاص المسموح لهم.",
        points: [
          { t: "بطاقة لكل ضيف", d: "الاسم والشركة والفئة مطبوعة بهوية فعاليتك، ولكل بطاقة رمز QR أو باركود خاص بها. مع الأشرطة والحوامل." },
          { t: "تسجيل حضور سريع عند المدخل", d: "يمسح الضيف بطاقته عند مكتب التسجيل بدل الانتظار حتى يُعثر على اسمه في قائمة. ويتولى فريقنا مكاتب التسجيل." },
          { t: "التحكم في الدخول حسب المنطقة", d: "كل فئة بطاقة تفتح مناطقها فقط، مثل كبار الشخصيات والمتحدثين والإعلام والفريق والزوار، ويُتحقق منها بالمسح عند المداخل." },
          { t: "سجلّ بمن حضر", d: "يُسجَّل كل مسح عند الدخول، فتعرف بعد الفعالية من حضر." },
        ],
        cta: "اطلب عرض سعر",
        needs: "اعتماد الفعالية: بطاقات، تسجيل حضور بـQR أو باركود، والتحكم في الدخول",
        more: { href: "/riyadh/event-accreditation", text: "كيف يعمل اعتماد الفعاليات، مع فيديو توضيحي" },
      },
      faq: [
        { q: "ما أنواع الفعاليات التي تنظّمونها في الرياض؟", a: "المعارض والمؤتمرات ومنتديات الشركات، وحفلات التدشين والافتتاح، وحفلات العشاء وتوزيع الجوائز، والحملات في المولات، وفعاليات اليوم الوطني ويوم التأسيس، من قاعة اجتماعات إلى قاعة كاملة." },
        { q: "هل تتولون المسرح والصوت والشاشات إلى جانب الهوية؟", a: "نعم. المسرح والإضاءة والصوت وشاشات LED والخلفيات واللوحات والمطبوعات يمكن أن تكون في عرض سعر واحد، فيكون فريق واحد مسؤولاً عن شكل الفعالية وسيرها." },
        { q: "كيف أحصل على سعر لفعالية في الرياض؟", a: "أرسل نموذج عرض السعر مع التاريخ والموقع وعدد الضيوف المتوقع وما تحتاجه. نعود إليك بأسئلة إن لزم، ثم نرسل عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
        { q: "هل تعملون خارج الرياض؟", a: "نعم. اذكر المدينة في النموذج، وتظهر تكاليف النقل والإقامة للفعاليات خارج الرياض في بنود مستقلة في العرض." },
        { q: "هل تقدّمون اعتماد الفعاليات والتحكم في الدخول في الرياض؟", a: "نعم. لمنظّمي الفعاليات نطبع بطاقة لكل ضيف تحمل رمز QR أو باركود، وندير تسجيل الحضور عند المدخل بمسح البطاقة، ونتحكم في من يدخل كل منطقة، مثل مناطق كبار الشخصيات والمتحدثين والإعلام والفريق." },
        { q: "ما الذي يميّز أول ستار للإنتاج عن شركات تنظيم الفعاليات الأخرى في الرياض؟", a: "نصمّم الفعالية وننفّذها وندير يومها بفريقنا في الرياض، ونصنع الهوية والمطبوعات واللوحات بأنفسنا، ونسعّر كل بند على حدة بالريال، فتكون شركة واحدة مسؤولة من أول تصور ثلاثي الأبعاد حتى مغادرة آخر ضيف." },
      ],
    },
  },
  {
    slug: "exhibition-stand-builders",
    target: { ar: "بوث معرض", en: "exhibition booth" },
    pillar: "exhibitions",
    productCats: ["display", "print", "fitout"],
    quoteService: "stand",
    // 3D design of our own booth, not a finished job: always call it a 3D design.
    spotlightVideo: {
      src: "/videos/exhibition-booth-3d-design.mp4",
      poster: "/videos/exhibition-booth-3d-design.jpg",
      width: 1280,
      height: 720,
      uploaded: "2026-12-31",
      durationSeconds: 8,
    },
    en: {
      title: "Exhibition Booth & Stand Builders in Riyadh",
      description: "Exhibition booth and stand builders in Riyadh: custom stand design with 3D visuals, fabrication, graphics, lighting, installation and dismantling.",
      h1: "Exhibition booth and stand builders in Riyadh",
      intro: [
        "We design, build, install and dismantle exhibition booths and stands for companies showing at trade fairs and conferences in Riyadh, from shell-scheme upgrades to custom double-deck stands and country pavilions.",
        "You get 3D visuals to approve before anything is built, then fabrication, graphics, lighting and AV, and a team on site for build-up and breakdown.",
      ],
      servicesTitle: "Exhibition services in Riyadh",
      services: [
        "Custom stand design with 3D visuals",
        "Fabrication, joinery, finishing and flooring",
        "Shell-scheme upgrades and modular stands",
        "Country, group and sponsor pavilions",
        "Printed graphics, light boxes and LED walls",
        "Furniture, counters and storage",
        "Build-up, on-site support and dismantling",
        "Storage between shows",
      ],
      whyTitle: "Why work with us",
      why: whyEn,
      areaTitle: "Where we build",
      area: "Planning a show at the Riyadh Front Exhibition & Conference Center, the Riyadh International Convention & Exhibition Center or a hotel ballroom? Tell us the venue, hall and stand number and we will work to the organiser's rules and build-up times.",
      spotlight: {
        eyebrow: "3D design",
        title: "See your booth in 3D before we build it",
        intro: "This is a 3D design of an All Star Productions booth. We prepare the same kind of visual for your stand, so you can check the layout, colours and signs and ask for changes before production starts.",
        points: [
          { t: "Your logo and signs", d: "On the back wall, the top frame, the counter and the screen." },
          { t: "Space to show products", d: "Shelves for display, and a counter for welcoming visitors." },
          { t: "A place to talk", d: "A table and stools for short meetings, and a door to a storage room." },
          { t: "Light and finishes", d: "Spotlights on the wall, light strips along the floor and counter, and wood slats." },
        ],
        cta: "Get a quote",
        needs: "Exhibition booth with a 3D design",
        videoTitle: "3D design of an exhibition booth",
        videoDescription: "An 8-second walk around an All Star Productions booth design, from the front corner to the back wall.",
      },
      faq: [
        { q: "What do you need to design an exhibition booth?", a: "The event name, the booth size and number of open sides, your logo and what you will show. We prepare a 3D visual for you to approve before building." },
        { q: "Are you an exhibition planner or a stand builder?", a: "Both. Most of our exhibition work is stand design and build: we plan the layout, graphics, deadlines and build-up with you, then design, build, install and dismantle the stand. Country and group pavilions are planned the same way. We also organise complete exhibitions; send us the brief and we will scope it with you." },
        { q: "Do you design the stand or only build it?", a: "Both. We can design the stand from your brief with 3D visuals, or build a design you already have." },
        { q: "What size of stand can you build?", a: "From small shell-scheme upgrades to large custom and double-deck space-only stands and pavilions. Send the stand size and the show rules and we will confirm what is possible." },
        { q: "Do you handle organiser approvals and build-up?", a: "We prepare the drawings organisers usually ask for and manage build-up and dismantling on site. Tell us the show so we can check its deadlines and rules." },
        { q: "How do I get a quote for an exhibition stand in Riyadh?", a: "Send the quote form with the show name, dates, stand size and what you want on the stand. You receive an itemised quote in SAR with VAT shown separately." },
      ],
    },
    ar: {
      title: "تصميم بوث معرض وأجنحة معارض في الرياض",
      description: "تصميم بوث معرض وتنفيذ أجنحة المعارض في الرياض: تصميم خاص بمجسمات ثلاثية الأبعاد، تصنيع، جرافيك، إضاءة، تركيب وفكّ للمعارض التجارية والأجنحة الوطنية.",
      h1: "تصميم وتنفيذ بوث وأجنحة المعارض في الرياض",
      intro: [
        "نصمّم بوث المعرض أو الجناح ونصنّعه ونركّبه ونفكّه للشركات المشاركة في المعارض التجارية والمؤتمرات في الرياض، من تطوير الأجنحة الجاهزة إلى الأجنحة الخاصة بطابقين والأجنحة الوطنية.",
        "تستلم مجسمات ثلاثية الأبعاد لاعتمادها قبل البدء، ثم التصنيع والجرافيك والإضاءة والأنظمة المرئية، وفريقاً في الموقع للتركيب والفكّ.",
      ],
      servicesTitle: "خدمات المعارض في الرياض",
      services: [
        "تصميم أجنحة خاصة بمجسمات ثلاثية الأبعاد",
        "التصنيع والنجارة والتشطيب والأرضيات",
        "تطوير الأجنحة الجاهزة والأجنحة المعيارية",
        "الأجنحة الوطنية والمشتركة وأجنحة الرعاة",
        "الجرافيك المطبوع والصناديق المضيئة وشاشات LED",
        "الأثاث والكاونترات والتخزين",
        "التركيب والدعم في الموقع والفكّ",
        "التخزين بين المعارض",
      ],
      whyTitle: "لماذا نحن",
      why: whyAr,
      areaTitle: "أين ننفّذ",
      area: "تشارك في معرض بمركز الرياض للمعارض والمؤتمرات (واجهة الرياض) أو مركز الرياض الدولي للمؤتمرات والمعارض أو قاعة فندق؟ أخبرنا بالموقع والقاعة ورقم الجناح، ونعمل وفق اشتراطات المنظّم ومواعيد التركيب.",
      spotlight: {
        eyebrow: "تصميم ثلاثي الأبعاد",
        title: "شاهد البوث بتصميم ثلاثي الأبعاد قبل التنفيذ",
        intro: "هذا تصميم ثلاثي الأبعاد لبوث أول ستار للإنتاج. نجهّز لجناحك تصميماً مثله، فتراجع توزيع المساحة والألوان واللوحات وتطلب التعديلات قبل بدء التصنيع.",
        points: [
          { t: "شعارك ولوحاتك", d: "على الجدار الخلفي والإطار العلوي والكاونتر والشاشة." },
          { t: "مساحة لعرض المنتجات", d: "أرفف للعرض، وكاونتر لاستقبال الزوار." },
          { t: "مكان للحديث مع الزوار", d: "طاولة وكراسي للاجتماعات القصيرة، وباب لغرفة تخزين." },
          { t: "الإضاءة والتشطيب", d: "سبوت لايت على الجدار، وشرائط إضاءة حول الأرضية والكاونتر، وشرائح خشبية." },
        ],
        cta: "اطلب عرض سعر",
        needs: "بوث معرض مع تصميم ثلاثي الأبعاد",
        videoTitle: "تصميم ثلاثي الأبعاد لبوث معرض",
        videoDescription: "جولة من 8 ثوانٍ في تصميم بوث أول ستار للإنتاج، من الزاوية الأمامية إلى الجدار الخلفي.",
      },
      faq: [
        { q: "ماذا تحتاجون لتصميم بوث معرض؟", a: "اسم المعرض ومقاس البوث وعدد الجهات المفتوحة وشعارك وما ستعرضه. ونجهّز تصميماً ثلاثي الأبعاد لتعتمده قبل التنفيذ." },
        { q: "هل تتولون تنظيم المعارض أم تنفيذ الأجنحة فقط؟", a: "الاثنان. معظم أعمالنا في المعارض تصميم الأجنحة وتنفيذها: نخطّط معك لمخطط الجناح والجرافيك والمواعيد والتركيب، ثم نصمّم الجناح وننفّذه ونركّبه ونفكّه، والأجنحة الوطنية والمشتركة تُنظَّم بالطريقة نفسها. وننظّم كذلك معارض كاملة؛ أرسل لنا التفاصيل لنحدّد النطاق معك." },
        { q: "هل تصمّمون الجناح أم تنفّذونه فقط؟", a: "الاثنان. نصمّم الجناح من طلبك بمجسمات ثلاثية الأبعاد، أو ننفّذ تصميماً جاهزاً لديك." },
        { q: "ما حجم الأجنحة التي تنفّذونها؟", a: "من تطوير الأجنحة الجاهزة الصغيرة إلى الأجنحة الخاصة الكبيرة والأجنحة بطابقين والأجنحة الوطنية. أرسل مساحة الجناح واشتراطات المعرض ونؤكد لك الممكن." },
        { q: "هل تتولون موافقات المنظّم والتركيب؟", a: "نجهّز المخططات التي يطلبها المنظّمون عادة، وندير التركيب والفكّ في الموقع. أخبرنا باسم المعرض لنراجع مواعيده واشتراطاته." },
        { q: "كيف أحصل على عرض سعر لجناح معرض في الرياض؟", a: "أرسل نموذج عرض السعر مع اسم المعرض وتواريخه ومساحة الجناح وما تريده فيه. تستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
      ],
    },
  },
  {
    slug: "advertising-signage-printing",
    target: { ar: "شركة دعاية واعلان الرياض", en: "advertising agency in riyadh" },
    pillar: "advertising",
    productCats: ["signage", "outdoor", "print", "services"],
    serviceLinks: [
      "graphic-design",
      "3d-led-letter-signage",
      "light-box-signage",
      "large-format-banner-printing",
      "building-wraps-hoarding-graphics",
      "vehicle-wrapping-fleet-branding",
      "flags-pole-banners",
      "wayfinding-safety-signage",
      "business-cards-stationery-printing",
      null,
    ],
    quoteService: "advertising",
    en: {
      title: "Advertising Agency in Riyadh: Signage, Printing & Exhibitions",
      description: "Advertising company in Riyadh for branding, shop signs, 3D LED letters, banners, vehicle wraps, printing and exhibition stands, designed and installed.",
      h1: "Advertising company in Riyadh for branding, signage, printing and exhibitions",
      intro: [
        "All Star Productions is an advertising company in As Salhiyah, Riyadh. We design brand identities, make and install shop signs and 3D LED letters, print banners, stickers and stationery, wrap vehicles and buildings, and build exhibition stands.",
        "Artwork, printing, fabrication and installation are handled by one team, and our installers fit signs and graphics on site across the city.",
      ],
      servicesTitle: "Advertising services in Riyadh",
      services: [
        "Logos, brand identity and artwork",
        "Shop-front signs and 3D LED letters",
        "Light boxes, hanging signs and LED neon",
        "Large-format banner and backdrop printing",
        "Building wraps, hoardings and window graphics",
        "Vehicle wrapping and fleet branding",
        "Flags, pole banners and National Day branding",
        "Wayfinding and safety signage",
        "Business stationery, stickers and labels",
        "Exhibition stands, designed and built",
      ],
      whyTitle: "Why work with us",
      why: [
        ...whyEn,
        { t: `Rated ${reviewStats.rating} on Google`, d: `From ${reviewStats.count} customer reviews (${reviewStats.month.en}). You can read them all on our Google Business Profile.` },
      ],
      table: {
        title: "What each service includes",
        head: ["Service", "What is included", "Materials and options", "See more"],
        rows: [
          { slug: "graphic-design", cells: ["Branding and logo design", "Logo, brand identity and print-ready artwork", "Arabic and English typography"], more: { href: "/products/graphic-design", text: "About our design work" } },
          { slug: "3d-led-letter-signage", cells: ["Shop signs and 3D letters", "Site survey, fabrication, wiring and installation", "Acrylic, stainless steel or aluminium; front-lit, back-lit or not lit"], more: { href: "/projects#bedowin-storefront-sign", text: "A lit shop sign we made" } },
          { slug: "large-format-banner-printing", cells: ["Banner printing", "Artwork check, printing, finishing and installation", "Flex, coated, blockout and mesh, in custom sizes"], more: { href: "/products/large-format-banner-printing", text: "Banner options" } },
          { slug: "sticker-label-printing", cells: ["Stickers and wall graphics", "Printing, cutting to shape and application on site", "Vinyl, frosted film and one-way-vision film"], more: { href: "/projects#contour-wall-graphics", text: "A full wall we covered" } },
          { slug: "vehicle-wrapping-fleet-branding", cells: ["Vehicle branding", "Design for the vehicle model, printing, lamination and application", "Full wrap, partial wrap or cut lettering"], more: { href: "/projects#joint-clinic-van-branding", text: "A van we branded (video)" } },
          { slug: "exhibition-stands", href: "/riyadh/exhibition-stand-builders", cells: ["Exhibition stands", "3D visuals, fabrication, graphics, build-up and dismantling", "Custom stands, shell-scheme upgrades and pavilions"], more: { href: "/projects#cat-idea-exhibition-stand", text: "A two-bay stand we built" } },
        ],
      },
      choose: {
        title: "Which type of advertising company do you need?",
        intro: "\"Advertising company\" covers very different businesses in Riyadh. Start from what you need made.",
        items: [
          { t: "Signs, printing and installation", d: "Choose a company that makes and fits the work itself. This is the core of what we do.", href: "/riyadh/printing-press", link: "What we print" },
          { t: "A stand at an exhibition", d: "Choose a stand builder who shows you a 3D visual first and stays for build-up and dismantling. We do this too.", href: "/riyadh/exhibition-stand-builders", link: "Exhibition stands" },
          { t: "A new logo or brand identity", d: "Choose a designer who also thinks about how it will look on a sign, a card and a van. Our designers prepare all of these.", href: "/products/graphic-design", link: "Logo and graphic design" },
          { t: "TV campaigns and media buying", d: "A full-service media agency is the better fit. We can produce the signs, banners and stands that go with the campaign." },
        ],
      },
      areaTitle: "Where we install",
      area: "We survey, deliver and install across Riyadh, from shop fronts on King Fahd Road and Tahlia Street to malls, offices, compounds and construction sites, and ship printed work to other Saudi cities.",
      faq: [
        { q: "What does an advertising company in Riyadh do?", a: "It depends on the company. Some plan media campaigns; others produce the advertising people see in the street. All Star Productions does the second: design, signs, printing, vehicle and building wraps and exhibition stands, with installation." },
        { q: "Do you handle branding and exhibitions too?", a: "Yes. We design logos and brand identities, and we design, build, install and dismantle exhibition stands, so your sign, your print and your stand follow one identity." },
        { q: "Are you an advertising agency or a print shop?", a: "Both. As an advertising agency in Riyadh we design the work, and the same team prints, builds and installs it." },
        { q: "Do you install signs, or only make them?", a: "Both. We survey the site, fabricate the sign and install it, including wiring for illuminated signs." },
        { q: "Can you make signs in Arabic and English?", a: "Yes. Signs, letters and graphics can be Arabic, English or bilingual, set in your brand typeface." },
        { q: "Do I need a permit for a shop sign in Riyadh?", a: "Exterior signs in Riyadh generally need municipal approval. We supply the drawings and specifications the application needs; tell us the location and we will advise on the next step." },
        { q: "How do I get a price for signage or printing?", a: "Send the quote form with the size, quantity, location and date. You receive an itemised quote in SAR with VAT shown separately." },
      ],
    },
    ar: {
      title: "شركة دعاية وإعلان في الرياض: لوحات وطباعة ومعارض",
      description: "شركة دعاية وإعلان في الرياض للهوية البصرية ولوحات المحلات والحروف البارزة والبنرات وتغليف السيارات والمطبوعات وأجنحة المعارض، مع التصميم والتركيب.",
      h1: "شركة دعاية وإعلان في الرياض للهوية واللوحات والطباعة والمعارض",
      intro: [
        "أول ستار للإنتاج شركة دعاية وإعلان في حي الصالحية بالرياض. نصمّم الهوية البصرية، ونصنع لوحات المحلات والحروف البارزة المضيئة ونركّبها، ونطبع البنرات والستيكرات ومطبوعات الشركات، ونغلّف السيارات والمباني، وننفّذ أجنحة المعارض.",
        "التصميم والطباعة والتصنيع والتركيب يتولاها فريق واحد، ويركّب فنيّونا اللوحات والملصقات في الموقع في أنحاء المدينة.",
      ],
      servicesTitle: "خدمات الدعاية والإعلان في الرياض",
      services: [
        "الشعارات والهوية البصرية والتصاميم",
        "لوحات محلات وواجهات وحروف بارزة مضيئة",
        "الصناديق المضيئة واللوحات المعلّقة ونيون LED",
        "طباعة البنرات والخلفيات بالمقاسات الكبيرة",
        "تغليف المباني وأسوار المشاريع وملصقات النوافذ",
        "تغليف السيارات وهوية الأساطيل",
        "الأعلام وبنرات الأعمدة وهوية اليوم الوطني",
        "اللوحات الإرشادية ولوحات السلامة",
        "مطبوعات الشركات والملصقات والليبل",
        "تصميم أجنحة المعارض وتنفيذها",
      ],
      whyTitle: "لماذا نحن",
      why: [
        ...whyAr,
        { t: `تقييمنا ${reviewStats.rating} على Google`, d: `بناءً على ${reviewStats.count} تقييماً من العملاء (${reviewStats.month.ar}). يمكنك قراءتها كلها في ملفنا على Google.` },
      ],
      table: {
        title: "ماذا تشمل كل خدمة",
        head: ["الخدمة", "ماذا تشمل", "الخامات والخيارات", "شاهد المزيد"],
        rows: [
          { slug: "graphic-design", cells: ["الهوية وتصميم الشعار", "الشعار والهوية البصرية وملفات جاهزة للطباعة", "خطوط عربية وإنجليزية"], more: { href: "/products/graphic-design", text: "عن أعمال التصميم لدينا" } },
          { slug: "3d-led-letter-signage", cells: ["لوحات المحلات والحروف البارزة", "معاينة الموقع والتصنيع والتمديد الكهربائي والتركيب", "أكريليك أو ستانلس ستيل أو ألمنيوم، بإضاءة أمامية أو خلفية أو بدون إضاءة"], more: { href: "/projects#bedowin-storefront-sign", text: "لوحة محل مضيئة نفّذناها" } },
          { slug: "large-format-banner-printing", cells: ["طباعة البنرات", "مراجعة الملف والطباعة والتشطيب والتركيب", "فلكس ومطلي وبلاك آوت ومِش، بمقاسات حسب الطلب"], more: { href: "/products/large-format-banner-printing", text: "خيارات البنرات" } },
          { slug: "sticker-label-printing", cells: ["الستيكرات وجرافيك الجدران", "الطباعة والقص حسب الشكل والتركيب في الموقع", "فينيل وفيلم مثلّج وفيلم رؤية باتجاه واحد"], more: { href: "/projects#contour-wall-graphics", text: "جدار كامل غطّيناه" } },
          { slug: "vehicle-wrapping-fleet-branding", cells: ["هوية المركبات", "تصميم يناسب موديل المركبة والطباعة والسلوفان والتركيب", "تغليف كامل أو جزئي أو حروف مقصوصة"], more: { href: "/projects#joint-clinic-van-branding", text: "فان نفّذنا هويته (فيديو)" } },
          { slug: "exhibition-stands", href: "/riyadh/exhibition-stand-builders", cells: ["أجنحة المعارض", "تصميم ثلاثي الأبعاد وتصنيع وجرافيك وتركيب وفكّ", "أجنحة خاصة وتطوير الأجنحة الجاهزة والأجنحة الوطنية"], more: { href: "/projects#cat-idea-exhibition-stand", text: "جناح من قسمين نفّذناه" } },
        ],
      },
      choose: {
        title: "أي نوع من شركات الدعاية والإعلان تحتاج؟",
        intro: "عبارة «شركة دعاية وإعلان» تشمل في الرياض شركات مختلفة جداً. ابدأ بما تريد تنفيذه.",
        items: [
          { t: "لوحات وطباعة وتركيب", d: "اختر شركة تصنع العمل وتركّبه بنفسها. هذا أساس عملنا.", href: "/riyadh/printing-press", link: "ماذا نطبع" },
          { t: "جناح في معرض", d: "اختر منفّذ أجنحة يعرض عليك تصميماً ثلاثي الأبعاد أولاً ويتابع التركيب والفكّ. وهذا من خدماتنا أيضاً.", href: "/riyadh/exhibition-stand-builders", link: "أجنحة المعارض" },
          { t: "شعار أو هوية جديدة", d: "اختر مصمّماً يفكّر أيضاً في شكل الشعار على اللوحة والكرت والسيارة. مصمّمونا يجهّزون ذلك كله.", href: "/products/graphic-design", link: "تصميم الشعار والجرافيك" },
          { t: "حملات التلفزيون وشراء المساحات الإعلانية", d: "الأنسب لك وكالة إعلامية متكاملة. ويمكننا إنتاج اللوحات والبنرات والأجنحة المرافقة للحملة." },
        ],
      },
      areaTitle: "أين نركّب",
      area: "نعاين ونوصّل ونركّب في أنحاء الرياض، من واجهات المحلات في طريق الملك فهد وشارع التحلية إلى المولات والمكاتب والمجمعات ومواقع الإنشاء، ونشحن المطبوعات إلى مدن المملكة الأخرى.",
      faq: [
        { q: "ماذا تقدّم شركة الدعاية والإعلان في الرياض؟", a: "يختلف ذلك من شركة إلى أخرى. بعضها يخطّط الحملات الإعلامية، وبعضها ينتج الإعلانات التي يراها الناس في الشارع. أول ستار للإنتاج من النوع الثاني: تصميم ولوحات وطباعة وتغليف سيارات ومبانٍ وأجنحة معارض، مع التركيب." },
        { q: "هل تنفّذون الهوية البصرية والمعارض أيضاً؟", a: "نعم. نصمّم الشعارات والهويات البصرية، ونصمّم أجنحة المعارض ونصنّعها ونركّبها ونفكّها، فتكون اللوحة والمطبوعات والجناح بهوية واحدة." },
        { q: "هل أنتم شركة دعاية وإعلان أم مطبعة؟", a: "الاثنان معاً. نحن شركة دعاية وإعلان في الرياض نصمّم العمل، والفريق نفسه يطبعه ويصنعه ويركّبه." },
        { q: "هل تركّبون اللوحات أم تصنعونها فقط؟", a: "الاثنان. نعاين الموقع ونصنّع اللوحة ونركّبها، بما في ذلك التمديد الكهربائي للوحات المضيئة." },
        { q: "هل تنفّذون لوحات بالعربية والإنجليزية؟", a: "نعم. اللوحات والحروف والجرافيك بالعربية أو الإنجليزية أو باللغتين، وبخط علامتك." },
        { q: "هل أحتاج تصريحاً للوحة محل في الرياض؟", a: "اللوحات الخارجية في الرياض تحتاج عادةً إلى موافقة البلدية. نوفّر المخططات والمواصفات التي يحتاجها الطلب؛ أخبرنا بالموقع ونرشدك للخطوة التالية." },
        { q: "كيف أحصل على سعر للوحات أو الطباعة؟", a: "أرسل نموذج عرض السعر مع المقاس والكمية والموقع والتاريخ. تستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
      ],
    },
  },
  {
    slug: "signage-company",
    target: { ar: "محل لوحات", en: "signage company riyadh" },
    pillar: "advertising",
    photo: {
      src: "/images/projects/bedowin-storefront-sign.jpg",
      alt: {
        en: "Black 3D letter shop sign with lit edges above a glass store entrance, made by All Star Productions",
        ar: "لوحة محل بحروف بارزة سوداء وحواف مضيئة فوق مدخل زجاجي، من تنفيذ أول ستار للإنتاج",
      },
    },
    productCats: ["signage"],
    serviceLinks: [
      "3d-led-letter-signage",
      "light-box-signage",
      "stainless-steel-signage",
      "halo-lit-arabic-illuminated-letters",
      "led-neon-signs",
      "wayfinding-safety-signage",
      "acp-cladding-facades",
      "installation-removal",
      "signage-maintenance",
    ],
    quoteService: "advertising",
    en: {
      title: "Signage Company in Riyadh: Sign Boards & 3D Letters",
      description: "Signage company in Riyadh that designs, makes and installs sign boards, 3D LED letters, light boxes, metal and neon signs, with site survey and maintenance.",
      h1: "Signage company in Riyadh",
      intro: [
        "All Star Productions is a signage company in As Salhiyah, Riyadh. We design, make, install and maintain sign boards for shops, restaurants, clinics, offices and buildings.",
        "Send a photo of the front and the name you want on it. We check the site, prepare a design for you to approve, build the sign in our workshop and fit it.",
      ],
      servicesTitle: "Signs we make",
      services: [
        "3D letters, lit or unlit",
        "Light box signs",
        "Stainless steel letters and plates",
        "Halo-lit and Arabic calligraphy signs",
        "LED neon signs",
        "Wayfinding and safety signs",
        "ACP cladding behind the sign",
        "Sign installation and removal",
        "Sign repair and maintenance",
      ],
      whyTitle: "What to check before you choose a sign company",
      why: [
        { t: "Who makes and fits the sign", d: "Ask if design, fabrication, wiring and installation come from one company. With us they do, so one team answers for the result." },
        { t: "Finished signs you can see", d: "Ask for photos of real jobs, not only 3D drawings. Ours are on the Projects page." },
        { t: "What happens after installation", d: "LEDs and power supplies wear out. We replace them, repair letters and light boxes, and offer maintenance plans." },
      ],
      table: {
        title: "Which sign suits your place?",
        head: ["Sign", "Good for", "Material and light", "See one"],
        rows: [
          { slug: "3d-led-letter-signage", cells: ["3D letters", "Shop fronts and buildings that must be read from the street", "Acrylic, stainless steel or aluminium; front-lit, back-lit or unlit"], more: { href: "/projects/isuzu-3d-letter-signs", text: "ISUZU signs in two languages" } },
          { slug: "halo-lit-arabic-illuminated-letters", cells: ["Halo-lit letters", "Brands that want a soft glow on the wall instead of lit faces", "Metal or acrylic letters with LED behind them"], more: { href: "/projects#studio-b-halo-lit-sign", text: "A halo-lit shop sign" } },
          { slug: "light-box-signage", cells: ["Light boxes", "Bright signs with a logo or picture, and hanging signs", "Printed or cut face with LED inside; one or two sides"], more: { href: "/products/light-box-signage", text: "Light box options" } },
          { slug: "led-neon-signs", cells: ["LED neon", "Cafés, interiors and photo corners", "Flexible LED on a clear or coloured backing"], more: { href: "/products/led-neon-signs", text: "Neon options" } },
          { slug: "wayfinding-safety-signage", cells: ["Wayfinding signs", "Clinics, offices, schools and sites with many visitors", "Totems, door plates, directories and safety signs"], more: { href: "/products/wayfinding-safety-signage", text: "Wayfinding options" } },
        ],
      },
      areaTitle: "Sign installation in Riyadh and other cities",
      area: "Our workshop is in As Salhiyah, Riyadh, and our installers work across the city, including at height and outside opening hours. For other Saudi cities we make the sign in Riyadh, then deliver and install it by agreement.",
      faq: [
        { q: "What does a sign board cost in Riyadh?", a: "The cost depends on the size, the material, the lighting, the number of letters and how high the sign is fitted. Send us a photo and the width of the front, and you receive an itemised quote in SAR with VAT shown separately. A quantity discount applies to signs over 10 metres." },
        { q: "How do I find a signage company near me in Riyadh?", a: "Our address is As Sanabel Street in As Salhiyah, open Saturday to Thursday, 9:00 to 21:00. You don't need to visit to start: send photos on WhatsApp, and we come to the site to measure." },
        { q: "What do you need to start on my sign?", a: "Your logo or the text, a photo of the front, the approximate width and height, the location, and whether you want lighting. If you have no design, we prepare one in Arabic and English." },
        { q: "Do shop signs in Riyadh need municipality approval?", a: "Outdoor signs generally do, and malls have their own rules. Check this before production. We provide the drawings and specifications the application asks for." },
        { q: "Can you repair a sign another company made?", a: "In most cases, yes. Send a photo of the sign and describe the fault. We check the LEDs, power supply, faces and fixings, then tell you if repair or replacement makes more sense." },
      ],
    },
    ar: {
      title: "محل لوحات في الرياض: تصميم وتصنيع وتركيب | أول ستار",
      description: "محل لوحات في الرياض لتصميم اللوحات وتصنيعها وتركيبها: حروف بارزة ولوحات مضيئة وستانلس ونيون ولوحات إرشادية، مع معاينة الموقع والصيانة.",
      h1: "محل لوحات في الرياض: تصميم وتصنيع وتركيب",
      intro: [
        "أول ستار للإنتاج محل لوحات في حي الصالحية بالرياض. نصمّم اللوحات ونصنعها ونركّبها ونصونها للمحلات والمطاعم والعيادات والمكاتب والمباني.",
        "أرسل صورة الواجهة والاسم المطلوب. نعاين الموقع، ونجهّز تصميماً تعتمده، ثم نصنع اللوحة في ورشتنا ونركّبها.",
      ],
      servicesTitle: "اللوحات التي نصنعها",
      services: [
        "حروف بارزة بإضاءة أو بدونها",
        "لوحات مضيئة (لايت بوكس)",
        "حروف ولوحات ستانلس ستيل",
        "لوحات هالو وخط عربي",
        "لوحات نيون LED",
        "لوحات إرشادية ولوحات سلامة",
        "كلادينج خلف اللوحة",
        "تركيب اللوحات وإزالتها",
        "إصلاح اللوحات وصيانتها",
      ],
      whyTitle: "ما الذي تتأكد منه قبل اختيار شركة اللوحات؟",
      why: [
        { t: "من يصنع اللوحة ويركّبها", d: "اسأل إن كان التصميم والتصنيع والتمديد والتركيب من شركة واحدة. عندنا كلها من فريق واحد مسؤول عن النتيجة." },
        { t: "أعمال منفّذة تراها", d: "اطلب صوراً لأعمال حقيقية، لا تصاميم ثلاثية الأبعاد فقط. أعمالنا في صفحة المشاريع." },
        { t: "ماذا بعد التركيب", d: "إضاءة LED والمحوّلات تتلف مع الوقت. نبدّلها ونصلح الحروف واللوحات المضيئة، ونقدّم عقود صيانة." },
      ],
      table: {
        title: "أي لوحة تناسب مكانك؟",
        head: ["اللوحة", "تناسب", "الخامة والإضاءة", "شاهد مثالاً"],
        rows: [
          { slug: "3d-led-letter-signage", cells: ["الحروف البارزة", "واجهات المحلات والمباني التي تُقرأ من الشارع", "أكريليك أو ستانلس ستيل أو ألمنيوم، بإضاءة أمامية أو خلفية أو بدون إضاءة"], more: { href: "/projects/isuzu-3d-letter-signs", text: "لوحات ISUZU باللغتين" } },
          { slug: "halo-lit-arabic-illuminated-letters", cells: ["حروف الهالو", "من يريد توهجاً هادئاً على الجدار بدل إضاءة وجه الحرف", "حروف معدن أو أكريليك وخلفها إضاءة LED"], more: { href: "/projects#studio-b-halo-lit-sign", text: "لوحة محل بإضاءة خلفية" } },
          { slug: "light-box-signage", cells: ["اللوحات المضيئة", "لوحات ساطعة بشعار أو صورة، واللوحات المعلّقة", "وجه مطبوع أو مقصوص وداخله LED، بوجه أو وجهين"], more: { href: "/products/light-box-signage", text: "خيارات اللوحات المضيئة" } },
          { slug: "led-neon-signs", cells: ["نيون LED", "الكافيهات والديكور الداخلي وزوايا التصوير", "LED مرن على خلفية شفافة أو ملوّنة"], more: { href: "/products/led-neon-signs", text: "خيارات النيون" } },
          { slug: "wayfinding-safety-signage", cells: ["اللوحات الإرشادية", "العيادات والمكاتب والمدارس والمواقع كثيرة الزوار", "توتم ولوحات أبواب ودليل أدوار ولوحات سلامة"], more: { href: "/products/wayfinding-safety-signage", text: "خيارات اللوحات الإرشادية" } },
        ],
      },
      areaTitle: "تركيب اللوحات في الرياض والمدن الأخرى",
      area: "ورشتنا في حي الصالحية بالرياض، وفريق التركيب يعمل في أنحاء المدينة، على الارتفاعات وخارج ساعات الدوام عند الحاجة. أما المدن الأخرى فنصنع اللوحة في الرياض ثم نوصلها ونركّبها بالاتفاق.",
      faq: [
        { q: "كم سعر لوحة المحل في الرياض؟", a: "يعتمد السعر على المقاس والخامة والإضاءة وعدد الحروف وارتفاع التركيب. أرسل صورة الواجهة وعرضها، وتستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة. ويوجد خصم كمية للوحات التي تزيد على 10 أمتار." },
        { q: "أبحث عن محل لوحات قريب مني في الرياض، أين أنتم؟", a: "عنواننا شارع السنابل في حي الصالحية، من السبت إلى الخميس، 9:00 إلى 21:00. ولا تحتاج إلى زيارتنا للبدء: أرسل الصور عبر واتساب، ونأتي إلى الموقع لأخذ المقاسات." },
        { q: "ماذا تحتاجون لبدء تصميم اللوحة؟", a: "الشعار أو النص، وصورة الواجهة، والعرض والارتفاع التقريبيان، والموقع، وهل تريد إضاءة. وإذا لم يكن لديك تصميم نجهّزه بالعربية والإنجليزية." },
        { q: "هل تحتاج لوحات المحلات في الرياض إلى موافقة البلدية؟", a: "اللوحات الخارجية تحتاج إليها عادةً، وللمولات أنظمتها الخاصة. تأكد من ذلك قبل التصنيع. ونوفّر المخططات والمواصفات التي تحتاجها المعاملة." },
        { q: "هل تصلحون لوحة صنعتها شركة أخرى؟", a: "نعم في معظم الحالات. أرسل صورة اللوحة واشرح العطل. نفحص إضاءة LED والمحوّل والأوجه والتثبيت، ثم نخبرك هل الإصلاح أنسب أم الاستبدال." },
      ],
    },
  },
  {
    slug: "printing-press",
    target: { ar: "مطابع الرياض", en: "printing press riyadh" },
    pillar: "advertising",
    photo: {
      src: "/images/work/stationery.webp",
      alt: {
        en: "Printed business stationery on a wooden desk: folder, letterhead, business cards, brochure and flyer in one design",
        ar: "مطبوعات شركات على مكتب خشبي: فولدر وورق رسمي وكروت عمل وبروشور وفلاير بتصميم واحد",
      },
    },
    productCats: ["print"],
    serviceLinks: [
      "business-cards-stationery-printing",
      "flyers-brochures-printing",
      "booklet-catalogue-printing",
      "large-format-banner-printing",
      "sticker-label-printing",
      "cups-food-packaging",
      "gift-boxes-packaging",
      "custom-t-shirt-printing",
      "corporate-gifts",
    ],
    quoteService: "advertising",
    en: {
      title: "Printing Company & Printing Press in Riyadh | All Star",
      description: "Printing company in Riyadh for digital, offset and large-format printing: business cards, flyers, booklets, banners, stickers and packaging, delivered.",
      h1: "Printing company and press in Riyadh",
      intro: [
        "All Star Productions is a printing company in As Salhiyah, Riyadh. We print business cards, flyers, booklets, banners, stickers, packaging and branded gifts for companies, shops, restaurants and events, and deliver across Saudi Arabia.",
        "Short runs are printed digitally, larger quantities on offset, and banners and wall graphics in large format. If you have no design yet, our designers prepare it in Arabic and English.",
      ],
      servicesTitle: "What we print",
      services: [
        "Business cards, letterheads and envelopes",
        "Flyers, brochures and leaflets",
        "Booklets, catalogues and company profiles",
        "Large-format banners and mesh",
        "Stickers, labels and wall graphics",
        "Cups, food boxes and paper bags",
        "Gift boxes and product packaging",
        "T-shirts and uniforms with your logo",
        "Corporate gifts and bulk giveaways",
      ],
      whyTitle: "Why print with us",
      why: [
        { t: "One order for everything", d: "Cards, menus, stickers, banners and the shop sign come from one supplier, so the colours and the logo match." },
        { t: "You approve before we print", d: "You see the artwork first. For clothing, we make a sample piece before a bulk order." },
        { t: `Rated ${reviewStats.rating} on Google`, d: `From ${reviewStats.count} customer reviews (${reviewStats.month.en}). You can read them all on our Google Business Profile.` },
      ],
      table: {
        title: "Materials and options by product",
        head: ["Product", "Materials and finishes", "Good to know"],
        rows: [
          { slug: "business-cards-stationery-printing", cells: ["Business cards and stationery", "Lamination, spot UV, foil and embossing", "Digital for short runs, offset for volume"] },
          { slug: "flyers-brochures-printing", cells: ["Flyers and brochures", "A4, A5, A6 or slim DL, in matte or gloss, with a half, tri, Z or gate fold", "Digital for short runs, offset for volume"] },
          { slug: "booklet-catalogue-printing", cells: ["Booklets and catalogues", "Stapled, glued, wire-O or hardcover binding", "Send the page count with your request"] },
          { slug: "large-format-banner-printing", cells: ["Banners", "Flex, coated, blockout and mesh, with hems, eyelets or pole pockets", "Quantity discount over 100 m². Same-day printing is sometimes possible, so ask us"] },
          { slug: "sticker-label-printing", cells: ["Stickers and labels", "Vinyl, die-cut shapes, roll labels, frosted and one-way-vision film", "Quantity discount over 100 m². Same-day printing is sometimes possible, so ask us"] },
          { slug: "cups-food-packaging", cells: ["Cups and food packaging", "Paper and double-wall cups, burger and cake boxes, takeaway bags", "Printed in your brand colours"] },
          { slug: "invoice-books-receipts", cells: ["Invoice books and receipts", "Carbonless paper in two, three or four parts", "With numbering and perforation, in Arabic and English"] },
          { slug: "event-giveaways-lanyards", cells: ["Small giveaways", "Printed with your logo", "Quantity discount over 500 pieces"] },
        ],
      },
      areaTitle: "Delivery in Riyadh and across Saudi Arabia",
      area: "Visit us on As Sanabel Street in As Salhiyah, Saturday to Thursday, 9:00 to 21:00, or send your order on WhatsApp. We deliver printed work across Riyadh and to every region of Saudi Arabia, and install banners, stickers and wall graphics when you need it.",
      faq: [
        { q: "Is All Star Productions a printing press?", a: "Yes. We take general printing press work such as cards, flyers, booklets and invoice books, as well as banners, stickers, packaging and branded gifts. We also make and install signs." },
        { q: "Is there a printing shop I can visit in Riyadh?", a: "Yes. Our printing shop is on As Sanabel Street in As Salhiyah, open Saturday to Thursday, 9:00 to 21:00. You can also send the file on WhatsApp and have the printed work delivered." },
        { q: "What is the difference between digital and offset printing?", a: "Digital printing needs no plates, so it suits short runs and urgent changes. Offset uses plates, so it makes more sense for large quantities of the same design. Tell us the quantity and we choose the right method." },
        { q: "Can you print on the same day in Riyadh?", a: "Stickers and banners can sometimes be printed the same day. It depends on the size of the job and the workload that day. Send your print-ready design on WhatsApp and we tell you." },
        { q: "What file should I send for printing?", a: "A PDF or AI file at the real size, with fonts outlined. If you only have a logo or an idea, our designers can prepare the artwork." },
        { q: "Do you give discounts on bulk printing?", a: "Yes. Quantity discounts apply to banners and stickers over 100 m² and to small items such as giveaways over 500 pieces." },
        { q: "How do I get a printing quote?", a: "Send the product, size, quantity, city and date on WhatsApp or in the quote form. You receive an itemised quote in SAR with VAT shown separately." },
      ],
    },
    ar: {
      title: "مطابع الرياض: طباعة رقمية وأوفست وبنرات | أول ستار",
      description: "تبحث في مطابع الرياض؟ أول ستار تطبع الكروت والفلايرات والكتيبات والبنرات والستيكرات والتغليف، طباعة رقمية وأوفست ومقاسات كبيرة، مع التوصيل.",
      h1: "مطبعة في الرياض للطباعة الرقمية والأوفست",
      intro: [
        "أول ستار للإنتاج من مطابع الرياض في حي الصالحية. نطبع كروت العمل والفلايرات والكتيبات والبنرات والستيكرات والتغليف والهدايا الدعائية للشركات والمحلات والمطاعم والفعاليات، ونوصل إلى جميع أنحاء السعودية.",
        "نطبع الكميات القليلة رقمياً، والكميات الكبيرة بالأوفست، والبنرات وجرافيك الجدران بالمقاسات الكبيرة. وإذا لم يكن لديك تصميم، يجهّزه مصمّمونا بالعربية والإنجليزية.",
      ],
      servicesTitle: "ماذا نطبع",
      services: [
        "كروت العمل والورق الرسمي والأظرف",
        "الفلايرات والبروشورات والمطويات",
        "الكتيبات والكتالوجات وبروفايل الشركات",
        "البنرات والمِش بالمقاسات الكبيرة",
        "الستيكرات والليبل وجرافيك الجدران",
        "الأكواب وعلب الطعام والأكياس الورقية",
        "علب الهدايا وتغليف المنتجات",
        "التيشيرتات واليونيفورم بشعارك",
        "هدايا الشركات والتوزيعات بالكميات",
      ],
      whyTitle: "لماذا تطبع معنا",
      why: [
        { t: "طلب واحد لكل مطبوعاتك", d: "الكروت والمنيو والستيكرات والبنرات ولوحة المحل من مورد واحد، فتتطابق الألوان والشعار." },
        { t: "تعتمد التصميم قبل الطباعة", d: "ترى التصميم أولاً. وفي الملابس ننفّذ قطعة عينة قبل طلب الكمية." },
        { t: `تقييمنا ${reviewStats.rating} على Google`, d: `بناءً على ${reviewStats.count} تقييماً من العملاء (${reviewStats.month.ar}). يمكنك قراءتها كلها في ملفنا على Google.` },
      ],
      table: {
        title: "الخامات والخيارات لكل منتج",
        head: ["المنتج", "الخامات والتشطيب", "معلومة تهمك"],
        rows: [
          { slug: "business-cards-stationery-printing", cells: ["كروت العمل ومطبوعات الشركات", "سلوفان وسبوت يو في وفويل وبروز", "رقمي للكميات القليلة وأوفست للكميات الكبيرة"] },
          { slug: "flyers-brochures-printing", cells: ["الفلايرات والبروشورات", "مقاسات A4 وA5 وA6 وDL، مطفي أو لامع، وبأكثر من طريقة طي", "رقمي للكميات القليلة وأوفست للكميات الكبيرة"] },
          { slug: "booklet-catalogue-printing", cells: ["الكتيبات والكتالوجات", "تدبيس أو تغرية أو سلك أو غلاف مقوّى", "أرسل عدد الصفحات مع طلبك"] },
          { slug: "large-format-banner-printing", cells: ["البنرات", "فلكس ومغطى وبلاك آوت ومِش، مع ثني الأطراف أو الحلقات أو جيوب الأعمدة", "خصم كمية فوق 100 متر مربع. وقد تتوفر الطباعة في اليوم نفسه، فاسألنا"] },
          { slug: "sticker-label-printing", cells: ["الستيكرات والليبل", "فينيل وقص داي كت وليبل رول وفيلم مثلّج وفيلم رؤية باتجاه واحد", "خصم كمية فوق 100 متر مربع. وقد تتوفر الطباعة في اليوم نفسه، فاسألنا"] },
          { slug: "cups-food-packaging", cells: ["الأكواب وتغليف الطعام", "أكواب ورقية بطبقة أو طبقتين وعلب برجر وكيك وأكياس سفري", "تُطبع بألوان علامتك"] },
          { slug: "invoice-books-receipts", cells: ["دفاتر الفواتير والسندات", "ورق مكربن من نسختين أو ثلاث أو أربع", "مع الترقيم والتخريم، بالعربية والإنجليزية"] },
          { slug: "event-giveaways-lanyards", cells: ["التوزيعات الصغيرة", "مطبوعة بشعارك", "خصم كمية فوق 500 قطعة"] },
        ],
      },
      areaTitle: "التوصيل في الرياض وجميع أنحاء السعودية",
      area: "زرنا في شارع السنابل بحي الصالحية من السبت إلى الخميس، 9:00 إلى 21:00، أو أرسل طلبك عبر واتساب. نوصل المطبوعات في الرياض وإلى جميع مناطق المملكة، ونركّب البنرات والستيكرات وجرافيك الجدران عند الحاجة.",
      faq: [
        { q: "هل أول ستار للإنتاج مطبعة؟", a: "نعم. ننفّذ أعمال المطابع العامة مثل الكروت والفلايرات والكتيبات ودفاتر الفواتير، إضافة إلى البنرات والستيكرات والتغليف والهدايا الدعائية. كما نصنع اللوحات ونركّبها." },
        { q: "ما الفرق بين الطباعة الرقمية والأوفست؟", a: "الطباعة الرقمية لا تحتاج إلى ألواح طباعة، فتناسب الكميات القليلة والتعديلات العاجلة. أما الأوفست فيستخدم ألواحاً، فيناسب الكميات الكبيرة من التصميم نفسه. أخبرنا بالكمية ونختار لك الطريقة المناسبة." },
        { q: "هل تطبعون في اليوم نفسه في الرياض؟", a: "يمكن أحياناً طباعة الستيكرات والبنرات في اليوم نفسه، بحسب حجم العمل وضغط الطلبات في ذلك اليوم. أرسل تصميمك الجاهز للطباعة عبر واتساب ونخبرك." },
        { q: "ما الملف المطلوب للطباعة؟", a: "ملف PDF أو AI بالمقاس الحقيقي مع تحويل الخطوط. وإذا كان لديك شعار أو فكرة فقط، يجهّز مصمّمونا التصميم." },
        { q: "هل يوجد خصم على طباعة الكميات؟", a: "نعم. يوجد خصم كمية على البنرات والستيكرات فوق 100 متر مربع، وعلى القطع الصغيرة مثل التوزيعات فوق 500 قطعة." },
        { q: "كيف أحصل على عرض سعر للطباعة؟", a: "أرسل المنتج والمقاس والكمية والمدينة والموعد عبر واتساب أو نموذج عرض السعر. تستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
      ],
    },
  },
  {
    slug: "awards-ceremony-events",
    target: { ar: "حفلات تكريم", en: "awards ceremony" },
    pillar: "events",
    productCats: [],
    productSlugs: ["trophies-shields", "stage-venue-branding", "led-screen-rental", "speaker-sound-rental", "acrylic-fabrication", "laser-cutting-engraving", "certificates-vouchers-tickets", "invitation-greeting-cards", "backdrop-printing-media-walls", "photo-booth-setup", "entrance-arches-reception-branding", "name-badges-name-tags"],
    quoteService: "event",
    en: {
      title: "Awards Ceremony & Awards Night Events Company, Riyadh",
      description: "Awards ceremony & awards night events company in Riyadh: stage and set design, lighting, sound, LED screens, trophies, certificates and branding.",
      h1: "Awards ceremony and awards night events in Riyadh",
      intro: [
        "An awards ceremony has a few moments that matter: the walk to the stage, the winner on the screen and the photo with the trophy. We plan and build everything around those moments for companies, schools and organisations in Riyadh.",
        "One team handles the stage and set, lighting, sound and LED screens, the trophies and certificates, the photo wall and the venue branding, under one itemised quote.",
      ],
      servicesTitle: "Awards ceremony services in Riyadh",
      services: [
        "Stage and set design with 3D visuals before production",
        "Lighting, sound and LED screens for the winner reveals",
        "Acrylic and engraved trophies, plaques and awards",
        "Printed certificates and award folders",
        "Backdrops, media walls and photo spots",
        "Invitations, seating plans and table numbers",
        "Registration desks, ushers and name badges",
        "Photo and video coverage",
      ],
      whyTitle: "Why work with us",
      why: whyEn,
      areaTitle: "Where we work",
      area: "We set up awards nights in hotel ballrooms, halls and outdoor venues across Riyadh, and travel to other Saudi cities on request.",
      faq: [
        { q: "Can you make the trophies as well as run the ceremony?", a: "Yes. We make acrylic and engraved trophies and plaques and print the certificates, so the awards match the stage, the screens and the rest of the branding." },
        { q: "Do you run the winner reveals on screen?", a: "Yes. We supply the LED screens and a technician who runs the slides and videos for each category during the ceremony." },
        { q: "How do I get a price for an awards night?", a: "Send the quote form with the date, venue, number of guests and number of award categories. You receive an itemised quote in SAR with VAT shown separately." },
        { q: "Do you manage other corporate events too?", a: "Yes. We are an event management company in Riyadh for conferences, product launches, gala dinners and National Day events as well as awards nights." },
      ],
    },
    ar: {
      title: "تنظيم حفلات تكريم وتوزيع جوائز في الرياض",
      description: "تنظيم حفلات تكريم وتوزيع جوائز في الرياض: تصميم المسرح والإضاءة والصوت وشاشات LED والدروع والشهادات والهوية من فريق واحد بعرض سعر مفصّل.",
      h1: "تنظيم حفلات التكريم وتوزيع الجوائز في الرياض",
      intro: [
        "لحفل التكريم لحظات قليلة تصنع الفرق: الصعود إلى المسرح، وظهور اسم الفائز على الشاشة، والصورة مع الدرع. نخطط لكل شيء حول هذه اللحظات وننفّذه للشركات والمدارس والجهات في الرياض.",
        "فريق واحد يتولى المسرح والديكور والإضاءة والصوت وشاشات LED والدروع والشهادات وركن التصوير وهوية القاعة، بعرض سعر واحد مفصّل.",
      ],
      servicesTitle: "خدمات حفلات التكريم في الرياض",
      services: [
        "تصميم المسرح والديكور بتصور ثلاثي الأبعاد قبل التنفيذ",
        "الإضاءة والصوت وشاشات LED لإعلان الفائزين",
        "دروع وجوائز ولوحات تكريم من الأكريليك والحفر",
        "شهادات وملفات تكريم مطبوعة",
        "خلفيات وجدران إعلامية وأركان تصوير",
        "بطاقات دعوة ومخططات جلوس وأرقام طاولات",
        "مكاتب تسجيل ومنظّمون وبطاقات أسماء",
        "التصوير الفوتوغرافي والفيديو",
      ],
      whyTitle: "لماذا نحن",
      why: whyAr,
      areaTitle: "أين نعمل",
      area: "نجهّز حفلات التكريم في قاعات الفنادق والقاعات والمواقع الخارجية في أنحاء الرياض، وننتقل إلى مدن المملكة الأخرى عند الطلب.",
      faq: [
        { q: "هل تصنعون الدروع إلى جانب تنظيم الحفل؟", a: "نعم. نصنع دروع ولوحات التكريم من الأكريليك والحفر ونطبع الشهادات، لتتناسق الجوائز مع المسرح والشاشات وباقي الهوية." },
        { q: "هل تتولون إعلان الفائزين على الشاشة؟", a: "نعم. نوفّر شاشات LED وفنياً يشغّل العروض والفيديوهات لكل فئة أثناء الحفل." },
        { q: "كيف أحصل على سعر لحفل تكريم؟", a: "أرسل نموذج عرض السعر مع التاريخ والموقع وعدد الضيوف وعدد فئات الجوائز. تستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
        { q: "هل تنظّمون فعاليات الشركات الأخرى أيضاً؟", a: "نعم. نحن شركة تنظيم فعاليات في الرياض للمؤتمرات وحفلات التدشين وحفلات العشاء وفعاليات اليوم الوطني إلى جانب حفلات التكريم." },
      ],
    },
  },
  {
    slug: "gala-dinner-events",
    target: { ar: "حفل عشاء", en: "gala dinner" },
    pillar: "events",
    productCats: [],
    productSlugs: ["stage-venue-branding", "entrance-arches-reception-branding", "led-screen-rental", "backdrop-printing-media-walls", "photo-booth-setup", "invitation-greeting-cards", "corporate-gifts", "gift-boxes-packaging", "acrylic-fabrication", "projector-av-rental", "speaker-sound-rental"],
    quoteService: "event",
    en: {
      title: "Gala Dinner Event Company in Riyadh | All Star Productions",
      description: "Gala dinner event company in Riyadh: venue styling, stage, lighting, sound, LED screens, entrance and registration, invitations and table branding.",
      h1: "Gala dinner events in Riyadh",
      intro: [
        "A gala dinner is judged on the room the moment guests walk in. We style and brand the venue, build the stage, and run the lighting, sound and screens for the speeches, presentations and programme you plan, for companies and organisations in Riyadh.",
        "The invitations, the entrance, registration, table branding, guest gifts and the photo wall come from the same team and the same itemised quote.",
      ],
      servicesTitle: "Gala dinner services in Riyadh",
      services: [
        "Venue styling and branding",
        "Stage, lighting, sound and LED screens",
        "Entrance arches, welcome gates and registration",
        "Backdrops, media walls and photo booths",
        "Invitations, menus, table numbers and seating plans",
        "Branded gifts and gift boxes for guests",
        "Ushers and guest registration",
        "Photo and video coverage",
      ],
      whyTitle: "Why work with us",
      why: whyEn,
      areaTitle: "Where we work",
      area: "We set up gala dinners in hotel ballrooms, halls and outdoor venues across Riyadh, and travel to other Saudi cities on request.",
      faq: [
        { q: "What do you handle at a gala dinner?", a: "Everything guests see and hear: venue branding, the stage, lighting, sound and screens, the entrance and registration, printed invitations and table items, guest gifts and the photo wall. Tell us what else you need and we will say what we can include." },
        { q: "Can you combine a gala dinner with an awards ceremony?", a: "Yes. Many gala dinners include awards. We add the trophies, certificates and winner reveals on screen to the same plan and the same quote." },
        { q: "How do I get a price for a gala dinner?", a: "Send the quote form with the date, venue, number of guests and the programme. You receive an itemised quote in SAR with VAT shown separately." },
        { q: "Do you manage other corporate events too?", a: "Yes. We are an event management company in Riyadh for conferences, product launches, awards nights and National Day events as well as gala dinners." },
      ],
    },
    ar: {
      title: "تنظيم حفلات العشاء الرسمية في الرياض | أول ستار",
      description: "تنظيم حفلات العشاء الرسمية في الرياض: تجهيز القاعة وهويتها والمسرح والإضاءة والصوت وشاشات LED والمدخل والتسجيل والدعوات وهوية الطاولات من فريق واحد.",
      h1: "تنظيم حفلات العشاء الرسمية في الرياض",
      intro: [
        "يُحكم على حفل العشاء من لحظة دخول الضيوف إلى القاعة. نجهّز القاعة بهويتك، ونبني المسرح، ونشغّل الإضاءة والصوت والشاشات للكلمات والعروض والبرنامج الذي تخطط له، للشركات والجهات في الرياض.",
        "الدعوات والمدخل والتسجيل وهوية الطاولات وهدايا الضيوف وركن التصوير من الفريق نفسه وبعرض السعر نفسه المفصّل.",
      ],
      servicesTitle: "خدمات حفلات العشاء في الرياض",
      services: [
        "تجهيز القاعة وهويتها",
        "المسرح والإضاءة والصوت وشاشات LED",
        "أقواس المداخل وبوابات الترحيب والتسجيل",
        "خلفيات وجدران إعلامية وأركان تصوير",
        "دعوات وقوائم طعام وأرقام طاولات ومخططات جلوس",
        "هدايا وعلب هدايا بالهوية للضيوف",
        "منظّمون وتسجيل الضيوف",
        "التصوير الفوتوغرافي والفيديو",
      ],
      whyTitle: "لماذا نحن",
      why: whyAr,
      areaTitle: "أين نعمل",
      area: "نجهّز حفلات العشاء في قاعات الفنادق والقاعات والمواقع الخارجية في أنحاء الرياض، وننتقل إلى مدن المملكة الأخرى عند الطلب.",
      faq: [
        { q: "ماذا تتولون في حفل العشاء؟", a: "كل ما يراه الضيوف ويسمعونه: هوية القاعة والمسرح والإضاءة والصوت والشاشات والمدخل والتسجيل والدعوات المطبوعة وعناصر الطاولات وهدايا الضيوف وركن التصوير. أخبرنا بما تحتاجه أيضاً ونوضح لك ما يمكننا إضافته." },
        { q: "هل يمكن الجمع بين حفل العشاء وحفل التكريم؟", a: "نعم. كثير من حفلات العشاء تتضمن تكريماً، فنضيف الدروع والشهادات وإعلان الفائزين على الشاشة إلى الخطة نفسها وعرض السعر نفسه." },
        { q: "كيف أحصل على سعر لحفل عشاء؟", a: "أرسل نموذج عرض السعر مع التاريخ والموقع وعدد الضيوف والبرنامج. تستلم عرض سعر مفصّلاً بالريال مع بيان الضريبة منفصلة." },
        { q: "هل تنظّمون فعاليات الشركات الأخرى أيضاً؟", a: "نعم. نحن شركة تنظيم فعاليات في الرياض للمؤتمرات وحفلات التدشين وحفلات التكريم وفعاليات اليوم الوطني إلى جانب حفلات العشاء." },
      ],
    },
  },
  {
    slug: "event-accreditation",
    // No search volume in Keyword Planner; written for organisers who already know the term.
    target: { ar: "اعتماد الفعاليات", en: "event accreditation" },
    pillar: "events",
    productCats: [],
    productSlugs: ["name-badges-name-tags", "event-giveaways-lanyards", "wayfinding-safety-signage", "entrance-arches-reception-branding", "delegate-press-kits", "projector-av-rental"],
    quoteService: "event",
    spotlightVideo: {
      src: "/videos/event-accreditation-system-riyadh.mp4",
      poster: "/videos/event-accreditation-system-riyadh.jpg",
      width: 1600,
      height: 784,
      uploaded: "2026-12-17",
      durationSeconds: 30,
    },
    en: {
      title: "Event Accreditation & QR Check-In in Riyadh | All Star",
      description: "Event accreditation in Riyadh: printed badges with QR codes, on-site badge printing, check-in desks and access control by zone for exhibitions and conferences.",
      h1: "Event accreditation in Riyadh: badges and QR codes",
      intro: [
        "Accreditation answers two questions at every door: who is this person, and may they come in here? We set up the system, print the badges and staff the desks for exhibitions, conferences and private events in Riyadh.",
        "Every guest gets a badge with their own QR code or barcode. Scanning it at the entrance checks them in, and scanning it at a zone shows whether their badge category is allowed inside.",
      ],
      servicesTitle: "What event accreditation includes",
      services: [
        "Event set-up: dates, zones, checkpoints and badge categories",
        "Badge design in your event branding",
        "A QR code or barcode for each guest",
        "Badge printing before the event and at the venue",
        "Lanyards and badge holders",
        "Registration and check-in desks with staff",
        "Scanning at the entrances and at restricted zones",
        "A live dashboard of check-ins and a record of who attended",
      ],
      whyTitle: "Why organisers use one team for it",
      why: [
        { t: "Badges and system together", d: "The people who print the badges also run the scanning, so a code that does not scan is ours to fix, not a debate between two suppliers." },
        { t: "The rest of the entrance too", d: "Entrance arches, direction signs, counters and lanyards can come from the same team and the same quote." },
        { t: "Arabic and English", d: "Names and categories on badges, and the staff at the desks, in both languages." },
      ],
      areaTitle: "Where we work",
      area: "We run accreditation at exhibition halls, hotels, conference centres and outdoor venues in Riyadh, and travel to other Saudi cities on request.",
      spotlight: {
        eyebrow: "See the system",
        title: "From the guest list to the last scan",
        intro: "The video shows the system itself. This is the order things happen in for your event.",
        points: [
          { t: "1. You send the guest list", d: "Names, companies and categories in one file. We agree which category may enter which zone." },
          { t: "2. We design and print the badges", d: "You approve the layout, then each badge is printed with its own code. Late names are printed at the venue." },
          { t: "3. Guests check in by scanning", d: "The desk scans the badge instead of searching a list, and the check-in is recorded." },
          { t: "4. You see the numbers", d: "The dashboard shows check-ins by checkpoint during the event, and the record stays with you afterwards." },
        ],
        cta: "Get a quote",
        needs: "Event accreditation: badges, QR / barcode check-in and access control",
        videoTitle: "Event accreditation system for exhibitions and events in Riyadh",
        videoDescription: "A 30-second look at the All Star Productions accreditation system for exhibitions and events in Riyadh: the live dashboard with check-ins by checkpoint, the attendee list, the badge print station, the badge designer with QR codes and the event setup.",
      },
      faq: [
        { q: "What is event accreditation?", a: "It is the process of approving who may attend an event, giving each person a badge, and checking that badge at the doors. It usually covers guests, speakers, media, exhibitors, contractors and staff, each with different access." },
        { q: "Can badges be printed at the venue?", a: "Yes. We can set up a badge print station at the registration desk for late registrations, name changes and lost badges." },
        { q: "How do you keep visitors out of VIP or backstage areas?", a: "Each badge category is linked to the zones it may enter. Staff scan the badge at the zone entrance, and the scan shows whether that category is allowed." },
        { q: "What do you need from us to start?", a: "The event date and venue, the expected number of guests, the badge categories, the zones and your logo or event artwork. The guest list can follow later." },
        { q: "Can we order the badges only, without the system?", a: "Yes. We also print badges and lanyards on their own. See the name badges and lanyards pages below." },
      ],
    },
    ar: {
      title: "اعتماد الفعاليات وتسجيل الحضور بـQR في الرياض",
      description: "اعتماد الفعاليات في الرياض: بطاقات مطبوعة برموز QR وطباعة في الموقع ومكاتب تسجيل حضور والتحكم في الدخول حسب المنطقة للمعارض والمؤتمرات في السعودية.",
      h1: "اعتماد الفعاليات في الرياض: بطاقات ورموز QR",
      intro: [
        "يجيب الاعتماد عن سؤالين عند كل باب: من هذا الشخص، وهل يُسمح له بالدخول هنا؟ نجهّز النظام ونطبع البطاقات ونوفّر فريق مكاتب التسجيل للمعارض والمؤتمرات والفعاليات الخاصة في الرياض.",
        "يحصل كل ضيف على بطاقة تحمل رمز QR أو باركود خاصاً به. مسحها عند المدخل يسجّل حضوره، ومسحها عند أي منطقة يوضح إن كانت فئة بطاقته مسموحاً لها بالدخول.",
      ],
      servicesTitle: "ماذا يشمل اعتماد الفعاليات",
      services: [
        "إعداد الفعالية: التواريخ والمناطق ونقاط التفتيش وفئات البطاقات",
        "تصميم البطاقة بهوية فعاليتك",
        "رمز QR أو باركود لكل ضيف",
        "طباعة البطاقات قبل الفعالية وفي الموقع",
        "أشرطة وحوامل البطاقات",
        "مكاتب تسجيل وحضور مع فريق العمل",
        "المسح عند المداخل والمناطق المقيّدة",
        "لوحة متابعة مباشرة لتسجيل الدخول وسجلّ بمن حضر",
      ],
      whyTitle: "لماذا يختار المنظّمون فريقاً واحداً",
      why: [
        { t: "البطاقات والنظام معاً", d: "من يطبع البطاقات هو من يدير المسح، فإن لم يُقرأ رمز فإصلاحه علينا، لا نقاش بين مورّدين." },
        { t: "وبقية المدخل أيضاً", d: "أقواس المداخل ولوحات الإرشاد والكاونترات والأشرطة يمكن أن تأتي من الفريق نفسه وفي العرض نفسه." },
        { t: "بالعربية والإنجليزية", d: "الأسماء والفئات على البطاقات وفريق مكاتب التسجيل باللغتين." },
      ],
      areaTitle: "أين نعمل",
      area: "ندير الاعتماد في قاعات المعارض والفنادق ومراكز المؤتمرات والمواقع الخارجية في الرياض، وننتقل إلى مدن المملكة الأخرى عند الطلب.",
      spotlight: {
        eyebrow: "شاهد النظام",
        title: "من قائمة الضيوف إلى آخر مسح",
        intro: "يعرض الفيديو النظام نفسه، وهذا ترتيب الخطوات في فعاليتك.",
        points: [
          { t: "1. ترسل قائمة الضيوف", d: "الأسماء والشركات والفئات في ملف واحد، ونتفق على المناطق المسموحة لكل فئة." },
          { t: "2. نصمّم البطاقات ونطبعها", d: "تعتمد التصميم، ثم تُطبع كل بطاقة برمزها الخاص. والأسماء المتأخرة تُطبع في الموقع." },
          { t: "3. يسجّل الضيوف حضورهم بالمسح", d: "يمسح المكتب البطاقة بدل البحث في قائمة، ويُحفظ تسجيل الحضور." },
          { t: "4. ترى الأرقام", d: "تعرض لوحة المتابعة تسجيل الدخول حسب نقطة التفتيش أثناء الفعالية، ويبقى السجلّ معك بعدها." },
        ],
        cta: "اطلب عرض سعر",
        needs: "اعتماد الفعالية: بطاقات، تسجيل حضور بـQR أو باركود، والتحكم في الدخول",
        videoTitle: "نظام اعتماد المعارض والفعاليات في الرياض",
        videoDescription: "جولة في 30 ثانية على نظام الاعتماد من أول ستار للإنتاج للمعارض والفعاليات في الرياض: لوحة متابعة مباشرة لتسجيل الدخول حسب نقاط التفتيش، وقائمة الحضور، ومحطة طباعة البطاقات، ومصمم البطاقات برموز QR، وإعداد الفعالية.",
      },
      faq: [
        { q: "ما هو اعتماد الفعاليات؟", a: "هو الموافقة على من يحضر الفعالية ومنح كل شخص بطاقة ثم التحقق منها عند الأبواب. ويشمل عادةً الضيوف والمتحدثين والإعلام والعارضين والمقاولين والفريق، ولكل فئة صلاحية دخول مختلفة." },
        { q: "هل يمكن طباعة البطاقات في الموقع؟", a: "نعم. يمكننا تجهيز محطة طباعة عند مكتب التسجيل للتسجيل المتأخر وتعديل الأسماء والبطاقات المفقودة." },
        { q: "كيف تمنعون الزوار من دخول مناطق كبار الشخصيات أو الكواليس؟", a: "ترتبط كل فئة بطاقة بالمناطق المسموحة لها. يمسح الفريق البطاقة عند مدخل المنطقة فيظهر إن كانت الفئة مسموحاً لها." },
        { q: "ماذا تحتاجون منا للبدء؟", a: "تاريخ الفعالية وموقعها والعدد المتوقع وفئات البطاقات والمناطق وشعارك أو تصاميم الفعالية. ويمكن إرسال قائمة الضيوف لاحقاً." },
        { q: "هل يمكن طلب البطاقات فقط بدون النظام؟", a: "نعم. نطبع البطاقات والأشرطة وحدها أيضاً. شاهد صفحتي بطاقات الأسماء والأشرطة أدناه." },
      ],
    },
  },
]

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug)
