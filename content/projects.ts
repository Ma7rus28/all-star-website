// Project showcase entries, in display order. Each has its own card on /{lang}/projects.
// Only describe what the project really involved; ask the owner before adding details.

export type ProjectCopy = {
  title: string
  /** Leave out until the owner confirms where the job was. */
  location?: string
  summary: string
  scope: string[]
  /** Describes the photo for screen readers (photo projects only). */
  alt?: string
}

export type ProjectMedia =
  | {
      kind: "video"
      src: string
      poster: string
      width: number
      height: number
      /** ISO date the video was published, for Google's video results. */
      uploaded: string
      durationSeconds: number
    }
  | { kind: "photo"; src: string; width: number; height: number }

export type Project = {
  slug: string
  media: ProjectMedia
  /**
   * Service and product pages this job is proof for, as paths after /{lang}, closest match
   * first. Those pages show the project and its card links back. Only list a page whose
   * service the job really included.
   */
  links?: string[]
  en: ProjectCopy
  ar: ProjectCopy
}

export const projects: Project[] = [
  {
    slug: "3d-printed-stadium-model",
    media: {
      kind: "video",
      src: "/videos/3d-printed-stadium-model.mp4",
      poster: "/images/projects/3d-printed-stadium-model.jpg",
      width: 720,
      height: 1280,
      uploaded: "2027-01-01",
      durationSeconds: 16,
    },
    links: ["/products/3d-printing", "/products/3d-design-visuals", "/products/corporate-gifts"],
    en: {
      title: "3D printed stadium model",
      summary: "A round stadium model made by 3D printing, painted in a metallic colour and finished with a logo plate in the centre. The animation shows the steps, from the design to the print and the paint, and ends with a photo of the real piece.",
      scope: ["3D printed body with curved panels", "Metallic paint", "Logo plate in the centre"],
    },
    ar: {
      title: "مجسم ملعب بطباعة ثلاثية الأبعاد",
      summary: "مجسم دائري لملعب نفّذناه بالطباعة ثلاثية الأبعاد، ودهنّاه بلون معدني، وثبّتنا في وسطه لوحة الشعار. يعرض الفيديو المتحرك الخطوات من التصميم إلى الطباعة والدهان، وينتهي بصورة القطعة الحقيقية.",
      scope: ["جسم بطباعة ثلاثية الأبعاد بألواح منحنية", "دهان معدني", "لوحة شعار في الوسط"],
    },
  },
  {
    slug: "robot-t-shirt-printing",
    media: {
      kind: "video",
      src: "/videos/robot-t-shirt-printing.mp4",
      poster: "/images/projects/robot-t-shirt-printing.jpg",
      width: 720,
      height: 1280,
      uploaded: "2026-12-31",
      durationSeconds: 28,
    },
    links: ["/products/custom-t-shirt-printing"],
    en: {
      title: "Black T-shirts printed front and back",
      summary: "Black T-shirts with a robot design in white and blue, small on the chest and large on the back. The sped-up video shows each print being placed, heat pressed and its film peeled off.",
      scope: ["Small chest print", "Large back print", "Heat pressing", "White and blue print on black fabric"],
    },
    ar: {
      title: "تيشيرتات سوداء مطبوعة من الأمام والخلف",
      summary: "تيشيرتات سوداء بتصميم روبوتات بالأبيض والأزرق، صغير على الصدر وكبير على الظهر. يعرض الفيديو المسرّع وضع كل طبعة وكبسها بالحرارة ثم نزع الفيلم عنها.",
      scope: ["طبعة صغيرة على الصدر", "طبعة كبيرة على الظهر", "كبس حراري", "طباعة بالأبيض والأزرق على قماش أسود"],
    },
  },
  {
    slug: "acrylic-x-trophies",
    media: {
      kind: "video",
      src: "/videos/acrylic-x-trophies.mp4",
      poster: "/images/projects/acrylic-x-trophies.jpg",
      width: 720,
      height: 1280,
      uploaded: "2026-12-28",
      durationSeconds: 28,
    },
    links: ["/products/trophies-shields", "/products/acrylic-fabrication", "/products/laser-cutting-engraving"],
    en: {
      title: "Acrylic X trophies for event speakers",
      summary: "Trophies made in our workshop for the speakers at an event: thick clear acrylic laser cut into an X, printed in red, then mounted on a black base with a silver plate that carries each speaker's name.",
      scope: ["Laser cutting of clear acrylic", "Red printing on each piece", "Black bases", "Name plates, a different name on each trophy"],
    },
    ar: {
      title: "دروع أكريليك بشكل X لمتحدثي فعالية",
      summary: "دروع صنعناها في ورشتنا لمتحدثي إحدى الفعاليات: أكريليك شفاف سميك مقصوص بالليزر على شكل حرف X، مطبوع بالأحمر، ومثبّت على قاعدة سوداء عليها لوحة فضية باسم كل متحدث.",
      scope: ["قص الأكريليك الشفاف بالليزر", "طباعة حمراء على كل قطعة", "قواعد سوداء", "لوحات أسماء، باسم مختلف على كل درع"],
    },
  },
  {
    slug: "riyadh-season-concert",
    media: {
      kind: "video",
      src: "/videos/riyadh-season-concert.mp4",
      poster: "/images/projects/riyadh-season-concert.jpg",
      width: 720,
      height: 1280,
      uploaded: "2026-10-24",
      durationSeconds: 33,
    },
    links: [
      "/riyadh/event-management-company",
      "/products/acrylic-fabrication",
      "/products/event-giveaways-lanyards",
      "/riyadh/advertising-signage-printing",
    ],
    en: {
      title: "Riyadh Season concert",
      location: "Riyadh",
      summary: "Event production for a Riyadh Season concert night: wristband entry and access control, branded lounge and bar areas, acrylic signage and posters, and venue branding through to the main stage.",
      scope: ["Wristbands and access control", "Branded lounge and bar areas", "Venue and stage branding", "Acrylic signage", "Posters"],
    },
    ar: {
      title: "حفل موسم الرياض",
      location: "الرياض",
      summary: "إنتاج فعالية ليلة حفل ضمن موسم الرياض: الدخول بالأساور وتنظيمه، وصالات وأركان ضيافة تحمل الهوية، ولوحات أكريليك وبوسترات، وهوية الموقع وصولاً إلى المسرح الرئيسي.",
      scope: ["الأساور وتنظيم الدخول", "صالات وأركان ضيافة بالهوية", "هوية الموقع والمسرح", "لوحات أكريليك", "بوسترات"],
    },
  },
  {
    slug: "haier-product-launch",
    media: {
      kind: "video",
      src: "/videos/haier-product-launch.mp4",
      poster: "/images/projects/haier-product-launch.jpg",
      width: 1280,
      height: 720,
      uploaded: "2026-10-27",
      durationSeconds: 10,
    },
    links: ["/riyadh/event-management-company"],
    en: {
      title: "Haier product launch event",
      location: "Granada Mall, Riyadh",
      summary: "A product launch for Haier in the atrium of Granada Mall: a branded stage with a screen, audience seating, and display zones for TVs, air conditioners and home appliances, set in a football theme with player cut-outs and pitch-style checkered flooring.",
      scope: ["Branded stage and screen", "Audience seating", "Product display walls for TVs and air conditioners", "Branded perimeter panels and signage", "Football-themed cut-outs and flooring"],
    },
    ar: {
      title: "فعالية إطلاق منتجات هاير",
      location: "غرناطة مول، الرياض",
      summary: "فعالية إطلاق منتجات لهاير في ساحة غرناطة مول: مسرح بهوية العلامة وشاشة، ومقاعد للجمهور، وأركان لعرض الشاشات والمكيفات والأجهزة المنزلية، بطابع كرة القدم مع مجسمات اللاعبين وأرضيات بنقش الملعب.",
      scope: ["مسرح بهوية العلامة وشاشة", "منطقة جلوس للجمهور", "جدران عرض للشاشات والمكيفات", "جدران محيطة ولوحات إرشادية بالهوية", "مجسمات وأرضيات بطابع كرة القدم"],
    },
  },
  {
    slug: "artat-bionote-exhibition-stand",
    media: { kind: "photo", src: "/images/projects/artat-bionote-exhibition-stand.jpg", width: 1600, height: 1200 },
    links: ["/riyadh/exhibition-stand-builders"],
    en: {
      title: "Artat Enterprise and Bionote exhibition stand",
      summary: "An open exhibition stand for Artat Enterprise with Bionote: a curved white and red canopy edged with light, columns with light strips, illuminated logo signs, glowing counters, a digital screen and a raised floor with an access ramp.",
      scope: ["Curved canopy with light edges", "Illuminated logo signs", "Counters with built-in lighting", "Digital screen display", "Raised floor with ramp"],
      alt: "White and red exhibition stand for Artat Enterprise and Bionote with a curved lit canopy, illuminated logos and glowing counters",
    },
    ar: {
      title: "جناح أرطات وبايونوت في المعرض",
      summary: "جناح معرض مفتوح لأرطات مع بايونوت: مظلة منحنية بالأبيض والأحمر بحواف مضيئة، وأعمدة بخطوط إضاءة، وشعارات مضيئة، وكاونترات مضاءة، وشاشة رقمية، وأرضية مرتفعة بمنحدر للدخول.",
      scope: ["مظلة منحنية بحواف مضيئة", "شعارات مضيئة", "كاونترات بإضاءة مدمجة", "شاشة عرض رقمية", "أرضية مرتفعة بمنحدر"],
      alt: "جناح معرض بالأبيض والأحمر لأرطات وبايونوت بمظلة منحنية مضيئة وشعارات وكاونترات مضاءة",
    },
  },
  {
    slug: "natua-liqa-exhibition-stand",
    media: { kind: "photo", src: "/images/projects/natua-liqa-exhibition-stand.jpg", width: 1200, height: 1600 },
    links: ["/riyadh/exhibition-stand-builders"],
    en: {
      title: "Natua and Liqa exhibition stand",
      summary: "A corner exhibition stand for Natua and Liqa: white and green display units with arched shelves, raised logo signs, a round overhead header, a branded reception counter and a clear display box on a raised wood-look floor.",
      scope: ["Arched product display units", "Raised logo signs and overhead header", "Branded reception counter", "Clear product display box", "Raised wood-look floor"],
      alt: "Natua and Liqa exhibition stand with white and green arched shelving, logo signs and a branded counter on a wood-look floor",
    },
    ar: {
      title: "جناح ناتوا ولقاء في المعرض",
      summary: "جناح معرض على زاوية لناتوا ولقاء: وحدات عرض بالأبيض والأخضر برفوف مقوّسة، ولوحات شعار مرتفعة، وإطار علوي دائري، وكاونتر استقبال بهوية العلامة، وصندوق عرض شفاف على أرضية مرتفعة بمظهر الخشب.",
      scope: ["وحدات عرض برفوف مقوّسة", "لوحات شعار مرتفعة وإطار علوي", "كاونتر استقبال بهوية العلامة", "صندوق عرض شفاف للمنتجات", "أرضية مرتفعة بمظهر الخشب"],
      alt: "جناح ناتوا ولقاء برفوف مقوّسة بالأبيض والأخضر ولوحات شعار وكاونتر بهوية العلامة على أرضية بمظهر الخشب",
    },
  },
  {
    slug: "bedowin-storefront-sign",
    media: { kind: "photo", src: "/images/projects/bedowin-storefront-sign.jpg", width: 1600, height: 900 },
    links: ["/products/halo-lit-arabic-illuminated-letters", "/riyadh/signage-company"],
    en: {
      title: "BEDOWIN illuminated shop sign",
      summary: "A shop-front sign for BEDOWIN: black 3D letters with lit edges and small triangle details, mounted on slim rails above the entrance.",
      scope: ["Black 3D letters", "Lit edges", "Triangle details from the logo", "Mounting rails above the entrance"],
      alt: "BEDOWIN shop sign in black 3D letters with lit edges above a glass store entrance",
    },
    ar: {
      title: "لوحة محل BEDOWIN المضيئة",
      summary: "لوحة واجهة لمحل BEDOWIN: حروف بارزة سوداء بحواف مضيئة مع مثلثات صغيرة من الشعار، مثبّتة على قضبان رفيعة فوق المدخل.",
      scope: ["حروف بارزة سوداء", "حواف مضيئة", "مثلثات من الشعار", "قضبان تثبيت فوق المدخل"],
      alt: "لوحة محل BEDOWIN بحروف بارزة سوداء وحواف مضيئة فوق مدخل زجاجي",
    },
  },
  {
    slug: "studio-b-halo-lit-sign",
    media: { kind: "photo", src: "/images/projects/studio-b-halo-lit-sign.jpg", width: 1600, height: 738 },
    links: ["/products/halo-lit-arabic-illuminated-letters", "/riyadh/signage-company"],
    en: {
      title: "Studio B Home Décor halo-lit sign",
      summary: "A halo-lit sign for Studio B Home Décor: black letters standing off the wall, with white light glowing behind them, above the shop windows.",
      scope: ["Black raised letters", "White halo lighting behind the letters", "Two-line sign above the shop windows"],
      alt: "Studio B Home Décor sign in black letters with white halo lighting on a grey shop wall",
    },
    ar: {
      title: "لوحة Studio B بإضاءة خلفية",
      summary: "لوحة بإضاءة خلفية لمحل Studio B Home Décor: حروف سوداء بارزة عن الجدار يضيء خلفها نور أبيض، فوق واجهات المحل.",
      scope: ["حروف سوداء بارزة", "إضاءة بيضاء خلف الحروف", "لوحة من سطرين فوق واجهات المحل"],
      alt: "لوحة Studio B Home Décor بحروف سوداء وإضاءة بيضاء خلفية على جدار رمادي",
    },
  },
  {
    slug: "hanging-snowflake-decoration",
    media: { kind: "photo", src: "/images/projects/hanging-snowflake-decoration.jpg", width: 1600, height: 1200 },
    en: {
      title: "Hanging snowflake decoration",
      summary: "A winter ceiling decoration for an entrance hall: white snowflakes in several sizes and soft snowballs, hung on thin lines at different heights.",
      scope: ["White snowflakes in several sizes", "Soft snowballs", "Hanging at different heights"],
      alt: "White snowflakes and snowballs hanging from a slatted ceiling in an entrance hall",
    },
    ar: {
      title: "ديكور ندف ثلج معلّقة",
      summary: "ديكور شتوي لسقف مدخل: ندف ثلج بيضاء بمقاسات مختلفة وكرات ثلج ناعمة، معلّقة بخيوط رفيعة على ارتفاعات متفاوتة.",
      scope: ["ندف ثلج بيضاء بمقاسات مختلفة", "كرات ثلج ناعمة", "تعليق على ارتفاعات متفاوتة"],
      alt: "ندف ثلج وكرات ثلج بيضاء معلّقة من سقف بشرائح في مدخل",
    },
  },
  {
    slug: "giant-envelope-props",
    media: { kind: "photo", src: "/images/projects/giant-envelope-props.jpg", width: 1200, height: 1600 },
    en: {
      title: "Giant envelope display props",
      summary: "Oversized white envelope props, each closed with a dark red heart, wrapped and ready for delivery.",
      scope: ["Oversized envelope shapes", "Dark red heart seals", "Protective wrapping for delivery"],
      alt: "Large white envelope props with dark red hearts, wrapped in clear film in a workshop",
    },
    ar: {
      title: "مجسمات ظروف عملاقة",
      summary: "مجسمات كبيرة على شكل ظروف بيضاء، يغلق كلاً منها قلب أحمر داكن، مغلّفة وجاهزة للتسليم.",
      scope: ["مجسمات ظروف كبيرة", "قلوب حمراء داكنة", "تغليف للحماية عند النقل"],
      alt: "مجسمات ظروف بيضاء كبيرة بقلوب حمراء داكنة مغلّفة بغلاف شفاف في الورشة",
    },
  },
  {
    slug: "contour-wall-graphics",
    media: { kind: "photo", src: "/images/projects/contour-wall-graphics.jpg", width: 1600, height: 906 },
    links: ["/riyadh/printing-press"],
    en: {
      title: "Contour line wall graphics",
      summary: "A full-wall graphic for a waiting area: flowing map-style contour lines on black, with bold yellow lines running across the whole wall.",
      scope: ["Full-wall graphic", "Contour line pattern on black", "Yellow accent lines", "Fitting around switches and panels"],
      alt: "Black wall graphic with flowing contour lines and bold yellow lines behind a row of waiting chairs",
    },
    ar: {
      title: "جرافيك جداري بخطوط كنتورية",
      summary: "جرافيك يغطي جداراً كاملاً في منطقة انتظار: خطوط انسيابية تشبه خرائط التضاريس على خلفية سوداء، مع خطوط صفراء بارزة تمتد على الجدار.",
      scope: ["جرافيك لكامل الجدار", "نقش خطوط كنتورية على الأسود", "خطوط صفراء بارزة", "تركيب حول المفاتيح واللوحات"],
      alt: "جرافيك جداري أسود بخطوط انسيابية وخطوط صفراء بارزة خلف كراسي انتظار",
    },
  },
  {
    slug: "my-ideas-wall-lettering",
    media: {
      kind: "video",
      src: "/videos/my-ideas-wall-lettering.mp4",
      poster: "/images/projects/my-ideas-wall-lettering.jpg",
      width: 720,
      height: 1280,
      uploaded: "2026-12-24",
      durationSeconds: 16,
    },
    links: ["/riyadh/advertising-signage-printing"],
    en: {
      title: "MY IDEAS corridor wall lettering",
      summary: "Giant wall lettering that spells MY IDEAS along a corridor, almost from floor to ceiling: MY in red and IDEAS in black with a red accent, applied flat to the wall.",
      scope: ["Oversized MY IDEAS wall lettering", "Red and black letters with a red accent", "Application on the corridor wall"],
    },
    ar: {
      title: "حروف جدارية لممر MY IDEAS",
      summary: "حروف جدارية عملاقة تكتب MY IDEAS على امتداد الممر، تكاد تصل من الأرض إلى السقف: كلمة MY بالأحمر وكلمة IDEAS بالأسود مع لمسة حمراء، مثبّتة بشكل مسطّح على الجدار.",
      scope: ["حروف جدارية كبيرة لاسم MY IDEAS", "حروف حمراء وسوداء مع لمسة حمراء", "التركيب على جدار الممر"],
    },
  },
  {
    slug: "isuzu-3d-letter-signs",
    media: { kind: "photo", src: "/images/projects/isuzu-3d-letter-signs.jpg", width: 1600, height: 492 },
    links: ["/products/3d-led-letter-signage", "/riyadh/signage-company"],
    en: {
      title: "ISUZU 3D letter signs",
      summary: "Red 3D letter signs with the ISUZU name in English and Arabic, built on white backing panels and wired for lighting, ready to go out for installation.",
      scope: ["Red 3D letters", "English and Arabic lettering", "White backing panels", "Wiring for illumination"],
      alt: "Red ISUZU 3D letter signs in English and Arabic on white panels, loaded on a truck",
    },
    ar: {
      title: "لوحات ISUZU بحروف بارزة",
      summary: "لوحات بحروف بارزة ثلاثية الأبعاد باللون الأحمر تحمل اسم ISUZU بالإنجليزية والعربية، مثبّتة على ألواح خلفية بيضاء ومجهّزة بتمديدات الإضاءة، وجاهزة للنقل والتركيب.",
      scope: ["حروف بارزة باللون الأحمر", "كتابة بالإنجليزية والعربية", "ألواح خلفية بيضاء", "تمديدات الإضاءة"],
      alt: "لوحات ISUZU بحروف بارزة حمراء بالإنجليزية والعربية على ألواح بيضاء، محمّلة على شاحنة",
    },
  },
  {
    slug: "cat-idea-exhibition-stand",
    media: { kind: "photo", src: "/images/projects/cat-idea-exhibition-stand.jpg", width: 1600, height: 1200 },
    links: ["/riyadh/exhibition-stand-builders"],
    en: {
      title: "Cat Idea exhibition stand",
      summary: "A two-bay exhibition stand for Cat Idea's veterinary diets and pet supplements: purple columns and frame, black fascia headers with the logo and stand number, printed back-wall graphics for its product lines, and branded counters at the front.",
      scope: ["Purple columns and frame", "Fascia headers with logo and stand number", "Printed back-wall graphics", "Branded counters"],
      alt: "Cat Idea exhibition stand D09 with purple columns, black logo headers, product graphics on the back walls and branded counters",
    },
    ar: {
      title: "جناح كات آيديا في المعرض",
      summary: "جناح معرض من قسمين لكات آيديا للأغذية البيطرية ومكملات الحيوانات الأليفة: أعمدة وإطار باللون البنفسجي، ولوحات علوية سوداء تحمل الشعار ورقم الجناح، وجرافيك مطبوع على الجدران الخلفية لخطوط منتجاتها، وكاونترات بهوية العلامة في الواجهة.",
      scope: ["أعمدة وإطار باللون البنفسجي", "لوحات علوية بالشعار ورقم الجناح", "جرافيك مطبوع للجدران الخلفية", "كاونترات بهوية العلامة"],
      alt: "جناح كات آيديا رقم D09 بأعمدة بنفسجية ولوحات علوية سوداء بالشعار وصور المنتجات على الجدران الخلفية وكاونترات بهوية العلامة",
    },
  },
  {
    slug: "namq-cafe-tabuk",
    // A 3D design visual, not a photo of the finished front; the copy says so.
    media: { kind: "photo", src: "/images/projects/namq-cafe-tabuk.jpg", width: 1010, height: 560 },
    links: ["/riyadh/advertising-signage-printing", "/products/3d-led-letter-signage", "/industries/restaurants-cafes"],
    en: {
      title: "Namq Coffee & Roastery signage and decoration",
      location: "Tabuk, Saudi Arabia",
      summary: "Signage and decoration for the front of Namq Coffee & Roastery in Tabuk: an illuminated acrylic sign, large Styrofoam pieces (a hot-air balloon carried by a turtle, clouds, butterflies and stacked coffee cups), outdoor lighting and the design of the café front and outdoor seating area. Shown in our 3D design visual.",
      scope: ["Illuminated acrylic signage", "Styrofoam balloon, turtle, clouds, butterflies and coffee cups", "Outdoor lighting", "Café front and outdoor area design"],
      alt: "3D design visual of the Namq Coffee & Roastery front in Tabuk, with a Styrofoam hot-air balloon and turtle, clouds, butterflies, giant coffee cups and an illuminated sign above outdoor seating",
    },
    ar: {
      title: "لوحات وديكور نمق قهوة ومحمصة",
      location: "تبوك، السعودية",
      summary: "لوحات وديكور لواجهة نمق قهوة ومحمصة في تبوك: لوحة أكريليك مضيئة، ومجسمات كبيرة من الفلين (منطاد تحمله سلحفاة وغيوم وفراشات وأكواب قهوة متراصّة)، وإضاءة خارجية، وتصميم الواجهة والجلسات الخارجية. الصورة من تصميمنا ثلاثي الأبعاد.",
      scope: ["لوحة أكريليك مضيئة", "مجسمات فلين: منطاد وسلحفاة وغيوم وفراشات وأكواب قهوة", "إضاءة خارجية", "تصميم الواجهة والجلسات الخارجية"],
      alt: "تصميم ثلاثي الأبعاد لواجهة نمق قهوة ومحمصة في تبوك، مع مجسمات فلين لمنطاد وسلحفاة وغيوم وفراشات وأكواب قهوة كبيرة ولوحة مضيئة فوق الجلسات الخارجية",
    },
  },
  {
    slug: "joint-clinic-van-branding",
    media: {
      kind: "video",
      src: "/videos/joint-clinic-van-branding.mp4",
      poster: "/images/projects/joint-clinic-van-branding.jpg",
      width: 720,
      height: 1280,
      uploaded: "2026-11-12",
      durationSeconds: 53,
    },
    links: ["/products/vehicle-wrapping-fleet-branding", "/riyadh/advertising-signage-printing", "/riyadh/printing-press", "/industries/hospitals-clinics"],
    en: {
      title: "Joint Clinic van branding",
      summary: "Vehicle branding for Joint Clinic on a Hyundai Staria van: a rear-window graphic with the logo, QR code, phone number and social accounts, and vinyl graphics on both sides with the logo, the clinic's services, its phone number and flowing line artwork, applied by our team.",
      scope: ["Rear-window graphic with logo and QR code", "Side vinyl graphics with logo and phone number", "Line artwork across the body", "Application on the vehicle"],
    },
    ar: {
      title: "هوية سيارة جوينت كلينك",
      summary: "هوية مركبة لجوينت كلينك على فان هيونداي ستاريا: ملصق للزجاج الخلفي بالشعار ورمز QR ورقم الهاتف وحسابات التواصل، وملصقات فينيل على الجانبين بالشعار وخدمات العيادة ورقم الهاتف وخطوط انسيابية، ركّبها فريقنا.",
      scope: ["ملصق الزجاج الخلفي بالشعار ورمز QR", "ملصقات فينيل جانبية بالشعار ورقم الهاتف", "خطوط انسيابية على هيكل السيارة", "التركيب على المركبة"],
    },
  },
]

/** Projects to show on a service or product page, given its path after /{lang}; closest match first. */
export function projectsFor(path: string) {
  const rank = (p: Project) => p.links?.indexOf(path) ?? -1
  return projects.filter((p) => rank(p) >= 0).sort((a, b) => rank(a) - rank(b))
}

/** Very wide photos are shown at their own shape, not cropped to the usual frame. */
export const isPanoramic = (m: ProjectMedia) => m.width / m.height >= 2.4
