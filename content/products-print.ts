import type { Product } from "./products"

// Everyday print jobs that used to be a mention on other pages (added 2026-12-25; the owner confirmed
// All Star makes them). Same rules as products.ts. No photos yet: add one when a real job is photographed.

export const printProducts: Product[] = [
  {
    slug: "flyers-brochures-printing",
    cat: "print",
    related: ["booklet-catalogue-printing", "business-cards-stationery-printing", "restaurant-menu-printing"],
    en: {
      name: "Flyers, brochures & leaflets",
      card: "Flyers, folded brochures, leaflets, postcards and door hangers in small or large quantities.",
      title: "Flyer & Brochure Printing in Riyadh, Saudi Arabia",
      description: "Flyer & brochure printing in Riyadh: flyers, folded brochures, leaflets, postcards and door hangers, designed, printed and delivered in Saudi Arabia.",
      h1: "Flyer and brochure printing in Riyadh",
      intro: "A flyer has a few seconds to say one thing; a brochure has room to explain. We print both, along with leaflets, postcards and door hangers, in Arabic, English or both, for shops, offices, exhibitions and campaigns in Riyadh and across Saudi Arabia.",
      features: ["Flyers in A4, A5, A6 and slim DL, or your own size", "Brochures with a half fold, tri-fold, Z-fold or gate fold", "Postcards and door hangers cut to shape", "Matte or gloss finish, with digital printing for short runs and offset for volume"],
      uses: ["Shop openings and seasonal offers", "Exhibition and sales handouts", "Service lists for clinics, gyms and salons", "Door-to-door and hotel room notices"],
    },
    ar: {
      name: "فلايرات وبروشورات ومطويات",
      card: "فلايرات وبروشورات مطوية ومنشورات وبطاقات بريدية وتعليقات أبواب بكميات صغيرة أو كبيرة.",
      title: "طباعة فلايرات وبروشورات ومطويات في الرياض",
      description: "طباعة فلايرات وبروشورات في الرياض: فلايرات بورقة واحدة وبروشورات مطوية ومنشورات وبطاقات بريدية وتعليقات أبواب، مع التصميم والطباعة والتوصيل في السعودية.",
      h1: "طباعة الفلايرات والبروشورات في الرياض",
      intro: "أمام الفلاير ثوانٍ قليلة ليوصل فكرة واحدة، أما البروشور ففيه متسع للشرح. نطبع الاثنين، ومعهما المنشورات والبطاقات البريدية وتعليقات الأبواب، بالعربية أو الإنجليزية أو باللغتين، للمحلات والمكاتب والمعارض والحملات في الرياض وأنحاء السعودية.",
      features: ["فلايرات بمقاس A4 وA5 وA6 وDL الطولي، أو بالمقاس الذي تريده", "بروشورات بطية واحدة أو ثلاثية أو على شكل Z أو بوابة", "بطاقات بريدية وتعليقات أبواب مقصوصة حسب الشكل", "تشطيب مطفي أو لامع، ديجيتال للكميات الصغيرة وأوفست للكبيرة"],
      uses: ["افتتاح المحلات والعروض الموسمية", "مطبوعات المعارض والمبيعات", "قوائم خدمات العيادات والأندية والصالونات", "التوزيع على المنازل وإشعارات غرف الفنادق"],
    },
  },
  {
    slug: "restaurant-menu-printing",
    cat: "print",
    related: ["nfc-qr-menu-cards", "cups-food-packaging", "poster-stands-posters"],
    en: {
      name: "Printed restaurant menus",
      card: "Table menus, booklet menus, takeaway menus and waterproof menus for restaurants and cafés.",
      title: "Restaurant Menu Printing in Riyadh | Café Menus",
      description: "Restaurant menu printing in Riyadh: table, booklet, takeaway and waterproof menus and table tent cards in Arabic and English for cafés and restaurants.",
      h1: "Restaurant and café menu printing in Riyadh",
      intro: "A menu is handled at every table, every day, so it has to read well and survive spills. We design and print table menus, booklet menus, takeaway menus and table tent cards in Arabic and English for restaurants, cafés and hotels in Riyadh and across Saudi Arabia.",
      features: ["Single-sheet, folded and booklet menus", "Waterproof and laminated menus that wipe clean", "Takeaway menus and table tent cards", "Arabic and English layouts in your brand colours"],
      uses: ["Restaurants and cafés", "Hotel room service", "Delivery and takeaway orders", "Ramadan iftar and suhoor menus"],
    },
    ar: {
      name: "منيو مطاعم مطبوع",
      card: "منيو طاولات ومنيو كتيّب ومنيو طلبات خارجية ومنيو مقاوم للماء للمطاعم والكافيهات.",
      title: "طباعة منيو مطاعم وكافيهات في الرياض",
      description: "طباعة منيو مطاعم وكافيهات في الرياض: منيو طاولات وكتيّبات ومنيو طلبات خارجية وبطاقات طاولة ومنيو مقاوم للماء بالعربية والإنجليزية في أنحاء السعودية.",
      h1: "طباعة منيو المطاعم والكافيهات في الرياض",
      intro: "المنيو يمرّ على كل طاولة كل يوم، لذلك يجب أن يكون واضح القراءة ويتحمّل الانسكابات. نصمم ونطبع منيو الطاولات والكتيّبات والطلبات الخارجية وبطاقات الطاولة بالعربية والإنجليزية للمطاعم والكافيهات والفنادق في الرياض وأنحاء السعودية.",
      features: ["منيو بورقة واحدة أو مطوي أو كتيّب", "منيو مقاوم للماء أو مغلّف بالسلوفان وسهل المسح", "منيو للطلبات الخارجية وبطاقات طاولة", "تصميم عربي وإنجليزي بألوان علامتك"],
      uses: ["المطاعم والكافيهات", "خدمة الغرف في الفنادق", "طلبات التوصيل والسفري", "قوائم الإفطار والسحور في رمضان"],
    },
  },
  {
    slug: "notebooks-notepads-folders",
    cat: "print",
    related: ["business-cards-stationery-printing", "delegate-press-kits", "corporate-gifts"],
    en: {
      name: "Notebooks, notepads & folders",
      card: "Branded notebooks, tear-off notepads and presentation folders for offices, training and events.",
      title: "Notebook, Notepad & Folder Printing in Riyadh, KSA",
      description: "Notebook, notepad & folder printing in Riyadh: branded notebooks, tear-off notepads and pocket folders for offices and conferences in Saudi Arabia.",
      h1: "Custom notebooks, notepads and presentation folders",
      intro: "These are the pieces people keep on the desk after the meeting ends. We print notebooks, tear-off notepads and pocket folders with your logo and colours, as single items or as a matching set, for companies, schools and events in Riyadh and across Saudi Arabia.",
      features: ["Notebooks with wire-O, stapled or hardcover binding", "Tear-off notepads with your logo on every sheet", "Presentation folders with pockets and business card slots", "Lined, plain or dotted pages, with foil, embossing or spot UV on the cover"],
      uses: ["Offices and meeting rooms", "Training courses and schools", "Conference and exhibition packs", "Quotations, contracts and company profiles"],
    },
    ar: {
      name: "دفاتر ملاحظات ونوت بوك وفولدرات",
      card: "نوت بوك ودفاتر ملاحظات بأوراق تُنزع وفولدرات تقديم بشعارك للمكاتب والتدريب والفعاليات.",
      title: "طباعة نوت بوك ودفاتر ملاحظات وفولدرات في الرياض",
      description: "طباعة نوت بوك ودفاتر ملاحظات وفولدرات في الرياض: دفاتر بشعارك وأوراق تُنزع وفولدرات بجيوب للمكاتب والدورات التدريبية والمؤتمرات في أنحاء السعودية.",
      h1: "دفاتر ونوت بوك وفولدرات تقديم بشعارك",
      intro: "هذه هي القطع التي تبقى على المكتب بعد انتهاء الاجتماع. نطبع النوت بوك ودفاتر الملاحظات بأوراق تُنزع والفولدرات ذات الجيوب بشعارك وألوانك، قطعاً منفردة أو طقماً متناسقاً، للشركات والمدارس والفعاليات في الرياض وأنحاء السعودية.",
      features: ["نوت بوك بتجليد سلك أو تدبيس أو غلاف مقوّى", "دفاتر ملاحظات بأوراق تُنزع وشعارك على كل ورقة", "فولدرات تقديم بجيوب ومكان للكرت الشخصي", "صفحات مسطّرة أو سادة أو منقّطة، مع بصمة ذهبية أو بارز أو يو في موضعي على الغلاف"],
      uses: ["المكاتب وغرف الاجتماعات", "الدورات التدريبية والمدارس", "حقائب المؤتمرات والمعارض", "عروض الأسعار والعقود وبروفايل الشركة"],
    },
  },
]
