import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getDict } from "@/content"
import { printQuote } from "@/content/print-quote"
import { PrintQuote } from "@/components/site/print-quote"
import { ReplyNote } from "@/components/site/reach"
import { hasLocale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[lang]/print-quote">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const c = printQuote[lang]
  return { ...pageMeta(lang, "/print-quote", c.title, c.description), title: { absolute: c.title } }
}

export default async function PrintQuotePage({ params }: PageProps<"/[lang]/print-quote">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const { h1, sub, form } = printQuote[lang]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldText(pageJsonLd(lang, "WebPage", "/print-quote", h1, sub)) }} />
      <PrintQuote key={lang} t={{ h1, sub, form }} lang={lang} />
      <div className="wrap pb-16 md:pb-24">
        <ReplyNote t={getDict(lang).reach} />
      </div>
    </>
  )
}
