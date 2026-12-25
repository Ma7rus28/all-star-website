"use client"

import { track } from "@vercel/analytics"
import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Check, Copy, Pencil, X } from "lucide-react"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import type { SearchEntry } from "@/lib/search"
import { loadSearchIndex } from "@/lib/search-client"
import { isSet, site, waHref } from "@/lib/site"
import { suggestProducts } from "@/lib/suggest"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

const steps = ["product", "use", "qty", "size", "spec", "when", "summary"] as const
type Step = (typeof steps)[number]

const blank = { product: "", options: [] as string[], use: "", qty: "", size: "", picks: [] as string[], spec: "", date: "", city: "", name: "", notes: "" }

const latinDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

export function QuoteHelperPanel({
  t,
  lang,
  product,
  open,
  onOpenChange,
  onClosed,
}: {
  t: Dict["helper"]
  lang: Locale
  product?: { name: string; options: string[] }
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Puts keyboard focus back on the button that opened the helper. */
  onClosed: () => void
}) {
  const fresh = () => ({ ...blank, product: product?.name ?? "", options: product?.options ?? [] })
  const [a, setA] = useState(fresh)
  const [step, setStep] = useState<Step>(product ? "use" : "product")
  // True once the summary has been seen: changing one answer then goes straight back to it.
  const [seen, setSeen] = useState(false)
  const [text, setText] = useState("")
  const [group, setGroup] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState<"" | "done" | "blocked">("")
  const [catalogue, setCatalogue] = useState<SearchEntry[]>([])
  const headingRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    track("Quote helper opened", { page: window.location.pathname })
    // If this fails, the visitor can still go on with their own words.
    loadSearchIndex(lang).then((all) => setCatalogue(all.filter((e) => e.kind === "product")), () => {})
  }, [lang])

  // Each question is a new screen: move focus to it so screen readers announce it.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [step])

  const suggestions = useMemo(() => {
    if (text.trim()) return suggestProducts(catalogue, text)
    if (group === null) return []
    return t.situations[group].slugs
      .map((slug) => catalogue.find((e) => e.href.endsWith(`/products/${slug}`)))
      .filter((e): e is SearchEntry => !!e)
  }, [catalogue, text, group, t.situations])

  const set = (patch: Partial<typeof blank>) => {
    setA((v) => ({ ...v, ...patch }))
    setError("")
    setCopied("")
  }

  const go = (to: Step) => {
    moved.current = true
    setError("")
    setCopied("")
    if (to === "summary") {
      if (!seen) track("Quote helper finished", { page: window.location.pathname })
      setSeen(true)
    }
    setStep(to)
  }
  const at = steps.indexOf(step)
  const next = () => go(seen ? "summary" : steps[at + 1])

  const choose = (name: string, options: string[]) => {
    // Another product has other options, so the old picks no longer apply.
    set({ product: name, options, ...(name !== a.product && { picks: [] }) })
    next()
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === "product") {
      const own = text.trim()
      if (own) return choose(own, [])
      if (a.product) return next()
      return setError(t.errors.product)
    }
    if (step === "when" && a.date && a.date < today()) return setError(t.errors.date)
    next()
  }

  const dateText = a.date
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${a.date}T00:00:00Z`))
    : ""
  const spec = [...a.picks, a.spec.trim()].filter(Boolean).join(lang === "ar" ? "، " : ", ")
  const qty = /^\d+$/.test(a.qty) ? Number(a.qty).toLocaleString("en-US") : a.qty.trim()
  const rows: { step: Step; label: string; value: string }[] = [
    { step: "product", label: t.rows.product, value: a.product },
    { step: "use", label: t.rows.use, value: a.use.trim() },
    { step: "qty", label: t.rows.qty, value: qty },
    { step: "size", label: t.rows.size, value: a.size.trim() },
    { step: "spec", label: t.rows.spec, value: spec },
    { step: "when", label: t.rows.date, value: dateText },
    { step: "when", label: t.rows.city, value: a.city.trim() },
  ]
  const message = [
    t.message,
    "",
    ...rows.filter((r) => r.value).map((r) => `${r.label}: ${r.value}`),
    ...(a.name.trim() ? [`${t.rows.name}: ${a.name.trim()}`] : []),
    ...(a.notes.trim() ? [`${t.rows.notes}: ${a.notes.trim()}`] : []),
  ].join("\n")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied("done")
    } catch {
      setCopied("blocked")
    }
  }

  const chip = (label: string, on: boolean, onClick: () => void) => (
    <button
      key={label}
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-2xl border px-4 py-2 text-start text-[0.9375rem] font-medium transition-colors",
        on ? "gold-fill border-gold" : "border-border hover:border-foreground/50"
      )}
    >
      {on && <Check aria-hidden="true" className="size-4 shrink-0" />}
      {label}
    </button>
  )
  const inputClass = "field w-full rounded-xl border border-border bg-transparent px-4 text-base min-h-12"
  const label = (id: string, text: string) => (
    <label htmlFor={id} className="text-sm font-medium text-muted-foreground">
      {text}
    </label>
  )

  /** Ready answers that move straight on, plus a box for anything else. */
  const pickOne = (key: "use" | "qty" | "size", choices: string[], own: string, numeric = false) => (
    <>
      <div className="flex flex-wrap gap-2.5">
        {choices.map((c) =>
          chip(c, a[key] === (numeric ? c.replace(/,/g, "") : c), () => {
            set({ [key]: numeric ? c.replace(/,/g, "") : c })
            next()
          })
        )}
      </div>
      <div className="mt-5 grid gap-1.5">
        {label(`qh-${key}`, own)}
        <input
          id={`qh-${key}`}
          value={choices.includes(a[key]) || (numeric && choices.some((c) => c.replace(/,/g, "") === a[key])) ? "" : a[key]}
          onChange={(e) => set({ [key]: numeric ? latinDigits(e.target.value) : e.target.value })}
          inputMode={numeric ? "numeric" : undefined}
          maxLength={numeric ? 20 : 120}
          autoComplete="off"
          className={inputClass}
        />
      </div>
    </>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={onClosed}
        className="flex max-h-[88dvh] flex-col gap-0 overflow-hidden border border-border bg-card p-0 text-base sm:max-w-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
          <DialogTitle className="font-heading text-lg font-bold">{t.title}</DialogTitle>
          <button type="button" onClick={() => onOpenChange(false)} aria-label={t.close} className="grid size-11 shrink-0 place-items-center rounded-full border border-border hover:bg-white/10">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <DialogDescription className="sr-only">{t.cardText}</DialogDescription>
        <div aria-hidden="true" className="h-1 shrink-0 bg-white/5">
          <div className="gold-fill h-full transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(Math.min(at + 1, 6) / 6) * 100}%` }} />
        </div>

        <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
            {step !== "summary" && (
              <p className="text-sm text-muted-foreground">
                {t.step.replace("{n}", String(at + 1))}
                {step !== "product" && a.product && ` · ${a.product}`}
              </p>
            )}
            <h2 ref={headingRef} tabIndex={-1} className="mt-1 mb-5 font-heading text-2xl font-extrabold outline-none">
              {t.questions[step]}
            </h2>

            {step === "product" && (
              <>
                <div className="grid gap-1.5">
                  {label("qh-text", t.describe)}
                  <input
                    id="qh-text"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value)
                      setError("")
                    }}
                    maxLength={200}
                    autoComplete="off"
                    placeholder={t.describeExample}
                    aria-invalid={!!error}
                    aria-describedby={error ? "qh-error" : undefined}
                    className={inputClass}
                  />
                </div>
                {!text.trim() && (
                  <>
                    <p className="mt-5 mb-2.5 text-sm font-medium text-muted-foreground">{t.orPick}</p>
                    <div className="flex flex-wrap gap-2.5">
                      {t.situations.map((s, i) => chip(s.label, group === i, () => setGroup(group === i ? null : i)))}
                    </div>
                  </>
                )}
                <p className="sr-only" aria-live="polite">
                  {suggestions.length > 0 && `${suggestions.length} ${t.found}`}
                </p>
                {suggestions.length > 0 && (
                  <ul className="mt-5 grid gap-2">
                    {suggestions.map((s) => (
                      <li key={s.href}>
                        <button
                          type="button"
                          onClick={() => choose(s.title, s.options ?? [])}
                          className="flex w-full items-center gap-3 rounded-2xl border border-border p-4 text-start transition-colors hover:border-gold"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold">{s.title}</span>
                            <span className="mt-0.5 block text-sm text-muted-foreground">{s.snippet}</span>
                          </span>
                          <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-gold rtl:rotate-180" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {text.trim() && <p className="mt-4 text-sm text-muted-foreground">{t.ownWords}</p>}
              </>
            )}

            {step === "use" && pickOne("use", t.uses, t.useOwn)}
            {step === "qty" && pickOne("qty", [...t.quantities, t.unsure], t.qtyOwn, true)}
            {step === "size" && pickOne("size", [t.unsure], t.sizeOwn)}

            {step === "spec" && (
              <>
                <div className="flex flex-wrap gap-2.5">
                  {[...a.options, t.unsure].map((o) =>
                    chip(o, a.picks.includes(o), () => set({ picks: a.picks.includes(o) ? a.picks.filter((p) => p !== o) : [...a.picks, o] }))
                  )}
                </div>
                <div className="mt-5 grid gap-1.5">
                  {label("qh-spec", t.specOwn)}
                  <input id="qh-spec" value={a.spec} onChange={(e) => set({ spec: e.target.value })} maxLength={160} autoComplete="off" className={inputClass} />
                </div>
              </>
            )}

            {step === "when" && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid content-start gap-1.5">
                  {label("qh-date", t.date)}
                  <input id="qh-date" type="date" min={today()} value={a.date} onChange={(e) => set({ date: e.target.value })} aria-invalid={!!error} aria-describedby={error ? "qh-error" : undefined} className={inputClass} />
                </div>
                <div className="grid content-start gap-1.5">
                  {label("qh-city", t.city)}
                  <input id="qh-city" value={a.city} onChange={(e) => set({ city: e.target.value })} maxLength={60} autoComplete="address-level2" className={inputClass} />
                </div>
              </div>
            )}

            {step === "summary" && (
              <>
                <dl className="border-t border-border">
                  {rows.map((r) => (
                    <div key={r.label} className="flex items-center gap-3 border-b border-border py-1.5">
                      <dt className="w-24 shrink-0 text-sm text-muted-foreground">{r.label}</dt>
                      <dd className={cn("min-w-0 flex-1 [overflow-wrap:anywhere]", r.value ? "font-medium" : "text-muted-foreground")}>
                        <bdi>{r.value || t.notSaid}</bdi>
                      </dd>
                      <button type="button" onClick={() => go(r.step)} aria-label={`${t.change}: ${r.label}`} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/10">
                        <Pencil aria-hidden="true" className="size-4 text-gold" />
                      </button>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div className="grid content-start gap-1.5">
                    {label("qh-name", t.name)}
                    <input id="qh-name" value={a.name} onChange={(e) => set({ name: e.target.value })} maxLength={80} autoComplete="name" className={inputClass} />
                  </div>
                  <div className="grid content-start gap-1.5">
                    {label("qh-notes", t.notes)}
                    <input id="qh-notes" value={a.notes} onChange={(e) => set({ notes: e.target.value })} maxLength={300} autoComplete="off" className={inputClass} />
                  </div>
                </div>
                <p className="mt-5 text-sm text-muted-foreground">{t.after}</p>
                <p role="status" className="text-sm font-medium text-gold">
                  {copied === "done" ? t.copied : copied === "blocked" ? t.copyBlocked : ""}
                </p>
                {copied === "blocked" && (
                  <textarea readOnly rows={6} value={message} onFocus={(e) => e.target.select()} aria-label={t.copy} className={cn(inputClass, "mt-2 py-3")} />
                )}
              </>
            )}

            {error && (
              <p id="qh-error" role="alert" className="mt-4 font-medium text-destructive">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-4">
            {step === "summary" ? (
              <>
                {isSet(site.whatsapp) && (
                  <a href={`${waHref(site.whatsapp)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" data-track="quote helper" className="btn btn-gold flex-1">
                    {t.send}
                  </a>
                )}
                <button type="button" onClick={copy} className="btn btn-line">
                  <Copy aria-hidden="true" className="size-5" />
                  {t.copy}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setA(fresh())
                    setText("")
                    setGroup(null)
                    setSeen(false)
                    go(product ? "use" : "product")
                  }}
                  className="min-h-11 w-full text-sm text-muted-foreground underline underline-offset-4"
                >
                  {t.restart}
                </button>
              </>
            ) : (
              <>
                {at > 0 && (
                  <button type="button" onClick={() => go(seen ? "summary" : steps[at - 1])} className="btn btn-line px-5">
                    <ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
                    {t.back}
                  </button>
                )}
                <button type="submit" className="btn btn-gold flex-1">
                  {seen ? t.done : t.next}
                  <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
                </button>
                {isSet(site.whatsapp) && (
                  <a href={waHref(site.whatsapp)} target="_blank" rel="noopener noreferrer" data-track="quote helper person" className="flex min-h-11 w-full items-center justify-center text-sm text-muted-foreground underline underline-offset-4">
                    {t.person}
                  </a>
                )}
              </>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
