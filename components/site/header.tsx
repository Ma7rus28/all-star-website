import Link from "next/link"
import { Phone } from "lucide-react"
import { cities } from "@/content/cities"
import { seasonal } from "@/content/products"
import { isSet, site, telHref } from "@/lib/site"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import { SparkMark, Wordmark } from "./illustrations"
import { LangSwitch } from "./lang-switch"
import { MobileNav } from "./mobile-nav"
import { SiteSearch } from "./site-search"
import type { CatalogueLink } from "./catalogue-menu"
import { DesktopNav } from "./desktop-nav"
import { HeaderCompact } from "./header-compact"
import { Intelligence } from "./intelligence"

export const navLinks = (lang: Locale, t: Dict["nav"]) => [
  { href: `/${lang}/services`, label: t.services },
  { href: `/${lang}/projects`, label: t.projects },
  { href: `/${lang}#process`, label: t.process },
  { href: `/${lang}#catalogue`, label: t.catalogue },
  { href: `/${lang}/print-quote`, label: t.printQuote },
  { href: `/${lang}/offers`, label: t.offers },
  { href: `/${lang}/contact`, label: t.contact },
]

export function Logo({ lang, label }: { lang: Locale; label: string }) {
  return (
    <Link
      href={`/${lang}`}
      aria-label={label}
      className="site-logo group inline-flex min-h-11 items-start gap-1.5 whitespace-nowrap"
    >
      {lang === "ar" ? (
        <span aria-hidden="true" className="self-center font-heading text-2xl leading-none font-bold">
          أول <span className="gold-text">ستار</span>
        </span>
      ) : (
        <Wordmark className="h-2.5 w-auto self-center max-[22.5rem]:h-2 min-[26.01rem]:h-3 sm:h-4" />
      )}
      <SparkMark className="mt-0.5 max-[23.4rem]:hidden size-4 shrink-0 sm:size-5 transition-transform duration-700 group-hover:rotate-90" />
    </Link>
  )
}

export function Header({
  lang,
  t,
  search,
  cats,
  reach,
  helper,
  cityLead,
}: {
  lang: Locale
  t: Dict["nav"]
  /** Catalogue filters; each becomes a dropdown item under "Catalogue". */
  cats: Dict["catalogue"]["filters"]
  reach: Dict["reach"]
  search: Dict["search"]
  helper: Dict["helper"]
  cityLead: string
}) {
  const links = navLinks(lang, t)
  const catalogueHref = `/${lang}#catalogue`
  const catLinks: CatalogueLink[] = cats
    .filter((c) => c.id !== "all")
    .map((c) => ({ href: `/${lang}#catalogue-${c.id}`, label: c.label }))
  catLinks.unshift(...seasonal.map((s) => ({ href: `/${lang}/products/${s.slug}`, label: s[lang], gold: true })))
  return (
    <header data-site-header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-ink/75 backdrop-blur-md">
      <HeaderCompact />
      <div className="site-bar wrap flex h-18 items-center justify-between gap-2">
        <Logo lang={lang} label={t.home} />
        <DesktopNav label={t.primary} links={links} catalogueHref={catalogueHref} catLinks={catLinks} />
        <div className="flex items-center gap-1 max-[22.5rem]:gap-0 sm:gap-2">
          <Intelligence key={`intelligence-${lang}`} t={helper} lang={lang} variant="header" />
          <SiteSearch key={`search-${lang}`} t={search} lang={lang} />
          <LangSwitch key={lang} lang={lang} label={t.switchLabel} />
          {isSet(site.whatsapp) && (
            <a
              href={telHref(site.whatsapp)}
              aria-label={reach.callLabel}
              title={reach.callLabel}
              className="hidden size-10 shrink-0 place-items-center rounded-full border border-border hover:bg-foreground/10 min-[30rem]:grid sm:size-11"
            >
              <Phone aria-hidden="true" className="size-5" />
            </a>
          )}
          <Link
            href={`/${lang}/contact`}
            className="btn btn-gold hidden min-h-11 px-5 py-2 text-[0.9375rem] whitespace-nowrap md:inline-flex"
          >
            {t.quote}
          </Link>
          <MobileNav lang={lang} t={t} callLabel={reach.callLabel} links={links} catalogueHref={catalogueHref} catLinks={catLinks} cityLead={cityLead} cityLinks={cities.map((c) => ({ href: `/${lang}/${c.slug}`, label: c[lang].city }))} />
        </div>
      </div>
    </header>
  )
}
