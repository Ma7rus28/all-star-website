import type { ProductExtra } from "@/content/product-faqs"
import type { Locale } from "@/lib/i18n"

// Answer-first text and FAQs (2026-12-18) for product pages that real buyers find in Google
// (Search Console, 3 months to 2026-12-16): "neon signs for shops", "لوحات نيون",
// "where to buy team football kits with custom printing?", "photo booth riyadh",
// "parking signage saudi arabia". Same rules as products.ts: factual, no prices, no turnaround
// promises, no client names. Facts come from each product's own intro, features and uses.

export const gscExtras: Record<string, Record<Locale, ProductExtra>> = {
  "led-neon-signs": {
    en: {
      more: [
        "Quick answer: All Star Productions makes custom LED neon signs in Riyadh for shops, cafés, offices and occasions. Send a name, a phrase or a logo, in Arabic or English, and we shape it in flexible LED on a clear or coloured backing, ready to hang.",
        "LED neon runs on low voltage and stays cool, so it is safe for shop interiors, counters and walls that people touch, and it can be fitted with a dimmer.",
      ],
      faq: [
        { q: "Do you make neon signs for shops in Riyadh?", a: "Yes. We make LED neon signs for shop fronts, shop interiors, cafés and offices in Riyadh, and deliver them across Saudi Arabia." },
        { q: "Can a neon sign be in Arabic?", a: "Yes. We shape Arabic and English lettering, logos and simple drawings in LED neon." },
        { q: "Is LED neon the same as glass neon?", a: "It gives the same glow, but it is made from flexible LED instead of gas-filled glass, so it runs cool, uses low voltage and does not break as easily." },
        { q: "What do you need to make my sign?", a: "The text or logo, the size you want and where it will hang. Send them on WhatsApp and we will reply with a layout and a quote." },
      ],
    },
    ar: {
      more: [
        "باختصار: تصنع All Star Productions لوحات نيون LED حسب الطلب في الرياض للمحلات والمقاهي والمكاتب والمناسبات. أرسل اسماً أو عبارة أو شعاراً بالعربية أو الإنجليزية ونشكّله بنيون LED مرن على خلفية شفافة أو ملوّنة، جاهزاً للتعليق.",
        "يعمل نيون LED بجهد منخفض ولا يسخن، فهو آمن لواجهات المحلات من الداخل والكاونترات والجدران، ويمكن تزويده بمنظّم إضاءة.",
      ],
      faq: [
        { q: "هل تصنعون لوحات نيون للمحلات في الرياض؟", a: "نعم. نصنع لوحات نيون LED لواجهات المحلات وداخلها والمقاهي والمكاتب في الرياض، ونوصلها إلى أنحاء السعودية." },
        { q: "هل يمكن أن تكون لوحة النيون بالعربية؟", a: "نعم. نشكّل الحروف العربية والإنجليزية والشعارات والرسوم البسيطة بنيون LED." },
        { q: "هل نيون LED مثل النيون الزجاجي؟", a: "يعطي التوهج نفسه، لكنه مصنوع من LED مرن بدل الزجاج المعبأ بالغاز، فلا يسخن ويعمل بجهد منخفض ولا ينكسر بسهولة." },
        { q: "ماذا تحتاجون لتنفيذ لوحتي؟", a: "النص أو الشعار، والمقاس المطلوب، ومكان التعليق. أرسلها عبر واتساب ونرد عليك بتصميم مبدئي وعرض سعر." },
      ],
    },
  },
  "sports-jerseys": {
    en: {
      more: [
        "Quick answer: you can order custom-printed football kits and team jerseys from All Star Productions in Riyadh. We sublimate names, numbers, crests and sponsor logos into breathable sports fabric for clubs, schools and company tournaments.",
        "Sublimation dyes the design into the fabric instead of printing on top of it, so numbers and logos do not crack or peel after washing.",
      ],
      faq: [
        { q: "Where can I buy team football kits with custom printing in Riyadh?", a: "From us. We make full team kits, jerseys, shorts, socks and training tops, with names, numbers, crests and sponsor logos, and deliver across Saudi Arabia." },
        { q: "Do you tailor sportswear or only print on it?", a: "Both. We tailor sportswear to your sizes and design, and print or sublimate names, numbers and logos on it." },
        { q: "Can every player have their own name and number?", a: "Yes. Send a list of names, numbers and sizes and each jersey is printed to match." },
        { q: "Do you make children's sizes?", a: "Yes. We make children's and adult sizes in the same design." },
        { q: "Will the print fade or peel?", a: "Sublimated designs are part of the fabric, so they do not peel or crack in the wash." },
      ],
    },
    ar: {
      more: [
        "باختصار: يمكنك طلب أطقم كرة القدم وقمصان الفرق المطبوعة حسب الطلب من All Star Productions في الرياض. نطبع الأسماء والأرقام والشعارات وشعارات الرعاة بالسبلميشن على قماش رياضي يسمح بالتهوية للأندية والمدارس وبطولات الشركات.",
        "السبلميشن يصبغ التصميم داخل القماش بدل الطباعة فوقه، فلا تتشقق الأرقام والشعارات ولا تتقشر بعد الغسيل.",
      ],
      faq: [
        { q: "من أين أشتري أطقم كرة قدم مطبوعة حسب الطلب في الرياض؟", a: "منا. نصنع أطقم الفرق كاملة: القمصان والشورتات والجوارب وملابس التمرين، مع الأسماء والأرقام والشعارات وشعارات الرعاة، ونوصلها إلى أنحاء السعودية." },
        { q: "هل تقدّمون تفصيل ملابس رياضية أم الطباعة فقط؟", a: "الاثنين. نفصّل الملابس الرياضية بمقاساتكم وتصميمكم، ونطبع عليها الأسماء والأرقام والشعارات." },
        { q: "هل يمكن أن يحمل كل لاعب اسمه ورقمه؟", a: "نعم. أرسل قائمة الأسماء والأرقام والمقاسات ونطبع كل قميص حسبها." },
        { q: "هل لديكم مقاسات للأطفال؟", a: "نعم. نصنع مقاسات الأطفال والكبار بالتصميم نفسه." },
        { q: "هل تبهت الطباعة أو تتقشر؟", a: "تصاميم السبلميشن جزء من القماش، فلا تتقشر ولا تتشقق مع الغسيل." },
      ],
    },
  },
  "photo-booth-setup": {
    en: {
      more: [
        "Quick answer: All Star Productions builds and sets up branded photo booths in Riyadh: booth walls, selfie walls, giant frames, props, floor graphics and lighting, styled to your event and removed afterwards.",
        "We design the booth around your logo and the event theme, so every photo guests share carries your brand.",
      ],
      faq: [
        { q: "Do you provide photo booths for events in Riyadh?", a: "Yes. We build branded photo booths and selfie walls and set them up at venues in Riyadh and across Saudi Arabia." },
        { q: "What is included?", a: "The branded booth wall or backdrop, frames and props, floor graphics and lighting for clean photos, plus set-up and removal at the venue." },
        { q: "Can the booth match our brand or event theme?", a: "Yes. Every booth is designed and printed for your event, with your logo, colours and theme." },
      ],
    },
    ar: {
      more: [
        "باختصار: تبني All Star Productions أركان التصوير (فوتو بوث) المطبوعة بهويتك وتركّبها في الرياض: جدران التصوير وجدران السيلفي والإطارات الكبيرة والإكسسوارات وملصقات الأرضيات والإضاءة، بتصميم يناسب فعاليتك ثم نفكّها بعد الحدث.",
        "نصمّم ركن التصوير حول شعارك وفكرة الفعالية، فتحمل كل صورة يشاركها الضيوف علامتك.",
      ],
      faq: [
        { q: "هل توفّرون فوتو بوث للفعاليات في الرياض؟", a: "نعم. نبني أركان تصوير وجدران سيلفي مطبوعة بهويتك ونركّبها في القاعات في الرياض وأنحاء السعودية." },
        { q: "ماذا يشمل؟", a: "جدار أو خلفية التصوير المطبوعة، والإطارات والإكسسوارات، وملصقات الأرضية، والإضاءة لصور واضحة، مع التركيب والفك في موقع الفعالية." },
        { q: "هل يمكن أن يطابق ركن التصوير هويتنا أو فكرة الفعالية؟", a: "نعم. يُصمَّم كل ركن ويُطبع لفعاليتك بشعارك وألوانك وفكرتك." },
      ],
    },
  },
  "road-parking-signs": {
    en: {
      more: [
        "Quick answer: All Star Productions makes reflective road and parking signs in Riyadh on aluminium panels, in Arabic and English, and supplies the poles, brackets and bases and installs them for compounds, car parks, construction sites and private roads.",
        "Reflective vinyl bounces headlights back to the driver, so the sign stays readable at night without its own lighting.",
      ],
      faq: [
        { q: "Do you make parking signs in Saudi Arabia?", a: "Yes. We make reserved, visitor and accessible parking signs and deliver and install them in Riyadh and across Saudi Arabia." },
        { q: "Are the signs in Arabic and English?", a: "Yes. Text can be Arabic, English or both, together with the standard symbols." },
        { q: "Do you install the posts?", a: "Yes. We supply poles, brackets and bases and our team installs the signs on site." },
        { q: "Can you make signs for a construction site or compound?", a: "Yes. We make speed, direction and warning signs for construction sites, compounds and private roads." },
      ],
    },
    ar: {
      more: [
        "باختصار: تصنع All Star Productions لوحات الطرق والمواقف العاكسة في الرياض على ألواح الألمنيوم بالعربية والإنجليزية، وتوفّر الأعمدة والحوامل والقواعد وتركّبها للمجمعات والمواقف ومواقع الإنشاء والطرق الخاصة.",
        "الفينيل العاكس يعيد ضوء السيارة إلى السائق، فتبقى اللوحة مقروءة ليلاً دون إضاءة خاصة بها.",
      ],
      faq: [
        { q: "هل تصنعون لوحات مواقف السيارات في السعودية؟", a: "نعم. نصنع لوحات المواقف المحجوزة ومواقف الزوار وذوي الإعاقة، ونوصلها ونركّبها في الرياض وأنحاء السعودية." },
        { q: "هل اللوحات بالعربية والإنجليزية؟", a: "نعم. النص بالعربية أو الإنجليزية أو باللغتين مع الرموز المعتمدة." },
        { q: "هل تركّبون الأعمدة؟", a: "نعم. نوفّر الأعمدة والحوامل والقواعد ويركّب فريقنا اللوحات في الموقع." },
        { q: "هل تصنعون لوحات لمواقع الإنشاء والمجمعات؟", a: "نعم. نصنع لوحات السرعة والاتجاهات والتحذير لمواقع الإنشاء والمجمعات والطرق الخاصة." },
      ],
    },
  },
}
