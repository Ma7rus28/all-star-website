import type { Locale } from "@/lib/i18n"
import type { SearchEntry } from "@/lib/search"

const loads = new Map<Locale, Promise<SearchEntry[]>>()

/** Fetches a language's search data once per visit. A failed load is forgotten, so the next try starts again. */
export function loadSearchIndex(lang: Locale): Promise<SearchEntry[]> {
  const known = loads.get(lang)
  if (known) return known
  const load = fetch(`/search-index/${lang}.json`).then((res) => {
    if (!res.ok) throw new Error(`search index ${res.status}`)
    return res.json() as Promise<SearchEntry[]>
  })
  loads.set(lang, load)
  load.catch(() => loads.delete(lang))
  return load
}
