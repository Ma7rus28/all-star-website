"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import type { Locale } from "@/lib/i18n"

/** Time for the thumb to squash across before the page changes language. */
const SLIDE_MS = 280

/** EN | ع toggle. Still a real link, so it works without JavaScript and opens in a new tab. */
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [leaving, setLeaving] = useState(false)
  const other: Locale = lang === "en" ? "ar" : "en"
  const href = `/${other}${pathname.replace(/^\/(en|ar)(?=\/|$)/, "")}`
  const shown = leaving ? other : lang

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      dir="ltr"
      aria-label={label}
      data-on={shown}
      data-leaving={leaving || undefined}
      onNavigate={(e) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        e.preventDefault()
        if (leaving) return
        setLeaving(true)
        window.setTimeout(() => router.push(href), SLIDE_MS)
      }}
      className="lang-toggle"
    >
      <span aria-hidden="true" className="lang-thumb" />
      <span aria-hidden="true" data-lang="en">EN</span>
      <span aria-hidden="true" data-lang="ar">ع</span>
    </Link>
  )
}
