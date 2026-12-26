"use client"

import { useEffect, useRef, useState } from "react"
import { BadgePercent, Check, Copy, MessageCircle, Plus, X } from "lucide-react"
import type { Gift, GiftOrderCopy } from "@/content/gift-order"
import type { Locale } from "@/lib/i18n"
import { latinDigits, longDate, today } from "@/lib/quote-input"
import { site, waHref } from "@/lib/site"
import { cn } from "@/lib/utils"
import { describedBy, Field } from "./form-bits"
import { ProductVisual } from "./product-visual"

type Line = { slug: string; qty: string; item: string }

const quickQty = [50, 100, 250, 500, 1000]
/** The owner's rule is "over 500 pieces", so 500 itself does not count. */
const bulkOver = 500
const inputClass = "field w-full min-w-0 rounded-xl border border-border bg-transparent px-4 aria-invalid:border-destructive"
const chipClass = (on: boolean) =>
  cn(
    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors",
    on ? "gold-fill border-gold" : "border-border hover:border-foreground/50"
  )

/** Pick gifts, set quantities, and send the list as one WhatsApp message. Nothing is stored or sent before that. */
export function GiftOrder({ t, lang, gifts }: { t: GiftOrderCopy["form"]; lang: Locale; gifts: Gift[] }) {
  const [lines, setLines] = useState<Line[]>([])
  const [d, setD] = useState({ logo: "", date: "", city: "", name: "", notes: "" })
  // Errors show once the visitor tries to send, then clear as they are fixed.
  const [tries, setTries] = useState(0)
  const tried = tries > 0
  const [copied, setCopied] = useState<"" | "done" | "blocked">("")
  const root = useRef<HTMLDivElement>(null)

  // Product pages link here with `#gift=<slug>`: start with that gift picked, at the quantities.
  useEffect(() => {
    const read = () => {
      const slug = new URLSearchParams(window.location.hash.slice(1)).get("gift")
      if (!slug || !gifts.some((g) => g.slug === slug)) return
      setLines((v) => (v.some((l) => l.slug === slug) ? v : [...v, { slug, qty: "", item: "" }]))
      requestAnimationFrame(() => document.getElementById("gift-quantities")?.scrollIntoView({ behavior: "instant" }))
    }
    const id = setTimeout(read, 100)
    window.addEventListener("hashchange", read)
    return () => {
      clearTimeout(id)
      window.removeEventListener("hashchange", read)
    }
  }, [gifts])

  useEffect(() => {
    if (!tries) return
    const first = root.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? root.current?.querySelector<HTMLElement>("[data-gift]")
    first?.focus()
  }, [tries])

  const changed = () => setCopied("")
  const toggle = (slug: string) => {
    changed()
    setLines((v) => (v.some((l) => l.slug === slug) ? v.filter((l) => l.slug !== slug) : [...v, { slug, qty: "", item: "" }]))
  }
  const edit = (slug: string, patch: Partial<Line>) => {
    changed()
    setLines((v) => v.map((l) => (l.slug === slug ? { ...l, ...patch } : l)))
  }
  const detail = (patch: Partial<typeof d>) => {
    changed()
    setD((v) => ({ ...v, ...patch }))
  }

  const rows = lines.map((l) => {
    const gift = gifts.find((g) => g.slug === l.slug)!
    const n = Number(l.qty)
    return { ...l, gift, n, ok: n >= 1, bulk: gift.bulk && n > bulkOver, amount: t.pieces.replace("{n}", n.toLocaleString("en-US")) }
  })
  const dateBad = !!d.date && d.date < today()
  const valid = rows.length > 0 && rows.every((r) => r.ok) && !dateBad

  const comma = lang === "ar" ? "، " : ", "
  const message = [
    t.message,
    "",
    ...rows.map((r, i) => `${i + 1}. ${r.gift.name}: ${[r.amount + (r.bulk ? ` (${t.bulkShort})` : ""), r.item.trim()].filter(Boolean).join(comma)}`),
    "",
    ...(
      [
        [t.rows.logo, d.logo],
        [t.rows.date, longDate(d.date, lang)],
        [t.rows.city, d.city.trim()],
        [t.rows.name, d.name.trim()],
        [t.rows.notes, d.notes.trim()],
      ] as const
    )
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
  ]
    .join("\n")
    .trim()

  /** Shows what is missing; the effect above then moves to the first problem. */
  const showErrors = () => setTries((n) => n + 1)
  const copy = async () => {
    if (!valid) return showErrors()
    try {
      await navigator.clipboard.writeText(message)
      setCopied("done")
    } catch {
      setCopied("blocked")
    }
  }

  const sendInner = (
    <>
      <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
      {t.send}
    </>
  )
  const heading = "text-2xl font-extrabold md:text-3xl"

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start">
      <div className="grid gap-14">
        <section aria-labelledby="gift-pick">
          <h2 id="gift-pick" className={heading}>
            {t.pick}
          </h2>
          <p className="mt-2 text-muted-foreground">{t.pickNote}</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {gifts.map((g) => {
              const on = lines.some((l) => l.slug === g.slug)
              return (
                <li key={g.slug}>
                  <button
                    type="button"
                    data-gift=""
                    aria-pressed={on}
                    onClick={() => toggle(g.slug)}
                    className={cn(
                      "group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card text-start transition-colors",
                      on ? "border-gold ring-2 ring-gold" : "border-border hover:border-foreground/50"
                    )}
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden bg-muted">
                      <ProductVisual photo={g.photo} cat={g.cat} alt="" sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 45vw" className={g.photo?.zoom ? "scale-[1.45] object-cover" : "object-cover"} />
                      <span aria-hidden="true" className={cn("absolute end-2 top-2 grid size-8 place-items-center rounded-full border", on ? "gold-fill border-gold" : "border-border bg-card")}>
                        {on ? <Check className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </span>
                    <span className="p-3 text-[0.9375rem] font-semibold sm:p-4">{g.name}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          {tried && rows.length === 0 && (
            <p role="alert" className="mt-4 font-medium text-destructive">
              {t.errors.none}
            </p>
          )}
        </section>

        <section aria-labelledby="gift-quantities">
          <h2 id="gift-quantities" className={cn(heading, "scroll-mt-28")}>
            {t.qty}
          </h2>
          {rows.length === 0 ? (
            <p className="mt-2 text-muted-foreground">{t.qtyEmpty}</p>
          ) : (
            <ul className="mt-6 grid gap-4">
              {rows.map((r) => {
                const error = tried && !r.ok ? t.errors.qty : undefined
                const id = `qty-${r.slug}`
                return (
                  <li key={r.slug} role="group" aria-label={r.gift.name} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="pt-2 font-heading text-lg font-bold">{r.gift.name}</h3>
                      <button type="button" onClick={() => toggle(r.slug)} aria-label={`${t.remove}: ${r.gift.name}`} className="-me-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-foreground/10">
                        <X aria-hidden="true" className="size-5" />
                      </button>
                    </div>
                    <div className="mt-4 grid items-start gap-5 sm:grid-cols-2">
                      <Field id={id} label={t.qtyLabel} error={error}>
                        <input
                          id={id}
                          value={r.qty}
                          onChange={(e) => edit(r.slug, { qty: latinDigits(e.target.value).replace(/\D/g, "").slice(0, 7) })}
                          inputMode="numeric"
                          autoComplete="off"
                          aria-invalid={!!error}
                          aria-describedby={describedBy(id, undefined, error)}
                          className={inputClass}
                        />
                      </Field>
                      <Field id={`item-${r.slug}`} label={t.item} optionalText={t.optional} hint={`${t.example} ${r.gift.example}`}>
                        <input id={`item-${r.slug}`} value={r.item} onChange={(e) => edit(r.slug, { item: e.target.value })} maxLength={120} autoComplete="off" aria-describedby={`item-${r.slug}-hint`} className={inputClass} />
                      </Field>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {quickQty.map((n) => (
                        <button key={n} type="button" aria-pressed={r.n === n} onClick={() => edit(r.slug, { qty: String(n) })} className={chipClass(r.n === n)}>
                          {n.toLocaleString("en-US")}
                        </button>
                      ))}
                    </div>
                    <p role="status" className={cn("flex gap-2 font-medium", r.bulk && "mt-4")}>
                      {r.bulk && (
                        <>
                          <BadgePercent aria-hidden="true" className="size-5 shrink-0 text-gold" />
                          {t.bulk}
                        </>
                      )}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section aria-labelledby="gift-details">
          <h2 id="gift-details" className={heading}>
            {t.details}
          </h2>
          <p className="mt-2 text-muted-foreground">{t.detailsNote}</p>
          <div role="group" aria-labelledby="gift-logo" className="mt-6">
            <p id="gift-logo" className="text-[0.9375rem] font-semibold">
              {t.logo}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {t.logoOptions.map((o) => (
                <button key={o} type="button" aria-pressed={d.logo === o} onClick={() => detail({ logo: d.logo === o ? "" : o })} className={chipClass(d.logo === o)}>
                  {o}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid items-start gap-5 sm:grid-cols-2">
            <Field id="gift-date" label={t.date} error={dateBad ? t.errors.date : undefined}>
              <input id="gift-date" type="date" value={d.date} onChange={(e) => detail({ date: e.target.value })} aria-invalid={dateBad} aria-describedby={dateBad ? "gift-date-error" : undefined} className={inputClass} />
            </Field>
            <Field id="gift-city" label={t.city}>
              <input id="gift-city" value={d.city} onChange={(e) => detail({ city: e.target.value })} maxLength={60} autoComplete="address-level2" className={inputClass} />
            </Field>
            <Field id="gift-name" label={t.name}>
              <input id="gift-name" value={d.name} onChange={(e) => detail({ name: e.target.value })} maxLength={80} autoComplete="name" className={inputClass} />
            </Field>
            <Field id="gift-notes" label={t.notes}>
              <input id="gift-notes" value={d.notes} onChange={(e) => detail({ notes: e.target.value })} maxLength={300} autoComplete="off" className={inputClass} />
            </Field>
          </div>
        </section>
      </div>

      <section aria-labelledby="gift-summary" className="rounded-3xl border border-gold/50 bg-gold/8 p-6 md:p-8 lg:sticky lg:top-28">
        <h2 id="gift-summary" className="text-2xl font-extrabold">
          {t.summary}
        </h2>
        {rows.length === 0 ? (
          <p className="mt-4 text-muted-foreground">{t.empty}</p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {rows.map((r) => (
              <li key={r.slug} className="py-3">
                <span className="block font-semibold">{r.gift.name}</span>
                <span className="block text-sm text-muted-foreground [overflow-wrap:anywhere]">
                  {r.ok ? r.amount : t.noQty}
                  {r.bulk && ` (${t.bulkShort})`}
                  {r.item.trim() && comma + r.item.trim()}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 grid gap-3">
          {/* A link only once the order is complete, so an unfinished one is never counted as a WhatsApp click. */}
          {valid ? (
            <a href={`${waHref(site.whatsapp)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" data-track="gift order" className="btn btn-gold">
              {sendInner}
            </a>
          ) : (
            <button type="button" onClick={showErrors} className="btn btn-gold">
              {sendInner}
            </button>
          )}
          <button type="button" onClick={copy} className="btn btn-line">
            <Copy aria-hidden="true" className="size-5 shrink-0" />
            {t.copy}
          </button>
        </div>
        <p role="status" className="mt-3 text-sm font-medium text-gold">
          {copied === "done" ? t.copied : copied === "blocked" ? t.copyBlocked : ""}
        </p>
        {copied === "blocked" && <textarea readOnly rows={6} value={message} onFocus={(e) => e.target.select()} aria-label={t.copy} className={cn(inputClass, "mt-2 py-3")} />}
        <p className="mt-3 text-sm text-muted-foreground">{t.after}</p>
      </section>
    </div>
  )
}
