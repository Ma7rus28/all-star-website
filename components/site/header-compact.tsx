"use client"

import { useEffect } from "react"

/** Marks the fixed header `data-compact` once the page is scrolled; globals.css does the shrinking. */
export function HeaderCompact() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]")
    if (!header) return
    const update = () => {
      // Two thresholds, so resting near one of them never makes the header flicker.
      if (window.scrollY > 80) header.dataset.compact = ""
      else if (window.scrollY < 24) delete header.dataset.compact
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return null
}
