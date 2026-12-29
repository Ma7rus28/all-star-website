"use client"

import { track } from "@vercel/analytics"
import { useEffect } from "react"
import { adsConversion } from "@/lib/ads"

/**
 * Counts the clicks that lead to an order: WhatsApp, phone calls and quote buttons.
 * One listener for the whole site, so new buttons are counted without extra code.
 * Events reach Vercel Web Analytics only for visitors who accepted analytics cookies
 * (the script is not loaded otherwise, so `track` sends nothing).
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a")
      if (!a) return
      const href = a.getAttribute("href") ?? ""
      const event = href.startsWith("https://wa.me/")
        ? "WhatsApp click"
        : href.startsWith("tel:")
          ? "Call click"
          : /^\/(en|ar)\/contact(#|$)/.test(href)
            ? "Quote button click"
            : /^\/(en|ar)\/print-quote(#|$)/.test(href)
              ? "Print request click"
              : null
      if (!event) return
      const placement =
        a.dataset.track ??
        (a.closest("[data-site-header]") ? "header" : a.closest("footer") ? "footer" : a.closest("#catalogue") ? "catalogue" : a.classList.contains("wa-bounce") ? "floating button" : "page")
      track(event, { page: window.location.pathname, placement })
      if (event === "WhatsApp click") adsConversion("whatsapp")
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])
  return null
}
