"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { CatalogueMenu, type CatalogueLink } from "./catalogue-menu"

/** Main menu on wide screens, with one gold underline that slides to the page you are on. */
export function DesktopNav({
  label,
  links,
  catalogueHref,
  catLinks,
}: {
  label: string
  links: { href: string; label: string }[]
  catalogueHref: string
  catLinks: CatalogueLink[]
}) {
  const pathname = usePathname()
  const listRef = useRef<HTMLUListElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const isCurrent = (href: string) =>
    href === catalogueHref ? /^\/(en|ar)\/products\//.test(pathname) : !href.includes("#") && pathname === href

  useLayoutEffect(() => {
    const list = listRef.current
    const line = lineRef.current
    if (!list || !line) return
    const place = () => {
      const on = list.querySelector<HTMLElement>('[data-current="true"]')
      if (!on || !on.offsetWidth) {
        delete line.dataset.on
        return
      }
      const fresh = line.dataset.on === undefined
      if (fresh) line.style.transition = "none"
      line.style.translate = `${on.offsetLeft + 14}px 0`
      line.style.width = `${on.offsetWidth - 28}px`
      if (fresh) {
        void line.offsetWidth
        line.style.transition = ""
      }
      line.dataset.on = ""
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(list)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav aria-label={label} className="hidden xl:block">
      <ul ref={listRef} className="relative flex items-center gap-0.5">
        {links.map((l) => {
          const current = isCurrent(l.href)
          return (
            <li key={l.href} data-current={current}>
              {l.href === catalogueHref ? (
                <CatalogueMenu label={l.label} items={catLinks} />
              ) : (
                <Link
                  href={l.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-2 text-[0.9375rem] 2xl:px-2.5 font-medium whitespace-nowrap transition-colors hover:bg-foreground/10 hover:text-foreground",
                    l.href.endsWith("/offers") ? "text-gold" : current ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {l.label}
                </Link>
              )}
            </li>
          )
        })}
        <li role="presentation" className="contents">
          <span ref={lineRef} aria-hidden="true" className="nav-underline" />
        </li>
      </ul>
    </nav>
  )
}
