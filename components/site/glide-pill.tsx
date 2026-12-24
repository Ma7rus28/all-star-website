"use client"

import { useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"

/**
 * The highlight behind the selected option, gliding from one option to the next.
 * Put it first inside a `relative` container whose selected option has `data-active="true"`,
 * and change `active` when the selection changes. Until it has measured (and without
 * JavaScript) the selected option shows its own background, so nothing flashes.
 */
export function GlidePill({ active, className }: { active: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const pill = ref.current
    const host = pill?.parentElement
    if (!pill || !host) return
    const place = () => {
      const on = host.querySelector<HTMLElement>('[data-active="true"]')
      if (!on || !on.offsetWidth) return
      pill.style.translate = `${on.offsetLeft}px ${on.offsetTop}px`
      pill.style.width = `${on.offsetWidth}px`
      pill.style.height = `${on.offsetHeight}px`
      if (!host.dataset.glide) {
        host.dataset.glide = "on"
        // Glide only from the second placement on.
        void pill.offsetWidth
        requestAnimationFrame(() => pill.classList.add("is-ready"))
      }
    }
    place()
    // Fires when the options wrap differently or the web font arrives.
    const observer = new ResizeObserver(place)
    observer.observe(host)
    host.querySelectorAll("[data-active]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [active])

  return <span ref={ref} aria-hidden="true" className={cn("glide-pill", className)} />
}
