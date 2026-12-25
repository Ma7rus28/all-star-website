import { hasLocale, locales } from "@/lib/i18n"
import { buildAnswerBook } from "@/lib/answers"
import { buildSearchIndex } from "@/lib/search"

// The search data for one language, and the answers All Star Intelligence replies with (answers-en.json),
// built once per deployment. The header loads the search data only when a visitor
// reaches for the search, instead of every page carrying a copy. Cache time: next.config.ts.
export const dynamic = "force-static"
export const dynamicParams = false

export const generateStaticParams = () => locales.flatMap((lang) => [{ file: `${lang}.json` }, { file: `answers-${lang}.json` }])

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const file = (await params).file.replace(/\.json$/, "")
  const lang = file.replace(/^answers-/, "")
  if (!hasLocale(lang)) return new Response(null, { status: 404 })
  return Response.json(file === lang ? buildSearchIndex(lang) : buildAnswerBook(lang))
}
