import Link from "next/link"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import { isSet, site } from "@/lib/site"

/**
 * Floating Print Request button: a shopping cart with a printer inside, in gold.
 * Sits directly above the floating WhatsApp button (same right edge, same size) and
 * follows it above the cookie banner via --consent-space. It bounces on its own beat,
 * offset from WhatsApp's, and carries a "Print request" tag so it reads at a glance.
 * Motion stops for visitors who ask for reduced motion (global rule in globals.css).
 */
export function PrintRequestButton({ lang, t }: { lang: Locale; t: Dict["printButton"] }) {
  // With no WhatsApp button the print button takes its place in the corner.
  const stacked = isSet(site.whatsapp)
  const bottom = stacked
    ? "bottom-[calc(var(--consent-space,0px)_+_5.5rem)] md:bottom-[calc(var(--consent-space,0px)_+_6.75rem)] lg:bottom-[6.75rem]"
    : "bottom-[calc(var(--consent-space,0px)_+_1.25rem)] md:bottom-[calc(var(--consent-space,0px)_+_1.75rem)] lg:bottom-7"
  return (
    <Link
      href={`/${lang}/print-quote`}
      aria-label={t.aria}
      title={t.aria}
      data-track="floating print button"
      className={`pr-bounce group fixed right-5 z-40 grid size-14 place-items-center rounded-full bg-[image:var(--gold-grad)] text-ink shadow-lg shadow-gold-deep/70 ring-2 ring-gold-light/70 transition-[bottom] duration-300 focus-visible:outline-foreground md:right-7 md:size-16 ${bottom}`}
    >
      <span aria-hidden="true" className="pr-ring absolute inset-0 rounded-full bg-gold" />
      {/* Tag to the left of the button in both languages, like the button's own position. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-full mr-2.5 -translate-y-1/2 rounded-full border border-gold/60 bg-ink/90 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-gold-light shadow-lg backdrop-blur md:text-sm"
      >
        {t.label}
      </span>
      <CartPrinterIcon className="relative size-8 transition-[scale] duration-300 group-hover:scale-110 md:size-9" />
    </Link>
  )
}

/** A shopping cart carrying a printer, with a sheet coming out of the printer. */
function CartPrinterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* cart */}
      <path d="M1.5 3h2.3l2.3 11.4a1.4 1.4 0 0 0 1.4 1.1h9.6a1.4 1.4 0 0 0 1.4-1.1L20.6 7H15.6" />
      <path d="M5 7h2.4" />
      <circle cx="8.6" cy="19.6" r="1.4" />
      <circle cx="17" cy="19.6" r="1.4" />
      {/* printer inside the cart */}
      <path d="M10 8V4.8h5.2V8" />
      <rect x="8" y="8" width="9.2" height="4.4" rx="1" />
      <path d="M10 11h5.2v3.2H10z" fill="currentColor" stroke="none" opacity="0.35" />
      <path d="M10 11v3.2h5.2V11" />
      <circle cx="15.3" cy="9.6" r="0.45" fill="currentColor" stroke="none" />
    </svg>
  )
}
