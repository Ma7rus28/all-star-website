"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import type { Dict } from "@/content"
import type { Product } from "@/content/products"
import { catIcons, ProductVisual } from "@/components/site/product-visual"
import { useReflow } from "./use-reflow"
import { GlidePill } from "@/components/site/glide-pill"
import { HoldButton } from "@/components/site/hold-button"
import { SaveHeart } from "@/components/site/save-heart"
import type { Locale } from "@/lib/i18n"
import { clearSaved, toggleSaved, useSaved } from "@/lib/saved"
import { isSet, site, waHref } from "@/lib/site"
import { usePresence } from "@/lib/presence"
import { cn } from "@/lib/utils"

export type CatalogueItem = {
  slug: string
  cat: Product["cat"]
  name: string
  desc: string
  photo: Product["photo"]
}

export function Catalogue({
  t,
  lang,
  items: all,
  quoteMessage,
  pageBase,
}: {
  t: Dict["catalogue"]
  lang: Locale
  items: CatalogueItem[]
  /** Opening of the WhatsApp quote message; the product name and its page link follow. */
  quoteMessage: string
  /** Absolute site URL with the language, for the product link in that message. */
  pageBase: string
}) {
  const [filter, setFilter] = useState("all")
  const { list, ghosts, capture } = useReflow(filter)
  const pick = (id: string) => {
    capture()
    setFilter(id)
  }
  const saved = useSaved()
  const savedItems = all.filter((i) => saved.includes(i.slug))
  const savedBar = usePresence(savedItems.length > 0)

  // The header's Catalogue dropdown links to `#catalogue-<filter id>`: select that filter and scroll here.
  // "instant" overrides the site's CSS smooth scrolling, which images loading above can cut short.
  useEffect(() => {
    const go = () => document.getElementById("catalogue")?.scrollIntoView({ behavior: "instant" })
    const apply = (initial: boolean) => {
      const m = window.location.hash.match(/^#catalogue-([a-z]+)$/)
      if (!m || !t.filters.some((f) => f.id === m[1])) return
      setFilter(m[1])
      if (!initial) return go()
      // Coming from another page: the router and images move the page after hydration, so jump again as it settles.
      const timers = [100, 500, 1200].map((ms) => setTimeout(go, ms))
      const cancel = () => timers.forEach(clearTimeout)
      window.addEventListener("wheel", cancel, { once: true, passive: true })
      window.addEventListener("touchstart", cancel, { once: true, passive: true })
    }
    apply(true)
    const onHash = () => apply(false)
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [t.filters])
  const items = all.filter((i) => filter === "all" || i.cat === filter)
  const labelOf = (cat: string) => t.filters.find((f) => f.id === cat)?.label ?? cat

  return (
    <div className="mt-10">
      <div role="group" aria-label={t.filterLabel} className="relative flex flex-wrap gap-2.5">
        <GlidePill active={filter} />
        {t.filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            data-active={filter === f.id}
            onClick={() => pick(f.id)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors",
              filter === f.id
                ? "border-foreground bg-foreground text-background"
                : "border-border hover:border-foreground/60"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
        <span key={items.length} className="badge-pop">{items.length}</span> {t.count}
      </p>
      <div className="relative mt-6">
      <ul ref={list} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = catIcons[item.cat]
          return (
            <li
              key={item.slug}
              data-tilt=""
              data-spot=""
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/15"
              style={{ animation: "word-in 0.4s ease-out" }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <ProductVisual
                  photo={item.photo}
                  cat={item.cat}
                  alt={item.name}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className={cn(
                    "object-cover transition-transform duration-500",
                    item.photo?.zoom ? "scale-[1.45] group-hover:scale-[1.52]" : "group-hover:scale-105"
                  )}
                />
                <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                  <Icon aria-hidden="true" className="size-3.5 text-gold" />
                  {labelOf(item.cat)}
                </span>
                <span className="absolute end-2 top-2">
                  <SaveHeart
                    on={saved.includes(item.slug)}
                    label={`${t.save}: ${item.name}`}
                    onToggle={() => toggleSaved(item.slug)}
                  />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-lg font-bold">
                <Link href={`/${lang}/products/${item.slug}`} className="underline-offset-4 hover:underline">
                  {item.name}
                </Link>
              </h3>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">{item.desc}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 pt-4 text-[0.9375rem] font-semibold">
                <Link
                  href={`/${lang}/products/${item.slug}`}
                  aria-label={`${t.details}: ${item.name}`}
                  className="inline-flex min-h-11 items-center text-gold underline underline-offset-4"
                >
                  {t.details}
                </Link>
                {/* WhatsApp like the product page button: a contact link per product would give Google
                    about 70 near-identical contact URLs per language to crawl. */}
                <a
                  href={
                    isSet(site.whatsapp)
                      ? `${waHref(site.whatsapp)}?text=${encodeURIComponent(`${quoteMessage} ${item.name}.\n${pageBase}/products/${item.slug}`)}`
                      : `/${lang}/contact`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.ask}: ${item.name}`}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {t.ask}
                </a>
              </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div ref={ghosts} aria-hidden="true" inert className="pointer-events-none absolute inset-0" />
      </div>
      {/* Sticks to the bottom of the screen while the catalogue is in view, clear of the WhatsApp button
          (always at the right) and the cookie banner. Placed after the list so saving never moves the cards. */}
      {savedBar.mounted && (
        <div {...savedBar.props} className="sheet-spring sticky bottom-[calc(var(--consent-space,0px)_+_1.25rem)] z-30 mt-6 mr-18 grid w-fit grid-cols-[auto_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[auto_auto_auto] rounded-3xl border border-gold/50 bg-ink/95 py-2.5 ps-5 pe-2.5 shadow-xl shadow-black/50">
          <p className="font-semibold" aria-live="polite" aria-atomic="true">
            {t.saved}: <span key={savedItems.length} className="badge-pop">{savedItems.length}</span>
          </p>
          <a
            href={
              isSet(site.whatsapp)
                ? `${waHref(site.whatsapp)}?text=${encodeURIComponent(`${quoteMessage}:\n${savedItems.map((i) => `- ${i.name}`).join("\n")}`)}`
                : `/${lang}/contact`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="gold-fill order-last col-span-2 -ms-2.5 inline-flex min-h-11 items-center justify-center rounded-full sm:order-none sm:col-span-1 sm:ms-0 px-5 text-[0.9375rem] font-semibold"
          >
            {t.ask}
          </a>
          <HoldButton onConfirm={clearSaved}>{t.holdToClear}</HoldButton>
        </div>
      )}
    </div>
  )
}
