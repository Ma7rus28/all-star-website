import type { Metadata } from "next"
import { caseStudies } from "@/content/case-studies"
import { cities } from "@/content/cities"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { products } from "@/content/products"
import { locales, type Locale } from "@/lib/i18n"
import { site } from "@/lib/site"

/** Public address of the live site. Set SITE_URL on the host so links in Google point to the real domain. */
// Without SITE_URL, production builds use the real domain (never the .vercel.app address,
// which would point Google at the wrong site); previews use their own URL, local dev uses localhost.
const productionUrl = "https://www.allstar-production.com"
const vercelHost = process.env.VERCEL_URL
export const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_ENV === "production"
    ? productionUrl
    : vercelHost
      ? `https://${vercelHost}`
      : process.env.NODE_ENV === "production"
        ? productionUrl
        : "http://localhost:3000")
).replace(/\/$/, "")

/** Date of the last content change on the site (not the legal pages). Update it with each content release; the sitemap shows it to search engines. */
export const contentUpdated = "2027-01-01"

/** Every indexable page, without the language prefix. */
export const indexablePaths = [
  "",
  "/services",
  "/projects",
  ...caseStudies.map((c) => `/projects/${c.slug}`),
  "/offers",
  "/gift-order",
  "/print-quote",
  "/contact",
  "/about",
  "/sitemap",
  ...landings.map((l) => `/riyadh/${l.slug}`),
  ...cities.map((c) => `/${c.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  ...products.map((p) => `/products/${p.slug}`),
  "/privacy",
  "/terms",
  "/refund-policy",
  "/cookies",
]

const languageLinks = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
  "x-default": `/en${path}`,
})

/** Title, description, canonical address and language alternates for one page. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  const brand = lang === "ar" ? site.nameAr : site.name
  // A page that sets openGraph replaces the layout's, including the image from
  // app/[lang]/opengraph-image.tsx, so name that image here for every page.
  const image = {
    url: `/${lang}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: lang === "ar" ? "أول ستار للإنتاج — فعاليات ومعارض ودعاية في الرياض، السعودية" : "All Star Productions — Events, Exhibitions and Advertising in Riyadh, Saudi Arabia",
  }
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: languageLinks(path) },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: brand,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

/** Structured data that tells Google who the business is and where it is. On every page, so it holds only facts true of the
 *  whole site; `description` is the sentence in the footer. The services are listed on the services page, where they are shown. */
export function businessJsonLd(lang: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#business`,
    name: lang === "ar" ? site.nameAr : site.name,
    alternateName: lang === "ar" ? site.name : site.nameAr,
    description,
    url: `${siteUrl}/${lang}`,
    logo: `${siteUrl}/logo-mark.svg`,
    image: `${siteUrl}/images/projects/haier-product-launch.jpg`,
    telephone: site.whatsapp,
    address: {
      "@type": "PostalAddress",
      streetAddress: lang === "ar" ? site.streetAr : site.street,
      addressLocality: lang === "ar" ? site.cityAr : site.city,
      addressRegion: lang === "ar" ? "منطقة الرياض" : "Riyadh Province",
      postalCode: site.postalCode,
      addressCountry: site.countryCode,
    },
    areaServed: [
      { "@type": "City", name: lang === "ar" ? "الرياض" : "Riyadh" },
      // Cities where we have finished jobs (content/cities.ts).
      ...cities.flatMap((c) => c.areas?.[lang] ?? [c[lang].city]).map((name) => ({ "@type": "City", name })),
      { "@type": "Country", name: lang === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" },
    ],
    currenciesAccepted: "SAR",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "21:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.whatsapp,
      areaServed: "SA",
      availableLanguage: ["Arabic", "English"],
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    hasMap: site.mapsUrl,
    sameAs: [site.googleProfile, site.mapsUrl, site.linkedin, site.instagram, site.threads, site.tiktok, site.x, site.youtube, `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`],
    knowsLanguage: ["en", "ar"],
  }
}

const brandOf = (lang: Locale) => (lang === "ar" ? site.nameAr : site.name)

/** The website itself, so Google shows the company name above the address. Home page only. */
export const websiteJsonLd = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: brandOf(lang),
  alternateName: lang === "ar" ? site.name : site.nameAr,
  url: `${siteUrl}/`,
  inLanguage: ["en", "ar"],
  publisher: { "@id": `${siteUrl}/#business` },
})

/** What kind of page this is, plus its path from the home page. `description` must be text shown on the page
 *  (seo/check_schema.py checks this). `extra` adds the page's own contents. */
export const pageJsonLd = (
  lang: Locale,
  type: "ContactPage" | "CollectionPage" | "AboutPage" | "WebPage",
  path: string,
  name: string,
  description: string,
  extra: object = {},
) => {
  const url = `${siteUrl}/${lang}${path}`
  return [
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": `${url}#page`,
      url,
      name,
      description,
      inLanguage: lang,
      about: { "@id": `${siteUrl}/#business` },
      ...extra,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: brandOf(lang), item: `${siteUrl}/${lang}` },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ]
}

/** Structured data as text that is safe inside a script tag. */
export const ldText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")

/** FAQ structured data, so questions can appear directly in Google results. */
export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
})
