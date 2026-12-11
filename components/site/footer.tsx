import Link from "next/link"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import { isSet, site, waHref } from "@/lib/site"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { CookieSettingsButton } from "./cookie-consent"
import { Logo, navLinks } from "./header"

const linkClass =
  "inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"

export function Footer({ lang, dict }: { lang: Locale; dict: Dict }) {
  const t = dict.footer
  const legal = [
    { href: `/${lang}/privacy`, label: t.privacy },
    { href: `/${lang}/terms`, label: t.terms },
    { href: `/${lang}/refund-policy`, label: t.refund },
    { href: `/${lang}/cookies`, label: t.cookies },
    { href: `/${lang}/data-request`, label: t.dataRequest },
  ]

  return (
    <footer className="border-t border-border bg-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr_1.3fr]">
        <div>
          <Logo lang={lang} label={dict.nav.home} />
          <p className="mt-4 max-w-xs text-muted-foreground">{t.blurb}</p>
        </div>
        <nav aria-label={t.company}>
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            {t.company}
          </h2>
          <ul className="mt-3">
            {navLinks(lang, dict.nav).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid content-start gap-10">
          <nav aria-label={dict.riyadh.footerTitle}>
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
              {dict.riyadh.footerTitle}
            </h2>
            <ul className="mt-3">
              {landings.map((l) => (
                <li key={l.slug}>
                  <Link href={`/${lang}/riyadh/${l.slug}`} className={linkClass}>
                    {l[lang].h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={dict.industries.footerTitle}>
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
              {dict.industries.footerTitle}
            </h2>
            <ul className="mt-3">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/${lang}/industries/${i.slug}`} className={linkClass}>
                    {i[lang].h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <nav aria-label={t.legal}>
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            {t.legal}
          </h2>
          <ul className="mt-3">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton label={dict.cookie.settings} className={linkClass} />
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            {t.contact}
          </h2>
          <address className="mt-5 grid gap-2 text-muted-foreground not-italic">
            <span className="font-medium text-foreground">{site.name}</span>
            <span>{lang === "ar" ? site.addressAr : site.address}</span>
            {isSet(site.whatsapp) && (
              <a href={waHref(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {dict.contact.whatsapp} <bdi dir="ltr">{site.whatsapp}</bdi>
              </a>
            )}
          </address>
          <h2 className="mt-8 text-sm font-semibold tracking-wide text-foreground uppercase">
            {t.socials}
          </h2>
          <ul className="mt-3 flex gap-2">
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-[#0A66C2] hover:text-white"
              >
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {lang === "ar" ? site.nameAr : site.name}. {t.rights}
          </p>
          <p>{t.fonts}</p>
        </div>
      </div>
    </footer>
  )
}

/** LinkedIn brand mark (simple-icons path). */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
