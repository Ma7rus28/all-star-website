import { useState, type AnimationEvent } from "react"

/** Keeps an element mounted after `on` turns false until its exit animation has ended. */
export function usePresence(on: boolean) {
  const [mounted, setMounted] = useState(on)
  if (on && !mounted) setMounted(true)
  return {
    mounted: on || mounted,
    props: {
      "data-leaving": on ? undefined : "",
      inert: !on,
      onAnimationEnd: (e: AnimationEvent) => {
        if (!on && e.target === e.currentTarget) setMounted(false)
      },
    },
  }
}
