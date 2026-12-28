import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { getDict } from "@/content"
import { landings } from "@/content/landings"
import { artById } from "@/components/site/illustrations"
import { Reveal } from "@/components/site/reveal"
import { CtaBand, PageHead, Process } from "@/components/site/sections"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta, siteUrl } from "@/lib/seo"
import { pillarPhotos } from "@/lib/photos"

const quoteParam = { events: "event", exhibitions: "stand", advertising: "advertising" } as const

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const t = getDict(lang).meta
  // The title already names the services and the city; skip the brand suffix to keep it short.
  return { ...pageMeta(lang, "/services", t.servicesTitle, t.servicesDescription), title: { absolute: t.servicesTitle } }
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDict(lang)

  const jsonLd = pageJsonLd(lang, "CollectionPage", "/services", t.servicesPage.title, t.servicesPage.sub, {
    mainEntity: {
      "@type": "ItemList",
      itemListElement: landings.map((l, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: l[lang].h1,
        url: `${siteUrl}/${lang}/riyadh/${l.slug}`,
      })),
    },
  })
  // One service per section of this page, with the points listed in it.
  const servicesLd = t.pillars.items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.name,
    description: item.desc,
    url: `${siteUrl}/${lang}/services#${item.id}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "Country", name: lang === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.servicesPage.includes,
      itemListElement: item.points.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldText([...jsonLd, ...servicesLd]) }} />
      <PageHead title={t.servicesPage.title} sub={t.servicesPage.sub} />
      <div className="wrap grid gap-6 py-16 md:py-24">
        {t.pillars.items.map((item, i) => {
          const id = item.id as keyof typeof artById
          const Art = artById[id]
          const photo = pillarPhotos[item.id]
          return (
            <Reveal key={item.id}>
              <section
                id={item.id}
                aria-labelledby={`${item.id}-title`}
                className="grid gap-8 rounded-3xl border border-border bg-card p-6 md:grid-cols-2 md:items-center md:gap-14 md:p-10"
              >
                {photo ? (
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={photo.src} alt={photo.alt[lang]} fill loading={i === 0 ? "eager" : "lazy"} sizes="(min-width: 768px) 45vw, 90vw" className={photo.contain ? "object-contain" : "object-cover"} />
                  </div>
                ) : (
                  <Art label={item.art} className={`w-full text-foreground/85 ${i % 2 ? "md:order-2" : ""}`} />
                )}
                <div>
                  <p className="eyebrow">{item.tagline}</p>
                  <h2 id={`${item.id}-title`} className="mt-4 text-4xl font-extrabold md:text-6xl">
                    {item.name}
                  </h2>
                  <p className="mt-5 text-lg text-muted-foreground">{item.desc}</p>
                  <h3 className="mt-8 font-heading text-lg font-bold">{t.servicesPage.includes}</h3>
                  <ul className="mt-4 grid gap-2.5">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-3 text-muted-foreground">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/${lang}/contact#service=${quoteParam[id]}`} aria-label={`${t.pillars.ctaFor} ${item.name}`} className="btn btn-gold mt-8">
                    {t.pillars.cta}
                    <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
                  </Link>
                  {(() => {
                    const landing = landings.find((l) => l.pillar === item.id)
                    return landing ? (
                      <p className="mt-5">
                        <Link
                          href={`/${lang}/riyadh/${landing.slug}`}
                          className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4"
                        >
                          {landing[lang].h1}
                        </Link>
                      </p>
                    ) : null
                  })()}
                </div>
              </section>
            </Reveal>
          )
        })}
      </div>
      <Process t={t.process} />
      <CtaBand t={t.cta} lang={lang} />
    </>
  )
}
