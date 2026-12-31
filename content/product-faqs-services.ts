import type { ProductExtra } from "@/content/product-faqs"
import type { Locale } from "@/lib/i18n"

// Extra text and FAQs for products-services.ts. Same rules: factual, no prices, no turnaround promises.

export const serviceExtras: Record<string, Record<Locale, ProductExtra>> = {
  "trophies-shields": {
    en: {
      more: [
        "Send the names in one list, spelled exactly as they should appear, with the logo and the wording. We prepare a layout for you to check before anything is engraved, because an engraved name cannot be corrected afterwards.",
        "Giving the awards at an event? The certificates, the backdrop and the stage can come from the same team, so the shield, the certificate and the screen all carry the same design.",
      ],
      faq: [
        { q: "Can every shield have a different name?", a: "Yes. One order can carry the same design with a different name, title or date on each piece. Send the names as a list, in Arabic, English or both." },
        { q: "Engraving or printing: which should I choose?", a: "Engraving is cut into the surface, so it lasts and looks formal. Printing suits logos with several colours or a photo. Both can be used on one shield." },
        { q: "What do you need to prepare a quote?", a: "The number of pieces, the approximate size, your logo, the wording and the date of the ceremony. A picture of a shield you like also helps." },
        { q: "What affects the price of a trophy or shield?", a: "The material, the size, engraving or printing, the number of pieces and the box. Ordering all the names together usually works out better than several small orders. Send the quantity and a picture of the style you like, and we reply with a quote." },
      ],
    },
    ar: {
      more: [
        "أرسل الأسماء في قائمة واحدة مكتوبة كما يجب أن تظهر، مع الشعار والنص. نجهّز لك التصميم لتراجعه قبل الحفر، لأن الاسم المحفور لا يمكن تصحيحه بعد ذلك.",
        "هل تُسلَّم الدروع في حفل؟ يمكن أن تأتي الشهادات والخلفية والمسرح من الفريق نفسه، فيحمل الدرع والشهادة والشاشة تصميماً واحداً.",
      ],
      faq: [
        { q: "هل يمكن وضع اسم مختلف على كل درع؟", a: "نعم. يحمل الطلب الواحد التصميم نفسه مع اسم أو مسمّى أو تاريخ مختلف على كل درع. أرسل الأسماء في قائمة بالعربية أو الإنجليزية أو باللغتين." },
        { q: "الحفر أم الطباعة على الدروع؟", a: "الحفر داخل السطح فيدوم ويبدو رسمياً، والطباعة تناسب الشعارات متعددة الألوان أو الصور. ويمكن الجمع بينهما على درع واحد." },
        { q: "ماذا تحتاجون لتجهيز عرض السعر؟", a: "عدد الدروع والمقاس التقريبي والشعار والنص وتاريخ الحفل. وتساعدنا أيضاً صورة لدرع يعجبك." },
        { q: "ما الذي يحدد سعر درع التكريم؟", a: "الخامة والمقاس والحفر أو الطباعة وعدد الدروع والعلبة. وجمع كل الأسماء في طلب واحد أوفر عادةً من عدة طلبات صغيرة. أرسل الكمية وصورة للشكل الذي يعجبك ونرد عليك بعرض سعر." },
      ],
    },
  },
  embroidery: {
    en: {
      more: [
        "A logo has to be turned into a stitch file before the machine can sew it. Very small letters and thin lines may need to be simplified, so we show you how the logo will look and sew a sample piece before the full quantity.",
        "Embroidery suits thicker fabric such as polo cotton, jackets and caps. On thin T-shirts or for large, detailed artwork, printing usually sits better, and we will tell you if that is the case.",
      ],
      faq: [
        { q: "Can you embroider a logo on uniforms in Riyadh?", a: "Yes. We embroider logos on polos, work shirts, jackets, caps and bags for companies in Riyadh and deliver across Saudi Arabia." },
        { q: "Can you add each employee's name?", a: "Yes. Send the list of names with the sizes, and we embroider each name in Arabic or English next to or below the logo." },
        { q: "What logo file do you need for embroidery?", a: "A vector file (AI, EPS, SVG or PDF) is easiest. If you only have a clear picture, send it and we will tell you whether we can work from it." },
      ],
    },
    ar: {
      more: [
        "يجب تحويل الشعار إلى ملف غرز قبل أن تنفّذه الماكينة. الحروف الصغيرة جداً والخطوط الرفيعة قد تحتاج إلى تبسيط، لذلك نعرض عليك شكل الشعار ونطرّز قطعة عيّنة قبل تنفيذ الكمية.",
        "التطريز يناسب الأقمشة السميكة مثل البولو القطني والجاكيتات والكابات. أما التيشيرتات الخفيفة أو الرسومات الكبيرة المليئة بالتفاصيل فالطباعة أنسب لها عادةً، وسنخبرك إن كان الأمر كذلك.",
      ],
      faq: [
        { q: "هل تطرّزون الشعار على اليونيفورم في الرياض؟", a: "نعم. نطرّز الشعارات على البولو وقمصان العمل والجاكيتات والكابات والحقائب للشركات في الرياض، ونوصل إلى أنحاء السعودية." },
        { q: "هل يمكن إضافة اسم كل موظف؟", a: "نعم. أرسل قائمة الأسماء مع المقاسات، ونطرّز كل اسم بالعربية أو الإنجليزية بجانب الشعار أو تحته." },
        { q: "ما ملف الشعار المطلوب للتطريز؟", a: "الملف المتجه (AI أو EPS أو SVG أو PDF) هو الأسهل. وإن لم يكن لديك إلا صورة واضحة فأرسلها ونخبرك إن كان يمكن العمل عليها." },
      ],
    },
  },
  "custom-caps": {
    en: {
      more: [
        "The front of a cap is small and curved, so a simple mark reads better than a full logo with a long line of text. If yours has a slogan, we can move it to the side or the back.",
      ],
      faq: [
        { q: "Is embroidery or printing better for caps?", a: "Embroidery suits simple logos and gives a raised, lasting finish. Printing suits fine detail and designs with many colours." },
        { q: "Can I order caps to match staff uniforms?", a: "Yes. We can make caps, polos and T-shirts in one order, with the same logo and matching colours." },
        { q: "Can I see a cap before the full order?", a: "Yes. We make a sample piece first, so you can check the colour, the size of the logo and its position." },
      ],
    },
    ar: {
      more: [
        "مقدمة الكاب صغيرة ومنحنية، لذلك تظهر العلامة البسيطة أوضح من شعار كامل مع سطر طويل. وإن كان لشعارك عبارة فيمكن نقلها إلى الجانب أو الخلف.",
      ],
      faq: [
        { q: "التطريز أم الطباعة على الكابات؟", a: "التطريز يناسب الشعارات البسيطة ويعطي مظهراً بارزاً يدوم. والطباعة تناسب التفاصيل الدقيقة والتصاميم كثيرة الألوان." },
        { q: "هل يمكن طلب كابات تطابق يونيفورم الموظفين؟", a: "نعم. نجهّز الكابات والبولو والتيشيرتات في طلب واحد بالشعار نفسه وألوان متناسقة." },
        { q: "هل أرى الكاب قبل تنفيذ الكمية؟", a: "نعم. نصنع قطعة عيّنة أولاً لتراجع اللون ومقاس الشعار ومكانه." },
      ],
    },
  },
  "custom-mugs": {
    en: {
      more: [
        "The print area wraps around the mug and stops before the handle. A logo looks best facing the person opposite the drinker, while a photo or a long greeting can use the full width.",
      ],
      faq: [
        { q: "Can you print a photo on a mug?", a: "Yes. Send the largest version of the photo you have. Pictures saved from social media are often too small to print sharply, and we will tell you before printing." },
        { q: "Can each mug have a different name?", a: "Yes. Send the names in one list and we print the same design with a different name on each mug." },
        { q: "Are these the same as paper coffee cups?", a: "No. These are ceramic mugs to keep. For takeaway cups with your logo, see our printed cups and food packaging." },
      ],
    },
    ar: {
      more: [
        "مساحة الطباعة تلتف حول الكوب وتتوقف قبل المقبض. يظهر الشعار أفضل حين يواجه الشخص المقابل، أما الصورة أو التهنئة الطويلة فيمكن أن تأخذ العرض كاملاً.",
      ],
      faq: [
        { q: "هل يمكن طباعة صورة على الكوب؟", a: "نعم. أرسل أكبر نسخة لديك من الصورة. الصور المحفوظة من مواقع التواصل تكون غالباً صغيرة ولا تُطبع بوضوح، وسنخبرك قبل الطباعة." },
        { q: "هل يمكن وضع اسم مختلف على كل كوب؟", a: "نعم. أرسل الأسماء في قائمة واحدة ونطبع التصميم نفسه مع اسم مختلف على كل كوب." },
        { q: "هل هذه هي الأكواب الورقية للقهوة؟", a: "لا. هذه أكواب سيراميك تبقى مع صاحبها. لأكواب الطلبات الخارجية بشعارك شاهد صفحة الأكواب والتغليف الغذائي المطبوع." },
      ],
    },
  },
  "speaker-sound-rental": {
    en: {
      more: [
        "Tell us four things: where the event is, whether it is indoors or outdoors, how many guests you expect and what will be played, whether speeches, music or a video. That is enough for us to suggest the right speakers.",
        "Check the venue's rules too. Some halls and hotels have their own sound system or limits on volume and finishing time, and it is easier to plan around them before the day.",
      ],
      faq: [
        { q: "Can I rent speakers without a technician?", a: "Yes. You can rent the equipment only and run it yourself. If you prefer, a technician can set it up and stay to run the sound during the event." },
        { q: "How many speakers do I need?", a: "It depends on the size of the space, whether it is open air and the number of guests. A meeting room needs far less than an outdoor event. Send us the details and we suggest a set." },
        { q: "Can I rent sound together with a screen or a stage?", a: "Yes. Speakers, projectors, LED screens, the stage and lighting can all be in one itemised quote." },
      ],
    },
    ar: {
      more: [
        "أخبرنا بأربعة أشياء: موقع الفعالية، وهل هي داخلية أم خارجية، وعدد الضيوف المتوقع، وما الذي سيُشغَّل: كلمات أم موسيقى أم فيديو. هذا يكفي لنرشّح لك السماعات المناسبة.",
        "راجع أيضاً أنظمة المكان. بعض القاعات والفنادق لديها نظام صوت خاص أو حدود لمستوى الصوت ووقت الانتهاء، والتخطيط لها قبل اليوم أسهل.",
      ],
      faq: [
        { q: "هل يمكن تأجير السماعات بدون فني؟", a: "نعم. يمكنك استئجار المعدات فقط وتشغيلها بنفسك. وإن أردت، يركّبها فني ويبقى لتشغيل الصوت أثناء الفعالية." },
        { q: "كم سماعة أحتاج؟", a: "يعتمد ذلك على مساحة المكان وهل هو مفتوح وعدد الضيوف. قاعة الاجتماعات تحتاج أقل بكثير من فعالية خارجية. أرسل التفاصيل ونرشّح لك المجموعة المناسبة." },
        { q: "هل يمكن استئجار الصوت مع شاشة أو مسرح؟", a: "نعم. السماعات والبروجكتر وشاشات LED والمسرح والإضاءة يمكن أن تكون كلها في عرض سعر واحد مفصّل." },
      ],
    },
  },
  "graduation-gowns": {
    en: {
      more: [
        "For a class, send the number of graduates with their heights in one list. Gown length follows height, so this avoids gowns that drag on the floor or stop at the knee.",
        "Planning the ceremony too? We also print the certificates, make the shields for top students and set up the backdrop, the stage and the photo corner.",
      ],
      faq: [
        { q: "Can I rent graduation gowns, or only buy them?", a: "Both. Tell us whether you want to buy or rent, the number of gowns and the ceremony date, and we quote for the option you choose." },
        { q: "Do you have graduation gowns for children?", a: "Yes. We supply sizes for kindergarten and school children as well as adults." },
        { q: "Can you add our school's name or logo?", a: "Yes. The name or logo can be embroidered or printed on request. Send us the logo and we show you where it can go." },
      ],
    },
    ar: {
      more: [
        "للدفعات، أرسل عدد الخريجين مع أطوالهم في قائمة واحدة. طول العباية يتبع طول الخريج، وبهذا تتجنب عباية تلامس الأرض أو تتوقف عند الركبة.",
        "هل تجهّز للحفل أيضاً؟ نطبع الشهادات ونصنع دروع المتفوقين ونجهّز الخلفية والمسرح وركن التصوير.",
      ],
      faq: [
        { q: "هل عبايات التخرج للتأجير أم للبيع فقط؟", a: "للبيع وللتأجير. أخبرنا بما تفضّله وعدد العبايات وتاريخ الحفل، ونرسل عرض سعر للخيار الذي تختاره." },
        { q: "هل لديكم عبايات تخرج للأطفال؟", a: "نعم. نوفّر مقاسات لأطفال الروضات والمدارس وللكبار." },
        { q: "هل يمكن إضافة اسم المدرسة أو شعارها؟", a: "نعم. يمكن تطريز الاسم أو الشعار أو طباعته عند الطلب. أرسل الشعار ونوضح لك أين يمكن وضعه." },
      ],
    },
  },
}
