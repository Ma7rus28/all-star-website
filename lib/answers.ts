import "server-only"
import { getDict } from "@/content"
import { cities } from "@/content/cities"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { productExtras } from "@/content/product-faqs"
import { products } from "@/content/products"
import type { Locale } from "@/lib/i18n"
import type { Answer, AnswerBook, TopicId } from "@/lib/intelligence"

// The home page questions, in their order there. Both languages keep the same order.
const homeTopics: TopicId[] = ["price", "time", "outside", "sameDay", "discount", "pay", "sample", "wrong", "reorder", "cancel", "reviews", "privacy"]

/** Every question the website already answers. The assistant only ever replies with these and its own fixed lines. */
export function buildAnswerBook(lang: Locale): AnswerBook {
  const home = getDict(lang).faq.items
  if (home.length !== homeTopics.length) throw new Error("lib/answers.ts: update homeTopics to match the home page questions")
  const topics = Object.fromEntries(homeTopics.map((id, i) => [id, home[i].a])) as AnswerBook["topics"]
  const answers: Answer[] = [
    ...home.map(({ q, a }) => ({ q, a })),
    ...products.flatMap((p) =>
      (productExtras[p.slug]?.[lang].faq ?? []).map(({ q, a }) => ({ q, a, about: p[lang].name, href: `/${lang}/products/${p.slug}` }))
    ),
    ...landings.flatMap((l) => l[lang].faq.map(({ q, a }) => ({ q, a, about: l[lang].h1, href: `/${lang}/riyadh/${l.slug}` }))),
    ...cities.flatMap((c) => c[lang].faq.map(({ q, a }) => ({ q, a, about: c[lang].h1, href: `/${lang}/${c.slug}` }))),
    ...industries.flatMap((i) => i[lang].faq.map(({ q, a }) => ({ q, a, about: i[lang].h1, href: `/${lang}/industries/${i.slug}` }))),
  ]
  return { topics, answers }
}
