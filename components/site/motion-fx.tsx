"use client"

import { useEffect } from "react"

const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v))

/**
 * Pointer and scroll effects for server-rendered markup, from one place:
 * - magnetic gold buttons inside <main> lean towards a nearby mouse (`translate`)
 * - `[data-tilt]` cards rotate with how fast the mouse crosses them (`rotate`)
 * - `[data-spot]` cards get the mouse position for the light on their border (`--mx`, `--my`)
 * - `[data-lean]` strips skew with how fast the page scrolls (`transform`)
 * Each writes its own CSS property, so hover, press and entrance effects keep working.
 * Nothing runs for visitors who asked for reduced motion.
 */
export function MotionFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const cleanup: (() => void)[] = []

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const REACH = 28
      const pulled = new Map<HTMLElement, { x: number; y: number }>()
      const release = (b: HTMLElement) => {
        b.style.removeProperty("translate")
        pulled.delete(b)
      }
      let frame = 0
      let px = 0
      let py = 0

      const magnet = () => {
        frame = 0
        for (const b of pulled.keys()) if (!b.isConnected) pulled.delete(b)
        document.querySelectorAll<HTMLElement>("main .btn-gold").forEach((b) => {
          const r = b.getBoundingClientRect()
          const near = px > r.left - REACH && px < r.right + REACH && py > r.top - REACH && py < r.bottom + REACH
          if (!near || b.matches(":disabled")) {
            if (pulled.has(b)) release(b)
            return
          }
          const was = pulled.get(b) ?? { x: 0, y: 0 }
          const x = clamp((px - (r.left + r.width / 2 - was.x)) * 0.18, 12)
          const y = clamp((py - (r.top + r.height / 2 - was.y)) * 0.3, 9)
          pulled.set(b, { x, y })
          b.style.translate = `${x}px ${y}px`
        })
      }

      let card: HTMLElement | null = null
      let speed = 0
      let angle = 0
      let tiltFrame = 0
      let lastX = 0
      let lastT = 0
      const settle = (el: HTMLElement | null) => el?.style.removeProperty("rotate")
      const tilt = () => {
        speed *= 0.88
        angle += (clamp(speed * 3.2, 5) - angle) * 0.2
        if (card && (Math.abs(angle) > 0.02 || Math.abs(speed) > 0.02)) {
          card.style.rotate = `${angle.toFixed(2)}deg`
          tiltFrame = requestAnimationFrame(tilt)
        } else {
          settle(card)
          tiltFrame = 0
        }
      }

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return
        px = e.clientX
        py = e.clientY
        frame ||= requestAnimationFrame(magnet)

        const spot = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spot]")
        if (spot) {
          const r = spot.getBoundingClientRect()
          spot.style.setProperty("--mx", `${(px - r.left).toFixed(0)}px`)
          spot.style.setProperty("--my", `${(py - r.top).toFixed(0)}px`)
        }

        const over = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null
        if (over !== card) {
          settle(card)
          card = over
          angle = 0
          speed = 0
        } else if (over) {
          speed += (clamp((e.clientX - lastX) / Math.max(8, e.timeStamp - lastT), 3) - speed) * 0.35
          tiltFrame ||= requestAnimationFrame(tilt)
        }
        lastX = e.clientX
        lastT = e.timeStamp
      }
      const onLeave = () => {
        ;[...pulled.keys()].forEach(release)
        speed = 0
      }
      window.addEventListener("pointermove", onMove, { passive: true })
      document.documentElement.addEventListener("pointerleave", onLeave)
      cleanup.push(() => {
        window.removeEventListener("pointermove", onMove)
        document.documentElement.removeEventListener("pointerleave", onLeave)
        cancelAnimationFrame(frame)
        cancelAnimationFrame(tiltFrame)
        ;[...pulled.keys()].forEach(release)
        settle(card)
      })
    }

    let leanFrame = 0
    let lean = 0
    let lastY = window.scrollY
    const step = () => {
      const y = window.scrollY
      lean += (clamp((y - lastY) * 0.35, 12) - lean) * 0.18
      lastY = y
      const done = Math.abs(lean) < 0.05
      document.querySelectorAll<HTMLElement>("[data-lean]").forEach((el) => {
        el.style.transform = done ? "" : `skewX(${(-lean).toFixed(2)}deg)`
      })
      leanFrame = done ? 0 : requestAnimationFrame(step)
    }
    const onScroll = () => {
      if (leanFrame) return
      if (!document.querySelector("[data-lean]")) {
        lastY = window.scrollY
        return
      }
      leanFrame = requestAnimationFrame(step)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    cleanup.push(() => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(leanFrame)
    })

    return () => cleanup.forEach((fn) => fn())
  }, [])
  return null
}
