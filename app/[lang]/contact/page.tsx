import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { getDict } from "@/content"
import { QuoteForm } from "@/components/site/quote-form"
import { Intelligence } from "@/components/site/intelligence"
import { Reviews } from "@/components/site/reviews"
import { PageHead } from "@/components/site/sections"
import { formsConnected } from "@/lib/deliver"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta } from "@/lib/seo"
import { isSet, site, telHref, waHref } from "@/lib/site"
import { ReplyNote } from "@/components/site/reach"

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const t = getDict(lang).meta
  return pageMeta(lang, "/contact", t.contactTitle, t.contactDescription)
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = getDict(lang)
  const t = dict.contact
  const link = "text-gold underline underline-offset-4"

  const rows: { label: string; value: string; href?: string; ltr?: boolean; more?: { href: string; label: string } }[] = [
    { label: t.legalName, value: site.name },
    {
      label: t.address,
      value: lang === "ar" ? site.addressAr : site.address,
      more: { href: site.googleProfile, label: t.map },
    },
    { label: t.whatsapp, value: site.whatsapp, href: isSet(site.whatsapp) ? waHref(site.whatsapp) : undefined, ltr: true },
    { label: dict.reach.phone, value: site.whatsapp, href: isSet(site.whatsapp) ? telHref(site.whatsapp) : undefined, ltr: true },
    { label: t.hours, value: lang === "ar" ? site.hoursAr : site.hours },
  ]

  const jsonLd = pageJsonLd(lang, "ContactPage", "/contact", t.title, dict.meta.contactDescription)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldText(jsonLd) }} />
      <PageHead title={t.title} sub={t.sub} />
      <div className="wrap pt-12 md:pt-16">
        <Intelligence key={lang} t={dict.helper} lang={lang} heading="h2" />
      </div>
      <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <Suspense fallback={null}>
          <QuoteForm t={dict.form} lang={lang} connected={formsConnected} />
        </Suspense>
        <aside aria-labelledby="business-details" className="h-fit rounded-3xl border border-border bg-card p-6 md:p-10">
          <h2 id="business-details" className="font-heading text-2xl font-bold">
            {t.detailsTitle}
          </h2>
          <dl className="mt-6 grid gap-4">
            {rows.map((r) => (
              <div key={r.label}>
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="mt-0.5 font-medium">
                  {r.href ? (
                    <a href={r.href} className={link}>
                      <bdi dir="ltr">{r.value}</bdi>
                    </a>
                  ) : r.ltr ? (
                    <bdi dir="ltr">{r.value}</bdi>
                  ) : (
                    r.value
                  )}
                  {r.more && (
                    <a href={r.more.href} target="_blank" rel="noopener" className={`${link} mt-1 block w-fit text-sm`}>
                      {r.more.label}
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ReplyNote t={dict.reach} className="mt-6" />
        </aside>
      </div>
      <Reviews t={dict.reviews} lang={lang} />
    </>
  )
}
