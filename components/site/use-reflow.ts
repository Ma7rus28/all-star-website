import { useLayoutEffect, useRef } from "react"

const EASE = "cubic-bezier(0.25, 1, 0.35, 1)"
const MS = 380

/**
 * Filter reflow (FLIP). Call `capture()` just before the list changes: cards that stay glide to
 * their new place, cards that leave fade out where they were (as copies in `ghosts`), and the list's
 * height follows. New cards use their own entrance animation. Only `transform` is animated on cards,
 * because hover uses `translate` and the tilt uses `rotate`.
 */
export function useReflow(key: string) {
  const list = useRef<HTMLUListElement>(null)
  const ghosts = useRef<HTMLDivElement>(null)
  const before = useRef<{ cards: Map<HTMLElement, DOMRect>; height: number } | null>(null)

  // Position in the list, ignoring hover and tilt but including a glide still in progress.
  const box = (el: HTMLElement) => {
    const m = new DOMMatrix(getComputedStyle(el).transform)
    return new DOMRect(el.offsetLeft + m.e, el.offsetTop + m.f, el.offsetWidth, el.offsetHeight)
  }

  const capture = () => {
    const ul = list.current
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    before.current = {
      cards: new Map([...ul.children].map((c) => [c as HTMLElement, box(c as HTMLElement)])),
      height: ul.offsetHeight,
    }
  }

  useLayoutEffect(() => {
    const was = before.current
    before.current = null
    const ul = list.current
    if (!was || !ul) return

    const top = ul.getBoundingClientRect().top
    const vh = window.innerHeight
    const seen = (r: DOMRect) => top + r.y < vh && top + r.y + r.height > 0

    for (const [el, from] of was.cards) {
      if (el.isConnected) {
        const to = new DOMRect(el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight)
        if (!seen(from) && !seen(to)) continue
        const x = from.x - to.x
        const y = Math.max(-vh, Math.min(vh, from.y - to.y))
        if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: MS, easing: EASE })
      } else if (seen(from) && ghosts.current) {
        const ghost = el.cloneNode(true) as HTMLElement
        ghost.style.cssText = `position:absolute;left:${from.x}px;top:${from.y}px;width:${from.width}px;height:${from.height}px`
        ghosts.current.append(ghost)
        const fade = ghost.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(0.94)" }], { duration: 200, easing: "ease-out", fill: "forwards" })
        fade.onfinish = fade.oncancel = () => ghost.remove()
      }
    }

    // Only the part of the height that is on screen needs to move.
    const cap = (h: number) => Math.min(h, Math.max(0, vh - top) + 80)
    const a = cap(was.height)
    const b = cap(ul.offsetHeight)
    if (a !== b) ul.animate([{ height: `${a}px` }, { height: `${b}px` }], { duration: MS, easing: EASE })
  }, [key])

  return { list, ghosts, capture }
}
