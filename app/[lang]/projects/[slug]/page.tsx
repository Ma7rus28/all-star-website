import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { getDict } from "@/content"
import { caseStudies, getCaseStudy } from "@/content/case-studies"
import { getLanding } from "@/content/landings"
import { getProduct } from "@/content/products"
import { projects } from "@/content/projects"
import { LazyVideo } from "@/components/site/lazy-video"
import { CallButton, ReplyNote } from "@/components/site/reach"
import { hasLocale, locales } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta, siteUrl } from "@/lib/seo"

export const dynamicParams = false

export const generateStaticParams = () => locales.flatMap((lang) => caseStudies.map(({ slug }) => ({ lang, slug })))

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params
  const c = hasLocale(lang) ? getCaseStudy(slug)?.[lang] : undefined
  if (!hasLocale(lang) || !c) return {}
  return { ...pageMeta(lang, `/projects/${slug}`, c.title, c.description), title: { absolute: c.title } }
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params
  const study = getCaseStudy(slug)
  const project = projects.find((p) => p.slug === slug)
  if (!hasLocale(lang) || !study || !project) notFound()
  const t = getDict(lang)
  const c = study[lang]
  const p = project[lang]
  const m = project.media
  const url = `${siteUrl}/${lang}/projects/${slug}`

  const [page, crumbs] = pageJsonLd(lang, "WebPage", `/projects/${slug}`, c.h1, p.summary, {
    mainEntity: {
      "@type": "CreativeWork",
      name: c.h1,
      description: p.summary,
      url,
      image: study.images.map((i) => `${siteUrl}${i.src}`),
      creator: { "@id": `${siteUrl}/#business` },
    },
  })
  const [home, self] = (crumbs as { itemListElement: object[] }).itemListElement
  const jsonLd = [
    page,
    {
      ...crumbs,
      itemListElement: [
        home,
        { "@type": "ListItem", position: 2, name: t.nav.projects, item: `${siteUrl}/${lang}/projects` },
        { ...self, position: 3 },
      ],
    },
    ...(m.kind === "video"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: c.h1,
            description: p.summary,
            thumbnailUrl: `${siteUrl}${m.poster}`,
            contentUrl: `${siteUrl}${m.src}`,
            uploadDate: `${m.uploaded}T00:00:00+03:00`,
            duration: `PT${m.durationSeconds}S`,
            inLanguage: lang,
            publisher: { "@id": `${siteUrl}/#business` },
          },
        ]
      : []),
  ]
  const List = study.details ? "ul" : "ol"
  const h2 = "text-3xl font-extrabold md:text-4xl"

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldText(jsonLd) }} />
      <header className="dots border-b border-border pt-36 pb-14 md:pt-44 md:pb-20">
        <div
          className={`wrap grid gap-10 md:gap-14 ${m.kind === "video" ? "md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:items-center" : ""}`}
        >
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
                  <Link href={`/${lang}/projects`} className="underline-offset-4 hover:text-foreground hover:underline">
                    {t.nav.projects}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {p.title}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">{c.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/${lang}/contact`} className="btn btn-gold">
                {t.projectsPage.ctaButton}
                <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
              </Link>
              <CallButton t={t.reach} />
            </div>
            <ReplyNote t={t.reach} className="mt-4" />
          </div>
          {m.kind === "video" ? (
            <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-ink">
              <LazyVideo
                src={m.src}
                poster={m.poster}
                width={m.width}
                height={m.height}
                label={`${t.projectsPage.video}: ${p.title}`}
                eager
              />
            </div>
          ) : (
            <Image
              src={m.src}
              alt={p.alt ?? p.title}
              width={m.width}
              height={m.height}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 1200px, 92vw"
              className="h-auto w-full rounded-2xl border border-border"
            />
          )}
        </div>
      </header>

      <div className="wrap grid gap-16 py-16 md:gap-20 md:py-24">
        <section aria-labelledby="brief" className="max-w-3xl">
          <h2 id="brief" className={h2}>
            {c.brief.title}
          </h2>
          {c.brief.text.map((s) => (
            <p key={s} className="mt-5 text-lg text-muted-foreground">
              {s}
            </p>
          ))}
        </section>

        <section aria-labelledby="steps">
          <h2 id="steps" className={h2}>
            {c.stepsTitle}
          </h2>
          <List className="mt-8 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <li key={s.title} className="overflow-hidden rounded-2xl border border-border bg-card">
                <Image
                  {...study.images[i]}
                  alt={s.alt}
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 31vw, 92vw"
                  className="h-auto w-full"
                />
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold">
                    {study.details ? s.title : `${i + 1}. ${s.title}`}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </List>
        </section>

        <section aria-labelledby="result" className="max-w-3xl">
          <h2 id="result" className={h2}>
            {c.result.title}
          </h2>
          {c.result.text.map((s) => (
            <p key={s} className="mt-5 text-lg text-muted-foreground">
              {s}
            </p>
          ))}
          <ul className="mt-8 grid gap-3">
            {project.links
              ?.filter((l) => l.startsWith("/products/") || l.startsWith("/riyadh/"))
              .map((l) => (
                <li key={l}>
                  <Link
                    href={`/${lang}${l}`}
                    className="inline-flex items-center gap-2 font-semibold text-gold underline-offset-4 hover:underline"
                  >
                    {(l.startsWith("/riyadh/") ? getLanding : getProduct)(l.split("/")[2])?.[lang].h1}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        <section aria-labelledby="order" className="rounded-3xl border border-gold/40 bg-gold/8 p-6 md:p-10">
          <h2 id="order" className={h2}>
            {c.order.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{c.order.text}</p>
          <ul className="mt-5 grid gap-2.5">
            {c.order.points.map((s) => (
              <li key={s} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                {s}
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/contact`} className="btn btn-gold mt-8">
            {t.projectsPage.ctaButton}
            <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
          </Link>
        </section>
      </div>
    </>
  )
}
