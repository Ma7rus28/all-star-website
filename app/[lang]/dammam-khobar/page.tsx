import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getCity } from "@/content/cities"
import { CityPage } from "@/components/site/city-page"
import { hasLocale } from "@/lib/i18n"
import { pageMeta } from "@/lib/seo"

const city = getCity("dammam-khobar")!

export async function generateMetadata({ params }: PageProps<"/[lang]/dammam-khobar">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const c = city[lang]
  return { ...pageMeta(lang, `/${city.slug}`, c.title, c.description), title: { absolute: c.title } }
}

export default async function Page({ params }: PageProps<"/[lang]/dammam-khobar">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  return <CityPage city={city} lang={lang} />
}
