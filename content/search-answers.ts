import type { Locale } from "@/lib/i18n"

// One real search per page, answered in two sentences right under the page header (2026-12-25).
// Searches come from Google Search Console (2026-10-15 to 2026-12-23), for pages that already
// rank around positions 8-15 for them. The words of the search stay inside the question.
// Same rules as products.ts: factual, no prices, no turnaround promises, no client names.

export type SearchAnswer = { q: string; a: string }

/** Keyed by the page path without the language. */
export const searchAnswers: Record<string, Record<Locale, SearchAnswer>> = {
  // "pvc / forex signs in riyadh", "لافتات pvc / فوركس في الرياض"
  "/products/forex-stands": {
    en: {
      q: "Where can I get PVC / Forex signs in Riyadh?",
      a: "All Star Productions prints and cuts PVC (Forex) signs in Riyadh: shop signs, door and room signs, menu boards and cut-out standees, printed directly on the board. Send us the size, the quantity and your artwork on WhatsApp and we reply with a quote.",
    },
    ar: {
      q: "أين أجد لافتات PVC / فوركس في الرياض؟",
      a: "تطبع أول ستار للإنتاج لافتات PVC (فوركس) وتقصّها في الرياض: لوحات محلات ولوحات أبواب وغرف ولوحات قوائم طعام ومجسّمات مقصوصة، بطباعة مباشرة على اللوح. أرسل لنا المقاس والكمية والتصميم عبر واتساب ونرد عليك بعرض سعر.",
    },
  },
  // "event backdrops printing company riyadh", "شركة طباعة خلفيات الفعاليات بالرياض"
  "/products/backdrop-printing-media-walls": {
    en: {
      q: "Which event backdrops printing company in Riyadh also does the installation?",
      a: "All Star Productions prints event backdrops in Riyadh, builds the aluminium, truss or wooden frame, and sets everything up at your venue before doors open. After the event, our team takes the backdrop down.",
    },
    ar: {
      q: "أي شركة طباعة خلفيات الفعاليات بالرياض تتولى التركيب أيضاً؟",
      a: "تطبع أول ستار للإنتاج خلفيات الفعاليات في الرياض، وتجهّز هيكل الألمنيوم أو التراس أو الخشب، وتركّبها في موقعك قبل فتح الأبواب. وبعد الفعالية يفكّها فريقنا.",
    },
  },
  // "street pole banners printing", "طباعة بانرات أعمدة الشوارع في الرياض"
  "/products/flags-pole-banners": {
    en: {
      q: "Who does street pole banners printing in Riyadh?",
      a: "All Star Productions prints street pole banners in Riyadh on both sides, on outdoor fabric or flex, made to the size of your pole brackets. We can also supply the brackets, and install and remove the banners.",
    },
    ar: {
      q: "من يقدّم طباعة بانرات أعمدة الشوارع في الرياض؟",
      a: "تطبع أول ستار للإنتاج بانرات أعمدة الشوارع في الرياض على الوجهين، على قماش خارجي أو فلكس، وبمقاس حوامل الأعمدة لديك. ويمكننا أيضاً توفير الحوامل وتركيب البانرات وفكّها.",
    },
  },
  // "stainless steel signs in riyadh"
  "/products/stainless-steel-signage": {
    en: {
      q: "Where can I get stainless steel signs in Riyadh?",
      a: "All Star Productions makes stainless steel signs, plaques and raised letters in Riyadh, in a brushed, mirror, gold or rose-gold finish. We add LED lighting where you want it and install the signs on walls, pylons and façades.",
    },
    ar: {
      q: "أين أجد لوحات ستانلس ستيل في الرياض؟",
      a: "تصنع أول ستار للإنتاج لوحات ولافتات وحروفاً بارزة من الستانلس ستيل في الرياض، بتشطيب مطفي أو لامع أو ذهبي أو روز جولد. ونضيف إضاءة LED عند الطلب ونركّب اللوحات على الجدران والأعمدة والواجهات.",
    },
  },
  // "corporate stationery printing company"
  "/products/business-cards-stationery-printing": {
    en: {
      q: "Which corporate stationery printing company works in Riyadh?",
      a: "All Star Productions prints corporate stationery in Riyadh: business cards, letterheads, envelopes and folders, matched to your brand colours. Small runs are printed digitally and larger quantities on offset.",
    },
    ar: {
      q: "أي شركة طباعة مطبوعات الشركات تعمل في الرياض؟",
      a: "تطبع أول ستار للإنتاج مطبوعات الشركات في الرياض: الكروت الشخصية والأوراق الرسمية والظروف والملفات، بألوان مطابقة لهويتك. الكميات الصغيرة تُطبع ديجيتال والكميات الكبيرة أوفست.",
    },
  },
  // "bill book printing near me"
  "/products/invoice-books-receipts": {
    en: {
      q: "Where can I find bill book printing near me in Riyadh?",
      a: "All Star Productions prints bill books, invoice books and receipt vouchers for businesses in Riyadh and across Saudi Arabia. They are carbonless (NCR) in two, three or four parts, numbered and bound, with your logo and an Arabic and English layout.",
    },
    ar: {
      q: "أين أجد طباعة دفاتر فواتير قريبة مني في الرياض؟",
      a: "تطبع أول ستار للإنتاج دفاتر الفواتير وسندات القبض للشركات في الرياض وأنحاء السعودية. الدفاتر كربونية (NCR) من نسختين أو ثلاث أو أربع، مرقّمة ومجلّدة، بشعارك وتصميم عربي وإنجليزي.",
    },
  },
  // "neon signs for shops"
  "/products/led-neon-signs": {
    en: {
      q: "Where can I get neon signs for shops in Riyadh?",
      a: "All Star Productions makes LED neon signs for shops in Riyadh, with Arabic or English lettering, logos and shapes. They run on low voltage, stay cool and come ready to hang.",
    },
    ar: {
      q: "أين أجد لوحات نيون للمحلات في الرياض؟",
      a: "تصنع أول ستار للإنتاج لوحات نيون LED للمحلات في الرياض، بكتابات عربية أو إنجليزية وشعارات وأشكال. تعمل بجهد منخفض ولا تسخن وتأتي جاهزة للتعليق.",
    },
  },
  // "custom invitation printing printing"
  "/products/invitation-greeting-cards": {
    en: {
      q: "Where can I get custom invitation printing in Riyadh?",
      a: "All Star Productions prints custom invitations in Riyadh for weddings and companies, on fine and textured papers with foil, embossing or laser cutting. We also make the matching envelopes, inserts and RSVP cards.",
    },
    ar: {
      q: "أين أجد طباعة بطاقات دعوة حسب الطلب في الرياض؟",
      a: "تطبع أول ستار للإنتاج بطاقات الدعوة حسب الطلب في الرياض للأعراس والشركات، على أوراق فاخرة ومحبّبة مع البصمة الذهبية أو البارز أو قص الليزر. ونجهّز أيضاً الظروف المطابقة وبطاقات تأكيد الحضور.",
    },
  },
  // "where to buy team football kits with custom printing?" (word for word)
  "/products/sports-jerseys": {
    en: {
      q: "Where to buy team football kits with custom printing?",
      a: "You can order team football kits with custom printing from All Star Productions in Riyadh, with names, numbers, crests and sponsor logos on the jerseys. We make children's and adult sizes and deliver across Saudi Arabia.",
    },
    ar: {
      q: "أين أشتري أطقم كرة قدم للفريق مع طباعة حسب الطلب؟",
      a: "يمكنك طلب أطقم كرة قدم للفريق مع طباعة حسب الطلب من أول ستار للإنتاج في الرياض، بالأسماء والأرقام والشعارات وشعارات الرعاة على القمصان. نصنع مقاسات الأطفال والكبار ونوصلها إلى أنحاء السعودية.",
    },
  },
  // "طباعة تيشيرتات للفعاليات"
  "/products/custom-t-shirt-printing": {
    en: {
      q: "Where can I get T-shirts printed for events in Riyadh?",
      a: "All Star Productions prints T-shirts for events, teams and campaigns in Riyadh, on the front, back, chest or sleeves. We take single samples and bulk orders, in sizes for men, women and children.",
    },
    ar: {
      q: "أين أجد طباعة تيشيرتات للفعاليات في الرياض؟",
      a: "تطبع أول ستار للإنتاج التيشيرتات للفعاليات والفرق والحملات في الرياض، على الأمام أو الخلف أو الصدر أو الأكمام. ننفّذ العيّنات المفردة وطلبات الجملة بمقاسات للرجال والنساء والأطفال.",
    },
  },
  // "3d printing riyadh", "طباعة ثلاثية الأبعاد الرياض" (new page, 2027-01-01; not from Search Console)
  "/products/3d-printing": {
    en: {
      q: "Where can I get 3D printing in Riyadh?",
      a: "All Star Productions designs, 3D prints and finishes custom models, trophies and gifts in Riyadh. Send us a 3D file, a drawing or a photo with the size and the quantity on WhatsApp, and we reply with a quote.",
    },
    ar: {
      q: "أين أجد طباعة ثلاثية الأبعاد في الرياض؟",
      a: "تصمّم أول ستار للإنتاج المجسمات والدروع والهدايا وتطبعها بتقنية 3D وتشطّبها في الرياض. أرسل لنا ملفاً ثلاثي الأبعاد أو رسماً أو صورة مع المقاس والكمية عبر واتساب ونرد عليك بعرض سعر.",
    },
  },
  // "cnc cutting"
  "/products/cnc-cutting": {
    en: {
      q: "Where can I get CNC cutting in Riyadh?",
      a: "All Star Productions does CNC cutting and routing in Riyadh in MDF, wood, plywood, acrylic, PVC, foam board, aluminium and metal. Send us a DXF or AI file, or ask us to prepare the drawing.",
    },
    ar: {
      q: "أين أجد خدمة قص CNC في الرياض؟",
      a: "تقدّم أول ستار للإنتاج القص والحفر بالـ CNC في الرياض على MDF والخشب والأبلكاش والأكريليك والـ PVC والفوم بورد والألمنيوم والمعادن. أرسل لنا ملف DXF أو AI أو اطلب منا تجهيز الرسم.",
    },
  },
  // "cnc wall panels near me", "الواح cnc"
  "/products/decorative-cnc-panels": {
    en: {
      q: "Where can I get CNC wall panels in Riyadh?",
      a: "All Star Productions makes decorative CNC panels in Riyadh for walls, partitions, ceilings and façades, in mashrabiya or modern patterns or your own design. They come in MDF, wood, acrylic, aluminium or steel, with a painted, lacquered or metallic finish.",
    },
    ar: {
      q: "أين أجد ألواح CNC في الرياض؟",
      a: "تصنع أول ستار للإنتاج ألواح CNC للديكور في الرياض للجدران والقواطع والأسقف والواجهات، بنقوش المشربية أو نقوش حديثة أو بتصميمك. تتوفر من MDF والخشب والأكريليك والألمنيوم والحديد، بالدهان أو الورنيش أو تشطيب معدني.",
    },
  },
  // "clinic identification signs in riyadh"
  "/industries/hospitals-clinics": {
    en: {
      q: "Where can I get clinic identification signs in Riyadh?",
      a: "All Star Productions makes and installs clinic identification signs in Riyadh: the façade sign, the entrance and reception signs, and plates for every department, room and doctor's office. They are made in Arabic and English, in acrylic, stainless steel, aluminium or PVC.",
    },
    ar: {
      q: "أين أجد لوحات تعريف العيادات في الرياض؟",
      a: "تصنع أول ستار للإنتاج لوحات تعريف العيادات وتركّبها في الرياض: لوحة الواجهة ولوحات المدخل والاستقبال ولوحات كل قسم وغرفة ومكتب طبيب. نصنعها بالعربية والإنجليزية من الأكريليك أو الستانلس ستيل أو الألمنيوم أو الـ PVC.",
    },
  },
  // "school signage saudi arabia"
  "/industries/schools-universities": {
    en: {
      q: "Who makes school signage in Saudi Arabia?",
      a: "All Star Productions makes school signage in Riyadh and across Saudi Arabia: gate signs, corridor and room signs, directional signs and banners for open days. The signs can be in Arabic, English or both, and our team installs them.",
    },
    ar: {
      q: "من يصنع لوحات المدارس في السعودية؟",
      a: "تصنع أول ستار للإنتاج لوحات المدارس في الرياض وأنحاء السعودية: لوحات البوابات والممرات والغرف واللوحات الإرشادية وبنرات الأيام المفتوحة. وتكون اللوحات بالعربية أو الإنجليزية أو باللغتين، ويركّبها فريقنا.",
    },
  },
  // "wall-mounted menu panels in riyadh"
  "/industries/restaurants-cafes": {
    en: {
      q: "Where can I get wall-mounted menu panels in Riyadh?",
      a: "All Star Productions makes wall-mounted menu panels for restaurants and cafés in Riyadh, printed on PVC (Forex) board or as light boxes. We match them to your printed menus, shop sign and packaging.",
    },
    ar: {
      q: "أين أجد لوحات قوائم طعام جدارية في الرياض؟",
      a: "تصنع أول ستار للإنتاج لوحات قوائم الطعام الجدارية للمطاعم والكافيهات في الرياض، مطبوعة على ألواح PVC (فوركس) أو على شكل صناديق مضيئة. ونطابقها مع قوائمك المطبوعة ولوحة المحل والتغليف.",
    },
  },
  // "gala dinner production", "gala dinner event production"
  "/riyadh/gala-dinner-events": {
    en: {
      q: "Who handles gala dinner production in Riyadh?",
      a: "All Star Productions handles gala dinner production in Riyadh: venue styling, the stage, lighting, sound, LED screens, the entrance and guest registration. The invitations, table branding and guest gifts come from the same team, on one itemised quote.",
    },
    ar: {
      q: "من ينظّم حفلات العشاء الرسمية في الرياض؟",
      a: "تتولى أول ستار للإنتاج تنظيم حفلات العشاء الرسمية في الرياض: تجهيز القاعة والمسرح والإضاءة والصوت وشاشات LED والمدخل وتسجيل الضيوف. والدعوات وهوية الطاولات وهدايا الضيوف من الفريق نفسه وبعرض سعر واحد مفصّل.",
    },
  },
  // Keyword Planner, 2026-12-25: "signage company in riyadh", "محل لوحات في الرياض"
  "/riyadh/signage-company": {
    en: {
      q: "Which signage company in Riyadh designs, makes and installs signs?",
      a: "All Star Productions does all three. We make 3D letters, light boxes, stainless steel, halo-lit and neon signs in Riyadh, then fit them on site. Send a photo of your shop front on WhatsApp and we reply with a quote.",
    },
    ar: {
      q: "أي محل لوحات في الرياض يصمّم اللوحة ويصنعها ويركّبها؟",
      a: "أول ستار للإنتاج تتولى المراحل الثلاث. نصنع الحروف البارزة واللوحات المضيئة والستانلس والهالو والنيون في الرياض، ثم نركّبها في الموقع. أرسل صورة واجهة محلك عبر واتساب ونرد عليك بعرض سعر.",
    },
  },
  // ChatGPT's own search for "best printing in riyadh" (2026-12-25): "printing companies in riyadh … digital printing large format"
  "/riyadh/printing-press": {
    en: {
      q: "Which printing company in Riyadh does both digital and large-format printing?",
      a: "All Star Productions does both. We print cards, flyers and booklets digitally or on offset, and banners, stickers and wall graphics in large format. Send the size, quantity and artwork on WhatsApp and we reply with a quote.",
    },
    ar: {
      q: "أي مطبعة في الرياض تجمع بين الطباعة الرقمية والمقاسات الكبيرة؟",
      a: "أول ستار للإنتاج تنفّذ الاثنتين. نطبع الكروت والفلايرات والكتيبات رقمياً أو بالأوفست، والبنرات والستيكرات وجرافيك الجدران بالمقاسات الكبيرة. أرسل المقاس والكمية والتصميم عبر واتساب ونرد عليك بعرض سعر.",
    },
  },
}
