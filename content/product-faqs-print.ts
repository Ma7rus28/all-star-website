import type { ProductExtra } from "@/content/product-faqs"
import type { Locale } from "@/lib/i18n"

// Extra text and FAQs for products-print.ts. Same rules: factual, no prices, no turnaround promises.

export const printExtras: Record<string, Record<Locale, ProductExtra>> = {
  "flyers-brochures-printing": {
    en: {
      more: [
        "Choose by how much you need to say. One offer or one event fits a flyer. A list of services, a map or a price table needs a folded brochure, where each panel carries one subject. If the text runs past six or eight panels, a stapled booklet is easier to read.",
        "Think about where it will be handed out, too. Slim DL sheets fit counter holders and envelopes, A5 suits street and mall distribution, and a door hanger stays in place without tape. We arrange the folds so the Arabic side opens from the right and the English side from the left.",
      ],
      faq: [
        { q: "Do you print flyers and brochures in Riyadh?", a: "Yes. We design and print flyers, brochures, leaflets, postcards and door hangers in Riyadh and deliver across Saudi Arabia." },
        { q: "What is the difference between a flyer and a brochure?", a: "A flyer is a single flat sheet, printed on one or both sides. A brochure is folded into panels, so it holds more information and is easier to keep." },
        { q: "Can I order a small quantity?", a: "Yes. Digital printing suits small quantities and offset suits large ones. Tell us the quantity and we recommend the right method in the quote." },
        { q: "Can you design it in Arabic and English?", a: "Yes. Send us the text, logo and pictures and our designers prepare the layout in one or both languages. We print after you approve the design." },
      ],
    },
    ar: {
      more: [
        "اختر بحسب حجم المحتوى. عرض واحد أو فعالية واحدة يكفيها فلاير. أما قائمة الخدمات أو الخريطة أو جدول الأسعار فتحتاج بروشوراً مطوياً يحمل كل وجه فيه موضوعاً واحداً. وإذا زاد النص على ستة أو ثمانية أوجه فالكتيّب المدبّس أسهل في القراءة.",
        "فكّر أيضاً في مكان التوزيع. مقاس DL الطولي يناسب حوامل الكاونتر والظروف، وA5 يناسب التوزيع في الشوارع والمولات، وتعليقة الباب تثبت دون لاصق. ونرتّب الطيّات بحيث يُفتح الوجه العربي من اليمين والإنجليزي من اليسار.",
      ],
      faq: [
        { q: "هل تطبعون الفلايرات والبروشورات في الرياض؟", a: "نعم. نصمم ونطبع الفلايرات والبروشورات والمنشورات والبطاقات البريدية وتعليقات الأبواب في الرياض ونوصلها إلى أنحاء السعودية." },
        { q: "ما الفرق بين الفلاير والبروشور؟", a: "الفلاير ورقة واحدة غير مطوية تُطبع على وجه أو وجهين. والبروشور ورقة مطوية إلى أوجه، فيتسع لمعلومات أكثر ويسهل الاحتفاظ به." },
        { q: "هل يمكن طلب كمية صغيرة؟", a: "نعم. الطباعة الديجيتال تناسب الكميات الصغيرة والأوفست يناسب الكبيرة. أخبرنا بالكمية ونقترح الطريقة المناسبة في عرض السعر." },
        { q: "هل تصممونه بالعربية والإنجليزية؟", a: "نعم. أرسل النص والشعار والصور ويجهّز مصممونا التصميم بلغة واحدة أو باللغتين، ولا نطبع إلا بعد اعتمادك." },
      ],
    },
  },
  "restaurant-menu-printing": {
    en: {
      more: [
        "Start with how often the menu changes. If prices or dishes change with the season, a single laminated sheet or a table tent card is simple to replace. A fixed menu can go into a booklet with a heavier cover. Many cafés use both: a lasting main menu and a small card for new items.",
        "Printed menus and QR menus work well together. The printed one is ready for every guest, and the QR card links to a digital version you can update at any time. We make both in the same design.",
      ],
      faq: [
        { q: "Do you print restaurant menus in Riyadh?", a: "Yes. We design and print menus for restaurants, cafés and hotels in Riyadh and deliver across Saudi Arabia." },
        { q: "Can the menu be waterproof?", a: "Yes. We print menus on waterproof material or laminate them, so spills wipe off. Tell us whether they will be used indoors, outdoors or by a pool." },
        { q: "Can you print the menu in Arabic and English?", a: "Yes. We can set both languages side by side, or give each language its own side or its own menu." },
        { q: "What if my prices change?", a: "Keep changing items on a separate card or sheet so you only print that part again. A QR menu card is another option, because its digital menu can be updated without printing." },
      ],
    },
    ar: {
      more: [
        "ابدأ بعدد مرات تغيير المنيو. إذا كانت الأسعار أو الأطباق تتغير مع المواسم فورقة واحدة مغلّفة أو بطاقة طاولة أسهل في الاستبدال. أما المنيو الثابت فيناسبه كتيّب بغلاف أسمك. وكثير من الكافيهات يستخدم الاثنين: منيو رئيسي يدوم وبطاقة صغيرة للأصناف الجديدة.",
        "المنيو المطبوع ومنيو QR يكمّل أحدهما الآخر. المطبوع جاهز لكل ضيف، وبطاقة QR تفتح نسخة رقمية يمكنك تحديثها في أي وقت. وننفّذ الاثنين بالتصميم نفسه.",
      ],
      faq: [
        { q: "هل تطبعون منيو المطاعم في الرياض؟", a: "نعم. نصمم ونطبع المنيو للمطاعم والكافيهات والفنادق في الرياض ونوصله إلى أنحاء السعودية." },
        { q: "هل يمكن أن يكون المنيو مقاوماً للماء؟", a: "نعم. نطبعه على خامة مقاومة للماء أو نغلّفه بالسلوفان ليسهل مسح الانسكابات. أخبرنا إن كان للاستخدام الداخلي أو الخارجي أو بجانب المسبح." },
        { q: "هل تطبعون المنيو بالعربية والإنجليزية؟", a: "نعم. يمكن وضع اللغتين جنباً إلى جنب، أو تخصيص وجه أو منيو مستقل لكل لغة." },
        { q: "ماذا لو تغيّرت الأسعار؟", a: "ضع الأصناف المتغيرة في بطاقة أو ورقة منفصلة لتعيد طباعة هذا الجزء فقط. وبطاقة منيو QR خيار آخر لأن المنيو الرقمي يُحدَّث دون طباعة." },
      ],
    },
  },
  "notebooks-notepads-folders": {
    en: {
      more: [
        "Each piece has its own job. A notebook is a gift people carry, so the cover and the binding matter most. A notepad is used up on the desk, so your logo and contact details belong on every sheet. A folder holds the quotation or company profile you hand over, with a slot for your business card.",
        "Ordered together, they can share one design. For training days and conferences we can pack the notebook, folder and pen as a set for each guest.",
      ],
      faq: [
        { q: "Can I order custom notebooks with our logo on the cover?", a: "Yes. We print your logo and colours on the cover, and can print the inside pages too. Tell us the size, the number of pages and the quantity." },
        { q: "Can you print notebooks with our logo in Riyadh?", a: "Yes. We print notebooks, notepads and folders with your logo in Riyadh and deliver across Saudi Arabia. The logo can be printed, foiled or embossed on the cover." },
        { q: "Can the inside pages be customised?", a: "Yes. Choose lined, plain or dotted pages, and add your logo, a header or information pages about your company." },
        { q: "Do you make folders with pockets?", a: "Yes. We print presentation folders with one or two pockets and a slot for a business card." },
        { q: "Can you pack them as sets?", a: "Yes. Tell us what goes into each set and how many you need, and we include the packing in your quote." },
      ],
    },
    ar: {
      more: [
        "لكل قطعة دورها. النوت بوك هدية يحملها الناس معهم، فالأهم فيه الغلاف والتجليد. ودفتر الملاحظات يُستهلك على المكتب، فمكان شعارك وبيانات التواصل على كل ورقة. والفولدر يحمل عرض السعر أو بروفايل الشركة الذي تسلّمه، ومعه مكان لكرتك الشخصي.",
        "وعند طلبها معاً يمكن أن يجمعها تصميم واحد. وللدورات التدريبية والمؤتمرات يمكننا تعبئة النوت بوك والفولدر والقلم طقماً واحداً لكل ضيف.",
      ],
      faq: [
        { q: "هل تطبعون نوت بوك بشعارنا في الرياض؟", a: "نعم. نطبع النوت بوك ودفاتر الملاحظات والفولدرات بشعارك في الرياض ونوصلها إلى أنحاء السعودية. ويمكن طباعة الشعار على الغلاف أو تنفيذه بالبصمة أو البارز." },
        { q: "هل يمكن تخصيص الصفحات الداخلية؟", a: "نعم. اختر صفحات مسطّرة أو سادة أو منقّطة، وأضف شعارك أو ترويسة أو صفحات تعريفية عن شركتك." },
        { q: "هل تصنعون فولدرات بجيوب؟", a: "نعم. نطبع فولدرات تقديم بجيب أو جيبين مع مكان للكرت الشخصي." },
        { q: "هل يمكنكم تعبئتها كأطقم؟", a: "نعم. أخبرنا بمحتوى كل طقم والعدد المطلوب، ونضيف التعبئة إلى عرض السعر." },
      ],
    },
  },
}
