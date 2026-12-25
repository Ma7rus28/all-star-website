import type { Locale } from "@/lib/i18n"
import type { SearchEntry } from "@/lib/search"
import { fold, rankProducts, words } from "@/lib/suggest"

// All Star Intelligence: reads a customer's message and picks the reply. It runs in the visitor's browser,
// with no AI service: replies are the website's own answers (lib/answers.ts) and the fixed lines in
// content/en.ts and ar.ts, so it cannot make up a price, a date or a promise.

export type TopicId = "price" | "time" | "sameDay" | "discount" | "outside" | "pay" | "sample" | "wrong" | "reorder" | "cancel" | "reviews" | "privacy"
export type Answer = { q: string; a: string; about?: string; href?: string }
export type AnswerBook = { topics: Record<TopicId, string>; answers: Answer[] }

/** What a message says about a job. Dates are YYYY-MM-DD. */
export type Job = { qty?: string; size?: string; date?: string; city?: string; urgent?: boolean }

export type Lines = Record<
  "hello" | "thanks" | "bot" | "person" | "where" | "hours" | "contact" | "services" | "design" | "understood" | "understoodPick" | "priceFor" | "fixedPrice" | "weMake" | "closest" | "unknown",
  string
>

export type Reply = {
  text: string
  products?: SearchEntry[]
  link?: { href: string; label: string }
  /** Offers to go on with a quote; `product` is left out when the visitor still has to choose one. */
  quote?: { product?: SearchEntry; job: Job }
  /** Offers WhatsApp with the visitor's message in it. */
  person?: boolean
  /** Questions to ask next. */
  next: string[]
  /** The product the conversation is now about. */
  about?: SearchEntry
  kind: string
}

const latin = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/٬/g, ",").replace(/٫/g, ".")

const MONTHS: [RegExp, number][] = [
  [/jan(?:uary)?|يناير/, 1], [/feb(?:ruary)?|فبراير/, 2], [/mar(?:ch)?|مارس/, 3], [/apr(?:il)?|[أا]بريل/, 4], [/may|مايو/, 5], [/june?|يونيو/, 6],
  [/july?|يوليو/, 7], [/aug(?:ust)?|[أا]غسطس/, 8], [/sep(?:t(?:ember)?)?|سبتمبر/, 9], [/oct(?:ober)?|[أا]كتوبر/, 10], [/nov(?:ember)?|نوفمبر/, 11], [/dec(?:ember)?|ديسمبر/, 12],
]
const MONTH = MONTHS.map(([re]) => re.source).join("|")

const CITIES: [string, string, RegExp][] = [
  ["Riyadh", "الرياض", /riyadh|الرياض/], ["Jeddah", "جدة", /jedd?ah|جده/], ["Makkah", "مكة المكرمة", /ma?kkah|mecca|مكه/], ["Madinah", "المدينة المنورة", /madinah?|medina|المدينه المنوره/],
  ["Dammam", "الدمام", /dammam|الدمام/], ["Khobar", "الخبر", /khobar|الخبر/], ["Jubail", "الجبيل", /jubail|الجبيل/], ["Taif", "الطائف", /taif|الطايف/], ["Tabuk", "تبوك", /tabuk|تبوك/],
  ["Abha", "أبها", /abha|ابها/], ["Al Ahsa", "الأحساء", /ahsa|hofuf|الاحساء|الهفوف/], ["Buraydah", "بريدة", /buraid?ah|buraydah|qassim|بريده|القصيم/], ["Hail", "حائل", /\bhail\b|حايل/],
  ["Jazan", "جازان", /ja?zan|جازان/], ["Najran", "نجران", /najran|نجران/], ["Yanbu", "ينبع", /yanbu|ينبع/], ["AlUla", "العلا", /al ?ula|العلا/],
]

const iso = (y: number, m: number, d: number) => {
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date.toISOString().slice(0, 10) : undefined
}

/** Finds quantity, size, date and city in a message, and returns the words left over. */
export function readJob(message: string, lang: Locale, today: string): { job: Job; rest: string } {
  const job: Job = {}
  let s = ` ${latin(message)} `
  const take = (re: RegExp, keep: (m: RegExpMatchArray) => boolean | void) => {
    const m = s.match(re)
    if (m && keep(m) !== false) s = s.replace(m[0], " ")
  }
  const year = Number(today.slice(0, 4))
  const setDate = (y: string | undefined, m: number, d: number) => {
    let date = iso(y ? Number(y.length === 2 ? `20${y}` : y) : year, m, d)
    if (date && !y && date < today) date = iso(year + 1, m, d)
    if (!date) return false
    job.date = date
  }

  take(/(\d{4})-(\d{1,2})-(\d{1,2})/, (m) => setDate(m[1], +m[2], +m[3]))
  if (!job.date) take(new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s+)?(${MONTH})(?![a-z\\u0600-\\u06ff])\\.?,?(?:\\s*(20\\d{2}))?`, "i"), (m) => setDate(m[3], MONTHS.find(([re]) => new RegExp(`^(?:${re.source})$`, "i").test(m[2]))![1], +m[1]))
  if (!job.date) take(new RegExp(`(?<![a-z])(${MONTH})\\s+(\\d{1,2})(?:st|nd|rd|th)?(?!\\d)(?:,?\\s*(20\\d{2}))?`, "i"), (m) => setDate(m[3], MONTHS.find(([re]) => new RegExp(`^(?:${re.source})$`, "i").test(m[1]))![1], +m[2]))
  if (!job.date) take(/(?<!\d)(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?!\d)/, (m) => setDate(m[3], +m[2], +m[1]))

  const unit = "(?:cm|mm|m|meters?|metres?|inch(?:es)?|سم|ملم|مم|متر|م)(?![a-z\\u0600-\\u06ff])"
  take(new RegExp(`\\d+(?:\\.\\d+)?\\s*(?:${unit})?\\s*(?:[x×*]|by|في)\\s*\\d+(?:\\.\\d+)?(?:\\s*[x×*]\\s*\\d+(?:\\.\\d+)?)?\\s*(?:${unit})?`, "i"), (m) => void (job.size = m[0].trim().replace(/\s*(?:[x×*]|by|في)\s*/gi, " × ")))
  if (!job.size) take(/(?<![a-z\d])(a[0-7]|dl)(?![a-z\d])/i, (m) => void (job.size = m[1].toUpperCase()))
  if (!job.size) take(new RegExp(`(?<![\\d.])\\d+(?:\\.\\d+)?\\s*${unit}`, "i"), (m) => void (job.size = m[0].trim()))

  // A number is a quantity unless it counts something else, such as days or riyals, or is a phone number.
  const quantity = /(?<![\d.,+])(\d{1,3}(?:,\d{3})+|\d{1,6})(k)?(?![\d.]*\d)(?!\s*(?:%|d\b|hours?|days?|weeks?|months?|years?|sar\b|sr\b|riyals?|ساع|يوم|[أا]يام|[أا]سبوع|[أا]سابيع|شهر|سن|ريال|ر\.س))/i
  take(quantity, (m) => {
    const n = Number(m[1].replace(/,/g, "")) * (m[2] ? 1000 : 1)
    if (!n) return false
    job.qty = String(n)
  })
  // Two quantities belong to two products, so neither is assumed.
  if (job.qty && quantity.test(s)) delete job.qty

  if (has.urgent.test(fold(s))) job.urgent = true
  const city = CITIES.find(([, , re]) => re.test(fold(s).replace(/ لل/g, " ال")))
  if (city) job.city = lang === "ar" ? city[1] : city[0]
  return { job, rest: s }
}

// Tested against text that went through `fold`: lower case, no diacritics, ه for ة, ا for أ and إ, ي for ى and ئ.
const has = {
  hello: /^\s*(hi|hello|hey|good (morning|evening|afternoon)|salam|السلام عليكم.*|سلام|مرحبا|هلا|اهلا|صباح الخير|مساء الخير)( there| all star)?\s*$/,
  thanks: /\b(thanks|thank you|thx)\b|شكرا|يعطيك العافيه|مشكور/,
  bot: /\b(robot|bot|chatbot|ai|artificial|real person|are you human)\b|روبوت|ذكاء اصطناعي|انت (شخص|انسان|حقيقي)/,
  person: /\b(human|speak to|talk to|call me|agent|representative|customer service)\b|موظف|اكلم|اتكلم مع|خدمه العملاء|اتصلوا/,
  price: /\b(price|prices|pricing|cost|costs|how much|quote|quotation|quotations|rates?|cheap|budget)\b|سعر|اسعار|بكم|تكلف|تسعير/,
  time: /\b(how long|how fast|how soon|when (will|can|would)|ready|turnaround|urgent|urgently|rush|same day|tomorrow|tonight|deadline|lead time|how many days|express|notice)\b|\b(in|within) \d+ (hours?|days?|weeks?)\b|(خلال|في) (\d+ )?(يوم|ايام|اسبوع|ساع)|يستغرق|كم المده|كم يوم|مستعجل|بكرا|بكره|غدا|متي|عاجل/,
  urgent: /\b(urgent|urgently|rush|asap|tomorrow|tonight|(need|want|ready|by) .*today)\b|مستعجل|عاجل|ضروري|بكرا|بكره|غدا|(احتاج|ابي|ابغي|اريد).* اليوم/,
  sameDay: /\bsame day\b|\b(print|ready|need|done|finish\w*|collect)\b.*\btoday\b|نفس اليوم|(طباع|تطبع|جاهز|احتاج|ابي|ابغي|اريد).* اليوم/,
  discount: /\b(discounts?|bulk|wholesale)\b(?! (coupons?|vouchers?|cards?))|(?<!كوبون |كوبونات |قسايم )(خصم|خصومات|تخفيض)|جمله/,
  deliver: /\b(deliver|delivers|delivery|ship|shipping|outside riyadh|other cities)\b|توصيل|توصلون|شحن|خارج الرياض/,
  pay: /\b(pay|payment|payments|bank|transfer|cash|mada|installments?|deposit)\b|الدفع|ادفع|تحويل|تقسيط|كاش|مدي|عربون/,
  cancel: /\b(cancel|cancellation|refund|refunds|money back|return policy)\b|الغاء|الغي|استرداد|استرجاع/,
  wrong: /\b(wrong|defects?|defective|damaged|faulty|broken|mistake|warranty|guarantee|complaint)\b|خلل|عيب|معيب|تالف|غلط|خطا|ضمان|شكوي/,
  sample: /\b(samples?|swatch|prototype|proof)\b|عينه|عينات/,
  reorder: /\b(order again|reorder|re order|repeat (an |my |the )?order|same (order|thing) again)\b|اعاده (طلب|الطلب)|اعيد طلب|مره اخري/,
  where: /\b(where are you|where is your|your address|address|your location|located|directions|google maps)\b|وينكم|وين موقع|اين موقع|موقعكم|عنوان|اين انتم|مكانكم/,
  hours: /\b(hours|open|opening|closed|closing|friday|weekend)\b.*|دوام|اوقات العمل|ساعات العمل|مفتوح|يوم الجمعه/,
  contact: /\b(phone|telephone|call you|contact|whatsapp|email|your number)\b|رقمكم|رقم الجوال|رقم الهاتف|اتواصل|التواصل|واتساب/,
  reviews: /\b(your reviews|your rating|customer reviews|reviews from|trust you|references)\b|تقييماتكم|تقييمكم|اراء العملاء/,
  services: /\b(what (do|can) you (do|make|offer|print|sell)|your services|what services|which products|what products)\b|خدماتكم|ماذا تقدمون|وش تسوون|ماذا تعملون|ايش تسوون|منتجاتكم/,
  design: /\b((can|do|could) you (also )?design|design (it|this|them) for|no design|need a design|have a designer|make the design)\b|تصممون|يمكنكم تصميم|ما عندي تصميم|ليس لدي تصميم|تصميم لي/,
  details: /\b(my (data|details|information)|privacy)\b|بياناتي|الخصوصيه/,
  asks: /\b(do|can|could|does|are|is|what|which|how|when|where|why|who|difference)\b|هل|ما |ماذا|كيف|كم|اي |ايهما|الفرق|وش|ايش/,
}

// Question words carry no topic. Written as `fold` leaves them.
const filler = new Set("do does can could will would should what which how when where why who if any there they them he she be been much many also only best make made use used using choose get give tell know about into than then هل ما ماذا كيف كم اي ايهما متي اين هو هي كان يمكن يمكنكم يمكنني تقدمون لديكم عندكم الي هناك ان او اذا لي لنا لكم بين".split(" "))
// The same thing under another name, for matching questions.
const sameAs: Record<string, string> = { رخصه: "تصريح", تصريحا: "تصريح", licence: "permit", license: "permit" }
const topicWords = (s: string) => words(s).map((w) => sameAs[w] ?? w).filter((w) => !filler.has(w))

type Indexed = { answer: Answer; q: Set<string>; about: Set<string>; a: Set<string> }
export type Brain = { book: AnswerBook; products: SearchEntry[]; indexed: Indexed[]; weight: (w: string) => number }

/** Prepares the answers for matching. Rare words count for more than common ones. */
export function prepare(book: AnswerBook, products: SearchEntry[]): Brain {
  const indexed = book.answers.map((answer) => ({ answer, q: new Set(topicWords(answer.q)), about: new Set(topicWords(answer.about ?? "")), a: new Set(topicWords(answer.a)) }))
  const count = new Map<string, number>()
  for (const e of indexed) for (const w of new Set([...e.q, ...e.about])) count.set(w, (count.get(w) ?? 0) + 1)
  const total = indexed.length
  return { book, products, indexed, weight: (w) => Math.log(1 + total / (1 + (count.get(w) ?? 0))) }
}

function findAnswer(brain: Brain, message: string, about?: SearchEntry) {
  const asked = [...new Set(topicWords(message))]
  const total = asked.reduce((n, w) => n + brain.weight(w), 0)
  if (!total) return undefined
  let best: { answer: Answer; score: number; matched: number } | undefined
  for (const e of brain.indexed) {
    let got = 0
    let inQuestion = 0
    for (const w of asked) {
      if (e.q.has(w)) {
        got += brain.weight(w)
        inQuestion++
      } else if (e.about.has(w)) got += brain.weight(w) * 0.75
      else if (e.a.has(w)) got += brain.weight(w) * 0.5
    }
    if (!inQuestion) continue
    // Between equal matches, prefer the product being discussed, then the question with fewer extra words.
    const score = got / total + (about && e.answer.about === about.title ? 0.2 : 0) + (0.1 * inQuestion) / e.q.size
    if (!best || score > best.score) best = { answer: e.answer, score, matched: inQuestion }
  }
  return best
}

export function reply(brain: Brain, lines: Lines, starters: string[], message: string, lang: Locale, today: string, about?: SearchEntry): Reply {
  const text = fold(message).replace(/\s+/g, " ")
  const { job, rest } = readJob(message, lang, today)
  // "عرض" means both a quote and a display, so the phrase for "quote" is taken out first.
  const ranked = rankProducts(brain.products, fold(rest).replace(/عرض (?:ال)?سعر/g, " "))
  const top = ranked[0]
  // Several products named equally: the visitor chooses, unless one is already being discussed.
  const tied = top?.titled ? ranked.filter((r) => r.titled >= top.titled) : []
  // "How much is it?" is about the product already being discussed.
  const product = tied.length > 1 ? ranked.find((r) => r.titled > 0 && r.p.href === about?.href)?.p : tied.length ? top.p : about
  const { topics } = brain.book

  const nextFor = (p?: SearchEntry, used?: string) => {
    const own = p ? brain.book.answers.filter((a) => a.about === p.title && a.q !== used).map((a) => a.q) : []
    return [...own, ...starters].filter((q) => q !== message).slice(0, 3)
  }
  const say = (kind: string, line: string, more: Partial<Reply> = {}): Reply => ({ kind, text: line, next: nextFor(more.about), about: about, ...more })

  if (has.hello.test(text)) return say("hello", lines.hello)
  if (has.bot.test(text)) return say("bot", lines.bot, { person: true })
  if (has.person.test(text)) return say("person", lines.person, { person: true })

  const spec = Object.keys(job).filter((k) => k !== "city" && k !== "urgent").length
  const wantsPrice = has.price.test(text)

  // Published prices exist only for the NFC and QR products; they are listed on the product itself.
  const fixed = (p: SearchEntry) => p.options?.filter((o) => /\bSAR\b|ريال/.test(o)) ?? []
  if (wantsPrice && product && fixed(product).length) {
    return say("fixed price", `${lines.fixedPrice.replace("{product}", product.title)}\n${fixed(product).join("\n")}`, {
      about: product, quote: { product, job }, link: { href: product.href, label: product.title }, next: nextFor(product),
    })
  }
  if (has.discount.test(text)) return say("discount", topics.discount, { about: product, quote: { product, job }, next: nextFor(product) })
  // A job with details in it: say what was understood and carry on with the quote.
  if (spec && (product || wantsPrice || tied.length > 1)) {
    const choices = product ? [] : (tied.length ? tied : ranked).slice(0, 3).map((r) => r.p)
    return say("quotation", choices.length ? lines.understoodPick : lines.understood, { about: product, quote: { product, job }, products: choices, next: [] })
  }

  if (has.sameDay.test(text)) return say("same day", topics.sameDay, { about: product, quote: { product, job }, next: nextFor(product) })

  const found = has.asks.test(text) || about ? findAnswer(brain, message, product) : undefined
  const answered = (hit: { answer: Answer }) => {
    const p = brain.products.find((x) => x.title === hit.answer.about) ?? product
    return say("answer", hit.answer.a, {
      about: p, link: hit.answer.href ? { href: hit.answer.href, label: hit.answer.about! } : undefined, quote: p && { product: p, job }, next: nextFor(p, hit.answer.q),
    })
  }
  // One matching word is not enough to skip the general topics below.
  if (found && found.score >= 0.95 && found.matched > 1 && !wantsPrice) return answered(found)

  if (has.reorder.test(text)) return say("reorder", topics.reorder, { person: true })
  if (has.wrong.test(text)) return say("wrong", topics.wrong, { person: true })
  if (has.cancel.test(text)) return say("cancel", topics.cancel, { link: { href: `/${lang}/refund-policy`, label: lang === "ar" ? "سياسة الاسترداد" : "Refund Policy" } })
  if (has.sample.test(text)) return say("sample", topics.sample, { quote: { product, job } })
  if (has.pay.test(text)) return say("pay", topics.pay)
  if (wantsPrice) return say("price", product ? lines.priceFor.replace("{product}", product.title) : topics.price, { about: product, quote: { product, job }, next: nextFor(product) })
  if (has.time.test(text)) return say("time", topics.time, { quote: { product, job } })
  if (has.deliver.test(text)) return say("deliver", topics.outside, { quote: { product, job } })
  if (has.where.test(text)) return say("where", lines.where, { link: { href: `/${lang}/contact`, label: lang === "ar" ? "تواصل معنا" : "Contact" } })
  if (has.reviews.test(text)) return say("reviews", topics.reviews)
  if (has.hours.test(text)) return say("hours", lines.hours)
  if (has.contact.test(text)) return say("contact", lines.contact, { person: true })
  if (has.services.test(text)) return say("services", lines.services)
  if (has.details.test(text)) return say("privacy", topics.privacy)
  if (has.design.test(text)) return say("design", lines.design, { quote: { product, job } })
  if (found && found.score >= 0.75) return answered(found)

  if (ranked.length && top.score >= 1.5) {
    const list = ranked.filter((r) => r.score >= top.score * 0.5).slice(0, 3).map((r) => r.p)
    return say("products", top.named >= 0.5 ? lines.weMake : lines.closest, { about: top.p, products: list, next: nextFor(top.p) })
  }
  if (has.thanks.test(text)) return say("thanks", lines.thanks)
  return say("unknown", lines.unknown, { person: true })
}
