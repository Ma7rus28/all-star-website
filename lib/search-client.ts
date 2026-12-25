import type { Locale } from "@/lib/i18n"
import type { AnswerBook } from "@/lib/intelligence"
import type { SearchEntry } from "@/lib/search"

const loads = new Map<string, Promise<unknown>>()

/** Fetches a data file once per visit. A failed load is forgotten, so the next try starts again. */
function loadOnce<T>(file: string): Promise<T> {
  const known = loads.get(file)
  if (known) return known as Promise<T>
  const load = fetch(`/search-index/${file}.json`).then((res) => {
    if (!res.ok) throw new Error(`${file} ${res.status}`)
    return res.json() as Promise<T>
  })
  loads.set(file, load)
  load.catch(() => loads.delete(file))
  return load
}

export const loadSearchIndex = (lang: Locale) => loadOnce<SearchEntry[]>(lang)
/** The answers All Star Intelligence replies with. */
export const loadAnswerBook = (lang: Locale) => loadOnce<AnswerBook>(`answers-${lang}`)
