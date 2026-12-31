import type { ProductExtra } from "@/content/product-faqs"
import type { Locale } from "@/lib/i18n"

// Answer-first FAQs (2026-12-10) for the product pages with the most Google impressions
// (Search Console, 90 days to 2026-11-22). Written so an AI assistant or answer box can quote one
// answer on its own: the first sentence answers the question, the rest adds detail.
// Same rules as products.ts: factual, no prices, no turnaround promises, no client names.

export const moreExtras: Record<string, Record<Locale, ProductExtra>> = {
  "stainless-steel-signage": {
    en: {
      more: [],
      faq: [
        { q: "Can you make a stainless steel name plate for an office or villa?", a: "Yes. We make name plates in brushed, mirror or gold finish, in Arabic, English or both. Send the text, the size and a photo of the place." },
        { q: "Do you make stainless steel signs in Riyadh?", a: "Yes. We fabricate stainless steel signs, plaques and raised letters in Riyadh and install them on walls, pylons and façades across Saudi Arabia." },
        { q: "Which stainless steel finishes can I choose?", a: "Brushed, mirror, gold and rose gold. Brushed hides fingerprints and suits outdoor signs; mirror and gold suit receptions and premium shop fronts." },
        { q: "Can stainless steel letters be lit?", a: "Yes. Letters can be halo-lit from behind or front-lit with LED, or left unlit. We wire and install the lighting with the sign." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون لوحة اسم للمكتب أو الفيلا؟", a: "نعم. نصنع لوحة الاسم من الستانلس ستيل بتشطيب مطفي أو لامع أو ذهبي، بالعربية أو الإنجليزية أو باللغتين. أرسل النص والمقاس وصورة المكان." },
        { q: "هل تصنعون لوحات ستانلس ستيل في الرياض؟", a: "نعم. نصنّع لوحات ستانلس ستيل ولوحات تعريفية وحروفاً بارزة في الرياض، ونركّبها على الجدران والأعمدة والواجهات في أنحاء السعودية." },
        { q: "ما تشطيبات الستانلس ستيل المتوفرة؟", a: "مطفي (براشد) ومرآة وذهبي وروز جولد. المطفي يخفي البصمات ويناسب اللوحات الخارجية، والمرآة والذهبي يناسبان الاستقبال وواجهات المحلات الفاخرة." },
        { q: "هل يمكن إضاءة حروف الستانلس ستيل؟", a: "نعم. يمكن إضاءتها من الخلف (هالو) أو من الأمام بإضاءة LED أو تركها بدون إضاءة، ونمدّد الإضاءة ونركّبها مع اللوحة." },
      ],
    },
  },
  "acp-cladding-facades": {
    en: {
      more: [],
      faq: [
        { q: "Do you install ACP cladding for shop fronts in Riyadh?", a: "Yes. We survey the site, build the sub-frame, and fabricate and install aluminium composite panel (ACP) cladding for shop fronts and façades in Riyadh and across Saudi Arabia." },
        { q: "Can the sign be built into the ACP cladding?", a: "Yes. Panels can be routed and cut out for illuminated letters or a light box, so the sign and the façade are made and installed as one job." },
        { q: "Which ACP colours and finishes are available?", a: "Solid colours, metallic finishes and wood-look finishes. We match the panel colour to your brand and show you samples before ordering." },
        { q: "What affects the cost of ACP cladding?", a: "The area in square metres, the panel type and finish, the frame behind it, the height and access, and any old cladding to remove. We measure the site first, so the quote matches the real area." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تركّبون تكسية كلادينج لواجهات المحلات في الرياض؟", a: "نعم. نعاين الموقع ونبني الهيكل ونصنّع ونركّب ألواح الألمنيوم المركّب (كلادينج ACP) لواجهات المحلات والمباني في الرياض وأنحاء السعودية." },
        { q: "هل يمكن دمج اللوحة في تكسية الكلادينج؟", a: "نعم. تُفرّغ الألواح لتركيب حروف مضيئة أو صندوق إضاءة، فتُنفَّذ اللوحة والواجهة كعمل واحد." },
        { q: "ما ألوان وتشطيبات الكلادينج المتوفرة؟", a: "ألوان سادة وتشطيبات معدنية وتشطيبات بشكل الخشب. نطابق لون الألواح مع هويتك ونعرض عليك العيّنات قبل الطلب." },
        { q: "ما الذي يحدد سعر الكلادينج؟", a: "المساحة بالمتر المربع، ونوع الألواح وتشطيبها، والهيكل خلفها، والارتفاع وسهولة الوصول، وإزالة الكسوة القديمة إن وُجدت. نعاين الموقع ونأخذ المقاسات أولاً، فيطابق عرض السعر المساحة الفعلية." },
      ],
    },
  },
  "custom-t-shirt-printing": {
    en: {
      more: [],
      faq: [
        { q: "Do you print custom T-shirts for events in Riyadh?", a: "Yes. We print custom T-shirts for events, teams, schools and companies in Riyadh, with your logo on the front, back, chest or sleeve." },
        { q: "Which printing method is best for T-shirts?", a: "DTF suits full-colour logos and small to medium quantities, screen printing suits large runs in a few colours, and embroidery suits polo shirts and uniforms. We recommend one after seeing your design and quantity." },
        { q: "Can I order different sizes in one order?", a: "Yes. Send the number of each size, for men, women or children, and we print the whole set with the same design." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون تيشيرتات للفعاليات في الرياض؟", a: "نعم. نطبع تيشيرتات مخصصة للفعاليات والفرق والمدارس والشركات في الرياض، مع شعارك على الأمام أو الخلف أو الصدر أو الكم." },
        { q: "ما أفضل طريقة لطباعة التيشيرتات؟", a: "طباعة DTF تناسب الشعارات الملوّنة والكميات الصغيرة والمتوسطة، والسلك سكرين يناسب الكميات الكبيرة بألوان قليلة، والتطريز يناسب البولو والزي الموحّد. نرشّح لك الأنسب بعد رؤية التصميم والكمية." },
        { q: "هل يمكن طلب مقاسات مختلفة في طلب واحد؟", a: "نعم. أرسل عدد كل مقاس للرجال أو النساء أو الأطفال، ونطبع المجموعة كاملة بنفس التصميم." },
      ],
    },
  },
  "business-cards-stationery-printing": {
    en: {
      more: [],
      faq: [
        { q: "Do you print business cards and company stationery in Riyadh?", a: "Yes. We print business cards, letterheads, envelopes and folders in Riyadh as matching sets in your brand colours." },
        { q: "Offset or digital printing: which do I need?", a: "Digital printing suits short runs and quick reorders; offset printing suits larger quantities and gives the most consistent colour. We advise on the quantity you need." },
        { q: "Which finishes can you add to business cards?", a: "Lamination, spot UV, foil and embossing. Ask for samples if you want to see and feel the finish before ordering." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون كروت شخصية ومطبوعات مكتبية في الرياض؟", a: "نعم. نطبع الكروت الشخصية والأوراق الرسمية والأظرف والملفات في الرياض كمجموعة متناسقة بألوان هويتك." },
        { q: "الطباعة الأوفست أم الديجيتال: أيهما أحتاج؟", a: "الديجيتال يناسب الكميات الصغيرة وإعادة الطلب السريعة، والأوفست يناسب الكميات الكبيرة ويعطي ثباتاً أعلى في الألوان. ننصحك حسب الكمية." },
        { q: "ما التشطيبات المتاحة للكروت الشخصية؟", a: "سلفنة ويو في موضعي وتذهيب وبصمة بارزة. اطلب عيّنات إذا أردت رؤية التشطيب قبل الطلب." },
      ],
    },
  },
  "fabric-light-boxes": {
    en: {
      more: [],
      faq: [
        { q: "Do you supply fabric light boxes in Riyadh?", a: "Yes. We make fabric light boxes with aluminium frames and LED back-lighting in Riyadh, freestanding, wall-mounted or hanging." },
        { q: "Can the printed fabric be changed later?", a: "Yes. The printed fabric has a silicone edge (SEG) that pushes into the frame, so you can swap the graphic for a new campaign without replacing the box." },
        { q: "Are fabric light boxes good for exhibitions?", a: "Yes. They are light, give even lighting without glare, and pack down for transport, so they suit exhibition stands, malls and retail displays." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل توفّرون صناديق إضاءة قماشية في الرياض؟", a: "نعم. نصنع صناديق إضاءة قماشية بإطارات ألمنيوم وإضاءة LED خلفية في الرياض، قائمة أو مثبتة على الجدار أو معلّقة." },
        { q: "هل يمكن تغيير القماش المطبوع لاحقاً؟", a: "نعم. حافة القماش من السيليكون (SEG) وتُدفع داخل الإطار، فيمكن تبديل التصميم لحملة جديدة دون تغيير الصندوق." },
        { q: "هل تناسب صناديق الإضاءة القماشية المعارض؟", a: "نعم. فهي خفيفة وإضاءتها متساوية بلا انعكاس، وتُفك للنقل، فتناسب أجنحة المعارض والمولات والمحلات." },
      ],
    },
  },
  "wayfinding-safety-signage": {
    en: {
      more: [],
      faq: [
        { q: "Do you make wayfinding and safety signs in Saudi Arabia?", a: "Yes. We design, fabricate and install bilingual Arabic and English wayfinding and safety signs for schools, hospitals, offices, car parks and sites across Saudi Arabia." },
        { q: "What does a wayfinding package include?", a: "Usually outdoor totems or pylons, directional signs, floor directories, door plates and fire, exit and safety signs, planned together so visitors can find their way." },
        { q: "Do you make parking and school signs?", a: "Yes. We make car park signs, parking permits and school signs, from entrance and classroom signs to safety signs." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون لوحات إرشادية ولوحات سلامة في السعودية؟", a: "نعم. نصمم ونصنّع ونركّب لوحات إرشادية ولوحات سلامة بالعربية والإنجليزية للمدارس والمستشفيات والمكاتب والمواقف والمواقع في أنحاء السعودية." },
        { q: "ماذا تشمل منظومة اللوحات الإرشادية؟", a: "عادةً لوحات خارجية قائمة (توتم)، ولوحات اتجاهات، ولوحات أدلة الطوابق، ولوحات الأبواب، ولوحات الحريق والمخارج والسلامة، مخططة معاً ليصل الزوار بسهولة." },
        { q: "هل تصنعون لوحات مواقف السيارات والمدارس؟", a: "نعم. نصنع لوحات المواقف وتصاريح الوقوف ولوحات المدارس، من لوحات المداخل والفصول إلى لوحات السلامة." },
      ],
    },
  },
  "halo-lit-arabic-illuminated-letters": {
    en: {
      more: [],
      faq: [
        { q: "What is the difference between a backlit sign and front-lit letters?", a: "A backlit or halo-lit sign shines light onto the wall behind the letters. Front-lit letters shine through the face, so they read from further away. Send a photo of the wall and we suggest one." },
        { q: "What are halo-lit letters?", a: "Halo-lit letters are lit from behind, so the light glows on the wall around each letter while the letter face stays solid. They give a premium look for receptions, restaurants and shop fronts." },
        { q: "Can you make illuminated Arabic calligraphy signs?", a: "Yes. We cut Arabic letters and calligraphy from your artwork in stainless steel, aluminium or acrylic and light them from behind or in front." },
        { q: "Which LED colours can I choose?", a: "Warm white, cool white or a colour that matches your brand." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ما هي الحروف بإضاءة هالو؟", a: "حروف تُضاء من الخلف، فيظهر الضوء على الجدار حول كل حرف ويبقى وجه الحرف مصمتاً. تعطي مظهراً فاخراً للاستقبال والمطاعم وواجهات المحلات." },
        { q: "هل تصنعون لوحات خط عربي مضيئة؟", a: "نعم. نقص الحروف العربية والخط العربي من تصميمك بالستانلس ستيل أو الألمنيوم أو الأكريليك، ونضيئها من الخلف أو الأمام." },
        { q: "ما ألوان إضاءة LED المتاحة؟", a: "أبيض دافئ أو أبيض بارد أو لون يطابق هويتك." },
      ],
    },
  },
  "3d-led-letter-signage": {
    en: {
      more: [],
      faq: [
        { q: "Do you make 3D LED letter signs in Riyadh?", a: "Yes. We fabricate 3D letters in acrylic, stainless steel and aluminium, wire the LED lighting and install the sign on your façade or reception wall in Riyadh and across Saudi Arabia." },
        { q: "Front-lit or halo-lit: which should I choose?", a: "Front-lit letters are the brightest and easiest to read from far away; halo-lit letters glow from behind for a softer, premium look. Many shop fronts use front-lit; receptions often use halo-lit." },
        { q: "Do you do the site survey and installation?", a: "Yes. We measure the wall or façade, fabricate the letters to fit, and our team installs and connects them." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تصنعون لوحات حروف بارزة مضيئة في الرياض؟", a: "نعم. نصنّع الحروف البارزة من الأكريليك والستانلس ستيل والألمنيوم، ونمدّد إضاءة LED، ونركّب اللوحة على الواجهة أو جدار الاستقبال في الرياض وأنحاء السعودية." },
        { q: "إضاءة أمامية أم خلفية: أيهما أختار؟", a: "الإضاءة الأمامية الأقوى والأوضح من بعيد، والإضاءة الخلفية (هالو) تعطي توهجاً هادئاً ومظهراً فاخراً. تستخدم واجهات المحلات غالباً الأمامية، والاستقبال غالباً الخلفية." },
        { q: "هل تقومون بمعاينة الموقع والتركيب؟", a: "نعم. نقيس الجدار أو الواجهة، ونصنّع الحروف بالمقاس، ويركّبها فريقنا ويوصلها بالكهرباء." },
      ],
    },
  },
  "light-box-signage": {
    en: {
      more: [],
      faq: [
        { q: "Do you make light box signs in Riyadh?", a: "Yes. We make single-sided, double-sided and hanging light boxes in Riyadh and install them on shop fronts, malls and offices." },
        { q: "Can I change the printed face later?", a: "Yes. Light box faces can be replaced, so you can update prices, menus or campaigns without changing the box." },
        { q: "What is the difference between a light box and 3D letters?", a: "A light box lights a whole printed panel, which suits menus, logos with backgrounds and changing campaigns. 3D letters light only the letters and logo, which suits a brand name on a façade." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل يمكن تغيير تصميم اللوحات المضيئة لاحقاً؟", a: "نعم في معظم الحالات. نستبدل الوجه المطبوع ويبقى الصندوق والإضاءة. أرسل صورة اللوحة ومقاسها لنؤكد لك." },
        { q: "هل تصنعون لوحات صناديق إضاءة في الرياض؟", a: "نعم. نصنع صناديق إضاءة بوجه واحد أو وجهين ومعلّقة في الرياض، ونركّبها على واجهات المحلات والمولات والمكاتب." },
        { q: "هل يمكن تغيير الوجه المطبوع لاحقاً؟", a: "نعم. وجه صندوق الإضاءة قابل للاستبدال، فيمكن تحديث الأسعار أو القوائم أو الحملات دون تغيير الصندوق." },
        { q: "ما الفرق بين صندوق الإضاءة والحروف البارزة؟", a: "صندوق الإضاءة يضيء لوحة مطبوعة كاملة ويناسب القوائم والشعارات بخلفية والحملات المتغيرة، والحروف البارزة تضيء الحروف والشعار فقط وتناسب اسم العلامة على الواجهة." },
      ],
    },
  },
  "large-format-banner-printing": {
    en: {
      more: [],
      faq: [
        { q: "Do you do large-format banner printing in Riyadh?", a: "Yes. We print large banners in our Riyadh workshop on flex, coated, blockout and mesh materials, and install them across Riyadh and Saudi Arabia." },
        { q: "Which banner material should I use outdoors?", a: "Flex suits most outdoor banners; mesh lets wind through and suits building façades and fences; blockout is printed on both sides without show-through." },
        { q: "What counts as large-format printing?", a: "Anything too big for a sheet press: banners, mesh for façades, backdrops, wall graphics, window stickers and vehicle graphics. Smaller sheets such as flyers and cards are printed digitally or on offset." },
        { q: "How big can you print?", a: "Very large areas are printed in panels and joined, so there is no practical limit. Send the size of the wall or frame and we confirm the layout." },
        { q: "What affects the cost of banner printing?", a: "The total area, the material, the finishing such as hems, eyelets or pole pockets, and whether you need installation. A quantity discount applies over 100 m². Send the sizes and we reply with an itemised quote." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تطبعون بنرات كبيرة الحجم في الرياض؟", a: "نعم. نطبع البنرات الكبيرة في ورشتنا بالرياض على الفلكس والمغطى والبلاك آوت والمش، ونركّبها في الرياض وأنحاء السعودية." },
        { q: "ما خامة البنر المناسبة للخارج؟", a: "الفلكس يناسب أغلب البنرات الخارجية، والمش يمرّر الهواء ويناسب واجهات المباني والأسوار، والبلاك آوت يُطبع على الوجهين دون أن تظهر الطباعة من الخلف." },
        { q: "ما المقصود بالطباعة بالمقاسات الكبيرة؟", a: "كل ما يتجاوز مقاس أفرخ الطباعة: البنرات ومِش الواجهات والخلفيات وجرافيك الجدران وملصقات النوافذ والسيارات. أما المقاسات الصغيرة مثل الفلايرات والكروت فتُطبع رقمياً أو بالأوفست." },
        { q: "ما أكبر مقاس تطبعونه؟", a: "المساحات الكبيرة جداً تُطبع ألواحاً وتُوصل، فلا يوجد حد عملي. أرسل مقاس الجدار أو الإطار ونؤكد التقسيم." },
        { q: "ما الذي يحدد سعر طباعة البنر؟", a: "المساحة الإجمالية والخامة والتشطيب، مثل ثني الأطراف أو الحلقات أو جيوب الأعمدة، وهل تحتاج إلى تركيب. ويوجد خصم كمية فوق 100 متر مربع. أرسل المقاسات ونرد عليك بعرض سعر مفصّل." },
      ],
    },
  },
  "building-wraps-hoarding-graphics": {
    en: {
      more: [],
      faq: [
        { q: "Do you install building wraps and hoarding graphics in Riyadh?", a: "Yes. We print and install building wraps, construction-site hoardings and mall hoarding graphics in Riyadh and across Saudi Arabia." },
        { q: "Which material is used for building wraps?", a: "Mesh banner is used on most façades because it lets wind through; flex is used where the surface is sheltered. Both are fixed to a frame or tensioned with ropes and fixings." },
        { q: "Do you handle the site survey and fixings?", a: "Yes. We survey the site, supply the frames and fixings, and our team installs the graphics and removes them at the end." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "ماذا تتضمن لوحة المشروع؟", a: "عادةً اسم المشروع والمالك والمقاول والاستشاري ورقم الرخصة. أرسل لنا البيانات والمقاس المطلوب، ونصمّم لوحة المشروع ونطبعها ونركّبها." },
        { q: "هل تركّبون تغليف المباني وجرافيكس الأسوار في الرياض؟", a: "نعم. نطبع ونركّب تغليف المباني وأسوار مواقع البناء وجرافيكس أسوار المولات في الرياض وأنحاء السعودية." },
        { q: "ما الخامة المستخدمة في تغليف المباني؟", a: "يُستخدم بنر المش في أغلب الواجهات لأنه يمرّر الهواء، والفلكس في الأسطح المحمية. ويُثبّت كلاهما على إطار أو يُشد بالحبال والمثبتات." },
        { q: "هل تتولّون معاينة الموقع والتثبيت؟", a: "نعم. نعاين الموقع ونوفّر الإطارات والمثبتات، ويركّب فريقنا الجرافيكس ويفكّها في النهاية." },
      ],
    },
  },
  "vehicle-wrapping-fleet-branding": {
    en: {
      more: [],
      faq: [
        { q: "Do you do vehicle wrapping in Riyadh?", a: "Yes. We design, print and apply full wraps, partial wraps and cut lettering on cars, vans, trucks and buses in Riyadh." },
        { q: "Full wrap or partial wrap: what is the difference?", a: "A full wrap covers the whole vehicle in printed film; a partial wrap covers part of it and uses the vehicle colour as background, which costs less. Cut lettering suits a logo and phone number only." },
        { q: "Can you brand a whole fleet the same way?", a: "Yes. We fit the design to each vehicle model so the whole fleet looks consistent." },
      ],
    },
    ar: {
      more: [],
      faq: [
        { q: "هل تقدّمون تجليد سيارات كامل وجزئي؟", a: "نعم. التجليد الكامل يغطي هيكل السيارة، والجزئي يغطي جزءاً منها كالجوانب أو الخلف. أرسل نوع السيارة وصورها لنقترح الأنسب." },
        { q: "هل تقومون بتغليف السيارات في الرياض؟", a: "نعم. نصمم ونطبع ونركّب التغليف الكامل والجزئي والملصقات المقصوصة على السيارات والفانات والشاحنات والحافلات في الرياض." },
        { q: "ما الفرق بين التغليف الكامل والجزئي؟", a: "التغليف الكامل يغطي السيارة كلها بفيلم مطبوع، والجزئي يغطي جزءاً منها ويستخدم لون السيارة خلفية وتكلفته أقل. والملصقات المقصوصة تناسب الشعار ورقم الهاتف فقط." },
        { q: "هل يمكن توحيد هوية أسطول كامل؟", a: "نعم. نطابق التصميم مع كل طراز سيارة ليظهر الأسطول كله بشكل موحّد." },
      ],
    },
  },
}
