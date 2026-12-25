import { searchAnswers } from "@/content/search-answers"
import type { Locale } from "@/lib/i18n"

/** The question people type into Google for this page, answered right under its header. */
export function SearchAnswer({ path, lang }: { path: string; lang: Locale }) {
  const item = searchAnswers[path]?.[lang]
  if (!item) return null
  return (
    <section aria-labelledby="answer" className="wrap pt-16 md:pt-24">
      <h2 id="answer" className="max-w-3xl text-2xl font-extrabold md:text-3xl">
        {item.q}
      </h2>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{item.a}</p>
    </section>
  )
}
