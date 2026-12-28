"use client"

import { useEffect, useRef, useState } from "react"
import { Copy, MessageCircle } from "lucide-react"
import {
  printCities,
  printFinishes,
  printMaterials,
  printProducts,
  printSizes,
  printSpecs,
  printUses,
  type PrintMaterial,
  type PrintProduct,
  type PrintQuoteCopy,
  type PrintSize,
} from "@/content/print-quote"
import type { Locale } from "@/lib/i18n"
import { latinDigits, longDate, today } from "@/lib/quote-input"
import { site, waHref } from "@/lib/site"
import { cn } from "@/lib/utils"
import { describedBy, Field } from "./form-bits"
import { PrintArt } from "./print-art"

const blank = {
  product: "" as PrintProduct | "",
  other: "",
  use: "" as keyof typeof printUses | "",
  qty: "",
  size: "" as PrintSize | "",
  sizeText: "",
  mat: "" as PrintMaterial | "",
  fin: [] as (keyof typeof printFinishes)[],
  date: "",
  city: "",
  name: "",
  phone: "",
  notes: "",
}
type Answers = typeof blank

const inputClass = "field w-full min-w-0 rounded-xl border border-border bg-transparent px-4 aria-invalid:border-destructive"
const legendClass = "font-heading text-xl font-bold md:text-2xl"

function Chips<K extends string>({ name, options, value, multi, invalid, errorId, onPick }: { name: string; options: { id: K; label: string }[]; value: string[]; multi?: boolean; invalid?: boolean; errorId?: string; onPick: (id: K) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label key={o.id} className="relative cursor-pointer">
          <input
            type={multi ? "checkbox" : "radio"}
            name={name}
            value={o.id}
            checked={value.includes(o.id)}
            onChange={() => onPick(o.id)}
            data-invalid={(invalid && i === 0) || undefined}
            aria-describedby={invalid ? errorId : undefined}
            className="peer absolute inset-0 size-full cursor-pointer opacity-0"
          />
          <span className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[0.9375rem] font-medium transition-colors peer-checked:border-gold peer-checked:bg-(image:--gold-grad) peer-checked:text-primary-foreground peer-hover:border-foreground/50 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ring">
            {o.label}
          </span>
        </label>
      ))}
    </div>
  )
}

/** Six questions about a print job that end in one WhatsApp message. Nothing is stored or sent before that. */
export function PrintQuote({ t: copy, lang }: { t: Pick<PrintQuoteCopy, "h1" | "sub" | "form">; lang: Locale }) {
  const t = copy.form
  const [a, setA] = useState<Answers>(blank)
  const [cleared, setCleared] = useState<Answers | null>(null)
  // Errors show once the visitor tries to send, then clear as they are fixed.
  const [tries, setTries] = useState(0)
  const [copied, setCopied] = useState<"" | "done" | "blocked">("")
  const root = useRef<HTMLDivElement>(null)

  const set = (patch: Partial<Answers>) => {
    setCopied("")
    setCleared(null)
    setA((v) => {
      const next = { ...v, ...patch }
      if (patch.product) {
        const s = printSpecs[patch.product]
        if (next.size && !s.size.includes(next.size)) next.size = ""
        if (next.mat && !s.mat.includes(next.mat)) next.mat = ""
      }
      return next
    })
  }

  // Product pages link here with `#product=<id>`: start with that product picked.
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.hash.slice(1)).get("product")
      if (id && Object.hasOwn(printProducts, id)) set({ product: id as PrintProduct })
    }
    const timer = setTimeout(read, 0)
    window.addEventListener("hashchange", read)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("hashchange", read)
    }
  }, [])

  useEffect(() => {
    if (tries) root.current?.querySelector<HTMLElement>("[data-invalid]")?.focus()
  }, [tries])

  const spec = printSpecs[a.product || "other"]
  const list = <K extends string>(all: Record<K, Record<Locale, string>>, ids = Object.keys(all) as K[]) => ids.map((id) => ({ id, label: all[id][lang] }))

  const n = Number(a.qty)
  const missing = {
    product: !a.product ? t.errors.product : undefined,
    other: a.product === "other" && !a.other.trim() ? t.errors.other : undefined,
    qty: n >= 1 ? undefined : t.errors.qty,
    date: a.date && a.date < today() ? t.errors.date : undefined,
    city: a.city.trim() ? undefined : t.errors.city,
    name: a.name.trim() ? undefined : t.errors.name,
  }
  const valid = !Object.values(missing).some(Boolean)
  const errors: Partial<typeof missing> = tries ? missing : {}

  const rows = [
    { id: "product", value: a.product === "other" ? a.other.trim() || printProducts.other[lang] : a.product && printProducts[a.product][lang], always: true },
    { id: "use", value: a.use && printUses[a.use][lang] },
    { id: "qty", value: n >= 1 ? n.toLocaleString("en-US") : "", always: true },
    { id: "size", value: a.sizeText.trim() || (a.size && printSizes[a.size][lang]), always: true },
    { id: "mat", value: a.mat && printMaterials[a.mat][lang], always: true },
    { id: "fin", value: a.fin.map((f) => printFinishes[f][lang]).join(lang === "ar" ? "، " : ", ") },
    { id: "date", value: longDate(a.date, lang) || t.flexible },
    { id: "city", value: a.city.trim(), always: true },
    { id: "name", value: a.name.trim(), always: true },
    { id: "phone", value: latinDigits(a.phone.trim()) },
    { id: "notes", value: a.notes.trim() },
  ] as { id: keyof typeof t.rows; value: string; always?: boolean }[]
  const message = [t.message, "", ...rows.filter((r) => r.value).map((r) => `${t.rows[r.id]}: ${r.value}`)].join("\n")

  const showErrors = () => setTries((v) => v + 1)
  const copyText = async () => {
    if (!valid) return showErrors()
    try {
      await navigator.clipboard.writeText(message)
      setCopied("done")
    } catch {
      setCopied("blocked")
    }
  }
  const clear = () => {
    setCopied("")
    setTries(0)
    setA(cleared ?? blank)
    setCleared(cleared ? null : a)
  }

  const text = (id: "other" | "sizeText" | "city" | "name" | "phone" | "notes", label: string, max: number, more: { hint?: string; optional?: boolean; error?: string } & React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const { hint, optional, error, ...input } = more
    const key = `print-${id}`
    return (
      <Field id={key} label={label} hint={hint} error={error} optionalText={optional ? t.optional : undefined}>
        <input
          id={key}
          value={a[id]}
          onChange={(e) => set(id === "sizeText" ? { sizeText: e.target.value, ...(e.target.value.trim() && { size: "" as const }) } : { [id]: e.target.value })}
          maxLength={max}
          autoComplete="off"
          aria-invalid={!!error}
          data-invalid={!!error || undefined}
          aria-describedby={describedBy(key, hint, error)}
          className={inputClass}
          {...input}
        />
      </Field>
    )
  }

  const sendInner = (
    <>
      <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
      {t.send}
    </>
  )

  return (
    <div ref={root}>
      <header className="dots border-b border-border pt-36 md:pt-44">
        <div className="wrap grid items-end gap-8 md:grid-cols-2">
          <div className="md:pb-20">
            <h1 className="text-5xl font-extrabold md:text-6xl lg:text-7xl">{copy.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">{copy.sub}</p>
          </div>
          <PrintArt product={a.product || "boxes"} className="block h-52 w-full md:h-80" />
        </div>
      </header>

      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start">
        <div className="grid min-w-0 gap-12">
          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.product}</legend>
            <div className="mt-5">
              <Chips name="product" options={list(printProducts)} value={[a.product]} invalid={!!errors.product} errorId="print-product-error" onPick={(product) => set({ product })} />
            </div>
            {errors.product && (
              <p id="print-product-error" className="mt-3 font-medium text-destructive">
                {errors.product}
              </p>
            )}
            {a.product === "other" && <div className="mt-5">{text("other", t.which, 80, { error: errors.other })}</div>}
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.use}</legend>
            <div className="mt-5">
              <Chips name="use" options={list(printUses)} value={[a.use]} onPick={(use) => set({ use })} />
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.qty}</legend>
            <div className="mt-5 grid gap-5">
              <Chips name="qty" options={spec.qty.map((q) => ({ id: String(q), label: q.toLocaleString("en-US") }))} value={[a.qty]} onPick={(qty) => set({ qty })} />
              <Field id="print-qty" label={t.qtyOther} error={errors.qty}>
                <input
                  id="print-qty"
                  value={a.qty}
                  onChange={(e) => set({ qty: latinDigits(e.target.value).replace(/\D/g, "").slice(0, 7) })}
                  inputMode="numeric"
                  autoComplete="off"
                  aria-invalid={!!errors.qty}
                  data-invalid={!!errors.qty || undefined}
                  aria-describedby={describedBy("print-qty", undefined, errors.qty)}
                  className={inputClass}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.size}</legend>
            <div className="mt-5 grid gap-5">
              <Chips name="size" options={list(printSizes, spec.size)} value={[a.size]} onPick={(size) => set({ size, sizeText: "" })} />
              {text("sizeText", t.sizeOther, 60, { hint: t.sizeHint })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.mat}</legend>
            <div className="mt-5">
              <Chips name="mat" options={list(printMaterials, spec.mat)} value={[a.mat]} onPick={(mat) => set({ mat })} />
            </div>
            <div role="group" aria-labelledby="print-fin" className="mt-6">
              <p id="print-fin" className="mb-3 text-[0.9375rem] font-semibold">
                {t.fin}
              </p>
              <Chips name="fin" multi options={list(printFinishes)} value={a.fin} onPick={(f) => set({ fin: a.fin.includes(f) ? a.fin.filter((x) => x !== f) : [...a.fin, f] })} />
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.when}</legend>
            <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
              <Field id="print-date" label={t.date} hint={t.dateHint} error={errors.date}>
                <input id="print-date" type="date" value={a.date} onChange={(e) => set({ date: e.target.value })} aria-invalid={!!errors.date} data-invalid={!!errors.date || undefined} aria-describedby={describedBy("print-date", t.dateHint, errors.date)} className={inputClass} />
              </Field>
              {text("city", t.city, 60, { error: errors.city, list: "print-cities" })}
              <datalist id="print-cities">
                {printCities.map((c) => (
                  <option key={c.en} value={c[lang]} />
                ))}
              </datalist>
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>{t.you}</legend>
            <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
              {text("name", t.name, 80, { error: errors.name, autoComplete: "name" })}
              {text("phone", t.phone, 20, { optional: true, type: "tel", dir: "ltr", autoComplete: "tel" })}
              <div className="sm:col-span-2">{text("notes", t.notes, 500, { optional: true })}</div>
            </div>
          </fieldset>
        </div>

        <section aria-labelledby="print-summary" className="rounded-3xl border border-gold/50 bg-gold/8 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 id="print-summary" className="text-2xl font-extrabold">
            {t.summary}
          </h2>
          <dl className="mt-4 divide-y divide-border">
            {rows
              .filter((r) => r.value || r.always)
              .map((r) => (
                <div key={r.id} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-2">
                  <dt className="text-sm leading-6 text-muted-foreground">{t.rows[r.id]}</dt>
                  <dd className={cn("[overflow-wrap:anywhere]", r.value ? "font-semibold" : "text-muted-foreground")}>
                    <bdi dir={r.id === "phone" ? "ltr" : undefined}>{r.value || t.none}</bdi>
                  </dd>
                </div>
              ))}
          </dl>
          <div className="mt-6 grid gap-3">
            {/* A link only once the request is complete, so an unfinished one is never counted as a WhatsApp click. */}
            {valid ? (
              <a href={`${waHref(site.whatsapp)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" data-track="print quote" className="btn btn-gold">
                {sendInner}
              </a>
            ) : (
              <button type="button" onClick={showErrors} className="btn btn-gold">
                {sendInner}
              </button>
            )}
            <button type="button" onClick={copyText} className="btn btn-line">
              <Copy aria-hidden="true" className="size-5 shrink-0" />
              {t.copy}
            </button>
          </div>
          <p role="status" className={cn("mt-3 text-sm font-medium", tries && !valid ? "text-destructive" : "text-gold")}>
            {tries && !valid ? t.errors.all : copied === "done" ? t.copied : copied === "blocked" ? t.copyBlocked : ""}
          </p>
          {copied === "blocked" && <textarea readOnly rows={6} value={message} onFocus={(e) => e.target.select()} aria-label={t.copy} className={cn(inputClass, "mt-2 py-3")} />}
          <p className="mt-3 text-sm text-muted-foreground">{t.after}</p>
          <button type="button" onClick={clear} className="mt-2 min-h-11 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
            {cleared ? t.undo : t.clear}
          </button>
        </section>
      </div>
    </div>
  )
}
