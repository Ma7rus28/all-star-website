import { notFound } from "next/navigation"
import { getDict } from "@/content"
import { cities } from "@/content/cities"
import { products, seasonal } from "@/content/products"
import { BriefBuilder } from "@/components/site/brief-builder"
import { CityLinks } from "@/components/site/city-links"
import { Catalogue } from "@/components/site/catalogue"
import { Hero } from "@/components/site/hero"
import { Intelligence } from "@/components/site/intelligence"
import { Pillars } from "@/components/site/pillars"
import { Reviews } from "@/components/site/reviews"
import { CtaBand, Faq, Marquee, Pricing, Process, SectionHead } from "@/components/site/sections"
import { WorkRibbon } from "@/components/site/work-ribbon"
import { hasLocale } from "@/lib/i18n"
import { faqJsonLd, siteUrl, ldText, websiteJsonLd } from "@/lib/seo"

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDict(lang)
  const season = seasonal.map((s) => s.slug)
  const seasonFirst = [
    ...season.flatMap((slug) => products.filter((p) => p.slug === slug)),
    ...products.filter((p) => !season.includes(p.slug)),
  ]

  return (
    <>
      <Hero t={t.hero} lang={lang} reach={t.reach} cityLead={t.cityLinks.lead} cities={cities.map((c) => ({ href: `/${lang}/${c.slug}`, label: c[lang].city }))} />
      <Marquee items={t.marquee} />

      <section id="services" className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow={t.pillars.eyebrow} title={t.pillars.title} sub={t.pillars.sub} />
          <Pillars t={t.pillars} lang={lang} />
        </div>
      </section>

      <CityLinks t={t.cityLinks} lang={lang} />

      <WorkRibbon t={t.work} lang={lang} />

      <Process t={t.process} />

      <Reviews t={t.reviews} lang={lang} />

      <section id="brief" className="border-y border-border paper py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow={t.builder.eyebrow} title={t.builder.title} sub={t.builder.sub} />
          <BriefBuilder t={t.builder} lang={lang} />
        </div>
      </section>

      <section id="catalogue" className="paper py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow={t.catalogue.eyebrow} title={t.catalogue.title} sub={t.catalogue.sub} />
          <div className="mt-10">
            <Intelligence key={lang} t={t.helper} lang={lang} />
          </div>
          <Catalogue
            t={t.catalogue}
            lang={lang}
            quoteMessage={t.whatsapp.productMessage}
            pageBase={`${siteUrl}/${lang}`}
            items={seasonFirst.map((p) => ({
              slug: p.slug,
              cat: p.cat,
              name: p[lang].name,
              desc: p[lang].card,
              photo: p.photo,
            }))}
          />
        </div>
      </section>

      <Pricing t={t.pricing} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText([websiteJsonLd(lang), faqJsonLd(t.faq.items)]) }}
      />
      <Faq t={t.faq} />
      <CtaBand t={t.cta} lang={lang} />
    </>
  )
}
