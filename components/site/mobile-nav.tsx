"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { Menu, Phone, X } from "lucide-react"
import type { Dict } from "@/content"
import type { Locale } from "@/lib/i18n"
import { isSet, site, telHref } from "@/lib/site"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { refireIfSameHash, type CatalogueLink } from "./catalogue-menu"

export function MobileNav({
  lang,
  t,
  links,
  catalogueHref,
  catLinks,
  callLabel,
  cityLead,
  cityLinks,
}: {
  lang: Locale
  t: Dict["nav"]
  links: { href: string; label: string }[]
  catalogueHref: string
  catLinks: CatalogueLink[]
  callLabel: string
  cityLead: string
  cityLinks: { href: string; label: string }[]
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [origin, setOrigin] = useState<React.CSSProperties>({})

  // The panel sits 0.5rem from the screen edges; grow it out of the middle of the button.
  const onOpenChange = (next: boolean) => {
    const b = triggerRef.current?.getBoundingClientRect()
    if (next && b) {
      const vw = document.documentElement.clientWidth
      const width = Math.min(vw - 16, 416)
      const left = lang === "ar" ? 8 : vw - 8 - width
      setOrigin({ transformOrigin: `${b.left + b.width / 2 - left}px ${b.top + b.height / 2 - 8}px` })
    }
    setOpen(next)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        ref={triggerRef}
        aria-label={t.menu}
        className="grid size-10 place-items-center sm:size-11 rounded-full border border-border hover:bg-foreground/10 xl:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent
        side={lang === "ar" ? "left" : "right"}
        showCloseButton={false}
        style={origin}
        className="menu-panel gap-0 overflow-y-auto border border-border bg-ink p-6"
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="font-heading text-lg font-bold">
            {t.primary}
          </SheetTitle>
          <SheetDescription className="sr-only">{t.primary}</SheetDescription>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.close}
            className="grid size-11 place-items-center rounded-full border border-border hover:bg-foreground/10"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label={t.primary} className="mt-8">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center border-b border-border font-heading text-2xl font-bold hover:text-gold"
                >
                  {l.label}
                </Link>
                {l.href === catalogueHref && (
                  <ul className="grid border-b border-border py-2 ps-4">
                    {catLinks.map((c) => (
                      <li key={c.href}>
                        <a
                          href={c.href}
                          onClick={() => {
                            setOpen(false)
                            refireIfSameHash(c.href)
                          }}
                          className={`flex min-h-11 items-center text-lg font-medium hover:text-gold ${c.gold ? "text-gold" : "text-muted-foreground"}`}
                        >
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">{cityLead}</p>
          <ul className="mt-1 flex flex-wrap gap-x-6">
            {cityLinks.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center text-lg font-medium text-gold hover:text-foreground"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={`/${lang}/contact`}
          onClick={() => setOpen(false)}
          className="btn btn-gold mt-8 w-full"
        >
          {t.quote}
        </Link>
        {/* The top row has no room for the call button on phones. */}
        {isSet(site.whatsapp) && (
          <a href={telHref(site.whatsapp)} data-track="menu" className="btn btn-line mt-3 w-full min-[30rem]:hidden">
            <Phone aria-hidden="true" className="size-5" />
            {callLabel}
          </a>
        )}
      </SheetContent>
    </Sheet>
  )
}
