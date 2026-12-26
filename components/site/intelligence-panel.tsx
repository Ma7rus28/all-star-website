"use client"

import Link from "next/link"
import { track } from "@vercel/analytics"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, SendHorizontal, Sparkles, X } from "lucide-react"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import { prepare, reply, type AnswerBook, type Job, type Reply } from "@/lib/intelligence"
import type { SearchEntry } from "@/lib/search"
import { loadAnswerBook, loadSearchIndex } from "@/lib/search-client"
import { isSet, site, waHref } from "@/lib/site"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { today } from "@/lib/quote-input"
import { QuoteSteps } from "./quote-steps"

type Turn = { id: number; mine?: string; reply?: Reply }
type Data = { products: SearchEntry[]; book: AnswerBook }

/** Shows a reply word by word, in its final space so nothing moves. Screen readers get the whole text at once. */
function Typed({ text }: { text: string }) {
  const parts = useMemo(() => text.split(/(\s+)/), [text])
  const [shown, setShown] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? parts.length : 0))
  useEffect(() => {
    if (shown >= parts.length) return
    const id = window.setTimeout(() => setShown((n) => n + 2), 28)
    return () => window.clearTimeout(id)
  }, [shown, parts])
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.slice(0, shown).join("")}
        <span className="opacity-0">{parts.slice(shown).join("")}</span>
      </span>
    </>
  )
}

export function IntelligencePanel({
  t,
  lang,
  product: productName,
  open,
  onOpenChange,
  onClosed,
}: {
  t: Dict["helper"]
  lang: Locale
  product?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Puts keyboard focus back on the button that opened the chat. */
  onClosed: () => void
}) {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [text, setText] = useState("")
  const [about, setAbout] = useState<SearchEntry>()
  // Details given along the way, so "500 of them" and "in Jeddah" add up to one request.
  const [job, setJob] = useState<Job>({})
  const [quote, setQuote] = useState<{ id: number; product?: SearchEntry; job: Job } | null>(null)
  const [view, setView] = useState<"chat" | "quote">("chat")
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)

  const load = useCallback(() => {
    Promise.all([loadSearchIndex(lang), loadAnswerBook(lang)]).then(
      ([entries, book]) => {
        setFailed(false)
        const products = entries.filter((e) => e.kind === "product")
        setData({ products, book })
        setAbout(products.find((p) => p.title === productName))
      },
      () => setFailed(true)
    )
  }, [lang, productName])
  useEffect(() => {
    track("Intelligence opened", { page: window.location.pathname })
    load()
  }, [load])

  const brain = useMemo(() => data && prepare(data.book, data.products), [data])
  const starters = useMemo(() => {
    if (!productName) return t.chat.starters
    const own = data?.book.answers.filter((a) => a.about === productName).map((a) => a.q) ?? []
    return [t.chat.howMuch, ...own].slice(0, 4)
  }, [data, productName, t])

  // Brings the visitor's last message to the top, so a long reply is read from its start.
  useEffect(() => {
    const log = logRef.current
    const last = [...(log?.querySelectorAll<HTMLElement>("[data-mine]") ?? [])].at(-1)
    if (log && last) log.scrollTop += last.getBoundingClientRect().top - log.getBoundingClientRect().top - 16
  }, [turns, view])

  const send = (raw: string) => {
    const message = raw.trim()
    if (!message || !brain) return
    const answer = reply(brain, t.chat.lines, t.chat.starters, message, lang, today(), about)
    // Another product is another job, so earlier quantities and sizes no longer apply.
    const sameJob = !answer.about || !about || answer.about.href === about.href
    const known = { ...(sameJob ? job : { city: job.city }), ...answer.quote?.job }
    setJob(known)
    if (answer.quote) answer.quote = { ...answer.quote, job: known }
    if (answer.about) setAbout(answer.about)
    // Only the kind of reply is counted, never what the visitor wrote.
    track("Intelligence reply", { kind: answer.kind })
    setTurns((all) => [...all, { id: nextId.current++, mine: message }, { id: nextId.current++, reply: answer }])
    setText("")
  }

  const startQuote = (product: SearchEntry | undefined, details: Job) => {
    setQuote({ id: nextId.current++, product, job: details })
    setView("quote")
  }

  const summary = (q: NonNullable<Reply["quote"]>) =>
    [
      q.product && [t.rows.product, q.product.title],
      q.job.qty && [t.rows.qty, Number(q.job.qty).toLocaleString("en-US")],
      q.job.size && [t.rows.size, q.job.size],
      q.job.date && [t.rows.date, new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${q.job.date}T00:00:00Z`))],
      q.job.urgent && [t.rows.urgent, t.yes],
      q.job.city && [t.rows.city, q.job.city],
    ].filter((r): r is [string, string] => !!r)

  const lastId = turns.at(-1)?.id
  const chip = "min-h-11 rounded-2xl border border-border px-4 py-2 text-start text-[0.9375rem] transition-colors hover:border-gold"
  const personLink = (message: string) => (
    <a
      href={`${waHref(site.whatsapp)}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      data-track="intelligence person"
      className="btn btn-line"
    >
      {t.chat.askTeam}
    </a>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={onClosed}
        className="flex h-[min(88svh,46rem)] flex-col gap-0 overflow-hidden border border-border bg-card p-0 text-base sm:max-w-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-5 py-3">
          {view === "quote" ? (
            <button type="button" onClick={() => setView("chat")} aria-label={t.chat.back} className="grid size-11 shrink-0 place-items-center rounded-full border border-border hover:bg-foreground/10">
              <ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
            </button>
          ) : (
            <Sparkles aria-hidden="true" className="size-6 shrink-0 text-gold" />
          )}
          <DialogTitle className="flex-1 font-heading text-lg font-bold">{t.title}</DialogTitle>
          <button type="button" onClick={() => onOpenChange(false)} aria-label={t.close} className="grid size-11 shrink-0 place-items-center rounded-full border border-border hover:bg-foreground/10">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <DialogDescription className="sr-only">{t.cardText}</DialogDescription>

        {quote && view === "quote" && <QuoteSteps key={quote.id} t={t} lang={lang} catalogue={data?.products ?? []} product={quote.product} job={quote.job} />}

        {view === "chat" && (
          <>
            <div ref={logRef} role="log" aria-live="polite" className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
              <p className="max-w-[90%] rounded-2xl rounded-ss-sm bg-foreground/6 px-4 py-3">
                {productName ? t.chat.welcomeProduct.replace("{product}", productName) : t.chat.welcome}
              </p>
              {turns.map(({ id, mine, reply: r }) =>
                mine ? (
                  <p key={id} data-mine="" dir="auto" className="gold-fill ms-auto mt-5 w-fit max-w-[85%] rounded-2xl rounded-ee-sm px-4 py-3 [overflow-wrap:anywhere]">
                    {mine}
                  </p>
                ) : r ? (
                  <div key={id} className="mt-5 max-w-[95%]">
                    <p className="w-fit rounded-2xl rounded-ss-sm bg-foreground/6 px-4 py-3 whitespace-pre-line">
                      <Typed text={r.text} />
                    </p>
                    {r.kind === "quotation" && r.quote && (
                      <dl className="mt-3 rounded-2xl border border-gold/50 px-4 py-2">
                        {summary(r.quote).map(([k, v]) => (
                          <div key={k} className="flex gap-3 border-b border-border py-2 last:border-0">
                            <dt className="w-24 shrink-0 text-sm text-muted-foreground">{k}</dt>
                            <dd className="min-w-0 font-medium"><bdi>{v}</bdi></dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {r.products?.map((p) => (
                      <button
                        key={p.href}
                        type="button"
                        onClick={() => startQuote(p, job)}
                        className="mt-2 flex w-full flex-col gap-2 rounded-2xl border border-border p-4 text-start transition-colors hover:border-gold sm:flex-row sm:items-center sm:gap-3"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">{p.title}</span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{p.snippet}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold">
                          {t.chat.getQuote}
                          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                        </span>
                      </button>
                    ))}
                    <div className="mt-3 flex flex-wrap items-center gap-3 empty:hidden">
                      {r.quote && !r.products?.length && (
                        <button type="button" onClick={() => startQuote(r.quote!.product, r.quote!.product === about ? job : r.quote!.job)} className="btn btn-gold">
                          {r.kind === "quotation" ? t.chat.continueQuote : t.chat.getQuote}
                          <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
                        </button>
                      )}
                      {r.person && isSet(site.whatsapp) && personLink(turns.find((x) => x.id === id - 1)?.mine ?? "")}
                      {r.link && (
                        <Link href={r.link.href} onClick={() => onOpenChange(false)} className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4">
                          {r.link.label}
                        </Link>
                      )}
                    </div>
                    {id === lastId && r.next.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {r.next.map((q) => (
                          <button key={q} type="button" onClick={() => send(q)} className={cn(chip, "text-sm text-muted-foreground")}>
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null
              )}
              {turns.length === 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {starters.map((q) => (
                    <button key={q} type="button" disabled={!brain} onClick={() => send(q)} className={chip}>
                      {q}
                    </button>
                  ))}
                  <button type="button" onClick={() => startQuote(about, job)} className={cn(chip, "border-gold/50 text-gold")}>
                    {t.chat.guided}
                  </button>
                </div>
              )}
              {failed && (
                <div role="alert" className="mt-5">
                  <p>{t.chat.failed}</p>
                  <button type="button" onClick={load} className="min-h-11 font-semibold text-gold underline underline-offset-4">
                    {t.chat.retry}
                  </button>
                </div>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(text)
                inputRef.current?.focus()
              }}
              className="border-t border-border px-5 py-4"
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  dir="auto"
                  maxLength={300}
                  autoComplete="off"
                  aria-label={t.chat.placeholder}
                  placeholder={t.chat.placeholder}
                  className="min-h-12 min-w-0 flex-1 rounded-full border border-border bg-transparent px-5 text-base outline-none placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold"
                />
                <button type="submit" disabled={!brain || !text.trim()} aria-label={t.chat.send} className="gold-fill grid size-12 shrink-0 place-items-center rounded-full disabled:opacity-40">
                  <SendHorizontal aria-hidden="true" className="size-5 rtl:rotate-180" />
                </button>
              </div>
              <p className="mt-2 text-center text-xs text-muted-foreground">{t.chat.note}</p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
