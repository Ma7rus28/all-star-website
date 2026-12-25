"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * The pinned stage. globals.css pins it only on screens tall enough and without reduced motion;
 * the drawing code is fetched only then, and only when the section is getting close.
 */
export function WorkRibbonStage({ words, children }: { words: readonly string[]; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = track?.firstElementChild as HTMLElement | null
    if (!track || !stage || getComputedStyle(stage).position !== "sticky") return
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData) {
      track.dataset.static = ""
      return
    }
    let stop: (() => void) | undefined
    let gone = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        import("@/lib/work-ribbon-gl")
          .then(({ startRibbon }) => {
            if (!gone) stop = startRibbon(track, stage)
          })
          .catch(() => {
            track.dataset.static = ""
          })
      },
      { rootMargin: "600px 0px" },
    )
    io.observe(track)
    return () => {
      gone = true
      io.disconnect()
      stop?.()
    }
  }, [])

  return (
    <div ref={trackRef} className="ribbon-track">
      <div className="ribbon-stage">
        <div aria-hidden="true" className="ribbon-words">
          {words.map((w) => (
            <span key={w} className="ribbon-word">
              {w}
            </span>
          ))}
        </div>
        <canvas aria-hidden="true" className="ribbon-canvas" />
        <div className="wrap ribbon-content">{children}</div>
      </div>
    </div>
  )
}
