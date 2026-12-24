import { hasLocale, locales } from "@/lib/i18n"
import { buildSearchIndex } from "@/lib/search"

// The search data for one language, built once per deployment. The header loads it only when a visitor
// reaches for the search, instead of every page carrying a copy. Cache time: next.config.ts.
export const dynamic = "force-static"
export const dynamicParams = false

export const generateStaticParams = () => locales.map((lang) => ({ file: `${lang}.json` }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const lang = (await params).file.replace(/\.json$/, "")
  if (!hasLocale(lang)) return new Response(null, { status: 404 })
  return Response.json(buildSearchIndex(lang))
}
