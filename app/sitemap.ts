import type { MetadataRoute } from "next"
import { cities } from "@/content/cities"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { activeOffers, embedUrl, thumbUrl, videoOffers } from "@/content/offers"
import { products } from "@/content/products"
import { projects } from "@/content/projects"
import { legalSlugs, locales, type Locale } from "@/lib/i18n"
import { contentUpdated, indexablePaths, siteUrl } from "@/lib/seo"
import { site } from "@/lib/site"
import { checkTargets } from "@/lib/targets"

checkTargets([
  ...landings.map((l) => ({ path: `/riyadh/${l.slug}`, target: l.target })),
  ...cities.map((c) => ({ path: `/${c.slug}`, target: c.target })),
  ...industries.map((i) => ({ path: `/industries/${i.slug}`, target: i.target })),
  ...products.map((p) => ({ path: `/products/${p.slug}`, target: p.target })),
])

const legalPaths = new Set<string>(legalSlugs.map((s) => `/${s}`))

// Next.js writes video text into the XML as it is, so an "&" in a title would break the sitemap.
const xmlText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

// The Projects page's videos and photos, so Google can find them without playing the page.
const projectMedia = (lang: Locale) => ({
  images: projects.map(({ media: m }) => `${siteUrl}${m.kind === "video" ? m.poster : m.src}`),
  videos: projects.flatMap(({ media: m, ...p }) =>
    m.kind === "video"
      ? [
          {
            title: xmlText(p[lang].title),
            description: xmlText(p[lang].summary),
            thumbnail_loc: `${siteUrl}${m.poster}`,
            content_loc: `${siteUrl}${m.src}`,
            duration: m.durationSeconds,
            publication_date: `${m.uploaded}T00:00:00+03:00`,
          },
        ]
      : [],
  ),
})

// The Offers page's pictures and YouTube videos.
const offerMedia = (lang: Locale) => ({
  images: activeOffers().flatMap((o) => 
    o.media.kind === "image"
      ? [`${siteUrl}${o.media.src}`]
      : o.media.kind === "gallery"
        ? o.media.images.map((i) => `${siteUrl}${i.src}`)
        : [],
  ),
  videos: videoOffers().map((o) => ({
    title: xmlText(o[lang].title),
    description: xmlText(o[lang].text),
    thumbnail_loc: thumbUrl(o.media.youtubeId),
    player_loc: embedUrl(o.media.youtubeId),
    duration: o.media.durationSeconds,
    publication_date: `${o.media.uploaded}T00:00:00+03:00`,
  })),
})

const cityPhotos = new Map(cities.map((c) => [`/${c.slug}`, c.works.map((w) => `${siteUrl}${w.src}`)]))

// Demo videos on the Riyadh service pages.
const landingMedia = (lang: Locale, path: string) => {
  const l = landings.find((x) => `/riyadh/${x.slug}` === path)
  const v = l?.spotlightVideo
  const c = l?.[lang].spotlight
  if (!v || !c?.videoTitle) return {}
  return {
    images: [`${siteUrl}${v.poster}`],
    videos: [
      {
        title: xmlText(c.videoTitle),
        description: xmlText(c.videoDescription ?? c.intro),
        thumbnail_loc: `${siteUrl}${v.poster}`,
        content_loc: `${siteUrl}${v.src}`,
        duration: v.durationSeconds,
        publication_date: `${v.uploaded}T00:00:00+03:00`,
      },
    ],
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      lastModified: legalPaths.has(path) ? site.legalUpdated : contentUpdated,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority:
        path === "" ? 1 : path === "/services" || path === "/projects" || path === "/offers" || path === "/contact" || path === "/about" ? 0.8 : path.startsWith("/riyadh/") || cityPhotos.has(path) ? 0.9 : path.startsWith("/industries/") ? 0.8 : path.startsWith("/products/") || path.startsWith("/projects/") ? 0.7 : 0.4,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
          "x-default": `${siteUrl}/en${path}`,
        },
      },
      ...(path === "/projects" && projectMedia(lang)),
      ...(path === "/offers" && activeOffers().length > 0 && offerMedia(lang)),
      ...(path.startsWith("/riyadh/") && landingMedia(lang, path)),
      ...(cityPhotos.has(path) && { images: cityPhotos.get(path) }),
    }))
  )
}
