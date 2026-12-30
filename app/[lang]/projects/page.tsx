import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check, MapPin } from "lucide-react"
import { getDict } from "@/content"
import { getCaseStudy } from "@/content/case-studies"
import { getIndustry } from "@/content/industries"
import { getLanding } from "@/content/landings"
import { getProduct } from "@/content/products"
import { LazyVideo } from "@/components/site/lazy-video"
import { isPanoramic, projects, type Project } from "@/content/projects"
import { PageHead } from "@/components/site/sections"
import { hasLocale, type Locale } from "@/lib/i18n"
import { ldText, pageJsonLd, pageMeta, siteUrl } from "@/lib/seo"

// Anchor text for a project's related page: the service or product page's own heading.
function linkLabel(link: string, lang: Locale) {
  const [, section, slug] = link.split("/")
  if (section === "products") return getProduct(slug)?.[lang].h1
  if (section === "riyadh") return getLanding(slug)?.[lang].h1
  if (section === "industries") return getIndustry(slug)?.[lang].h1
}

// Saudi time, so Google is not left to guess the time zone of a date-only value.
const uploadDate = (date: string) => `${date}T00:00:00+03:00`

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const t = getDict(lang).projectsPage
  return { ...pageMeta(lang, "/projects", t.metaTitle, t.metaDescription), title: { absolute: t.metaTitle } }
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDict(lang).projectsPage

  // Lets each project video appear in Google's video results.
  const videoLd = projects.flatMap(({ media: m, ...p }) =>
    m.kind === "video"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: p[lang].title,
            description: p[lang].summary,
            thumbnailUrl: `${siteUrl}${m.poster}`,
            contentUrl: `${siteUrl}${m.src}`,
            uploadDate: uploadDate(m.uploaded),
            duration: `PT${m.durationSeconds}S`,
            inLanguage: lang,
            publisher: { "@id": `${siteUrl}/#business` },
          },
        ]
      : [],
  )

  const pageLd = pageJsonLd(lang, "CollectionPage", "/projects", t.title, t.sub, {
    hasPart: projects.map(({ slug, media: m, ...p }) => ({
      "@type": "CreativeWork",
      name: p[lang].title,
      description: p[lang].summary,
      url: `${siteUrl}/${lang}/projects#${slug}`,
      image: `${siteUrl}${m.kind === "video" ? m.poster : m.src}`,
      creator: { "@id": `${siteUrl}/#business` },
      ...(p[lang].location && { contentLocation: { "@type": "Place", name: p[lang].location } }),
    })),
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText([...pageLd, ...videoLd]) }}
      />
      <PageHead title={t.title} sub={t.sub} />
      <div className="wrap grid gap-10 py-16 md:py-24">
        {projects.map((p, i) => {
          const c = p[lang]
          const portrait = p.media.height > p.media.width
          // Panoramic photos run across the whole card, with the text underneath.
          const wide = isPanoramic(p.media)
          return (
            <article
              key={p.slug}
              id={p.slug}
              aria-labelledby={`${p.slug}-title`}
              className={`grid gap-8 rounded-3xl border border-border bg-card p-6 md:items-center md:gap-14 md:p-10 ${
                wide
                  ? ""
                  : portrait
                    ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                    : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
              }`}
            >
              <ProjectMedia project={p} title={c.title} alt={c.alt} videoLabel={t.video} portrait={portrait} first={i === 0} />
              <div className={wide ? "max-w-3xl" : undefined}>
                {c.location && (
                  <p className="eyebrow mb-4">
                    <MapPin aria-hidden="true" className="size-4" />
                    {c.location}
                  </p>
                )}
                <h2 id={`${p.slug}-title`} className="text-4xl font-extrabold md:text-5xl">
                  {c.title}
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">{c.summary}</p>
                <h3 className="mt-8 font-heading text-lg font-bold">{t.scope}</h3>
                <ul className="mt-4 grid gap-2.5">
                  {c.scope.map((s) => (
                    <li key={s} className="flex gap-3 text-muted-foreground">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                      {s}
                    </li>
                  ))}
                </ul>
                {getCaseStudy(p.slug) && (
                  <Link href={`/${lang}/projects/${p.slug}`} className="btn btn-line mt-8">
                    {getCaseStudy(p.slug)?.[lang].link}
                    <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
                  </Link>
                )}
                {p.links && (
                  <ul className="mt-8 grid gap-3">
                    {p.links.map((link) => (
                      <li key={link}>
                        <Link
                          href={`/${lang}${link}`}
                          className="inline-flex items-center gap-2 font-semibold text-gold underline-offset-4 hover:underline"
                        >
                          {linkLabel(link, lang)}
                          <ArrowRight aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          )
        })}

        <div className="rounded-3xl border border-gold/40 bg-gold/8 p-6 text-center md:p-10">
          <h2 className="text-3xl font-extrabold md:text-4xl">{t.cta}</h2>
          <Link href={`/${lang}/contact#service=event`} className="btn btn-gold mt-6">
            {t.ctaButton}
            <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </>
  )
}

function ProjectMedia({
  project: { media: m },
  title,
  alt,
  videoLabel,
  portrait,
  first,
}: {
  project: Project
  title: string
  alt?: string
  videoLabel: string
  portrait: boolean
  /** The first project is at the top of the page: its picture loads straight away. */
  first: boolean
}) {
  const frame = `w-full overflow-hidden rounded-2xl border border-border bg-ink ${portrait ? "mx-auto max-w-sm" : ""}`
  if (m.kind === "photo") {
    return (
      <div className={frame}>
        <Image
          src={m.src}
          alt={alt ?? title}
          width={m.width}
          height={m.height}
          loading={first ? "eager" : "lazy"}
          sizes={
            isPanoramic(m)
              ? "(min-width: 1280px) 1200px, 100vw"
              : "(min-width: 1280px) 680px, (min-width: 768px) 56vw, 100vw"
          }
          className="h-auto w-full"
        />
      </div>
    )
  }
  return (
    <div className={frame}>
      <LazyVideo src={m.src} poster={m.poster} width={m.width} height={m.height} label={`${videoLabel}: ${title}`} eager={first} />
    </div>
  )
}
