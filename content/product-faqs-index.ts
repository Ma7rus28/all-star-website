import type { ProductExtra } from "@/content/product-faqs"
import type { Locale } from "@/lib/i18n"

// Extra text and answer-first FAQs (2026-12-17) for the product pages Search Console lists as
// "Discovered / Crawled - currently not indexed" (report of 2026-12-14). These pages only had the
// short catalogue template, so each now says more about how the work is done and answers the
// questions buyers ask. Same rules as products.ts: factual, no prices, no turnaround promises,
// no client names. Facts are taken from each product's own intro, features and uses.

export const indexExtras: Record<string, Record<Locale, ProductExtra>> = {
  // Chosen from Google Trends for Saudi Arabia, 2026-12-24 (seo/trends-2026-12-24.md).
  "ramadan-eid-giveaway-bags": {
    en: {
      more: [
        "Start with what goes inside. Dates, sweets, perfume, a candle or a toy each need a different size and strength, so tell us the contents and we suggest a bag or a box that fits. A bag is quick to fill and hand out; a box protects the contents and feels more like a gift.",
        "One design can run across the whole set: the bag or box, the sticker that closes it and the card inside. Companies usually keep their brand colours with a small Ramadan or Eid greeting, while families often add the family name or the children's names.",
      ],
      faq: [
        { q: "Do you print Ramadan giveaway bags in Riyadh?", a: "Yes. We print paper giveaway bags for Ramadan and Eid in Riyadh with your logo, family name or own design, and deliver across Saudi Arabia." },
        { q: "Do you make Eid giveaways for children?", a: "Yes. We print Eid giveaway bags and boxes for children with a cheerful design, the family name or the children's names, plus matching stickers and cards. Tell us what goes inside, such as sweets or a small toy, and how many you need, and we suggest a size that fits." },
        { q: "Bags or boxes: which is better for giveaways?", a: "Bags suit light items and large numbers because they are quick to fill and hand out. Boxes suit perfume, chocolate and fragile items, and gifts for clients." },
        { q: "What is the last day to order Ramadan and Eid gifts?", a: "For Ramadan 2027, the last day to order is 1 February, about one week before Ramadan. For Eid al-Fitr 2027, it is 2 March, about one week before Eid. Order earlier if you can, especially for large quantities, as the weeks before Ramadan and Eid are the busiest. For Ramadan or Eid orders, send us the quantity, the size and the date you need them, and we confirm the timing with your quote." },
        { q: "Can you pack the giveaways for us?", a: "Yes. Tell us what goes into each bag or box and how many you need, and we add the packing to your quote as its own line." },
        { q: "Can you design the bag for me?", a: "Yes. Send your logo or the names and the greeting you want, and our designers prepare the artwork in Arabic, English or both for you to approve before printing." },
      ],
    },
    ar: {
      more: [
        "ابدأ بما ستضعه في الداخل. التمر والحلويات والعطر والشموع والألعاب يحتاج كل منها إلى مقاس ومتانة مختلفة، فأخبرنا بالمحتوى لنقترح الكيس أو البوكس المناسب. الكيس أسرع في التعبئة والتوزيع، والبوكس يحمي المحتوى ويعطي إحساس الهدية.",
        "يمكن أن يجمع تصميم واحد الطقم كاملاً: الكيس أو البوكس، والستيكر الذي يغلقه، والبطاقة في داخله. تحتفظ الشركات عادة بألوان هويتها مع تهنئة قصيرة برمضان أو العيد، وتضيف العائلات غالباً اسم العائلة أو أسماء الأطفال.",
      ],
      faq: [
        { q: "هل تطبعون أكياس توزيعات رمضان في الرياض؟", a: "نعم. نطبع أكياس توزيعات رمضان والعيد الورقية في الرياض بشعارك أو اسم العائلة أو تصميمك الخاص، ونوصلها إلى أنحاء السعودية." },
        { q: "هل تجهزون توزيعات العيد للأطفال؟", a: "نعم. نطبع أكياس وبوكسات توزيعات العيد للأطفال بتصميم مبهج أو باسم العائلة أو أسماء الأطفال، مع ستيكرات وبطاقات مطابقة. أخبرنا بما ستضعه في الداخل، مثل الحلويات أو لعبة صغيرة، وبالعدد المطلوب، ونقترح عليك المقاس المناسب." },
        { q: "أيهما أفضل للتوزيعات: الأكياس أم البوكسات؟", a: "الأكياس تناسب القطع الخفيفة والأعداد الكبيرة لأنها سريعة التعبئة والتوزيع. والبوكسات تناسب العطور والشوكولاتة والقطع القابلة للكسر وهدايا العملاء." },
        { q: "ما آخر موعد لطلب توزيعات رمضان والعيد؟", a: "آخر موعد لطلبات رمضان 2027 هو 1 فبراير، أي قبل رمضان بنحو أسبوع. ولطلبات عيد الفطر 2027 هو 2 مارس، أي قبل العيد بنحو أسبوع. ويُفضّل الطلب قبل ذلك، خصوصاً للكميات الكبيرة، فالأسابيع التي تسبق رمضان والعيد هي الأكثر ازدحاماً. لطلبات رمضان أو العيد، أرسل لنا الكمية والمقاس وتاريخ الاستلام، ونؤكد لك الموعد مع عرض السعر." },
        { q: "هل يمكنكم تعبئة التوزيعات لنا؟", a: "نعم. أخبرنا بمحتوى كل كيس أو بوكس والعدد المطلوب، ونضيف التعبئة إلى عرض السعر في بند مستقل." },
        { q: "هل يمكنكم تصميم الكيس لي؟", a: "نعم. أرسل شعارك أو الأسماء وعبارة التهنئة التي تريدها، ويجهّز مصممونا التصميم بالعربية أو الإنجليزية أو باللغتين لتعتمده قبل الطباعة." },
      ],
    },
  },
  "3d-printing": {
    en: {
      more: [
        "The work starts with a 3D file. If you have one, we check that it can be printed at the size you want. If you only have a drawing, a photo or a logo, our designers build the 3D model first and send you a picture of it to approve before anything is printed.",
        "A fresh print shows fine lines where the layers meet. For a gift or a display piece we smooth the surface, paint it and add the last parts, such as a metal-look plate with your logo. Tell us where the piece will be used, and we suggest a finish that suits it.",
      ],
      faq: [
        { q: "Do you offer 3D printing in Riyadh?", a: "Yes. We design, 3D print and finish custom models, trophies, corporate gifts and display pieces in Riyadh, and deliver across Saudi Arabia." },
        { q: "Which file do I need for 3D printing?", a: "An STL, OBJ or STEP file is best. If you do not have one, send a drawing, photos from several sides or your logo with the size you want, and we prepare the 3D model for you to approve." },
        { q: "Can you 3D print a model of a building or a stadium?", a: "Yes. Send the drawings or a 3D file and the size you want for the model. Very small details may need to be simplified to print well, and we show you this in the 3D design before printing." },
        { q: "Can you 3D print only one piece?", a: "Yes. 3D printing needs no mould, so a single trophy, gift or prototype is possible. For a large number of identical pieces, ask us to compare it with laser cutting or another method." },
        { q: "What affects the price of 3D printing?", a: "The size, the amount of detail, the finish, the number of pieces and whether you already have a 3D file. Send these with your request and we reply with a quote." },
      ],
    },
    ar: {
      more: [
        "يبدأ العمل بملف ثلاثي الأبعاد. إن كان لديك ملف نتأكد أنه مناسب للطباعة بالمقاس المطلوب. وإن كان لديك رسم أو صورة أو شعار فقط، يبني مصممونا المجسم على الكمبيوتر أولاً ونرسل لك صورته لتعتمدها قبل الطباعة.",
        "تظهر على القطعة بعد الطباعة خطوط دقيقة عند التقاء الطبقات. للهدايا وقطع العرض ننعّم السطح وندهنه ثم نضيف الأجزاء الأخيرة، مثل لوحة بمظهر معدني عليها شعارك. أخبرنا أين ستُستخدم القطعة لنقترح التشطيب المناسب.",
      ],
      faq: [
        { q: "هل تقدّمون خدمة طباعة ثلاثية الأبعاد في الرياض؟", a: "نعم. نصمّم المجسمات والدروع وهدايا الشركات وقطع العرض ونطبعها ونشطّبها في الرياض، ونوصلها إلى أنحاء السعودية." },
        { q: "ما الملف المطلوب للطباعة ثلاثية الأبعاد؟", a: "الأفضل ملف STL أو OBJ أو STEP. وإن لم يكن لديك ملف، أرسل رسماً أو صوراً من عدة جهات أو شعارك مع المقاس المطلوب، ونجهّز لك المجسم لتعتمده." },
        { q: "هل تطبعون مجسم مبنى أو ملعب؟", a: "نعم. أرسل المخططات أو ملفاً ثلاثي الأبعاد والمقاس الذي تريده للمجسم. قد نبسّط التفاصيل الصغيرة جداً لتُطبع بشكل جيد، ونعرض عليك ذلك في التصميم قبل الطباعة." },
        { q: "هل يمكن طباعة قطعة واحدة فقط؟", a: "نعم. الطباعة ثلاثية الأبعاد لا تحتاج إلى قالب، فيمكن تنفيذ درع واحد أو هدية واحدة أو نموذج أولي واحد. وللكميات الكبيرة من القطعة نفسها اطلب منا مقارنتها بالقص بالليزر أو بطريقة أخرى." },
        { q: "ما الذي يحدّد سعر الطباعة ثلاثية الأبعاد؟", a: "المقاس وكمية التفاصيل ونوع التشطيب وعدد القطع، وهل لديك ملف ثلاثي الأبعاد جاهز. أرسل هذه المعلومات مع طلبك ونرد عليك بعرض سعر." },
      ],
    },
  },
  "cnc-cutting": {
    en: {
      more: [
        "A CNC router follows a digital drawing, so every piece in a batch comes out the same size and shape. That matters for sign letters that must line up, stand parts that must fit together on site, and fit-out panels that are repeated across a room.",
        "Send us a DXF or AI file and we cut it as drawn. If you only have a sketch, a photo or a logo, our designers draw the cutting file first and check the sizes with you before any material is cut.",
      ],
      faq: [
        { q: "Do you offer CNC cutting in Riyadh?", a: "Yes. We cut and route MDF, wood, plywood, acrylic, PVC, foam board, aluminium and metal in Riyadh, and deliver or install the parts across Saudi Arabia." },
        { q: "Which file should I send for CNC cutting?", a: "A DXF or AI vector file is best. If you only have a sketch, a photo or a logo, we can draw the cutting file for you and confirm the sizes before cutting." },
        { q: "What is the difference between CNC routing and laser cutting?", a: "CNC routing uses a spinning bit and suits thicker boards, wood, aluminium and 3D carving. Laser cutting suits thinner acrylic, MDF, wood, leather and paper, and gives very fine detail and engraving. We do both and choose the one that suits your material." },
      ],
    },
    ar: {
      more: [
        "ماكينة CNC تتبع رسماً رقمياً، فتخرج كل قطعة في الدفعة بنفس المقاس والشكل. وهذا مهم لحروف اللوحات التي يجب أن تتطابق، وقطع الأجنحة التي يجب أن تتركّب في الموقع، وألواح التشطيب التي تتكرر في المكان.",
        "أرسل لنا ملف DXF أو AI ونقصّه كما هو. وإن كان لديك رسم يدوي أو صورة أو شعار فقط، يرسم مصممونا ملف القص أولاً ونراجع المقاسات معك قبل قص أي خامة.",
      ],
      faq: [
        { q: "هل تقدّمون خدمة قص CNC في الرياض؟", a: "نعم. نقص ونحفر MDF والخشب والأبلكاش والأكريليك وPVC والفوم بورد والألمنيوم والمعادن في الرياض، ونوصل القطع أو نركّبها في أنحاء السعودية." },
        { q: "ما الملف الذي أرسله لقص CNC؟", a: "الأفضل ملف فيكتور DXF أو AI. وإن كان لديك رسم أو صورة أو شعار فقط، نرسم ملف القص لك ونؤكد المقاسات قبل القص." },
        { q: "ما الفرق بين قص CNC والقص بالليزر؟", a: "قص CNC يستخدم رأساً دوّاراً ويناسب الألواح السميكة والخشب والألمنيوم والحفر ثلاثي الأبعاد. أما الليزر فيناسب الأكريليك وMDF والخشب والجلد والورق الأرق، ويعطي تفاصيل دقيقة جداً وحفراً. نقدّم الاثنين ونختار الأنسب لخامتك." },
      ],
    },
  },
  "custom-hoodies-sweatshirts-jackets": {
    en: {
      more: [
        "We choose printing or embroidery to suit the garment. Embroidery lasts well on fleece, heavier sweatshirts and jackets and looks premium on a chest logo; printing suits large back designs and full-colour artwork.",
        "Before a bulk order we make a sample piece so you can check the colour, the size of the logo and the fit. Orders can mix sizes and placements, for example a chest logo for all staff and names on the back for a team.",
      ],
      faq: [
        { q: "Do you print custom hoodies in Riyadh?", a: "Yes. We print and embroider hoodies, sweatshirts and jackets with your logo or design in Riyadh, for staff, schools, teams and brands across Saudi Arabia." },
        { q: "Is embroidery or printing better for hoodies?", a: "Embroidery is better for a chest logo and for fleece or heavy fabric, as it lasts and looks premium. Printing is better for large back designs and artwork with many colours." },
        { q: "Can I see a sample before ordering?", a: "Yes. We make a sample piece before a bulk order so you can check the colour, the logo size and the fit." },
      ],
    },
    ar: {
      more: [
        "نختار الطباعة أو التطريز حسب القطعة. التطريز يدوم على الفليس والسويتشيرت الثقيل والجاكيتات ويبدو فاخراً للشعار على الصدر، والطباعة تناسب التصاميم الكبيرة على الظهر والتصاميم متعددة الألوان.",
        "قبل الطلب الكبير نصنع قطعة عيّنة لتراجع اللون ومقاس الشعار والمقاس. ويمكن أن يجمع الطلب مقاسات وأماكن مختلفة، مثل شعار على الصدر لكل الموظفين وأسماء على الظهر لفريق.",
      ],
      faq: [
        { q: "هل تطبعون هوديز مخصصة في الرياض؟", a: "نعم. نطبع ونطرّز الهوديز والسويتشيرت والجاكيتات بشعارك أو تصميمك في الرياض، للموظفين والمدارس والفرق والعلامات التجارية في أنحاء السعودية." },
        { q: "أيهما أفضل للهودي: التطريز أم الطباعة؟", a: "التطريز أفضل لشعار الصدر وللفليس والقماش الثقيل لأنه يدوم ويبدو فاخراً. والطباعة أفضل للتصاميم الكبيرة على الظهر والتصاميم متعددة الألوان." },
        { q: "هل يمكن رؤية عيّنة قبل الطلب؟", a: "نعم. نصنع قطعة عيّنة قبل الطلب الكبير لتراجع اللون ومقاس الشعار والمقاس." },
      ],
    },
  },
  "custom-key-tags": {
    en: {
      more: [
        "Key tags are printed in full colour on one or both sides, so the front can carry your logo and the back a phone number, an address or a membership number. We cut them to a standard size or to a custom shape such as your logo outline.",
        "For membership and loyalty schemes we can add a barcode, a QR code or a running number to each tag, so every tag is different and can be scanned at the front desk.",
      ],
      faq: [
        { q: "Do you print custom key tags in Riyadh?", a: "Yes. We print plastic key tags in full colour on one or both sides in Riyadh, cut to your size or shape, and supply them across Saudi Arabia." },
        { q: "Do you make keychains with a logo?", a: "Yes. We make custom keychains with your logo as well as plastic key tags. Tell us the shape, the material you prefer and the quantity on WhatsApp and we reply with a quote." },
        { q: "Can each key tag have its own barcode or number?", a: "Yes. We can print a barcode, a QR code or a running number on each tag, which suits gym, club and loyalty membership tags." },
        { q: "Do the tags come with key rings?", a: "Each tag is punched ready for a ring or strap, and we can supply the rings on request." },
      ],
    },
    ar: {
      more: [
        "تُطبع تاقات المفاتيح بالألوان الكاملة على وجه أو وجهين، فيحمل الوجه الأمامي شعارك والخلفي رقم هاتف أو عنواناً أو رقم عضوية. ونقصّها بمقاس قياسي أو بشكل مخصص مثل حدود شعارك.",
        "لبرامج العضوية والولاء نضيف باركود أو رمز QR أو رقماً متسلسلاً لكل تاق، فيكون كل تاق مختلفاً ويمكن مسحه عند الاستقبال.",
      ],
      faq: [
        { q: "هل تطبعون تاقات مفاتيح مخصصة في الرياض؟", a: "نعم. نطبع تاقات مفاتيح بلاستيكية بالألوان الكاملة على وجه أو وجهين في الرياض، مقصوصة بمقاسك أو شكلك، ونوصلها في أنحاء السعودية." },
        { q: "هل تصنعون ميدالية مفاتيح بالشعار؟", a: "نعم. نصنع ميداليات مفاتيح مخصصة بشعارك إلى جانب تاقات المفاتيح البلاستيكية. أخبرنا بالشكل والخامة التي تفضّلها والكمية على واتساب ونرد عليك بعرض سعر." },
        { q: "هل يمكن أن يحمل كل تاق باركود أو رقماً خاصاً؟", a: "نعم. نطبع باركود أو رمز QR أو رقماً متسلسلاً على كل تاق، وهذا مناسب لتاقات عضوية النوادي الرياضية والأندية وبرامج الولاء." },
        { q: "هل تأتي التاقات مع حلقات مفاتيح؟", a: "كل تاق مثقوب وجاهز للحلقة أو الحبل، ونوفّر الحلقات عند الطلب." },
      ],
    },
  },
  "glass-partitions": {
    en: {
      more: [
        "Glass partitions keep daylight moving through an office or clinic while giving each room its own space. Framed systems give a defined edge and suit doors and larger runs; frameless glass gives a cleaner, more open look.",
        "We handle the whole job: measuring on site, supplying and installing the glass and doors, and finishing with frosted film, patterns or your logo for privacy and branding. Because we also print and install graphics, the glass and the film come from one team.",
      ],
      faq: [
        { q: "Do you install glass partitions in Riyadh?", a: "Yes. We measure, supply and install framed and frameless glass partitions, glass doors and shop-front glazing in Riyadh and across Saudi Arabia." },
        { q: "Can you add frosted film or a logo to the glass?", a: "Yes. We finish partitions with frosted film, patterns and logos for privacy and branding, and apply them on site after the glass is installed." },
        { q: "Framed or frameless: which should I choose?", a: "Frameless glass looks cleaner and more open. Framed glass gives a defined edge and suits doors and longer runs. We can advise after seeing the space." },
      ],
    },
    ar: {
      more: [
        "القواطع الزجاجية تُبقي ضوء النهار يتحرك في المكتب أو العيادة وتعطي كل غرفة مساحتها. الأنظمة بإطار تعطي حدوداً واضحة وتناسب الأبواب والمسافات الأطول، والزجاج بدون إطار يعطي مظهراً أنظف وأكثر انفتاحاً.",
        "ننفّذ العمل كاملاً: القياس في الموقع، وتوريد الزجاج والأبواب وتركيبها، والتشطيب بستيكر مصنفر أو نقوش أو شعارك للخصوصية والهوية. ولأننا نطبع الجرافيكس ونركّبها أيضاً، يأتي الزجاج والستيكر من فريق واحد.",
      ],
      faq: [
        { q: "هل يناسب البارتشن الزجاجي المكاتب الصغيرة؟", a: "نعم، لأنه يفصل المساحة ويُبقي الضوء. وإذا احتجت إلى خصوصية نضيف فيلم تغشية كاملاً أو على مستوى النظر." },
        { q: "هل تركّبون قواطع زجاجية في الرياض؟", a: "نعم. نقيس ونورّد ونركّب قواطع زجاجية بإطار وبدون إطار وأبواباً زجاجية وواجهات محلات في الرياض وأنحاء السعودية." },
        { q: "هل يمكن إضافة ستيكر مصنفر أو شعار على الزجاج؟", a: "نعم. نشطّب القواطع بستيكر مصنفر ونقوش وشعارات للخصوصية والهوية، ونركّبها في الموقع بعد تركيب الزجاج." },
        { q: "بإطار أم بدون إطار: أيهما أختار؟", a: "الزجاج بدون إطار أنظف وأكثر انفتاحاً، والزجاج بإطار يعطي حدوداً واضحة ويناسب الأبواب والمسافات الأطول. ننصحك بعد رؤية المكان." },
      ],
    },
  },
  "roll-up-pop-up-banner-stands": {
    en: {
      more: [
        "A roll-up banner stores its graphic inside the base and pulls up in seconds, so one person can set it up and pack it away. Pop-up backwalls are larger frames that open into a straight or curved wall behind a booth or a stage.",
        "We supply the hardware and print the graphic together, so the stand arrives complete with its carry case. If you already have stands, we can print replacement graphics for them.",
      ],
      faq: [
        { q: "Where can I print a roll-up banner in Riyadh?", a: "We print roll-up banners in Riyadh and supply them with the stand and carry case, ready to use at your event anywhere in Saudi Arabia." },
        { q: "What is the difference between a roll-up and a pop-up stand?", a: "A roll-up is a single banner that pulls up from its base. A pop-up is a larger folding frame that makes a straight or curved backwall behind a booth or stage." },
        { q: "Can you print a new graphic for my existing stand?", a: "Yes. Send us the stand size and we print a replacement graphic to fit it." },
        { q: "What affects the price of a roll-up banner?", a: "The size, the type of stand, the number of stands, and whether the artwork is ready. If you already have the stand, you only pay for the new graphic. Send the size and quantity for a quote." },
      ],
    },
    ar: {
      more: [
        "الرول أب يحفظ التصميم داخل قاعدته ويُسحب للأعلى في ثوانٍ، فيستطيع شخص واحد تركيبه وفكّه. أما البوب أب فهو إطار أكبر يُفتح ليصبح خلفية مستقيمة أو منحنية خلف الجناح أو المسرح.",
        "نورّد الستاند ونطبع التصميم معاً، فيصلك الستاند كاملاً مع حقيبة الحمل. وإن كانت لديك ستاندات، نطبع لها تصاميم بديلة.",
      ],
      faq: [
        { q: "أين أطبع رول أب في الرياض؟", a: "نطبع الرول أب في الرياض ونورّده مع الستاند وحقيبة الحمل، جاهزاً للاستخدام في فعاليتك في أي مكان بالسعودية." },
        { q: "ما الفرق بين الرول أب والبوب أب؟", a: "الرول أب بنر واحد يُسحب من قاعدته. والبوب أب إطار قابل للطي أكبر حجماً يكوّن خلفية مستقيمة أو منحنية خلف الجناح أو المسرح." },
        { q: "هل تطبعون تصميماً جديداً لستاند عندي؟", a: "نعم. أرسل لنا مقاس الستاند ونطبع تصميماً بديلاً يناسبه." },
        { q: "ما الذي يحدد سعر الرول أب؟", a: "المقاس ونوع الستاند والعدد، وهل التصميم جاهز. وإذا كان الستاند لديك، تدفع تكلفة طباعة التصميم الجديد فقط. أرسل المقاس والعدد لتستلم عرض السعر." },
      ],
    },
  },
  "sticker-label-printing": {
    en: {
      more: [
        "Small stickers and product labels are printed and cut to shape, either as sheets or on a roll for labelling by hand or machine. Large graphics such as wall murals, frosted glass film and one-way-vision window film are printed to the size of the wall or glass.",
        "Our installers apply wall and glass graphics on site, so the edges are trimmed cleanly and the film goes on without bubbles.",
      ],
      faq: [
        { q: "Do you print stickers and labels in Riyadh?", a: "Yes. We print vinyl stickers, die-cut shapes and roll labels in Riyadh, and supply them across Saudi Arabia." },
        { q: "Can you install wall and glass graphics?", a: "Yes. Our installers apply wall murals, office branding, frosted film and one-way-vision film on site." },
        { q: "Can labels be supplied on a roll?", a: "Yes. Product and packaging labels can be supplied on a roll for labelling by hand or machine, or as sheets." },
      ],
    },
    ar: {
      more: [
        "تُطبع الستيكرات الصغيرة وملصقات المنتجات وتُقص بالشكل المطلوب، على شكل أوراق أو على رول للتلصيق يدوياً أو بالماكينة. أما الجرافيكس الكبيرة مثل جداريات الحوائط والستيكر المصنفر وستيكر الرؤية من جهة واحدة فتُطبع بمقاس الجدار أو الزجاج.",
        "يركّب فريقنا جرافيكس الجدران والزجاج في الموقع، فتُقص الحواف بنظافة ويُركّب الستيكر بدون فقاعات.",
      ],
      faq: [
        { q: "ماذا تحتاجون لطباعة الستيكرات؟", a: "التصميم بصيغة PDF أو AI والمقاس والكمية ومكان الاستخدام، داخلي أو خارجي، لنختار لك الخامة المناسبة." },
        { q: "هل تطبعون ستيكرات وملصقات في الرياض؟", a: "نعم. نطبع ستيكرات فينيل وأشكالاً مقصوصة وملصقات على رول في الرياض، ونوصلها في أنحاء السعودية." },
        { q: "هل تركّبون جرافيكس الجدران والزجاج؟", a: "نعم. يركّب فريقنا جداريات الحوائط وهوية المكاتب والستيكر المصنفر وستيكر الرؤية من جهة واحدة في الموقع." },
        { q: "هل يمكن توريد الملصقات على رول؟", a: "نعم. تُورّد ملصقات المنتجات والتغليف على رول للتلصيق يدوياً أو بالماكينة، أو على شكل أوراق." },
      ],
    },
  },
  "promotion-counters-display-cubes": {
    en: {
      more: [
        "Portable promotional desks fold flat for transport and stand up in minutes at a mall or supermarket, which suits activations that move from location to location. Custom counters are built for longer use, with storage inside and lighting where needed.",
        "Display cubes stack to make plinths, steps or a branded wall, and every visible face is printed in your brand colours. Graphics on desks and counters can be changed for a new campaign.",
      ],
      faq: [
        { q: "Should I choose a display stand or a counter?", a: "A display stand holds products for shoppers to pick up. A counter suits staff who talk, sample or register visitors. Many activations use one of each in the same design." },
        { q: "Do you make promotional desks in Riyadh?", a: "Yes. We build portable promotional desks, custom counters and printed display cubes in Riyadh for activations, sampling and exhibitions across Saudi Arabia." },
        { q: "Can the graphics be changed for a new campaign?", a: "Yes. The printed graphics on promotional desks and counters can be replaced, so the same desk can be used for a new campaign." },
        { q: "Can a counter have storage and lighting?", a: "Yes. Custom-built counters can include storage inside and lighting, designed around how your team will use them." },
      ],
    },
    ar: {
      more: [
        "طاولات البروموشن المتنقلة تُطوى للنقل وتُركّب في دقائق في المول أو السوبرماركت، وهذا يناسب التفعيلات التي تنتقل من موقع لآخر. أما الكاونترات المخصصة فتُصنع للاستخدام الأطول، مع تخزين داخلي وإضاءة عند الحاجة.",
        "مكعبات العرض تُرصّ لتصنع قواعد أو درجات أو جداراً بالهوية، ويُطبع كل وجه ظاهر بألوان علامتك. ويمكن تغيير جرافيكس الطاولات والكاونترات لحملة جديدة.",
      ],
      faq: [
        { q: "هل تصنعون كاونتر استقبال بمقاس خاص؟", a: "نعم. أرسل مقاس المكان وصورة له وشعارك، ونصمّم كاونتر استقبال مناسباً ونعرضه عليك قبل التنفيذ." },
        { q: "هل تصنعون طاولات بروموشن في الرياض؟", a: "نعم. نصنع طاولات بروموشن متنقلة وكاونترات مخصصة ومكعبات عرض مطبوعة في الرياض للتفعيلات والتذوق والمعارض في أنحاء السعودية." },
        { q: "هل يمكن تغيير التصميم لحملة جديدة؟", a: "نعم. يمكن استبدال الجرافيكس المطبوعة على طاولات البروموشن والكاونترات، فتُستخدم الطاولة نفسها لحملة جديدة." },
        { q: "هل يمكن أن يحتوي الكاونتر على تخزين وإضاءة؟", a: "نعم. الكاونترات المخصصة يمكن أن تشمل تخزيناً داخلياً وإضاءة، وتُصمَّم حسب طريقة استخدام فريقك لها." },
      ],
    },
  },
}
