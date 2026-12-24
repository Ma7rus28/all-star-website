import Link from "next/link"
import { Phone } from "lucide-react"
import { isSet, site, telHref } from "@/lib/site"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import type { SearchEntry } from "@/lib/search"
import { SparkMark, Wordmark } from "./illustrations"
import { LangSwitch } from "./lang-switch"
import { MobileNav } from "./mobile-nav"
import { SiteSearch } from "./site-search"
import { CatalogueMenu, type CatalogueLink } from "./catalogue-menu"

export const navLinks = (lang: Locale, t: Dict["nav"]) => [
  { href: `/${lang}/services`, label: t.services },
  { href: `/${lang}/projects`, label: t.projects },
  { href: `/${lang}#process`, label: t.process },
  { href: `/${lang}#catalogue`, label: t.catalogue },
  { href: `/${lang}/offers`, label: t.offers },
  { href: `/${lang}/contact`, label: t.contact },
]

export function Logo({ lang, label }: { lang: Locale; label: string }) {
  return (
    <Link
      href={`/${lang}`}
      aria-label={label}
      className="group inline-flex min-h-11 items-start gap-1.5 whitespace-nowrap"
    >
      {lang === "ar" ? (
        <span aria-hidden="true" className="self-center font-heading text-2xl leading-none font-bold">
          أول <span className="gold-text">ستار</span>
        </span>
      ) : (
        <Wordmark className="h-2.5 w-auto self-center min-[26.01rem]:h-3 sm:h-4" />
      )}
      <SparkMark className="mt-0.5 size-4 shrink-0 sm:size-5 transition-transform duration-700 group-hover:rotate-90" />
    </Link>
  )
}

export function Header({
  lang,
  t,
  search,
  searchIndex,
  cats,
  reach,
}: {
  lang: Locale
  t: Dict["nav"]
  /** Catalogue filters; each becomes a dropdown item under "Catalogue". */
  cats: Dict["catalogue"]["filters"]
  reach: Dict["reach"]
  search: Dict["search"]
  searchIndex: SearchEntry[]
}) {
  const links = navLinks(lang, t)
  const catalogueHref = `/${lang}#catalogue`
  const catLinks: CatalogueLink[] = cats
    .filter((c) => c.id !== "all")
    .map((c) => ({ href: `/${lang}#catalogue-${c.id}`, label: c.label }))
  return (
    <header data-site-header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-ink/75 backdrop-blur-md">
      <div className="wrap flex h-18 items-center justify-between gap-2 sm:gap-3">
        <Logo lang={lang} label={t.home} />
        <nav aria-label={t.primary} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                {l.href === catalogueHref ? (
                  <CatalogueMenu label={l.label} items={catLinks} />
                ) : (
                  <Link
                    href={l.href}
                    className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors hover:bg-white/10 hover:text-foreground ${
                      l.href.endsWith("/offers") ? "text-gold" : "text-muted-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <SiteSearch t={search} index={searchIndex} />
          <LangSwitch key={lang} lang={lang} label={t.switchLabel} />
          {isSet(site.whatsapp) && (
            <a
              href={telHref(site.whatsapp)}
              aria-label={reach.callLabel}
              title={reach.callLabel}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border hover:bg-white/10 sm:size-11"
            >
              <Phone aria-hidden="true" className="size-5" />
            </a>
          )}
          <Link
            href={`/${lang}/contact`}
            className="btn btn-gold hidden min-h-11 px-5 py-2 text-[0.9375rem] whitespace-nowrap sm:inline-flex"
          >
            {t.quote}
          </Link>
          <MobileNav lang={lang} t={t} links={links} catalogueHref={catalogueHref} catLinks={catLinks} />
        </div>
      </div>
    </header>
  )
}
