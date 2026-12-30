// The full story of a finished job, at /{lang}/projects/{slug}. The slug must be one in content/projects.ts,
// which holds the title, summary, video or photo, and scope. Only write what the owner confirmed or the footage shows:
// no guessed sizes, quantities, times or client names.

type CaseCopy = {
  /** Browser and Google title, and Google description. */
  title: string
  description: string
  h1: string
  brief: { title: string; text: string[] }
  stepsTitle: string
  /** One per picture in `images`, in the same order. */
  steps: { title: string; text: string; alt: string }[]
  result: { title: string; text: string[] }
  order: { title: string; text: string; points: string[] }
  /** Link text on the project's card. */
  link: string
}

export type CaseStudy = {
  slug: string
  images: { src: string; width: number; height: number }[]
  /** The pictures show parts of the finished job, not steps in order, so they are not numbered. */
  details?: boolean
  en: CaseCopy
  ar: CaseCopy
}

const image = (name: string) => ({ src: `/images/projects/acrylic-x-trophies-${name}.jpg`, width: 720, height: 405 })

const isuzu = (name: string) => ({ src: `/images/projects/isuzu-3d-letter-signs-${name}.jpg`, width: 533, height: 300 })

export const caseStudies: CaseStudy[] = [
  {
    slug: "acrylic-x-trophies",
    images: [image("laser-cutting"), image("printing"), image("finished")],
    en: {
      title: "How We Made Custom Acrylic Trophies | All Star Productions",
      description: "See how we made red acrylic X trophies for event speakers: laser cut, printed and mounted on black bases with each speaker's name. Order your own shape.",
      h1: "How we made acrylic X trophies for event speakers",
      brief: {
        title: "The job",
        text: ["An event needed a trophy for each of its speakers. Every trophy had to be the same red X, and every base had to carry a different name."],
      },
      stepsTitle: "How we made them, step by step",
      steps: [
        {
          title: "Cutting the X from acrylic sheet",
          text: "We cut each X on our laser cutter from thick, clear cast acrylic. The protective paper stays on the sheet while it is cut, which helps protect the surface from marks.",
          alt: "Laser cutter working on a sheet of cast acrylic covered with protective paper",
        },
        {
          title: "Printing the red",
          text: "The pieces were laid out in rows on our flatbed printer and printed together. A clear border was left around the red, so the edge of the acrylic still shows.",
          alt: "Rows of acrylic X shapes printed in red on a flatbed printer",
        },
        {
          title: "Base and name plate",
          text: "Each X was mounted on a glossy black base. A silver plate on the front carries the event name and one speaker's name.",
          alt: "Finished red acrylic X trophies standing in rows on black bases",
        },
      ],
      result: {
        title: "The result",
        text: ["A matching set of trophies: the same shape, colour and base for everyone, with a personal name on each one."],
      },
      order: {
        title: "Want trophies in your own shape?",
        text: "The X can be your logo, a letter, a number or another shape. To prepare a quote, we need:",
        points: ["Your logo or a drawing of the shape", "The quantity and the size you want", "The list of names, in Arabic or English", "The date of your event"],
      },
      link: "Read how we made them",
    },
    ar: {
      title: "كيف صنعنا دروع أكريليك حسب الطلب | أول ستار للإنتاج",
      description: "شاهد كيف صنعنا دروع أكريليك حمراء بشكل X لمتحدثي فعالية: قص بالليزر وطباعة وتثبيت على قواعد سوداء باسم كل متحدث. اطلب دروعك بالشكل الذي تريده.",
      h1: "كيف صنعنا دروع أكريليك بشكل X لمتحدثي فعالية",
      brief: {
        title: "المطلوب",
        text: ["احتاجت إحدى الفعاليات إلى درع لكل متحدث. كان المطلوب أن تكون كل الدروع بشكل X الأحمر نفسه، وأن تحمل كل قاعدة اسماً مختلفاً."],
      },
      stepsTitle: "خطوات التصنيع",
      steps: [
        {
          title: "قص حرف X من لوح الأكريليك",
          text: "قصصنا كل قطعة على ماكينة الليزر من أكريليك شفاف سميك. يبقى الورق الواقي على اللوح أثناء القص، فيساعد على حماية السطح من العلامات.",
          alt: "ماكينة ليزر تعمل على لوح أكريليك مغطى بورق واقٍ",
        },
        {
          title: "طباعة اللون الأحمر",
          text: "رتّبنا القطع في صفوف على الطابعة المسطحة وطبعناها معاً. تركنا إطاراً شفافاً حول اللون الأحمر لتبقى حافة الأكريليك ظاهرة.",
          alt: "صفوف من قطع الأكريليك بشكل X مطبوعة بالأحمر على طابعة مسطحة",
        },
        {
          title: "القاعدة ولوحة الاسم",
          text: "ثبّتنا كل قطعة على قاعدة سوداء لامعة، وعلى واجهتها لوحة فضية تحمل اسم الفعالية واسم أحد المتحدثين.",
          alt: "دروع أكريليك حمراء بشكل X جاهزة ومصفوفة على قواعد سوداء",
        },
      ],
      result: {
        title: "النتيجة",
        text: ["مجموعة دروع متناسقة: الشكل واللون والقاعدة نفسها للجميع، واسم خاص على كل درع."],
      },
      order: {
        title: "تريد دروعاً بشكل خاص بك؟",
        text: "يمكن أن يكون الشكل شعارك أو حرفاً أو رقماً أو أي شكل آخر. لتجهيز عرض السعر نحتاج إلى:",
        points: ["الشعار أو رسم للشكل", "الكمية والمقاس المطلوب", "قائمة الأسماء بالعربية أو الإنجليزية", "تاريخ الفعالية"],
      },
      link: "اقرأ كيف صنعناها",
    },
  },
  {
    slug: "isuzu-3d-letter-signs",
    images: [isuzu("letters"), isuzu("arabic"), isuzu("panel")],
    details: true,
    en: {
      title: "ISUZU 3D Letter Signs, English & Arabic | All Star Productions",
      description: "See the red ISUZU 3D letter signs we made in English and Arabic on white panels, wired for lighting, and what to send us for a quote on your own sign.",
      h1: "3D letter signs for ISUZU in English and Arabic",
      brief: {
        title: "The job",
        text: ["ISUZU signs with the name in raised red letters. One panel carries the name in English and Arabic side by side. Another carries larger English letters."],
      },
      stepsTitle: "A closer look at the signs",
      steps: [
        {
          title: "Raised red letters",
          text: "The letters have red faces and deep red sides. The depth makes the name stand out from the panel, even when you see it from an angle.",
          alt: "Close view of large red 3D letters with deep sides on a white panel",
        },
        {
          title: "English and Arabic together",
          text: "The two names share one panel, in the same red and the same raised style, so they read as one sign.",
          alt: "The ISUZU name in raised red Arabic letters on a white panel",
        },
        {
          title: "White panels, wired for lighting",
          text: "The letters are fixed to white backing panels, and the signs were wired for lighting in our workshop before they went out.",
          alt: "End of a white backing panel with raised red ISUZU letters",
        },
      ],
      result: {
        title: "Ready for installation",
        text: ["The photo shows the finished signs loaded on the truck, ready to go out for installation."],
      },
      order: {
        title: "Planning a 3D letter sign?",
        text: "Your sign can be in Arabic, English or both, with or without lighting. To prepare a quote, we need:",
        points: ["Your logo or the text for the sign", "A photo of the wall or shop front", "The width and height of the space", "With or without lighting", "The location"],
      },
      link: "See the signs in detail",
    },
    ar: {
      title: "لوحات ISUZU بحروف بارزة بالعربية والإنجليزية | أول ستار للإنتاج",
      description: "شاهد لوحات ISUZU بحروف بارزة حمراء بالعربية والإنجليزية على ألواح بيضاء مجهّزة بتمديدات الإضاءة، وما نحتاجه منك لتجهيز عرض سعر للوحتك.",
      h1: "لوحات بحروف بارزة لـ ISUZU بالعربية والإنجليزية",
      brief: {
        title: "المطلوب",
        text: ["لوحات تحمل اسم ISUZU بحروف حمراء بارزة. لوح يجمع الاسم بالإنجليزية والعربية جنباً إلى جنب، ولوح آخر بحروف إنجليزية أكبر."],
      },
      stepsTitle: "نظرة أقرب على اللوحات",
      steps: [
        {
          title: "حروف حمراء بارزة",
          text: "للحروف واجهات حمراء وجوانب حمراء عميقة. هذا العمق يبرز الاسم عن اللوح، حتى عند النظر إليه من زاوية جانبية.",
          alt: "صورة قريبة لحروف حمراء كبيرة بارزة بجوانب عميقة على لوح أبيض",
        },
        {
          title: "العربية والإنجليزية معاً",
          text: "الاسمان على لوح واحد، باللون الأحمر نفسه والأسلوب البارز نفسه، فيظهران كلوحة واحدة.",
          alt: "اسم ISUZU بحروف عربية حمراء بارزة على لوح أبيض",
        },
        {
          title: "ألواح بيضاء مجهّزة للإضاءة",
          text: "الحروف مثبّتة على ألواح خلفية بيضاء، وجهّزنا تمديدات الإضاءة في ورشتنا قبل خروج اللوحات.",
          alt: "طرف لوح خلفي أبيض عليه حروف ISUZU حمراء بارزة",
        },
      ],
      result: {
        title: "جاهزة للتركيب",
        text: ["تظهر في الصورة اللوحات بعد انتهائها، محمّلة على الشاحنة وجاهزة للتركيب."],
      },
      order: {
        title: "تخطط للوحة بحروف بارزة؟",
        text: "يمكن أن تكون لوحتك بالعربية أو الإنجليزية أو بهما معاً، مع إضاءة أو بدونها. لتجهيز عرض السعر نحتاج إلى:",
        points: ["الشعار أو نص اللوحة", "صورة للجدار أو واجهة المحل", "عرض المساحة وارتفاعها", "مع إضاءة أو بدونها", "الموقع"],
      },
      link: "شاهد اللوحات عن قرب",
    },
  },
]

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)

/** Where a project is shown, after /{lang}: its own page if it has one, otherwise its card. */
export const projectPath = (slug: string) => (getCaseStudy(slug) ? `/projects/${slug}` : `/projects#${slug}`)
