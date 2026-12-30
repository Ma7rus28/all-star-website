import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getDict } from "@/content"
import { caseStudies } from "@/content/case-studies"
import { about, sitemapPage } from "@/content/about"
import { cities } from "@/content/cities"
import { giftOrder } from "@/content/gift-order"
import { printQuote } from "@/content/print-quote"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { products } from "@/content/products"
import { PageHead } from "@/components/site/sections"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[lang]/sitemap">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const c = sitemapPage[lang]
  return { ...pageMeta(lang, "/sitemap", c.title, c.description), title: { absolute: c.title } }
}

/** Every page of the site for visitors, built from the same content files, so new pages appear by themselves. */
export default async function SitemapPage({ params }: PageProps<"/[lang]/sitemap">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDict(lang)
  const c = sitemapPage[lang]

  const groups = [
    {
      title: c.main,
      links: [
        { path: "", label: c.home },
        { path: "/services", label: t.nav.services },
        { path: "/projects", label: t.nav.projects },
        ...caseStudies.map((x) => ({ path: `/projects/${x.slug}`, label: x[lang].h1 })),
        { path: "/offers", label: t.nav.offers },
        { path: "/gift-order", label: giftOrder[lang].h1 },
        { path: "/print-quote", label: printQuote[lang].link },
        { path: "/contact", label: t.nav.contact },
        { path: "/about", label: about[lang].h1 },
      ],
    },
    { title: c.services, links: landings.map((l) => ({ path: `/riyadh/${l.slug}`, label: l[lang].h1 })) },
    { title: c.cities, links: cities.map((x) => ({ path: `/${x.slug}`, label: x[lang].h1 })) },
    { title: t.industries.footerTitle, links: industries.map((i) => ({ path: `/industries/${i.slug}`, label: i[lang].h1 })) },
    ...t.catalogue.filters
      .filter((f) => f.id !== "all")
      .map((f) => ({
        title: `${t.nav.catalogue}: ${f.label}`,
        links: products.filter((p) => p.cat === f.id).map((p) => ({ path: `/products/${p.slug}`, label: p[lang].name })),
      })),
    {
      title: c.policies,
      links: [
        { path: "/privacy", label: t.footer.privacy },
        { path: "/terms", label: t.footer.terms },
        { path: "/refund-policy", label: t.footer.refund },
        { path: "/cookies", label: t.footer.cookies },
        { path: "/data-request", label: t.footer.dataRequest },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText(pageJsonLd(lang, "CollectionPage", "/sitemap", c.h1, c.sub)) }}
      />
      <PageHead title={c.h1} sub={c.sub} />
      <div className="wrap gap-10 py-16 sm:columns-2 md:py-24 lg:columns-3">
        {groups.map((g) => (
          <section key={g.title} className="mb-10 break-inside-avoid">
            <h2 className="text-xl font-bold">{g.title}</h2>
            <ul className="mt-2">
              {g.links.map((l) => (
                <li key={l.path}>
                  <Link
                    href={`/${lang}${l.path}`}
                    className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
