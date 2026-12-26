import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getDict } from "@/content"
import { giftOrder, giftsFor } from "@/content/gift-order"
import { GiftOrder } from "@/components/site/gift-order"
import { ReplyNote } from "@/components/site/reach"
import { PageHead } from "@/components/site/sections"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[lang]/gift-order">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const c = giftOrder[lang]
  return { ...pageMeta(lang, "/gift-order", c.title, c.description), title: { absolute: c.title } }
}

export default async function GiftOrderPage({ params }: PageProps<"/[lang]/gift-order">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const c = giftOrder[lang]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText(pageJsonLd(lang, "CollectionPage", "/gift-order", c.h1, c.description)) }}
      />
      <PageHead title={c.h1} sub={c.sub} />
      <div className="wrap py-16 md:py-24">
        <GiftOrder t={c.form} lang={lang} gifts={giftsFor(lang)} />
        <ReplyNote t={getDict(lang).reach} className="mt-10" />
      </div>
    </>
  )
}
