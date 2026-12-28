import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CallButton, ReplyNote } from "@/components/site/reach"
import { ArrowRight, Check } from "lucide-react"
import { getDict } from "@/content"
import { cities } from "@/content/cities"
import { getLanding, landings } from "@/content/landings"
import { getProduct, products } from "@/content/products"
import { LazyVideo } from "@/components/site/lazy-video"
import { Reveal } from "@/components/site/reveal"
import { RelatedProjects } from "@/components/site/related-projects"
import { SearchAnswer } from "@/components/site/search-answer"
import { CtaBand } from "@/components/site/sections"
import { hasLocale, locales } from "@/lib/i18n"
import { pillarPhotos } from "@/lib/photos"
import { faqJsonLd, pageMeta, siteUrl } from "@/lib/seo"
import { site } from "@/lib/site"

export const dynamicParams = false

export const generateStaticParams = () =>
  locales.flatMap((lang) => landings.map((l) => ({ lang, slug: l.slug })))

export async function generateMetadata({ params }: PageProps<"/[lang]/riyadh/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params
  const landing = getLanding(slug)
  if (!hasLocale(lang) || !landing) return {}
  const c = landing[lang]
  return { ...pageMeta(lang, `/riyadh/${slug}`, c.title, c.description), title: { absolute: c.title } }
}

export default async function RiyadhLanding({ params }: PageProps<"/[lang]/riyadh/[slug]">) {
  const { lang, slug } = await params
  const landing = getLanding(slug)
  if (!hasLocale(lang) || !landing) notFound()
  const t = getDict(lang)
  const c = landing[lang]
  const photo = landing.photo ?? pillarPhotos[landing.pillar]
  // A hand-picked list for pages about one kind of event; otherwise every product in the linked
  // categories, so each product page is linked from a Riyadh page.
  const related = landing.productSlugs
    ? landing.productSlugs.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p)
    : products.filter((p) => landing.productCats.includes(p.cat))
  const spotlightProducts = (landing.spotlightProducts ?? [])
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => !!p)
  const video = landing.spotlightVideo
  // Other Riyadh pages in the same service area, linked by their headings.
  const siblings = landings.filter((l) => l.pillar === landing.pillar && l.slug !== slug)
  const url = `${siteUrl}/${lang}/riyadh/${slug}`
  const quoteHref = `/${lang}/contact#service=${landing.quoteService}`

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      description: c.intro.join(" "),
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "City", name: lang === "ar" ? "الرياض" : "Riyadh" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: c.servicesTitle,
        itemListElement: c.services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    faqJsonLd(c.faq),
    ...(video && c.spotlight?.videoTitle
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: c.spotlight.videoTitle,
            description: c.spotlight.videoDescription,
            thumbnailUrl: `${siteUrl}${video.poster}`,
            contentUrl: `${siteUrl}${video.src}`,
            uploadDate: `${video.uploaded}T00:00:00+03:00`,
            duration: `PT${video.durationSeconds}S`,
            inLanguage: lang,
            publisher: { "@id": `${siteUrl}/#business` },
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "ar" ? site.nameAr : site.name, item: `${siteUrl}/${lang}` },
        { "@type": "ListItem", position: 2, name: t.nav.services, item: `${siteUrl}/${lang}/services` },
        { "@type": "ListItem", position: 3, name: c.h1, item: url },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="dots border-b border-border pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${lang}`} className="underline-offset-4 hover:text-foreground hover:underline">
                    {t.catalogue.home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/${lang}/services`} className="underline-offset-4 hover:text-foreground hover:underline">
                    {t.nav.services}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {c.h1}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">{c.h1}</h1>
            {c.intro.map((p) => (
              <p key={p} className="mt-5 max-w-xl text-lg text-muted-foreground">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={quoteHref} className="btn btn-gold">
                {t.riyadh.quote}
                <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
              </Link>
              <CallButton t={t.reach} />
            </div>
            <ReplyNote t={t.reach} className="mt-4" />
          </div>
          {photo && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-ink">
              <Image
                src={photo.src}
                alt={photo.alt[lang]}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className={photo.contain ? "object-contain" : "object-cover"}
              />
            </div>
          )}
        </div>
      </header>

      <SearchAnswer path={`/riyadh/${slug}`} lang={lang} />

      {c.spotlight && (
        <section aria-labelledby="spotlight" className="wrap pt-16 md:pt-24">
          <div className="rounded-3xl border-2 border-gold bg-card p-6 md:p-10">
            <p className="text-sm font-bold uppercase tracking-wider text-gold">{c.spotlight.eyebrow}</p>
            <h2 id="spotlight" className="mt-3 max-w-3xl text-3xl font-extrabold md:text-5xl">
              {c.spotlight.title}
            </h2>
            <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{c.spotlight.intro}</p>
            {video && (
              <figure className="mt-10">
                <div className="overflow-hidden rounded-2xl border border-border bg-ink">
                  <LazyVideo src={video.src} poster={video.poster} width={video.width} height={video.height} label={c.spotlight.videoTitle} muted />
                </div>
                {c.spotlight.videoTitle && (
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    <span className="block font-semibold text-foreground">{c.spotlight.videoTitle}</span>
                    {c.spotlight.videoDescription}
                  </figcaption>
                )}
              </figure>
            )}
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {c.spotlight.points.map((p) => (
                <li key={p.t} className="flex gap-4">
                  <Check aria-hidden="true" className="mt-1 size-6 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-heading text-lg font-bold">{p.t}</h3>
                    <p className="mt-1 text-muted-foreground">{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={`${quoteHref}&needs=${encodeURIComponent(c.spotlight.needs)}`}
                className="btn btn-gold"
              >
                {c.spotlight.cta}
                <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
              </Link>
              {c.spotlight.more && (
                <Link href={`/${lang}${c.spotlight.more.href}`} className="font-semibold underline underline-offset-4 hover:text-gold">
                  {c.spotlight.more.text}
                </Link>
              )}
              {spotlightProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/${lang}/products/${p.slug}`}
                  className="font-semibold underline underline-offset-4 hover:text-gold"
                >
                  {p[lang].name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="wrap grid gap-6 py-16 md:grid-cols-2 md:py-24">
        <section aria-labelledby="services" className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <h2 id="services" className="text-2xl font-extrabold md:text-3xl">
            {c.servicesTitle}
          </h2>
          <ul className="mt-6 grid gap-3">
            {c.services.map((s, i) => {
              const link = landing.serviceLinks?.[i]
              return (
                <li key={s} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
                  {link ? (
                    <Link href={`/${lang}/products/${link}`} className="underline decoration-gold/50 underline-offset-4 hover:text-gold">
                      {s}
                    </Link>
                  ) : (
                    s
                  )}
                </li>
              )
            })}
          </ul>
        </section>
        <section aria-labelledby="why" className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <h2 id="why" className="text-2xl font-extrabold md:text-3xl">
            {c.whyTitle}
          </h2>
          <ul className="mt-6 grid gap-5">
            {c.why.map((w) => (
              <li key={w.t}>
                <h3 className="font-heading text-lg font-bold">{w.t}</h3>
                <p className="mt-1 text-muted-foreground">{w.d}</p>
              </li>
            ))}
          </ul>
        </section>
        {c.table && (
          <section aria-labelledby="options" className="min-w-0 md:col-span-2">
            <h2 id="options" className="text-2xl font-extrabold md:text-3xl">
              {c.table.title}
            </h2>
            <div role="region" aria-labelledby="options" tabIndex={0} className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[40rem] text-start">
                <thead>
                  <tr className="border-b border-border">
                    {c.table.head.map((h) => (
                      <th key={h} scope="col" className="p-4 text-start font-heading font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.table.rows.map(({ slug: product, href, more, cells: [name, ...rest] }) => (
                    <tr key={product} className="border-b border-border align-top last:border-b-0">
                      <th scope="row" className="p-4 text-start font-semibold">
                        <Link href={`/${lang}${href ?? `/products/${product}`}`} className="underline decoration-gold/50 underline-offset-4 hover:text-gold">
                          {name}
                        </Link>
                      </th>
                      {rest.map((cell) => (
                        <td key={cell} className="p-4 text-muted-foreground">
                          {cell}
                        </td>
                      ))}
                      {more && (
                        <td className="p-4">
                          <Link href={`/${lang}${more.href}`} className="font-semibold text-gold underline underline-offset-4">
                            {more.text}
                          </Link>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {c.choose && (
          <section aria-labelledby="choose" className="md:col-span-2">
            <h2 id="choose" className="text-2xl font-extrabold md:text-3xl">
              {c.choose.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{c.choose.intro}</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {c.choose.items.map((x) => (
                <li key={x.t} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="font-heading text-lg font-bold">{x.t}</h3>
                  <p className="mt-2 text-muted-foreground">{x.d}</p>
                  {x.href && x.link && (
                    <Link href={`/${lang}${x.href}`} className="mt-4 inline-block font-semibold text-gold underline underline-offset-4">
                      {x.link}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section aria-labelledby="area" className="md:col-span-2">
          <h2 id="area" className="text-2xl font-extrabold md:text-3xl">
            {c.areaTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{c.area}</p>
          {landing.pillar === "advertising" &&
            cities.map((x) => (
            <p key={x.slug} className="mt-4 text-lg">
              {x[lang].linkLead}{" "}
              <Link href={`/${lang}/${x.slug}`} className="font-semibold text-gold underline underline-offset-4">
                {x[lang].link}
              </Link>
              .
            </p>
          ))}
        </section>
      </div>

      <RelatedProjects path={`/riyadh/${slug}`} lang={lang} t={t.projectsPage} />

      {related.length > 0 && (
        <section aria-labelledby="products" className="paper border-y border-border py-16 md:py-24">
          <div className="wrap">
            <h2 id="products" className="text-3xl font-extrabold md:text-4xl">
              {t.riyadh.products}
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <li key={p.slug}>
<Reveal delay={(i % 4) * 70}>
                  <Link
                    href={`/${lang}/products/${p.slug}`}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold hover:border-gold"
                  >
                    {p[lang].name}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold rtl:rotate-180" />
                  </Link>
                </Reveal>
</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {siblings.length > 0 && (
        <section aria-labelledby="related-services" className="py-16 md:py-24">
          <div className="wrap">
            <h2 id="related-services" className="text-3xl font-extrabold md:text-4xl">
              {t.riyadh.related}
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((l, i) => (
                <li key={l.slug}>
<Reveal delay={(i % 3) * 70}>
                  <Link
                    href={`/${lang}/riyadh/${l.slug}`}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold hover:border-gold"
                  >
                    {l[lang].h1}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold rtl:rotate-180" />
                  </Link>
                </Reveal>
</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="faq" className="border-t border-border py-16 md:py-24">
        <div className="wrap [&>*]:max-w-4xl">
          <h2 id="faq" className="text-3xl font-extrabold md:text-4xl">
            {t.riyadh.faq}
          </h2>
          <dl className="mt-8 grid gap-6">
            {c.faq.map((f) => (
              <div key={f.q} className="rounded-2xl border border-border bg-card p-6">
                <dt className="font-heading text-lg font-bold">{f.q}</dt>
                <dd className="mt-2 text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand t={t.cta} lang={lang} />
    </>
  )
}
