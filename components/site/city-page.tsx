import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getDict } from "@/content"
import type { City } from "@/content/cities"
import { hubLink } from "@/content/product-hubs"
import { getProduct } from "@/content/products"
import type { Locale } from "@/lib/i18n"
import { faqJsonLd, siteUrl } from "@/lib/seo"
import { site } from "@/lib/site"
import { CallButton, ReplyNote } from "./reach"
import { CtaBand } from "./sections"

/** A city outside Riyadh: the jobs we finished there, advice for that city, what to order and its questions. */
export function CityPage({ city, lang }: { city: City; lang: Locale }) {
  const t = getDict(lang)
  const c = city[lang]
  const url = `${siteUrl}/${lang}/${city.slug}`
  const items = city.products.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p)
  const hub = hubLink("advertising-signage-printing", lang)

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      description: c.intro.join(" "),
      url,
      image: city.works.map((w) => ({
        "@type": "ImageObject",
        contentUrl: `${siteUrl}${w.src}`,
        name: w[lang].title,
        description: w[lang].text,
      })),
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: (city.areas?.[lang] ?? [c.city]).map((name) => ({ "@type": "City", name })),
    },
    faqJsonLd(c.faq),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "ar" ? site.nameAr : site.name, item: `${siteUrl}/${lang}` },
        { "@type": "ListItem", position: 2, name: c.city, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="dots border-b border-border pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="wrap [&>*]:max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={`/${lang}`} className="underline-offset-4 hover:text-foreground hover:underline">
                  {t.catalogue.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {c.city}
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">{c.h1}</h1>
          {c.intro.map((p) => (
            <p key={p} className="mt-5 max-w-2xl text-lg text-muted-foreground">
              {p}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`/${lang}/contact#service=advertising`} className="btn btn-gold">
              {t.riyadh.quote}
              <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
            </Link>
            <CallButton t={t.reach} />
          </div>
          <ReplyNote t={t.reach} className="mt-4" />
        </div>
      </header>

      <section aria-labelledby="works" className="py-16 md:py-24">
        <div className="wrap">
          <h2 id="works" className="text-3xl font-extrabold md:text-4xl">
            {c.worksTitle}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {city.works.map((w, i) => {
              const product = getProduct(w.product)
              return (
                <li key={w.src} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="relative aspect-video bg-ink">
                    <Image
                      src={w.src}
                      alt={w[lang].alt}
                      fill
                      loading={i < 2 ? "eager" : "lazy"}
                      sizes="(min-width: 768px) 45vw, 92vw"
                      className={w.width / w.height >= 2.4 ? "object-contain" : "object-cover"}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold">{w[lang].title}</h3>
                    <p className="mt-2 text-muted-foreground">{w[lang].text}</p>
                    {product && (
                      <Link
                        href={`/${lang}/products/${product.slug}`}
                        className="mt-4 inline-block font-semibold text-gold underline underline-offset-4"
                      >
                        {product[lang].name}
                      </Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="advice" className="border-t border-border py-16 md:py-24">
        <div className="wrap">
          <h2 id="advice" className="text-3xl font-extrabold md:text-4xl">
            {c.adviceTitle}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {c.advice.map((a) => (
              <li key={a.t} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-bold">{a.t}</h3>
                <p className="mt-2 text-muted-foreground">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="products" className="paper border-y border-border py-16 md:py-24">
        <div className="wrap">
          <h2 id="products" className="text-3xl font-extrabold md:text-4xl">
            {c.productsTitle}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${lang}/products/${p.slug}`}
                  className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold hover:border-gold"
                >
                  {p[lang].name}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg">
            {hub.lead}{" "}
            <Link href={hub.href} className="font-semibold text-gold underline underline-offset-4">
              {hub.link}
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="faq" className="py-16 md:py-24">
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
