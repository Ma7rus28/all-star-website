// Builds /llms.txt and /llms-full.txt from the site content, so the summaries AI assistants read
// always match the pages. English only (the Arabic pages mirror the English ones under /ar).
import { caseStudies } from "@/content/case-studies"
import { en } from "@/content/en"
import { cities } from "@/content/cities"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { productExtras } from "@/content/product-faqs"
import { products } from "@/content/products"
import { contentUpdated, siteUrl } from "@/lib/seo"
import { site } from "@/lib/site"

const catLabel = Object.fromEntries(en.catalogue.filters.map((f) => [f.id, f.label])) as Record<string, string>
const catOrder = en.catalogue.filters.map((f) => f.id).filter((id) => id !== "all")
const url = (path: string) => `${siteUrl}/en${path}`

const header = () => `# ${site.name} (${site.nameAr})

> Riyadh-based events, exhibitions and advertising company. One team handles event management, exhibition stand design and build, and advertising production: banner and sticker printing, shop signs, display stands, vehicle branding, branded workwear and corporate gifts. Designed, produced and installed by our own team in Riyadh, delivered across Saudi Arabia. The website is bilingual: English under /en, Arabic under /ar.

- Address: ${site.address}
- WhatsApp and phone: ${site.whatsapp}
- Hours: Saturday to Thursday, 9:00–21:00 (Arabia Standard Time). First reply within 1 hour in working hours.
- Google Maps listing: ${site.mapsUrl}
- LinkedIn: ${site.linkedin}
- Instagram: ${site.instagram}
- Threads: ${site.threads}
- TikTok: ${site.tiktok}
- X: ${site.x}
- YouTube: ${site.youtube}
- Prices are quoted per project. Fixed prices are published only for NFC/QR products: Google review cards from 20 SAR, menu cards from 25 SAR, review stands from 40 SAR, and digital menus and starter websites from 50 SAR.
- Last updated: ${contentUpdated}

## Quick answers

- Where do you work? Riyadh, and anywhere in Saudi Arabia for installation and events.
- Which languages? Arabic and English, including bilingual signs and artwork.
- Do you design, print and install yourselves? Yes: design, printing, fabrication and installation are done by our own team.
- How do I order? Send the quote form at ${url("/contact")} or message us on WhatsApp with what you need, the size or quantity, the date and the location.
`

const productLines = () =>
  catOrder
    .map((cat) => {
      const items = products.filter((p) => p.cat === cat)
      if (!items.length) return ""
      return `### ${catLabel[cat]}\n\n${items.map((p) => `- [${p.en.name}](${url(`/products/${p.slug}`)}): ${p.en.card}`).join("\n")}\n`
    })
    .filter(Boolean)
    .join("\n")

const pageLinks = () => `## Main pages

- [Home](${url("")}): overview, product catalogue, process and reviews
- [Services](${url("/services")}): events, exhibitions, advertising and fit-out
- [Projects](${url("/projects")}): past work with photos and videos
${caseStudies.map((c) => `- [${c.en.h1}](${url(`/projects/${c.slug}`)}): ${c.en.description}`).join("\n")}
- [Offers](${url("/offers")}): current limited offers and featured items, with videos and pictures
- [Gift order](${url("/gift-order")}): pick branded gifts, set quantities and send the list on WhatsApp for a quote
- [Print quote request](${url("/print-quote")}): six questions about a print job, sent as one WhatsApp message
- [Contact and quote request](${url("/contact")})
- [Company facts](${url("/about")}): what we make, where we work, opening hours, how to order and terms
- [All pages](${url("/sitemap")})

## Services in Riyadh

${landings.map((l) => `- [${l.en.h1}](${url(`/riyadh/${l.slug}`)}): ${l.en.description}`).join("\n")}

## Work in other Saudi cities

${cities.map((c) => `- [${c.en.h1}](${url(`/${c.slug}`)}): ${c.en.description}`).join("\n")}

## Industries

${industries.map((i) => `- [${i.en.h1}](${url(`/industries/${i.slug}`)}): ${i.en.description}`).join("\n")}
`

export function llmsTxt() {
  return `${header()}
${pageLinks()}
## Products

${productLines()}
## Optional

- [Full text for AI assistants: every service, product and FAQ](${siteUrl}/llms-full.txt)
- [Arabic home page](${siteUrl}/ar)
- [Sitemap](${siteUrl}/sitemap.xml)
`
}

const qa = (items: { q: string; a: string }[]) => items.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")

export function llmsFullTxt() {
  const landingText = landings
    .map((l) => {
      const c = l.en
      return `## ${c.h1}\n\nURL: ${url(`/riyadh/${l.slug}`)}\n\n${c.intro.join("\n\n")}\n\n${c.servicesTitle}:\n${c.services.map((s) => `- ${s}`).join("\n")}\n\n${c.areaTitle}: ${c.area}\n\n${qa(c.faq)}\n`
    })
    .join("\n")

  const cityText = cities
    .map((x) => {
      const c = x.en
      return `## ${c.h1}\n\nURL: ${url(`/${x.slug}`)}\n\n${c.intro.join("\n\n")}\n\n${c.worksTitle}:\n${x.works.map((w) => `- ${w.en.title}: ${w.en.text}`).join("\n")}\n\n${qa(c.faq)}\n`
    })
    .join("\n")

  const industryText = industries
    .map((i) => `## ${i.en.h1}\n\nURL: ${url(`/industries/${i.slug}`)}\n\n${i.en.intro.join("\n\n")}\n\n${qa(i.en.faq)}\n`)
    .join("\n")

  const productText = products
    .map((p) => {
      const c = p.en
      const extra = productExtras[p.slug]?.en
      return [
        `## ${c.name}`,
        `URL: ${url(`/products/${p.slug}`)}`,
        `Category: ${catLabel[p.cat]}`,
        c.intro,
        ...(extra?.more ?? []),
        `What you get:\n${c.features.map((f) => `- ${f}`).join("\n")}`,
        `Popular uses:\n${c.uses.map((u) => `- ${u}`).join("\n")}`,
        ...(extra ? [qa(extra.faq)] : []),
      ].join("\n\n")
    })
    .join("\n\n")

  return `${header()}
## General questions

${qa(en.faq.items)}

# Services in Riyadh

${landingText}
# Work in other Saudi cities

${cityText}
# Industries

${industryText}
# Products

${productText}
`
}
