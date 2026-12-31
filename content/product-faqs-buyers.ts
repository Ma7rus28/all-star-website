import type { Locale } from "@/lib/i18n"
import type { ProductExtra } from "@/content/product-faqs"

// Questions buyers ask before ordering, for the product pages that had none (2026-12-25, step 6 of the SEO method).
// Written from what each page in products*.ts already says. Same rules: no prices, no turnaround promises, no client names.

export const buyerExtras: Record<string, Record<Locale, ProductExtra>> = {
  "founding-day-national-day-gifts": {
    en: {
      more: [],
      faq: [
        { q: "What is the last day to order Founding Day gifts?", a: "15 February, one week before Founding Day on 22 February. Order earlier if you can, especially for large quantities. Send us the items, the quantity and the date you need them on WhatsApp, and we confirm the delivery date with your quote." },
        { q: "What can go in a Founding Day gift box?", a: "A notebook, a pen, a mug or tumbler, a card and small giveaways are common. Tell us your budget, the number of people and who will receive it, and we suggest a set." },
        { q: "Can you print the national emblem or an official campaign logo?", a: "Only if you have permission to use it. Otherwise we design with heritage patterns, colours and Arabic lettering, and place your own logo on the pieces." },
        { q: "Do you make National Day giveaways too?", a: "Yes. We make the same items for National Day on 23 September. The last day to order is 16 September, one week before." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما آخر موعد لطلب توزيعات يوم التأسيس؟", a: "15 فبراير، أي قبل يوم التأسيس في 22 فبراير بأسبوع. ويُفضّل الطلب قبل ذلك، خصوصاً للكميات الكبيرة. أرسل لنا القطع والكمية والموعد المطلوب على واتساب، ونؤكد لك موعد التسليم مع عرض السعر." },
        { q: "ماذا يوضع في علبة هدايا يوم التأسيس؟", a: "غالباً دفتر وقلم وكوب أو كوب حراري وبطاقة وتوزيعات صغيرة. أخبرنا بميزانيتك وعدد الأشخاص ولمن الهدية، ونقترح لك طقماً مناسباً." },
        { q: "هل تطبعون الشعار الوطني أو شعار حملة رسمية؟", a: "فقط إذا كان لديك إذن باستخدامه. وفي غير ذلك نصمّم بنقوش وألوان تراثية وخطوط عربية، ونضع شعارك على القطع." },
        { q: "هل تنفّذون توزيعات اليوم الوطني أيضاً؟", a: "نعم. ننفّذ القطع نفسها لليوم الوطني في 23 سبتمبر، وآخر موعد للطلب 16 سبتمبر، أي قبله بأسبوع." },
      ],
    },
  },
  "booklet-catalogue-printing": {
    en: {
      more: [],
      faq: [
        { q: "Where can I get booklet printing near me in Riyadh?", a: "We print booklets, catalogues and books in Riyadh and deliver across Saudi Arabia. Send the PDF, the page count and the quantity on WhatsApp and we reply with a quote." },
        { q: "Which binding should I choose?", a: "Stapling suits thin booklets. Glued binding gives thicker catalogues a flat spine. Wire-O lets manuals lie open on a desk, and a hard cover suits yearbooks and reports that will be kept." },
        { q: "Can I print a small number of copies?", a: "Yes. Short runs are printed digitally, and larger quantities on offset. Tell us both the quantity you need now and any reprint you expect, and we suggest the better method." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أجد طباعة كتب وكتيّبات في الرياض؟", a: "نطبع الكتب والكتيّبات والكتالوجات في الرياض ونوصلها إلى أنحاء السعودية. أرسل ملف PDF وعدد الصفحات والكمية على واتساب ونرد عليك بعرض سعر." },
        { q: "أي تجليد أختار؟", a: "التدبيس يناسب الكتيّبات الرفيعة، والتغرية تعطي الكتالوج السميك كعباً مستوياً، والسلك يُبقي الدليل مفتوحاً على المكتب، والغلاف المقوّى يناسب الكتب السنوية والتقارير التي تُحفظ." },
        { q: "هل يمكن طباعة عدد قليل من النسخ؟", a: "نعم. الكميات الصغيرة تُطبع ديجيتال والكبيرة أوفست. أخبرنا بالكمية المطلوبة الآن وأي إعادة طباعة تتوقعها ونقترح الطريقة الأنسب." },
      ],
    },
  },
  "rubber-stamps": {
    en: {
      more: [],
      faq: [
        { q: "Where can I get a company stamp made in Riyadh?", a: "We make company stamps in Riyadh with your logo, company name and details in Arabic and English. Send the logo and the exact text on WhatsApp, and check the layout before we make the stamp." },
        { q: "Which type of stamp should I choose?", a: "A self-inking stamp suits daily use at a counter, because it re-inks after each press. A wooden-handle stamp needs a separate ink pad. An embossing seal presses a raised mark into the paper without ink." },
        { q: "Can you make a date stamp or a \"paid\" stamp?", a: "Yes. We make date stamps and office stamps such as received, paid and approved, as well as logo stamps for packaging and cards." },
        { q: "What affects the price of a stamp?", a: "The type of stamp, its size, and the number of stamps. Send the text, the logo and the type you want on WhatsApp, and we reply with a quote." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أعمل ختم شركة في الرياض؟", a: "نصنع أختام الشركات في الرياض بشعارك واسم الشركة وبياناتها بالعربية والإنجليزية. أرسل الشعار والنص كما تريده على واتساب، وراجع التصميم قبل أن نصنع الختم." },
        { q: "أي نوع من الأختام أختار؟", a: "الختم ذاتي الحبر يناسب الاستخدام اليومي لأنه يتحبّر بعد كل ضغطة. والختم بيد خشبية يحتاج إلى حبّارة منفصلة. والختم البارز يترك أثراً نافراً على الورق بدون حبر." },
        { q: "هل تصنعون ختم تاريخ أو ختم «مدفوع»؟", a: "نعم. نصنع أختام التاريخ وأختام المكتب مثل «مستلم» و«مدفوع» و«معتمد»، وأختام الشعار للتغليف والبطاقات." },
        { q: "ما الذي يحدد سعر الختم؟", a: "نوع الختم ومقاسه والعدد. أرسل النص والشعار والنوع المطلوب عبر واتساب ونرد عليك بعرض سعر." },
      ],
    },
  },
  "cups-food-packaging": {
    en: {
      more: [],
      faq: [
        { q: "Can the cups and the food packaging share one design?", a: "Yes. We print cups, boxes, bags and labels with the same logo and colours, so the whole order looks like one set." },
        { q: "Do you print paper cups with a logo in Riyadh?", a: "Yes. We print paper and double-wall cups with your logo in Riyadh, along with matching lids, boxes, bags and labels for cafés, restaurants and bakeries." },
        { q: "Single-wall or double-wall cups: which do I need?", a: "A double-wall cup has an air gap that keeps hot drinks comfortable to hold without a sleeve. A single-wall cup is lighter and suits cold or less hot drinks." },
        { q: "Can cups, boxes and bags carry the same design?", a: "Yes. We print cups, burger and pastry boxes, takeaway bags and labels in the same brand colours, and can prepare a seasonal design for all of them together." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تقدّمون طباعة اكواب ورقية بالشعار في الرياض؟", a: "نعم. نطبع الأكواب الورقية والأكواب مزدوجة الجدار بشعارك في الرياض، مع الأغطية والعلب والأكياس والليبل المطابقة للكافيهات والمطاعم والمخابز." },
        { q: "أكواب بجدار واحد أم بجدارين؟", a: "الكوب مزدوج الجدار فيه فراغ هوائي يجعل مسك المشروب الساخن مريحاً بدون حامل. والكوب بجدار واحد أخف ويناسب المشروبات الباردة أو الأقل سخونة." },
        { q: "هل تحمل الأكواب والعلب والأكياس نفس التصميم؟", a: "نعم. نطبع الأكواب وعلب البرجر والمعجنات وأكياس السفري والليبل بنفس ألوان هويتك، ويمكننا تجهيز تصميم موسمي لها كلها معاً." },
      ],
    },
  },
  "die-cut-stickers": {
    en: {
      more: [],
      faq: [
        { q: "What is a die-cut sticker?", a: "It is a sticker cut to the outline of your artwork instead of a square or a circle, so no extra background shows around the logo." },
        { q: "What file do you need for die-cut stickers?", a: "A vector file (AI, EPS or PDF) gives the cleanest edge. If you only have an image, send the largest version you have and we check it before printing." },
        { q: "White or clear vinyl: which should I choose?", a: "White vinyl keeps colours strong on any surface. Clear vinyl lets the surface show through, which looks better on glass and bottles." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هو ستيكر داي كت؟", a: "هو ستيكر يُقصّ على حدود التصميم نفسه بدلاً من مربع أو دائرة، فلا تظهر خلفية زائدة حول الشعار." },
        { q: "ما الملف المطلوب لستيكرات الداي كت؟", a: "ملف فيكتور (AI أو EPS أو PDF) يعطي أنظف حافة. وإذا كان لديك صورة فقط، أرسل أكبر نسخة متوفرة ونراجعها قبل الطباعة." },
        { q: "فينيل أبيض أم شفاف؟", a: "الفينيل الأبيض يحافظ على قوة الألوان على أي سطح. والشفاف يُظهر السطح من خلفه، ويبدو أجمل على الزجاج والعبوات." },
      ],
    },
  },
  "holographic-stickers": {
    en: {
      more: [],
      faq: [
        { q: "Do you print holographic stickers in Riyadh?", a: "Yes. We print your artwork on rainbow holographic film in Riyadh and cut the stickers round, square, rectangular or to your own shape." },
        { q: "Which designs work best on holographic film?", a: "Simple logos and bold text read best, because the background changes colour with the light. Tell us if small text has to stay clear and we check the artwork with you." },
        { q: "Are holographic stickers the same as security holograms?", a: "Not exactly. Holographic stickers use a decorative film that shines and changes colour. A security hologram carries its own unique image. Tell us how you will use it and we advise you." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون ستيكر هولوجرام في الرياض؟", a: "نعم. نطبع تصميمك على فيلم هولوجرام بألوان قوس قزح في الرياض، ونقصّ الستيكر دائرياً أو مربعاً أو مستطيلاً أو بالشكل الذي تريده." },
        { q: "ما التصاميم الأنسب للهولوجرام؟", a: "الشعارات البسيطة والنص العريض أوضح، لأن لون الخلفية يتغيّر مع الضوء. أخبرنا إذا كان النص الصغير مهماً ونراجع التصميم معك." },
        { q: "هل ستيكر الهولوجرام هو نفسه هولوجرام الحماية؟", a: "ليس تماماً. ستيكر الهولوجرام فيلم زخرفي يلمع ويتغيّر لونه، أما هولوجرام الحماية فيحمل صورة خاصة به. أخبرنا كيف ستستخدمه وننصحك." },
      ],
    },
  },
  "vinyl-lettering-cut-stickers": {
    en: {
      more: [],
      faq: [
        { q: "What is the difference between cut vinyl and a printed sticker?", a: "Cut vinyl is a single-colour film cut into letters and shapes, with no background. A printed sticker can carry photos and many colours, but has a visible edge." },
        { q: "Can cut vinyl be in Arabic?", a: "Yes. We cut Arabic and English text in your brand typeface, including joined Arabic letters, and check the spelling with you first." },
        { q: "Do you apply the vinyl for us?", a: "Yes. Our installers measure the glass, wall or vehicle and apply the vinyl on site in Riyadh and across Saudi Arabia." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما الفرق بين ستيكر فينيل مقصوص وستيكر مطبوع؟", a: "الفينيل المقصوص فيلم بلون واحد يُقصّ إلى حروف وأشكال بدون خلفية. والستيكر المطبوع يحمل صوراً وألواناً كثيرة لكن حافته ظاهرة." },
        { q: "هل يمكن قص الفينيل بالعربية؟", a: "نعم. نقصّ النصوص العربية والإنجليزية بخط هويتك، بما فيها الحروف العربية المتصلة، ونراجع الإملاء معك أولاً." },
        { q: "هل تركّبون الفينيل لنا؟", a: "نعم. يقيس فنيّونا الزجاج أو الجدار أو المركبة ويركّبون الفينيل في الموقع داخل الرياض وأنحاء السعودية." },
      ],
    },
  },
  "stage-venue-branding": {
    en: {
      more: [],
      faq: [
        { q: "Do you design and build event stages in Riyadh?", a: "Yes. We design the stage in 3D, then build it in Riyadh: backdrop, side towers, stage skirt, podium, truss and lighting, and dismantle it after the event." },
        { q: "What do you need to design a stage?", a: "The venue name or hall dimensions, the ceiling height, the number of guests, the programme and your logo. We use them to prepare a 3D visual for your approval." },
        { q: "Printed backdrop or LED screen: which suits my stage?", a: "A printed backdrop suits a fixed look and photos. An LED screen suits videos, presentations and changing content. Many stages use both, with print around the screen." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصمّمون وتنفّذون استيج للفعاليات في الرياض؟", a: "نعم. نصمّم الاستيج بصور ثلاثية الأبعاد ثم ننفّذه في الرياض: الخلفية والأبراج الجانبية وواجهة المسرح ومنصة الخطابة والتراس والإضاءة، ونفكّه بعد الفعالية." },
        { q: "ماذا تحتاجون لتصميم الاستيج؟", a: "اسم القاعة أو أبعادها، وارتفاع السقف، وعدد الضيوف، والبرنامج، وشعارك. ومنها نجهّز تصوّراً ثلاثي الأبعاد لتعتمده." },
        { q: "خلفية مطبوعة أم شاشة LED؟", a: "الخلفية المطبوعة تناسب المشهد الثابت والصور، وشاشة LED تناسب الفيديو والعروض والمحتوى المتغيّر. وكثير من المسارح تجمع بينهما بطباعة حول الشاشة." },
      ],
    },
  },
  "led-screen-rental": {
    en: {
      more: [],
      faq: [
        { q: "What do you need for an LED screen rental quote?", a: "The event date and city, indoor or outdoor, the stage or wall size, how far the audience sits and what you will show on the screen." },
        { q: "Do you rent LED screens for events in Riyadh?", a: "Yes. We rent indoor and outdoor LED screens in Riyadh and across Saudi Arabia, set them up, connect the content and keep a technician on site during the event." },
        { q: "What size of LED screen do I need?", a: "It depends on the stage width and how far the last row sits. Send us the hall dimensions and the number of guests and we suggest a size." },
        { q: "What should I prepare for the screen?", a: "Your videos and slides, the event programme and the name of the person who will run the content. Power and access times at the venue should also be confirmed before set-up." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون تأجير شاشات للفعاليات في الرياض؟", a: "نعم. نؤجّر شاشات LED داخلية وخارجية في الرياض وأنحاء السعودية، ونركّبها ونربط المحتوى ويبقى فنّي في الموقع خلال الفعالية." },
        { q: "ما مقاس الشاشة المناسب؟", a: "يعتمد على عرض المسرح وبُعد آخر صف. أرسل لنا أبعاد القاعة وعدد الضيوف ونقترح المقاس." },
        { q: "ماذا أجهّز للشاشة؟", a: "مقاطع الفيديو والعروض وبرنامج الفعالية واسم المسؤول عن المحتوى. ويجب أيضاً تأكيد الكهرباء ومواعيد الدخول في القاعة قبل التركيب." },
      ],
    },
  },
  "lama-stands": {
    en: {
      more: [],
      faq: [
        { q: "Do you make lama stands in Riyadh?", a: "Yes. We design and print lama stands in Riyadh and deliver them across Saudi Arabia, with your artwork on both sides." },
        { q: "Lama stand or roll-up: what is the difference?", a: "A lama stand is curved and read from both directions, so it suits the middle of a walkway. A roll-up is usually read from one side and rolls into a bag, so it suits travel." },
        { q: "Can each side have a different design?", a: "Yes. You can print the same design on both sides or a different one on each, for example Arabic on one side and English on the other." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون لاما ستاند في الرياض؟", a: "نعم. نصمّم ونطبع لاما ستاند في الرياض ونوصله إلى أنحاء السعودية، مع طباعة تصميمك على الوجهين." },
        { q: "ما الفرق بين لاما ستاند والرول أب؟", a: "لاما ستاند منحنٍ ويُقرأ من الجهتين، فيناسب وسط الممر. والرول أب يُقرأ عادةً من جهة واحدة ويُلفّ في حقيبة، فيناسب التنقّل." },
        { q: "هل يمكن أن يختلف التصميم بين الوجهين؟", a: "نعم. يمكن طباعة التصميم نفسه على الوجهين أو تصميم مختلف لكل وجه، مثل العربية في جهة والإنجليزية في الأخرى." },
      ],
    },
  },
  "acrylic-fabrication": {
    en: {
      more: [],
      faq: [
        { q: "Do you make acrylic signs in Riyadh?", a: "Yes. We cut, bend, print and polish acrylic in our Riyadh workshop to make signs, stands, podiums, display cases, trophies and name plates." },
        { q: "What do you need to quote an acrylic piece?", a: "A sketch or photo, the size, the colour or finish, the quantity, and what the piece has to hold. If it is a sign, tell us where it will be fixed." },
        { q: "Printing or engraving on acrylic: which is better?", a: "UV printing gives full colour and suits logos and photos. Engraving is cut into the surface, so it does not wear off, and suits names, plaques and awards." },
        { q: "What affects the price of an acrylic piece?", a: "The size and thickness, the colour or finish, the cutting and bending, printing or engraving, and the quantity. We price finished pieces made to your size, not loose acrylic sheets." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون لوحات اكريليك في الرياض؟", a: "نعم. نقصّ الأكريليك ونثنيه ونطبع عليه ونلمّعه في ورشتنا بالرياض لصنع اللوحات والستاندات ومنصات الخطابة وصناديق العرض والدروع ولوحات الأسماء." },
        { q: "ماذا تحتاجون لتسعير قطعة أكريليك؟", a: "رسم أو صورة، والمقاس، واللون أو التشطيب، والكمية، وما ستحمله القطعة. وإذا كانت لوحة، فأخبرنا أين ستُثبّت." },
        { q: "الطباعة أم الحفر على الأكريليك؟", a: "طباعة UV تعطي ألواناً كاملة وتناسب الشعارات والصور. والحفر داخل السطح فلا يزول، ويناسب الأسماء واللوحات التذكارية والجوائز." },
        { q: "ما الذي يحدد سعر قطعة الأكريليك؟", a: "المقاس والسماكة، واللون أو التشطيب، والقص والثني، والطباعة أو الحفر، والكمية. نسعّر القطع الجاهزة المصنوعة حسب مقاسك، لا ألواح الأكريليك الخام." },
      ],
    },
  },
  "corporate-gifts": {
    en: {
      more: [],
      faq: [
        { q: "Do you supply corporate gifts with a logo in Riyadh?", a: "Yes. We source notebooks, pens, mugs, bottles and tech accessories, add your logo and pack them as single gifts or boxed sets, in Riyadh and across Saudi Arabia." },
        { q: "Printing, engraving or embossing: which should I use?", a: "Printing suits colourful logos. Engraving suits metal, wood and glass. Embossing suits leather and notebook covers, where a quiet mark looks more formal." },
        { q: "Can you pack the gifts as ready sets?", a: "Yes. We can place the items in a printed box or sleeve with a card, so each gift is ready to hand out." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون هدايا دعائية بالشعار في الرياض؟", a: "نعم. نوفّر الدفاتر والأقلام والأكواب والقوارير والإكسسوارات التقنية، ونضيف شعارك ونغلّفها هدايا مفردة أو أطقماً في علب، في الرياض وأنحاء السعودية." },
        { q: "الطباعة أم الحفر أم الكبس البارز؟", a: "الطباعة تناسب الشعارات الملوّنة، والحفر يناسب المعدن والخشب والزجاج، والكبس يناسب الجلد وأغلفة الدفاتر حيث تبدو العلامة الهادئة أكثر رسمية." },
        { q: "هل تجهّزون الهدايا كأطقم؟", a: "نعم. نضع القطع في علبة أو غلاف مطبوع مع بطاقة، فتكون كل هدية جاهزة للتسليم." },
      ],
    },
  },
  "event-giveaways-lanyards": {
    en: {
      more: [],
      faq: [
        { q: "Do you print custom lanyards in Riyadh?", a: "Yes. We print lanyards with your logo in Riyadh, with a choice of clips, and can supply the badge holders, ID cards and wristbands to go with them." },
        { q: "What do you need to print lanyards?", a: "Your logo as a vector file, the lanyard colour, the text, the clip type and the quantity. If badges carry names, send the list in one Excel sheet." },
        { q: "Can lanyards, badges and giveaways be ordered together?", a: "Yes. We print them in the same design and deliver them packed and counted before the event." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون طباعة لانيارد في الرياض؟", a: "نعم. نطبع اللانيارد (شرائط البطاقات) بشعارك في الرياض مع اختيار نوع المشبك، ونوفّر معه حوامل البطاقات والبطاقات التعريفية والأساور." },
        { q: "ماذا تحتاجون لطباعة اللانيارد؟", a: "شعارك بملف فيكتور، ولون الشريط، والنص، ونوع المشبك، والكمية. وإذا كانت البطاقات بأسماء، فأرسل القائمة في ملف Excel واحد." },
        { q: "هل أطلب اللانيارد والبطاقات والتوزيعات معاً؟", a: "نعم. نطبعها بتصميم واحد ونسلّمها مجهّزة ومعدودة قبل الفعالية." },
      ],
    },
  },
  "polo-shirts-uniforms": {
    en: {
      more: [],
      faq: [
        { q: "Where can I order staff uniforms in Riyadh?", a: "We supply polo shirts, work shirts and staff uniforms with your logo in Riyadh and deliver across Saudi Arabia. Send the quantity, the sizes and your logo on WhatsApp for a quote." },
        { q: "Embroidery or printing on a polo shirt?", a: "Embroidery looks formal and lasts through many washes, so it suits a chest logo. Printing suits large designs, fine detail and many colours." },
        { q: "Can I check the uniform before the full order?", a: "Yes. For clothing we make a sample piece before the bulk order, so you can check the colour, the logo size and the fit." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أطلب يونيفورم للموظفين في الرياض؟", a: "نوفّر البولو وقمصان العمل واليونيفورم بشعارك في الرياض ونوصلها إلى أنحاء السعودية. أرسل الكمية والمقاسات والشعار على واتساب لتحصل على عرض سعر." },
        { q: "التطريز أم الطباعة على البولو؟", a: "التطريز رسمي ويتحمّل الغسيل المتكرر، فيناسب شعار الصدر. والطباعة تناسب التصاميم الكبيرة والتفاصيل الدقيقة والألوان الكثيرة." },
        { q: "هل أرى اليونيفورم قبل الطلب الكامل؟", a: "نعم. نصنع قطعة عيّنة من الملابس قبل الكمية، لتراجع اللون ومقاس الشعار والقياس." },
      ],
    },
  },
  "custom-bags-caps-mugs": {
    en: {
      more: [],
      faq: [
        { q: "Do you print paper bags with a logo in Riyadh?", a: "Yes. We print paper shopping bags, fabric tote bags and duffel bags with your logo in Riyadh and deliver across Saudi Arabia." },
        { q: "Can caps be embroidered?", a: "Yes. Baseball caps can be embroidered or printed. Embroidery suits simple logos, and printing suits fine detail or many colours." },
        { q: "Can you pack bags, caps and mugs as one set?", a: "Yes. We can put the same design on all of them and pack them as a gift or retail set." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون طباعة اكياس ورقية بالشعار في الرياض؟", a: "نعم. نطبع الأكياس الورقية للمحلات والحقائب القماشية وحقائب السفر بشعارك في الرياض ونوصلها إلى أنحاء السعودية." },
        { q: "هل يمكن تطريز الكابات؟", a: "نعم. يمكن تطريز الكابات أو الطباعة عليها. التطريز يناسب الشعارات البسيطة، والطباعة تناسب التفاصيل الدقيقة أو الألوان الكثيرة." },
        { q: "هل تجهّزون الأكياس والكابات والأكواب كطقم واحد؟", a: "نعم. نضع التصميم نفسه عليها كلها ونغلّفها كطقم هدية أو طقم للبيع." },
      ],
    },
  },
  "name-badges-name-tags": {
    en: {
      more: [],
      faq: [
        { q: "Where can I order staff name tags in Riyadh?", a: "We print metal and plastic name tags in Riyadh with your logo and each person's name and title. Send the names in one list with your logo and we prepare the layout." },
        { q: "Magnet, pin or clip: which backing is best?", a: "A magnet leaves no holes in the fabric. A pin holds firmly on thick uniforms. A clip suits pockets and lanyards. People with a pacemaker should not wear a magnet." },
        { q: "Can I reorder one badge for a new employee?", a: "Yes. Send the new name and title and mention your earlier order, so the new badge matches the rest." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أطلب بطاقة اسم للموظفين في الرياض؟", a: "نطبع بطاقات الاسم والباجات المعدنية والبلاستيكية في الرياض بشعارك واسم كل موظف ومسمّاه. أرسل الأسماء في ملف Excel مع الشعار ونجهّز التصميم." },
        { q: "مغناطيس أم دبوس أم مشبك؟", a: "المغناطيس لا يثقب القماش، والدبوس يثبت جيداً على الزي السميك، والمشبك يناسب الجيب واللانيارد. ولا يُنصح بالمغناطيس لمن لديه جهاز تنظيم ضربات القلب." },
        { q: "هل أطلب باج واحداً لموظف جديد؟", a: "نعم. أرسل الاسم والمسمّى الجديد واذكر طلبك السابق ليطابق الباج الجديد بقية الباجات." },
      ],
    },
  },
  "parking-permits-hang-tags": {
    en: {
      more: [],
      faq: [
        { q: "Do you print parking permits in Riyadh?", a: "Yes. We print plastic parking hang tags in Riyadh with your logo, the zone or year and a unique number on each tag." },
        { q: "How can we stop permits being copied or shared?", a: "Give every tag its own number and keep a list of who holds it. Changing the colour each year also makes old tags easy to spot." },
        { q: "Do you print clothing tags too?", a: "Tell us the size, the material and the quantity on WhatsApp and we confirm whether we can make them and send a quote." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون تصاريح المواقف في الرياض؟", a: "نعم. نطبع بطاقات المواقف البلاستيكية المعلّقة في الرياض بشعارك والمنطقة أو السنة ورقم خاص على كل بطاقة." },
        { q: "كيف نمنع نسخ التصاريح أو مشاركتها؟", a: "اجعل لكل بطاقة رقماً خاصاً واحتفظ بقائمة بأصحابها. وتغيير اللون كل سنة يجعل البطاقات القديمة سهلة الملاحظة." },
        { q: "هل تطبعون تاقات الملابس أيضاً؟", a: "أخبرنا بالمقاس والخامة والكمية على واتساب، ونؤكد لك إمكانية تنفيذها ونرسل عرض السعر." },
      ],
    },
  },
  "custom-branded-safety-sets": {
    en: {
      more: [],
      faq: [
        { q: "Do you print logos on safety vests in Riyadh?", a: "Yes. We print your logo and company name on the front and back of reflective vests in Riyadh, and brand helmets to match." },
        { q: "Can staff, visitors and contractors have different colours?", a: "Yes. A colour for each group helps site security see who is who. Tell us the number of people in each group and we prepare the sets." },
        { q: "Where should the logo go on a safety vest?", a: "Usually small on the chest and large on the back. The print should not cover the reflective strips, because they keep the wearer visible." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون الشعار على سترة سلامة في الرياض؟", a: "نعم. نطبع شعارك واسم شركتك على مقدمة سترة السلامة العاكسة وظهرها في الرياض، ونطبع الخوذ بما يطابقها." },
        { q: "هل يمكن تخصيص لون للموظفين والزوار والمقاولين؟", a: "نعم. لون لكل فئة يساعد أمن الموقع على تمييز الأشخاص. أخبرنا بعدد كل فئة ونجهّز الأطقم." },
        { q: "أين يوضع الشعار على سترة السلامة؟", a: "عادةً صغيراً على الصدر وكبيراً على الظهر. ويجب ألا تغطي الطباعة الأشرطة العاكسة لأنها تجعل مرتديها مرئياً." },
      ],
    },
  },
  "a-frame-signs": {
    en: {
      more: [],
      faq: [
        { q: "Do you make menu boards for cafés in Riyadh?", a: "Yes. We make double-sided A-frame menu boards in Riyadh with printed panels, changeable posters, chalkboard or whiteboard faces." },
        { q: "Which A-frame is easiest to update?", a: "A chalkboard or whiteboard for daily changes, or a snap frame if you prefer to swap printed posters." },
        { q: "Can an A-frame stand outdoors?", a: "Yes, with a weighted base. Bring it in when the wind is strong. A sign on a public pavement may also need approval from the municipality." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون ستاند منيو للكافيهات في الرياض؟", a: "نعم. نصنع ستاند منيو على شكل حرف A بوجهين في الرياض، بألواح مطبوعة أو بوسترات قابلة للتغيير أو سبورة طباشير أو سبورة بيضاء." },
        { q: "أي ستاند أسهل في التحديث؟", a: "سبورة الطباشير أو البيضاء للتغيير اليومي، أو الإطار سريع الفتح إذا كنت تفضّل تبديل البوسترات المطبوعة." },
        { q: "هل يصلح الستاند للخارج؟", a: "نعم، بقاعدة ثقيلة. وأدخِله عند اشتداد الهواء. وقد يحتاج وضعه على رصيف عام إلى موافقة البلدية." },
      ],
    },
  },
  "unipoles-billboards": {
    en: {
      more: [],
      faq: [
        { q: "Do you print and install billboards in Riyadh?", a: "Yes. We print billboard and unipole faces on flex in Riyadh, install them, and change the artwork when your campaign changes." },
        { q: "Do outdoor signs need a permit?", a: "Outdoor advertising structures usually need a permit from the municipality. The permit is normally held by the site owner or the advertiser, so confirm it before production." },
        { q: "What makes a billboard easy to read?", a: "One short message, a large logo and strong contrast. Drivers have only a few seconds, so leave out small text and long phone lists." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون وتركّبون لوحات اعلانية في الرياض؟", a: "نعم. نطبع واجهات اللوحات الإعلانية واليونيبول على الفلكس في الرياض، ونركّبها ونغيّر التصميم عندما تتغيّر حملتك." },
        { q: "هل تحتاج اللوحات الخارجية إلى تصريح؟", a: "تحتاج اللوحات الإعلانية الخارجية عادةً إلى تصريح من البلدية، ويكون غالباً باسم مالك الموقع أو المعلن، فتأكد منه قبل التنفيذ." },
        { q: "ما الذي يجعل اللوحة الإعلانية سهلة القراءة؟", a: "رسالة قصيرة واحدة وشعار كبير وتباين قوي. أمام السائق ثوانٍ قليلة، فتجنّب النص الصغير وكثرة الأرقام." },
      ],
    },
  },
  "entrance-arches-reception-branding": {
    en: {
      more: [],
      faq: [
        { q: "Do you build entrance arches for events in Riyadh?", a: "Yes. We design and build entrance arches and welcome gates in wood, truss or fabric, install them at your venue in Riyadh and remove them afterwards." },
        { q: "Wood, truss or fabric: which arch suits my event?", a: "Wood gives a solid, finished look. Truss suits wide or outdoor gates. Fabric is light and quick to put up." },
        { q: "Can the arch and the registration desk match?", a: "Yes. We build the arch, the registration counters and the reception wall in one design, with your logo and lighting." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تنفّذون بوابات دخول للفعاليات في الرياض؟", a: "نعم. نصمّم وننفّذ أقواس الدخول وبوابات الترحيب من الخشب أو التراس أو القماش، ونركّبها في موقعك بالرياض ثم نزيلها." },
        { q: "الخشب أم التراس أم القماش؟", a: "الخشب يعطي مظهراً متيناً ومشطّباً، والتراس يناسب البوابات العريضة أو الخارجية، والقماش خفيف وسريع التركيب." },
        { q: "هل تصنعون لوحة استقبال لمكتب أو معرض؟", a: "نعم. نصنع جدار الاستقبال ولوحته بشعارك وإضاءته، مع كاونتر بالتصميم نفسه." },
      ],
    },
  },
  "projector-av-rental": {
    en: {
      more: [],
      faq: [
        { q: "Do you rent projectors in Riyadh?", a: "Yes. We rent projectors with screens in Riyadh, deliver them, set them up at your venue and collect them afterwards." },
        { q: "Projector or TV: which is better for my meeting?", a: "A TV on a stand stays clear in a bright room and suits a small group. A projector gives a larger picture and works best when the lights can be dimmed." },
        { q: "Do you rent iPads for registration?", a: "Yes. We supply iPads on stands for registration desks and product demos, along with LED TVs and hologram displays." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل يتوفّر لديكم تأجير بروجكتر في الرياض؟", a: "نعم. نؤجّر البروجكتر مع شاشة العرض في الرياض، ونوصله ونركّبه في موقعك ثم نستلمه بعد الانتهاء." },
        { q: "البروجكتر أم التلفزيون لاجتماعي؟", a: "التلفزيون على ستاند يبقى واضحاً في الغرفة المضيئة ويناسب المجموعات الصغيرة. والبروجكتر يعطي صورة أكبر ويعمل أفضل عند خفض الإضاءة." },
        { q: "هل تؤجّرون آيباد للتسجيل؟", a: "نعم. نوفّر أجهزة آيباد على ستاندات لمكاتب التسجيل وعروض المنتجات، مع تلفزيونات LED وشاشات الهولوجرام." },
      ],
    },
  },
  "kiosks": {
    en: {
      more: [],
      faq: [
        { q: "Do you build mall kiosks in Riyadh?", a: "Yes. We design and build branded kiosks in Riyadh with counters, lockable storage, lighting, shelving and printed graphics." },
        { q: "What do you need to design a kiosk?", a: "The floor space, the mall's or organiser's rules, what you will sell or sample, your power needs and your logo. We prepare the design from these." },
        { q: "What is the difference between a kiosk and an exhibition stand?", a: "A kiosk is a small sales point that staff work from for weeks or months. An exhibition stand is built for a few days and planned around meeting visitors." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون اكشاك للمولات في الرياض؟", a: "نعم. نصمّم وننفّذ الأكشاك بهويتك في الرياض مع كاونترات وتخزين بقفل وإضاءة وأرفف وجرافيك مطبوع." },
        { q: "ماذا تحتاجون لتصميم الكشك؟", a: "المساحة، وشروط المول أو الجهة المنظّمة، وما ستبيعه أو تعرضه، واحتياج الكهرباء، وشعارك. ومنها نجهّز التصميم." },
        { q: "ما الفرق بين الكشك وجناح المعرض؟", a: "الكشك نقطة بيع صغيرة يعمل فيها الموظفون أسابيع أو أشهراً. وجناح المعرض يُبنى لأيام قليلة ويُخطّط لاستقبال الزوار." },
      ],
    },
  },
  "poster-stands-posters": {
    en: {
      more: [],
      faq: [
        { q: "Where can I print posters in Riyadh?", a: "We print posters in Riyadh on paper, photo paper and foam board, and supply the stands and frames to show them." },
        { q: "Paper, photo paper or foam board?", a: "Paper suits short notices and large quantities. Photo paper gives richer pictures. Foam board is rigid, so it stands on an easel or fixes to a wall without a frame." },
        { q: "Which stand makes changing posters easy?", a: "A snap frame. Its edges open from the front, so staff can change the poster without tools." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أجد طباعة بوسترات في الرياض؟", a: "نطبع البوسترات في الرياض على الورق وورق الصور والفوم بورد، ونوفّر الستاندات والإطارات لعرضها." },
        { q: "الورق أم ورق الصور أم الفوم؟", a: "الورق يناسب الإعلانات القصيرة والكميات الكبيرة، وورق الصور يعطي صوراً أغنى، والفوم صلب فيقف على حامل أو يُثبّت على الجدار بدون إطار." },
        { q: "أي ستاند يسهّل تغيير البوستر؟", a: "الإطار سريع الفتح (سناب). تُفتح حوافه من الأمام فيغيّر الموظف البوستر بدون أدوات." },
      ],
    },
  },
  "danglers-pos-displays": {
    en: {
      more: [],
      faq: [
        { q: "What is a wobbler?", a: "A wobbler is a small printed sign on a flexible strip that is stuck to the shelf edge. It moves slightly as people pass, so it draws the eye to the product." },
        { q: "Danglers, wobblers or shelf talkers: which should I use?", a: "Danglers hang from the ceiling and are seen from the aisle. Wobblers and shelf talkers sit at the product, where the shopper decides." },
        { q: "Can you pack the materials by branch?", a: "Yes. Send the list of stores and quantities and we pack each branch separately, ready for roll-out." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هو الوبلر؟", a: "الوبلر لوحة صغيرة مطبوعة على شريط مرن يُلصق بحافة الرف. يتحرك قليلاً عند مرور الناس فيلفت النظر إلى المنتج." },
        { q: "دانجلر أم وبلر أم شلف توكر؟", a: "الدانجلر يُعلّق من السقف ويُرى من الممر. والوبلر والشلف توكر عند المنتج نفسه، حيث يقرّر المتسوّق." },
        { q: "هل تجهّزون المواد لكل فرع؟", a: "نعم. أرسل قائمة الفروع والكميات ونغلّف كل فرع على حدة ليكون جاهزاً للتوزيع." },
      ],
    },
  },
  "canvas-prints": {
    en: {
      more: [],
      faq: [
        { q: "Where can I print a photo on canvas in Riyadh?", a: "We print photos, maps and calligraphy on canvas in Riyadh, in any size, stretched over wooden bars or framed." },
        { q: "Is my photo good enough for a large canvas?", a: "Send the original file, not a screenshot or a WhatsApp-compressed copy. We check it at the size you want and tell you if it will look soft." },
        { q: "Can one picture be split over several panels?", a: "Yes. We can print it as a multi-panel set and plan the gaps, so faces and words do not fall on the edges." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "أين أطبع صورة على لوحات كانفس في الرياض؟", a: "نطبع الصور والخرائط والخط العربي على الكانفس في الرياض، بأي مقاس، مشدودة على إطار خشبي أو داخل برواز." },
        { q: "هل صورتي مناسبة للوحة كبيرة؟", a: "أرسل الملف الأصلي وليس لقطة شاشة أو نسخة مضغوطة من واتساب. نراجعه بالمقاس الذي تريده ونخبرك إذا كان سيبدو غير واضح." },
        { q: "هل يمكن توزيع صورة واحدة على عدة لوحات؟", a: "نعم. نطبعها كطقم من عدة لوحات ونحسب الفراغات حتى لا تقع الوجوه أو الكلمات على الحواف." },
      ],
    },
  },
  "invoice-books-receipts": {
    en: {
      more: [],
      faq: [
        { q: "What should an invoice book show?", a: "Usually your company name and logo, VAT and commercial registration numbers, contact details and a serial number. Ask your accountant what your business must include, then send us the text." },
        { q: "What does NCR mean?", a: "NCR is carbonless copy paper. What you write on the top sheet appears on the sheets below, so the customer and your office each keep a copy." },
        { q: "Two, three or four copies: how many do I need?", a: "Two suits a customer and office copy. Add a third for accounts or the store, and a fourth if the driver or site also keeps one." },
        { q: "Can the numbering continue from our old book?", a: "Yes. Tell us the next number you need and we start the new books from it." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما معنى دفتر فواتير NCR؟", a: "هو ورق ناسخ بدون كربون. ما تكتبه على الورقة الأولى يظهر على ما تحتها، فيحتفظ العميل ومكتبك بنسخة لكل منهما." },
        { q: "كم نسخة أحتاج؟", a: "نسختان للعميل والمكتب، وثالثة للمحاسبة أو المستودع، ورابعة إذا كان السائق أو الموقع يحتفظ بنسخة." },
        { q: "هل يكمل الترقيم من دفترنا القديم؟", a: "نعم. أخبرنا بالرقم التالي ونبدأ الدفاتر الجديدة منه." },
      ],
    },
  },
  "calendars": {
    en: {
      more: [],
      faq: [
        { q: "Do you print 2027 calendars in Riyadh?", a: "Yes. We print 2027 wall, desk and pocket calendars in Riyadh with your logo and photos, and Hijri and Gregorian dates." },
        { q: "Wall or desk calendar: which is better for clients?", a: "A desk calendar stays in front of one person all day. A wall calendar is seen by everyone in an office, a shop or a workshop." },
        { q: "What do you need to print a calendar?", a: "Your logo, up to twelve photos, any company dates to mark and the quantity. Our designers can prepare the pages if you have no layout." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون تقويم 2027 في الرياض؟", a: "نعم. نطبع تقويم 2027 للحائط والمكتب والجيب في الرياض بشعارك وصورك وبالتاريخين الهجري والميلادي." },
        { q: "تقويم حائط أم مكتب للعملاء؟", a: "تقويم المكتب يبقى أمام شخص واحد طوال اليوم، وتقويم الحائط يراه كل من في المكتب أو المحل أو الورشة." },
        { q: "ماذا تحتاجون لطباعة التقويم؟", a: "شعارك، وحتى اثنتي عشرة صورة، وأي تواريخ خاصة بالشركة، والكمية. ويجهّز مصمّمونا الصفحات إذا لم يكن لديك تصميم." },
      ],
    },
  },
  "certificates-vouchers-tickets": {
    en: {
      more: [],
      faq: [
        { q: "Do you print certificates in Riyadh?", a: "Yes. We print training, graduation and appreciation certificates in Riyadh on premium board, with foil or embossing." },
        { q: "Can each certificate or ticket carry a different name or number?", a: "Yes. Send the names in one Excel sheet and we print each on its own certificate. Tickets and vouchers can be numbered in order." },
        { q: "How can vouchers be made harder to copy?", a: "Add a number to each voucher and a finish that a copier cannot repeat, such as foil, embossing or a holographic element." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون طباعة شهادات في الرياض؟", a: "نعم. نطبع شهادات التدريب والتخرج والشكر في الرياض على كرتون فاخر مع بصمة ذهبية أو بارز." },
        { q: "هل تحمل كل شهادة أو تذكرة اسماً أو رقماً مختلفاً؟", a: "نعم. أرسل الأسماء في ملف Excel واحد ونطبع كل اسم على شهادته. ويمكن ترقيم التذاكر والقسائم بالتسلسل." },
        { q: "كيف نجعل القسائم أصعب في النسخ؟", a: "أضف رقماً لكل قسيمة وتشطيباً لا تنسخه آلة التصوير، مثل البصمة المعدنية أو البارز أو عنصر الهولوجرام." },
      ],
    },
  },
  "invitation-greeting-cards": {
    en: {
      more: [],
      faq: [
        { q: "Can you print invitation cards in Arabic and English?", a: "Yes. Invitation cards can be Arabic, English or both, with matching envelopes. You check the names, date and location on the layout before we print." },
        { q: "Do you print wedding cards in Riyadh?", a: "Yes. We print wedding cards in Riyadh on fine papers, with foil, embossing or laser cutting, and matching envelopes." },
        { q: "What should I prepare for a wedding card?", a: "The names as they should appear, the date, the venue, the number of cards and any design you like. Read the final design carefully before you approve it, as names and dates cannot be changed after printing." },
        { q: "Can the card be in Arabic and English?", a: "Yes. We can set both languages on one card or on two sides, with Arabic calligraphy for the names." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون بطاقات دعوة بالعربية والإنجليزية؟", a: "نعم. نطبع بطاقات الدعوة بالعربية أو الإنجليزية أو باللغتين مع مظاريف مطابقة. وتراجع الأسماء والتاريخ والموقع على التصميم قبل الطباعة." },
        { q: "هل تطبعون كروت زواج في الرياض؟", a: "نعم. نطبع كروت الزواج في الرياض على أوراق فاخرة، مع البصمة الذهبية أو البارز أو قص الليزر والظروف المطابقة." },
        { q: "ماذا أجهّز لكرت الزواج؟", a: "الأسماء كما تريد أن تظهر، والتاريخ، والقاعة، وعدد الكروت، وأي تصميم يعجبك. واقرأ التصميم النهائي جيداً قبل اعتماده، فلا يمكن تغيير الأسماء والتواريخ بعد الطباعة." },
        { q: "هل يكون الكرت بالعربية والإنجليزية؟", a: "نعم. نضع اللغتين على وجه واحد أو وجهين، مع خط عربي مميّز للأسماء." },
      ],
    },
  },
  "premium-business-cards": {
    en: {
      more: [],
      faq: [
        { q: "What is an NFC business card?", a: "It is a card with a small chip inside. Someone holds their phone to it and your profile, contact details or website opens." },
        { q: "Do NFC cards work with every phone?", a: "They work with modern iPhone and Android phones. We can add a QR code to the same card for phones without NFC." },
        { q: "Metal, foil or embossed: which card should I choose?", a: "Metal is heavy and memorable, so it suits a small number of senior staff. Foil and embossing on thick paper suit larger teams." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هي بطاقة NFC؟", a: "بطاقة بداخلها شريحة صغيرة. يقرّب الشخص جواله منها فيُفتح ملفك أو بيانات التواصل أو موقعك." },
        { q: "هل تعمل بطاقة NFC مع كل الجوالات؟", a: "تعمل مع أجهزة آيفون وأندرويد الحديثة. ويمكننا إضافة رمز QR على البطاقة نفسها للجوالات التي لا تدعم NFC." },
        { q: "معدن أم بصمة ذهبية أم بارز؟", a: "الكرت المعدني ثقيل ويبقى في الذاكرة فيناسب عدداً قليلاً من القيادات. والبصمة والبارز على ورق سميك يناسبان الفرق الأكبر." },
      ],
    },
  },
  "delegate-press-kits": {
    en: {
      more: [],
      faq: [
        { q: "What goes in a conference welcome kit?", a: "Usually a branded bag, notebook, pen, badge and lanyard, with the programme and any press material. We can add a USB drive or a gift." },
        { q: "Can kits be packed by name?", a: "Yes. Send the guest list and we pack and label each kit by name or role, then deliver them to the venue." },
        { q: "When should I confirm the number of kits?", a: "Before printing starts. Order a few extra for late registrations, since a single reprint costs more per piece." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ماذا يوضع في شنط المؤتمرات؟", a: "عادةً حقيبة بهويتك ودفتر وقلم وبطاقة ولانيارد، مع البرنامج والمواد الإعلامية. ويمكن إضافة ذاكرة USB أو هدية." },
        { q: "هل تُجهّز الحقائب بالأسماء؟", a: "نعم. أرسل قائمة الضيوف ونجهّز كل حقيبة ونضع عليها الاسم أو الصفة ثم نوصلها إلى القاعة." },
        { q: "متى أؤكد العدد؟", a: "قبل بدء الطباعة. واطلب عدداً إضافياً بسيطاً للتسجيل المتأخر، لأن إعادة الطباعة لقطعة واحدة أغلى." },
      ],
    },
  },
  "promotional-umbrellas": {
    en: {
      more: [],
      faq: [
        { q: "Do you print logos on umbrellas in Riyadh?", a: "Yes. We print your logo on golf umbrellas, folding umbrellas and large outdoor parasols in Riyadh and deliver across Saudi Arabia." },
        { q: "Which umbrella suits my use?", a: "Folding umbrellas suit gifts because they fit in a bag. Golf umbrellas give a larger print area. Parasols suit café terraces and outdoor events." },
        { q: "Can the logo go on more than one panel?", a: "Yes. One panel is the simplest. Printing opposite panels lets people see the logo from both sides." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون الشعار على مظلات شمسية في الرياض؟", a: "نعم. نطبع شعارك على مظلات الجولف والمظلات القابلة للطي والمظلات الشمسية الكبيرة في الرياض ونوصلها إلى أنحاء السعودية." },
        { q: "أي مظلة تناسبني؟", a: "المظلة القابلة للطي تناسب الهدايا لأنها تدخل في الحقيبة، ومظلة الجولف تعطي مساحة طباعة أكبر، والمظلة الشمسية الكبيرة تناسب جلسات الكافيه والفعاليات الخارجية." },
        { q: "هل يوضع الشعار على أكثر من جهة؟", a: "نعم. جهة واحدة هي الأبسط، والطباعة على جهتين متقابلتين تُظهر الشعار من الناحيتين." },
      ],
    },
  },
  "usb-mouse-pads-coasters": {
    en: {
      more: [],
      faq: [
        { q: "Do you print custom mouse pads in Riyadh?", a: "Yes. We print mouse pads and desk mats in full colour in Riyadh, with your logo, a photo or a complete design." },
        { q: "Which coaster material should I choose?", a: "Cork absorbs drips and costs less. Leather looks formal. Acrylic suits full-colour designs, and wood suits engraving." },
        { q: "Can you load our files on the USB drives?", a: "Yes. Send the files with the order and we copy them to every drive before packing." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون ماوس باد بالشعار في الرياض؟", a: "نعم. نطبع الماوس باد ومفارش المكتب بالألوان الكاملة في الرياض بشعارك أو صورة أو تصميم كامل." },
        { q: "أي خامة أختار لقواعد الأكواب؟", a: "الفلين يمتص القطرات وتكلفته أقل، والجلد رسمي، والأكريليك يناسب التصاميم الملوّنة، والخشب يناسب الحفر." },
        { q: "هل تحمّلون ملفاتنا على ذواكر USB؟", a: "نعم. أرسل الملفات مع الطلب وننسخها على كل ذاكرة قبل التغليف." },
      ],
    },
  },
  "gift-boxes-packaging": {
    en: {
      more: [],
      faq: [
        { q: "Do you make gift boxes with a logo in Riyadh?", a: "Yes. We make rigid, magnetic and folding gift boxes in Riyadh, printed with your logo and finished with foil, embossing or spot UV." },
        { q: "Rigid or folding box: which should I choose?", a: "A rigid box feels premium and keeps its shape, so it suits VIP gifts. A folding box ships flat, takes less storage and suits larger quantities." },
        { q: "Can the box be made to fit my product?", a: "Yes. Send the product or its exact dimensions and we make the box and a foam or card insert to hold it." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون علب هدايا بالشعار في الرياض؟", a: "نعم. نصنع علب الهدايا الصلبة والمغناطيسية والقابلة للطي في الرياض، مطبوعة بشعارك مع بصمة معدنية أو بارز أو يو في موضعي." },
        { q: "علبة صلبة أم قابلة للطي؟", a: "العلبة الصلبة فخمة وتحافظ على شكلها فتناسب هدايا كبار الشخصيات. والقابلة للطي تُشحن مسطّحة وتأخذ مساحة أقل وتناسب الكميات الأكبر." },
        { q: "هل تُصنع العلبة بمقاس منتجي؟", a: "نعم. أرسل المنتج أو أبعاده بدقة ونصنع العلبة مع حشوة من الفوم أو الكرتون تثبّته." },
      ],
    },
  },
  "custom-wallpaper": {
    en: {
      more: [],
      faq: [
        { q: "Do you print and install wallpaper in Riyadh?", a: "Yes. We measure the wall, print the wallpaper to its exact size and hang it, in Riyadh and across Saudi Arabia." },
        { q: "How do I measure my wall?", a: "Send the width and height, with a photo that shows doors, windows and sockets. We measure on site before printing, so small differences do not matter for the first quote." },
        { q: "Can wallpaper go on any wall?", a: "The wall should be dry, smooth and clean. Damp, flaking paint or rough plaster needs repair first, or the paper will not hold." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون وتركّبون ورق جدران في الرياض؟", a: "نعم. نقيس الجدار ونطبع ورق الجدران بمقاسه تماماً ونركّبه في الرياض وأنحاء السعودية." },
        { q: "كيف أقيس الجدار؟", a: "أرسل العرض والارتفاع مع صورة تُظهر الأبواب والنوافذ والأفياش. ونقيس في الموقع قبل الطباعة، فلا تؤثر الفروق البسيطة على عرض السعر الأول." },
        { q: "هل يصلح ورق الجدران لأي جدار؟", a: "يجب أن يكون الجدار جافاً وأملس ونظيفاً. الرطوبة أو الدهان المتقشّر أو اللياسة الخشنة تحتاج إلى معالجة أولاً وإلا لن يثبت الورق." },
      ],
    },
  },
  "laser-cutting-engraving": {
    en: {
      more: [],
      faq: [
        { q: "Do you offer laser cutting in Riyadh?", a: "Yes. We laser-cut and engrave acrylic, MDF, wood, plywood, leather, paper and foam in Riyadh, from one piece to thousands." },
        { q: "What file do you need for laser cutting?", a: "A vector file such as AI, DXF, SVG or PDF, drawn at the real size. If you only have a sketch or a photo, our designers can redraw it." },
        { q: "Can a laser cut metal?", a: "Our laser service is for acrylic, wood, leather, paper and foam. For aluminium, steel or thick sheets, see our CNC cutting page or send us the drawing." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل يتوفّر لديكم قص ليزر في الرياض؟", a: "نعم. نقص ونحفر بالليزر الأكريليك والـ MDF والخشب والأبلكاش والجلد والورق والفوم في الرياض، من قطعة واحدة إلى آلاف القطع." },
        { q: "ما الملف المطلوب لقص الليزر؟", a: "ملف فيكتور مثل AI أو DXF أو SVG أو PDF مرسوم بالمقاس الحقيقي. وإذا كان لديك رسم أو صورة فقط، يعيد مصمّمونا رسمها." },
        { q: "هل يقص الليزر المعدن؟", a: "خدمة الليزر لدينا للأكريليك والخشب والجلد والورق والفوم. وللألمنيوم أو الحديد أو الألواح السميكة، راجع صفحة قص CNC أو أرسل لنا الرسم." },
      ],
    },
  },
  "decorative-cnc-panels": {
    en: {
      more: [],
      faq: [
        { q: "Do you make decorative wall panels in Riyadh?", a: "Yes. We cut decorative wall panels and mashrabiya screens in Riyadh in MDF, wood, acrylic, aluminium and steel, then paint or finish them." },
        { q: "Which material should I use outdoors?", a: "Aluminium or treated steel for façades, gates and fences. MDF is for indoor walls and ceilings, because moisture damages it." },
        { q: "Can you follow my own pattern?", a: "Yes. Send a drawing or a photo and we prepare the cutting file, and you approve the pattern before we cut." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون مشربية وألواح جدران في الرياض؟", a: "نعم. نقص ألواح الديكور والمشربيات في الرياض من الـ MDF والخشب والأكريليك والألمنيوم والحديد ثم ندهنها أو نشطّبها." },
        { q: "أي خامة تناسب الخارج؟", a: "الألمنيوم أو الحديد المعالج للواجهات والبوابات والأسوار. والـ MDF للجدران والأسقف الداخلية لأن الرطوبة تتلفه." },
        { q: "هل تنفّذون نقشاً من اختياري؟", a: "نعم. أرسل رسماً أو صورة ونجهّز ملف القص، وتعتمد النقش قبل القص." },
      ],
    },
  },
  "landscaping": {
    en: {
      more: [],
      faq: [
        { q: "Do you handle the whole landscaping job?", a: "Yes, from the design to the planting, natural or artificial grass, lighting and seating. Send photos and the size of the area to start." },
        { q: "Do you design and build gardens in Riyadh?", a: "Yes. We design and carry out gardens and outdoor areas in Riyadh with grass, planters, irrigation, lighting, pergolas and seating." },
        { q: "Natural or artificial grass: which suits Riyadh?", a: "Natural grass stays cooler but needs regular watering and cutting. Artificial grass needs far less care, though it gets hot in direct summer sun, so shade helps." },
        { q: "What do you need to quote a garden?", a: "The area in square metres, a few photos or a plan, whether there is a water and power point, and how you want to use the space." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تنفّذون تنسيق حدائق بالرياض؟", a: "نعم. نصمّم وننفّذ الحدائق والجلسات الخارجية بالرياض مع العشب والأحواض والري والإضاءة والبرجولات والمقاعد." },
        { q: "العشب الطبيعي أم الصناعي في الرياض؟", a: "العشب الطبيعي أبرد لكنه يحتاج إلى سقي وقص منتظمين. والصناعي عنايته أقل بكثير، لكنه يسخن تحت شمس الصيف المباشرة، فالظل يساعد." },
        { q: "ماذا تحتاجون لتسعير الحديقة؟", a: "المساحة بالمتر المربع، وبعض الصور أو مخطط، وهل توجد نقطة ماء وكهرباء، وكيف تريد استخدام المكان." },
      ],
    },
  },
  "graphic-design": {
    en: {
      more: [],
      faq: [
        { q: "Do you design logos in Riyadh?", a: "Yes. Our designers create logos in Arabic and English for new businesses and rebrands, and can continue with cards, signs, menus and packaging in the same identity." },
        { q: "Which logo files should I receive?", a: "Ask for a vector file (AI, EPS or PDF) for printing and signs, and a PNG with a clear background for screens. A vector file stays sharp on a card and on a façade." },
        { q: "What do you need to design a logo?", a: "The business name in both languages, what you sell, who your customers are, and a few logos you like or dislike." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تقدّمون تصميم شعار في الرياض؟", a: "نعم. يصمّم فريقنا الشعارات بالعربية والإنجليزية للأنشطة الجديدة وتجديد الهوية، ويكمل بالكروت واللوحات والمنيو والتغليف بالهوية نفسها." },
        { q: "ما ملفات الشعار التي أستلمها؟", a: "اطلب ملف فيكتور (AI أو EPS أو PDF) للطباعة واللوحات، وملف PNG بخلفية شفافة للشاشات. ملف الفيكتور يبقى واضحاً على الكرت وعلى الواجهة." },
        { q: "ماذا تحتاجون لتصميم الشعار؟", a: "اسم النشاط باللغتين، وماذا تبيع، ومن عملاؤك، وبعض الشعارات التي تعجبك أو لا تعجبك." },
      ],
    },
  },
  "3d-design-visuals": {
    en: {
      more: [],
      faq: [
        { q: "Do you offer 3D design in Riyadh?", a: "Yes. We model and render exhibition stands, stages, shop fronts, signs and interiors in Riyadh, with views from several angles." },
        { q: "What do you need for a 3D render?", a: "The dimensions or a floor plan, photos of the place, your logo and a few examples of the style you like." },
        { q: "Can you also build what you design?", a: "Yes. The same team makes and installs stands, stages, signs and shop fronts, so the design is planned to be built." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تقدّمون رندر وتصميم ثلاثي الأبعاد في الرياض؟", a: "نعم. نصمّم ونُخرج رندر لأجنحة المعارض والمسارح وواجهات المحلات واللوحات والتصاميم الداخلية في الرياض، بصور من عدة زوايا." },
        { q: "ماذا تحتاجون لعمل الرندر؟", a: "الأبعاد أو المخطط، وصور المكان، وشعارك، وبعض الأمثلة على الأسلوب الذي يعجبك." },
        { q: "هل تنفّذون ما تصمّمونه؟", a: "نعم. الفريق نفسه يصنع ويركّب الأجنحة والمسارح واللوحات والواجهات، فيُراعى التنفيذ منذ التصميم." },
      ],
    },
  },
  "installation-removal": {
    en: {
      more: [],
      faq: [
        { q: "Do you install shop signs in Riyadh?", a: "Yes. Our team installs and removes shop signs, banners, stickers and window graphics in Riyadh and across Saudi Arabia, with ladders, scaffolds or lifts." },
        { q: "Can you install a sign that another company made?", a: "Send photos, the size, the weight if you know it and the installation height on WhatsApp. We check the job and confirm before quoting." },
        { q: "Can you work outside opening hours?", a: "Yes. We can work out of hours for shops and malls. Tell us the access times and any mall permit rules in advance." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل يتوفّر لديكم تركيب لوحات محلات في الرياض؟", a: "نعم. يركّب فريقنا لوحات المحلات والبنرات والملصقات وجرافيك النوافذ ويزيلها في الرياض وأنحاء السعودية، بالسلالم أو السقالات أو الرافعات." },
        { q: "هل تركّبون لوحة صنعتها شركة أخرى؟", a: "أرسل الصور والمقاس والوزن إن كان معروفاً وارتفاع التركيب على واتساب. نراجع العمل ونؤكد لك قبل التسعير." },
        { q: "هل تعملون خارج ساعات الدوام؟", a: "نعم. نعمل خارج ساعات العمل للمحلات والمولات. أخبرنا مسبقاً بمواعيد الدخول واشتراطات تصريح المول." },
      ],
    },
  },
  "signage-maintenance": {
    en: {
      more: [],
      faq: [
        { q: "Do you repair shop signs in Riyadh?", a: "Yes. We repair 3D letters, light boxes and neon signs in Riyadh, replace LEDs and power supplies, and fix faces and fittings." },
        { q: "Why is part of my sign dark?", a: "Often a power supply, an LED module or a connection has failed. Send a night photo and a daytime photo on WhatsApp so we can plan the visit." },
        { q: "Do you offer regular maintenance?", a: "Yes. You can ask for a one-off visit or a maintenance plan, which suits chains with several branches." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تقدّمون صيانة لوحات في الرياض؟", a: "نعم. نصلح الحروف البارزة والصناديق المضيئة ولوحات النيون في الرياض، ونستبدل الليدات ومحوّلات الكهرباء ونصلح الواجهات والمثبّتات." },
        { q: "لماذا جزء من لوحتي مطفأ؟", a: "غالباً بسبب عطل في المحوّل أو وحدة LED أو التوصيل. أرسل صورة ليلية وأخرى نهارية على واتساب لنخطط للزيارة." },
        { q: "هل توفّرون صيانة دورية؟", a: "نعم. يمكنك طلب زيارة واحدة أو خطة صيانة، وهي تناسب السلاسل ذات الفروع المتعددة." },
      ],
    },
  },
  "web-development": {
    en: {
      more: [],
      faq: [
        { q: "What do you need to start a web design project?", a: "Your logo, a short description of your services, photos and contact details, plus two or three websites you like. We suggest the pages from there." },
        { q: "Do you design business websites in Riyadh?", a: "Yes. We design and build company websites in Arabic and English, with catalogues, quote forms and WhatsApp, for businesses in Riyadh and across Saudi Arabia." },
        { q: "What should I prepare for a new website?", a: "Your logo, a list of services or products, real photos, contact details and two or three websites you like." },
        { q: "Will a new website appear on Google at once?", a: "No. We set the site up for Google search, but Google decides when and where pages appear, and it often takes weeks or months." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل أنتم شركة تصميم مواقع في الرياض؟", a: "نعم. نصمّم ونبني مواقع الشركات بالعربية والإنجليزية مع الكتالوجات ونماذج طلب الأسعار وواتساب، للأنشطة في الرياض وأنحاء السعودية." },
        { q: "ماذا أجهّز لموقع جديد؟", a: "شعارك، وقائمة الخدمات أو المنتجات، وصوراً حقيقية، وبيانات التواصل، وموقعين أو ثلاثة تعجبك." },
        { q: "هل يظهر الموقع في Google فوراً؟", a: "لا. نهيّئ الموقع لبحث Google، لكن Google هو من يقرّر متى وأين تظهر الصفحات، وغالباً ما يستغرق ذلك أسابيع أو أشهراً." },
      ],
    },
  },
  "digital-marketing": {
    en: {
      more: [],
      faq: [
        { q: "What does your marketing agency in Riyadh do?", a: "We plan and run social media content, ads on Google, Snapchat, Instagram and TikTok, SEO in Arabic and English, and Google Business Profile management." },
        { q: "Ads or SEO: where should I start?", a: "Ads can bring visitors as soon as they run, and stop when the budget stops. SEO takes months but keeps working. Many businesses start with a small ad budget and build SEO alongside it." },
        { q: "Can you guarantee first place on Google?", a: "No, and nobody can. What we can do is agree with you on what to measure, such as calls, WhatsApp messages and visits." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ماذا تقدّم شركة تسويق مثلكم في الرياض؟", a: "نخطط وندير محتوى السوشيال ميديا والإعلانات على Google وسناب شات وإنستغرام وتيك توك، وتحسين محركات البحث بالعربية والإنجليزية، وإدارة ملف Google التجاري." },
        { q: "الإعلانات أم تحسين محركات البحث أولاً؟", a: "الإعلانات تجلب الزوار فور تشغيلها وتتوقف بتوقف الميزانية. وتحسين البحث يحتاج أشهراً لكنه يستمر. وكثير من الأنشطة تبدأ بميزانية إعلانات صغيرة وتبني البحث معها." },
        { q: "هل تضمنون المركز الأول في Google؟", a: "لا، ولا أحد يستطيع ذلك. ما يمكننا فعله هو الاتفاق معك على ما نقيسه، مثل المكالمات ورسائل واتساب والزيارات." },
      ],
    },
  },
  "google-review-nfc-cards": {
    en: {
      more: [],
      faq: [
        { q: "How does a Google review card work?", a: "The customer holds their phone to the card, taps the link that appears, and your Google review page opens. They need no app." },
        { q: "What do you need to set up the card?", a: "Your business name on Google Maps or your review link. We program the link into the card before we hand it over." },
        { q: "Can I offer a gift in return for a review?", a: "No. Google does not allow rewards for reviews. Simply ask every customer in the same way and let them write what they like." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "كيف تعمل بطاقة تقييم جوجل؟", a: "يقرّب العميل جواله من البطاقة ويضغط الرابط الظاهر، فتُفتح صفحة تقييم نشاطك في Google بدون أي تطبيق." },
        { q: "ماذا تحتاجون لتجهيز البطاقة؟", a: "اسم نشاطك في خرائط Google أو رابط التقييم. ونبرمج الرابط على البطاقة قبل تسليمها." },
        { q: "هل أقدّم هدية مقابل التقييم؟", a: "لا. لا تسمح Google بالمكافآت مقابل التقييمات. اطلب التقييم من كل العملاء بالطريقة نفسها واتركهم يكتبون ما يريدون." },
      ],
    },
  },
  "google-review-stands-nfc-qr": {
    en: {
      more: [],
      faq: [
        { q: "What is an NFC stand?", a: "It is a small stand for a counter or table with a chip inside and a QR code on the front. A tap or a scan opens your Google review page." },
        { q: "Review stand or review card: which should I choose?", a: "A stand stays in one place, so it suits a cashier or reception desk. A card is easy to carry, so it suits delivery and field staff." },
        { q: "Where should I put the stand?", a: "Where customers wait or pay, at a height they can reach. Keep it off metal surfaces, because metal can weaken the NFC signal." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هو ستاند باركود للتقييم؟", a: "ستاند صغير للكاونتر أو الطاولة بداخله شريحة NFC وعلى وجهه رمز QR. بلمسة أو مسح تُفتح صفحة تقييمك في Google." },
        { q: "الستاند أم بطاقة التقييم؟", a: "الستاند ثابت في مكانه فيناسب الكاشير أو الاستقبال، والبطاقة سهلة الحمل فتناسب موظفي التوصيل والميدان." },
        { q: "أين أضع الستاند؟", a: "حيث ينتظر العملاء أو يدفعون، وفي متناول اليد. وأبعده عن الأسطح المعدنية لأنها قد تُضعف إشارة NFC." },
      ],
    },
  },
  "nfc-qr-menu-cards": {
    en: {
      more: [],
      faq: [
        { q: "How does a QR menu work?", a: "The guest scans the code or taps the card with a phone, and your menu opens in the browser. They need no app." },
        { q: "Must I reprint the cards when prices change?", a: "No. The card holds a link, so you update the menu behind it and the cards stay the same." },
        { q: "Can you make the digital menu too?", a: "Yes. If you have no online menu, we can build one in Arabic and English and link the cards to it." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "كيف يعمل منيو باركود؟", a: "يمسح الضيف الرمز أو يقرّب جواله من البطاقة فيُفتح المنيو في المتصفح بدون تطبيق." },
        { q: "هل أعيد طباعة البطاقات عند تغيّر الأسعار؟", a: "لا. البطاقة تحمل رابطاً، فتحدّث المنيو نفسه وتبقى البطاقات كما هي." },
        { q: "هل تصمّمون المنيو الإلكتروني أيضاً؟", a: "نعم. إذا لم يكن لديك منيو على الإنترنت، نبنيه لك بالعربية والإنجليزية ونربط البطاقات به." },
      ],
    },
  },
  "digital-menu-social-link-websites": {
    en: {
      more: [],
      faq: [
        { q: "What is a digital menu?", a: "It is a web page with your dishes, photos and prices that guests open on their phones from a QR code, an NFC card or your Instagram bio." },
        { q: "Digital menu, link page or website: which do I need?", a: "A digital menu suits restaurants and cafés. A link page gathers your WhatsApp, location and social accounts. A business website also explains your services and can be found on Google." },
        { q: "Is a digital menu better than a printed one?", a: "It is easier to update. Some guests still prefer paper, so many restaurants keep a few printed menus beside the QR code." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هو المنيو الالكتروني؟", a: "صفحة ويب فيها أطباقك وصورها وأسعارها، يفتحها الضيف على جواله من رمز QR أو بطاقة NFC أو رابط إنستغرام." },
        { q: "منيو الكتروني أم صفحة روابط أم موقع؟", a: "المنيو يناسب المطاعم والكافيهات، وصفحة الروابط تجمع واتساب والموقع وحسابات التواصل، والموقع يشرح خدماتك أيضاً ويمكن أن يظهر في Google." },
        { q: "هل المنيو الالكتروني أفضل من المطبوع؟", a: "تحديثه أسهل. لكن بعض الضيوف يفضّلون الورق، فتحتفظ مطاعم كثيرة ببعض النسخ المطبوعة بجانب رمز QR." },
      ],
    },
  },
}
