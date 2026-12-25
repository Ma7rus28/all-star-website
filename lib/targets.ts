/** The one search each page is written for, in each language. null: no search with volume fits (see seo/keywords/step4-sitemap.xlsx). */
export type Target = { ar: string | null; en: string | null }

// Spelling differences and the word "Riyadh" do not make two searches different.
const same = (s: string) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\u064b-\u0652]/g, "")
    .split(/\s+/)
    .filter((w) => w && !["in", "riyadh", "الرياض", "بالرياض", "في"].includes(w))
    .sort()
    .join(" ")

/** Stops the build when a page has no target search, or two pages share one and would compete on Google. */
export function checkTargets(pages: { path: string; target: Target }[]) {
  const taken = new Map<string, string>()
  const problems: string[] = []
  for (const { path, target } of pages) {
    if (!target.ar && !target.en) problems.push(`${path} has no target search`)
    for (const lang of ["ar", "en"] as const) {
      const search = target[lang]
      if (!search) continue
      const key = `${lang}:${same(search)}`
      const other = taken.get(key)
      if (other) problems.push(`"${search}" is the target of both ${other} and ${path}`)
      else taken.set(key, path)
    }
  }
  if (problems.length) throw new Error(`Target searches:\n${problems.join("\n")}`)
}
