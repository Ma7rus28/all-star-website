import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"
import { getDict } from "@/content"
import { about } from "@/content/about"
import { cities } from "@/content/cities"
import { landings } from "@/content/landings"
import { CtaBand, PageHead } from "@/components/site/sections"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta } from "@/lib/seo"
import { site, waHref } from "@/lib/site"

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const c = about[lang]
  // The title already carries the company name.
  return { ...pageMeta(lang, "/about", c.title, c.description), title: { absolute: c.title } }
}

const h2 = "text-3xl font-extrabold md:text-4xl"
const link = "font-semibold text-gold underline underline-offset-4"

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDict(lang)
  const c = about[lang]
  const groupName = (id: string) => t.catalogue.filters.find((f) => f.id === id)?.label ?? id
  const areas = [
    ...landings.map((l) => ({ href: `/${lang}/riyadh/${l.slug}`, label: l[lang].h1 })),
    ...cities.map((x) => ({ href: `/${lang}/${x.slug}`, label: x[lang].h1 })),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText(pageJsonLd(lang, "AboutPage", "/about", c.h1, c.description)) }}
      />
      <PageHead title={c.h1} sub={c.sub} />
      <div className="wrap grid gap-16 py-16 md:gap-24 md:py-24">
        <section aria-labelledby="facts">
          <h2 id="facts" className={h2}>{c.factsTitle}</h2>
          <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
            {c.facts.map((f) => (
              <div key={f.k} className="border-t border-border py-4">
                <dt className="text-sm text-muted-foreground">{f.k}</dt>
                <dd className="mt-1 text-lg font-semibold">{f.v}</dd>
              </div>
            ))}
            <div className="border-t border-border py-4">
              <dt className="text-sm text-muted-foreground">{t.footer.contact}</dt>
              <dd className="mt-1 text-lg">
                <a href={waHref(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={link}>
                  {t.contact.whatsapp} <bdi dir="ltr">{site.whatsapp}</bdi>
                </a>
              </dd>
            </div>
            <div className="border-t border-border py-4">
              <dt className="text-sm text-muted-foreground">{lang === "ar" ? "العنوان" : "Address"}</dt>
              <dd className="mt-1 text-lg">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {lang === "ar" ? site.addressAr : site.address}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="make">
          <h2 id="make" className={h2}>{c.makeTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{c.makeSub}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {c.makes.map((m) => (
              <li key={m.id} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-bold">
                  <Link href={`/${lang}#catalogue-${m.id}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-gold hover:underline">
                    {groupName(m.id)}
                  </Link>
                </h3>
                <p className="mt-1 text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="where">
          <h2 id="where" className={h2}>{c.whereTitle}</h2>
          <div className="mt-6 grid max-w-3xl gap-4 text-lg text-muted-foreground">
            {c.where.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
            {areas.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className={`inline-flex min-h-11 items-center ${link}`}>{a.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="order">
          <h2 id="order" className={h2}>{c.orderTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {c.order.map((o, i) => (
              <li key={o.t} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-bold">
                  <span className="text-gold">{i + 1}.</span> {o.t}
                </h3>
                <p className="mt-2 text-muted-foreground">{o.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="terms">
          <h2 id="terms" className={h2}>{c.termsTitle}</h2>
          <ul className="mt-6 grid max-w-3xl gap-3">
            {c.terms.map((x) => (
              <li key={x} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
                {x}
              </li>
            ))}
          </ul>
        </section>

        <nav aria-labelledby="more">
          <h2 id="more" className={h2}>{c.linksTitle}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8">
            {[
              { href: `/${lang}/projects`, label: c.links.projects },
              { href: `/${lang}/contact`, label: c.links.contact },
              { href: `/${lang}/refund-policy`, label: c.links.refund },
              { href: `/${lang}/sitemap`, label: c.links.sitemap },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`inline-flex min-h-11 items-center ${link}`}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href={site.googleProfile} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${link}`}>
                {c.links.reviews}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <CtaBand t={t.cta} lang={lang} />
    </>
  )
}
