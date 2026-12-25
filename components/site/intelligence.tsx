"use client"

import dynamic from "next/dynamic"
import { useRef, useState } from "react"
import { Sparkles } from "lucide-react"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"

const loadPanel = () => import("./intelligence-panel")
const Panel = dynamic(() => loadPanel().then((m) => m.IntelligencePanel), { ssr: false })

/**
 * Opens All Star Intelligence: a chat that answers questions from the website's own content and turns a
 * described job into a WhatsApp quote request. Downloaded only when a visitor reaches for the button.
 * On a product page, `product` is what the chat starts with. `heading` keeps the page outline in order.
 */
export function Intelligence({
  t,
  lang,
  product,
  variant = "card",
  heading: Heading = "h3",
}: {
  t: Dict["helper"]
  lang: Locale
  product?: string
  variant?: "card" | "link" | "header"
  heading?: "h2" | "h3"
}) {
  const [open, setOpen] = useState(false)
  // Kept after closing, so reopening on the same page brings the conversation back.
  const [used, setUsed] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const button = {
    type: "button" as const,
    "aria-haspopup": "dialog" as const,
    onPointerEnter: () => void loadPanel(),
    onFocus: () => void loadPanel(),
    onClick: () => {
      setUsed(true)
      setOpen(true)
    },
  }

  return (
    <>
      {variant === "header" ? (
        // Icon only where the top row is full: phones, small tablets and narrow laptops.
        <button
          ref={buttonRef}
          {...button}
          aria-label={t.title}
          title={t.title}
          className="inline-flex size-10 shrink-0 items-center justify-center gap-2 rounded-full border border-gold/60 text-[0.9375rem] font-semibold whitespace-nowrap text-gold transition-colors hover:bg-gold/15 sm:size-11 lg:max-xl:w-auto lg:max-xl:px-4 min-[87.5rem]:w-auto min-[87.5rem]:px-4"
        >
          <Sparkles aria-hidden="true" className="size-5 shrink-0" />
          <span aria-hidden="true" className="hidden lg:max-xl:inline min-[87.5rem]:inline">
            {t.shortTitle}
          </span>
        </button>
      ) : variant === "link" ? (
        <button ref={buttonRef} {...button} className="mt-4 inline-flex min-h-11 items-center gap-2 text-start font-semibold text-gold underline underline-offset-4">
          <Sparkles aria-hidden="true" className="size-5 shrink-0" />
          {t.linkLabel}
        </button>
      ) : (
        <div className="flex flex-col gap-6 rounded-3xl border border-gold/50 bg-gold/8 p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <Heading className="font-heading text-2xl font-extrabold">{t.title}</Heading>
            <p className="mt-2 max-w-xl text-muted-foreground">{t.cardText}</p>
          </div>
          <button ref={buttonRef} {...button} className="btn btn-gold shrink-0">
            <Sparkles aria-hidden="true" className="size-5" />
            {t.start}
          </button>
        </div>
      )}
      {used && <Panel t={t} lang={lang} product={product} open={open} onOpenChange={setOpen} onClosed={() => buttonRef.current?.focus()} />}
    </>
  )
}
