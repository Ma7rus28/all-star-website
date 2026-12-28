import type { Locale } from "@/lib/i18n"
import { buyerExtras } from "@/content/product-faqs-buyers"
import { moreExtras } from "@/content/product-faqs-more"
import { indexExtras } from "@/content/product-faqs-index"
import { gscExtras } from "@/content/product-faqs-gsc"
import { printExtras } from "@/content/product-faqs-print"
import { serviceExtras } from "@/content/product-faqs-services"

// Extra text and FAQs for product pages that already show up in Google near page 1
// (Search Console, 28 days to 2026-12-01). Written around those searches:
// "street pole banners printing company riyadh", "event backdrops printing company riyadh",
// "backdrop printing near me", "pvc / forex signs in riyadh".
// Same rules as products.ts: factual, no prices, no turnaround promises, no client names.

export type ProductExtra = {
  /** Extra paragraphs under "What you get" / "Popular uses". */
  more: string[]
  faq: { q: string; a: string }[]
}

const baseExtras: Record<string, Record<Locale, ProductExtra>> = {
  "flags-pole-banners": {
    en: {
      more: [
        "Street pole banners are printed on both sides on outdoor fabric or flex, with sleeves at the top and bottom so they slide onto the pole brackets and stay taut in the wind. We print them as a single banner or as a full set for a road, a district or a campaign route in Riyadh.",
        "We make each banner to the size of your brackets, check the artwork so the logo and text read from a passing car, and deliver or install the whole set.",
      ],
      faq: [
        { q: "Are you a street pole banner printing company in Riyadh?", a: "Yes. We print street pole banners in our Riyadh workshop and deliver or install them across the city and the rest of Saudi Arabia." },
        { q: "Which sizes do you print?", a: "Any size. Pole banners are made to fit the brackets on the poles you are using, so send us the bracket width and height, or the pole location, and we will confirm the size before printing." },
        { q: "Do you supply the brackets and install the banners?", a: "Yes. We can supply the brackets and our team can install and later remove the banners. Banners on public street poles usually need approval from the municipality, which is normally held by the event organiser or the company running the campaign." },
        { q: "Can you print National Day and Founding Day banners and flags?", a: "Yes. We print Saudi flags, pole banners and table flags for National Day, Founding Day and company occasions. Send your request early, as these dates are busy." },
      ],
    },
    ar: {
      more: [
        "تُطبع بنرات أعمدة الشوارع على الوجهين على قماش خارجي أو فلكس، مع جيوب في الأعلى والأسفل تنزلق على حوامل العمود وتبقى مشدودة مع الهواء. نطبعها بنراً واحداً أو مجموعة كاملة لطريق أو حي أو مسار حملة في الرياض.",
        "نصنع كل بنر بمقاس الحوامل لديك، ونراجع التصميم ليكون الشعار والنص مقروءين من سيارة مارّة، ونوصل المجموعة كاملة أو نركّبها.",
      ],
      faq: [
        { q: "هل أنتم شركة طباعة بنرات أعمدة شوارع في الرياض؟", a: "نعم. نطبع بنرات أعمدة الشوارع في ورشتنا بالرياض ونوصلها أو نركّبها في أنحاء المدينة وباقي مناطق السعودية." },
        { q: "ما المقاسات التي تطبعونها؟", a: "أي مقاس. تُصنع بنرات الأعمدة بمقاس الحوامل على الأعمدة المستخدمة، فأرسل لنا عرض الحامل وارتفاعه أو موقع الأعمدة ونؤكد المقاس قبل الطباعة." },
        { q: "هل توفّرون الحوامل وتركّبون البنرات؟", a: "نعم. نوفّر الحوامل ويركّب فريقنا البنرات ثم يفكّها لاحقاً. تحتاج البنرات على أعمدة الشوارع العامة عادةً إلى موافقة البلدية، ويحصل عليها في الغالب منظّم الفعالية أو الجهة صاحبة الحملة." },
        { q: "هل تطبعون بنرات وأعلام اليوم الوطني ويوم التأسيس؟", a: "نعم. نطبع علم المملكة وبنرات الأعمدة وأعلام الطاولة لليوم الوطني ويوم التأسيس ومناسبات الشركات. أرسل طلبك مبكراً لأن هذه المواسم مزدحمة." },
      ],
    },
  },
  "backdrop-printing-media-walls": {
    en: {
      more: [
        "Event backdrops are printed on fabric or banner material in one piece or in joined panels, then mounted on a frame that suits the venue: a pop-up frame for a press corner, an aluminium or truss frame for a stage, or a built wooden wall for a photo spot.",
        "We print in our Riyadh workshop, so you can see a sample of the material before the job and we can reprint quickly if the programme changes. On the day, our team delivers, installs and later dismantles the backdrop at the venue.",
      ],
      faq: [
        { q: "Are you an event backdrop printing company in Riyadh?", a: "Yes. We print event backdrops, stage backdrops and media walls in Riyadh and install them at venues across Riyadh and the rest of Saudi Arabia." },
        { q: "Is there backdrop printing near me in Riyadh?", a: "We are in As Salhiyah, Riyadh, and deliver and install anywhere in the city. Send your design on WhatsApp, and ask for material samples if you want to see them first." },
        { q: "Fabric or banner: which is better for a backdrop?", a: "Fabric gives a matte, glare-free surface that looks better in photos and under stage lights, and it folds for transport. Banner (flex) costs less and suits outdoor or one-day use. We recommend one after hearing about your venue and lighting." },
        { q: "What do you need from us to print a backdrop?", a: "The size, or the stage or wall dimensions, and your artwork as a PDF or AI file with fonts outlined. If you only have logos, we can lay out a step-and-repeat or design the backdrop for you." },
        { q: "Do you supply the frame and install it?", a: "Yes. We supply pop-up, aluminium, truss and wooden frames, and our team installs and dismantles them at the venue." },
      ],
    },
    ar: {
      more: [
        "تُطبع خلفيات الفعاليات على القماش أو البنر قطعةً واحدة أو ألواحاً متّصلة، ثم تُركّب على هيكل يناسب المكان: هيكل بوب أب لركن الإعلام، أو هيكل ألمنيوم أو تراس للمسرح، أو جدار خشبي لركن التصوير.",
        "نطبع في ورشتنا بالرياض، فيمكنك رؤية عيّنة من الخامة قبل التنفيذ، ونعيد الطباعة بسرعة إذا تغيّر البرنامج. ويوم الفعالية يوصل فريقنا الخلفية ويركّبها ثم يفكّها في الموقع.",
      ],
      faq: [
        { q: "ما الفرق بين الباك دروب والبنر العادي؟", a: "الباك دروب خلفية مشدودة على هيكل وتُصمَّم لتظهر في الصور، أما البنر العادي فيُعلَّق للإعلان. ونوفّر الاثنين مع التركيب." },
        { q: "هل أنتم شركة طباعة خلفيات فعاليات في الرياض؟", a: "نعم. نطبع خلفيات الفعاليات وخلفيات المسارح والجدران الإعلامية في الرياض ونركّبها في المواقع داخل الرياض وباقي مناطق السعودية." },
        { q: "هل توجد طباعة خلفيات قريبة مني في الرياض؟", a: "نحن في حي الصالحية بالرياض، ونوصل ونركّب في أي مكان بالمدينة. أرسل تصميمك على واتساب، واطلب عيّنات من الخامات إذا أردت رؤيتها أولاً." },
        { q: "القماش أم البنر: أيهما أفضل للخلفية؟", a: "القماش يعطي سطحاً مطفياً لا يعكس الإضاءة ويظهر أجمل في الصور وتحت إضاءة المسرح، ويُطوى للنقل. والبنر (الفلكس) أقل تكلفة ويناسب الاستخدام الخارجي أو ليوم واحد. نرشّح لك الأنسب بعد معرفة المكان والإضاءة." },
        { q: "ماذا تحتاجون منا لطباعة الخلفية؟", a: "المقاس أو أبعاد المسرح أو الجدار، والتصميم بصيغة PDF أو AI مع تحويل الخطوط. وإذا كان لديك الشعارات فقط، نصمّم لك خلفية الشعارات المتكررة أو الخلفية كاملة." },
        { q: "هل توفّرون الهيكل وتركّبونه؟", a: "نعم. نوفّر هياكل بوب أب وألمنيوم وتراس وخشب، ويركّبها فريقنا ويفكّها في موقع الفعالية." },
      ],
    },
  },
  "forex-stands": {
    en: {
      more: [
        "Forex (PVC foam board) signs are light, rigid and cheap to make, which is why they are used for indoor shop signs, door and room signs, menu boards, exhibition panels and cut-out standees. The print goes straight onto the board, so there is no sticker to peel.",
        "We print and cut PVC / Forex signs in Riyadh in the thickness the job needs, add stand-off fixings, double-sided tape or back supports, and can install them at your shop, office or stand.",
      ],
      faq: [
        { q: "Do you make PVC / Forex signs in Riyadh?", a: "Yes. We print and cut PVC foam (Forex) signs, panels and standees in Riyadh and deliver or install them across Saudi Arabia." },
        { q: "Which thickness should I choose?", a: "Thin board suits wall-mounted signs and panels; thicker board suits standees, cut-out letters and signs that must stay flat over a large size. Tell us the size and where it will go and we will recommend the thickness." },
        { q: "Can Forex signs be used outdoors?", a: "Forex is best indoors or in shaded areas. For signs in direct sun we usually recommend aluminium composite (ACP) or acrylic instead." },
        { q: "Forex or acrylic: what is the difference?", a: "Forex is matte, lighter and costs less. Acrylic is glossy, more premium and can be lit. Many offices use Forex for room signs and acrylic for the reception logo." },
      ],
    },
    ar: {
      more: [
        "لوحات الفوركس (فوم PVC) خفيفة وصلبة وتكلفتها منخفضة، ولذلك تُستخدم للوحات المحلات الداخلية ولوحات الأبواب والغرف وقوائم الأسعار وألواح المعارض والمجسّمات المقصوصة. تُطبع مباشرة على اللوح فلا يوجد ملصق يتقشّر.",
        "نطبع لوحات PVC / فوركس ونقصّها في الرياض بالسماكة المناسبة للعمل، ونضيف مسامير التثبيت البارزة أو الشريط اللاصق أو الدعامات الخلفية، ونركّبها في محلك أو مكتبك أو جناحك.",
      ],
      faq: [
        { q: "هل تصنعون لوحات PVC / فوركس في الرياض؟", a: "نعم. نطبع ونقص لوحات وألواح ومجسّمات فوم PVC (فوركس) في الرياض ونوصلها أو نركّبها في أنحاء السعودية." },
        { q: "ما السماكة التي أختارها؟", a: "اللوح الرقيق يناسب اللوحات والألواح المثبّتة على الجدار، واللوح الأسمك يناسب المجسّمات والحروف المقصوصة واللوحات الكبيرة التي يجب أن تبقى مستوية. أخبرنا بالمقاس ومكان التركيب ونرشّح لك السماكة." },
        { q: "هل تصلح لوحات الفوركس للاستخدام الخارجي؟", a: "الفوركس أفضل في الأماكن الداخلية أو المظلّلة. للوحات المعرّضة للشمس المباشرة نرشّح عادةً الكلادينج (ACP) أو الأكريليك." },
        { q: "ما الفرق بين الفوركس والأكريليك؟", a: "الفوركس مطفي وأخف وأقل تكلفة. والأكريليك لامع وأفخم ويمكن إضاءته. كثير من المكاتب تستخدم الفوركس للوحات الغرف والأكريليك لشعار الاستقبال." },
      ],
    },
  },
}

export const productExtras: Record<string, Record<Locale, ProductExtra>> = { ...baseExtras, ...moreExtras, ...indexExtras, ...gscExtras, ...printExtras, ...serviceExtras, ...buyerExtras }
