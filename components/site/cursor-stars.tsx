"use client"

import { useEffect, useRef } from "react"

/** Stars that follow the mouse, from nearest to farthest: size in px and how quickly each catches up. */
const FOLLOWERS = [
  { size: 9, pull: 16 },
  { size: 7, pull: 13 },
  { size: 5.5, pull: 11 },
  { size: 4.5, pull: 9.5 },
  { size: 3.5, pull: 8 },
]
const COLORS = ["#f6e6b0", "#f3dc9a", "#d4af37"]
const MAX_SPARKS = 48
/** Mouse travel in px between two sparks. */
const SPACING = 22
/** Offset from the pointer, so the first star never covers what is being pointed at. */
const OFFSET = 14

type Spark = { x: number; y: number; vx: number; vy: number; size: number; spin: number; turn: number; age: number; life: number; color: string }

/**
 * Small gold stars that follow the mouse and leave a short sparkle trail.
 * One canvas above the page that never takes clicks. It draws only while something moves.
 * Mouse only: nothing runs on touch screens or for visitors who asked for reduced motion.
 */
export function CursorStars() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")

    let width = 0
    let height = 0
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const tail = FOLLOWERS.map(() => ({ x: 0, y: 0 }))
    let sparks: Spark[] = []
    let mouse: { x: number; y: number } | null = null
    let travelled = 0
    let glow = 0
    let lastMove = 0
    let last = 0
    let frame = 0

    /** The four-pointed star of the logo. */
    const star = (x: number, y: number, r: number, angle: number, color: string, alpha: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.globalAlpha = alpha
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0, -r)
      ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0)
      ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r)
      ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0)
      ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r)
      ctx.fill()
      ctx.restore()
    }

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)

      // The followers fade out once the mouse rests, so they never sit on top of text being read.
      const moving = mouse !== null && now - lastMove < 350
      glow += ((moving ? 1 : 0) - glow) * (1 - Math.exp(-dt * (moving ? 14 : 5)))
      if (mouse) {
        let tx = mouse.x + OFFSET
        let ty = mouse.y + OFFSET
        tail.forEach((s, i) => {
          const k = 1 - Math.exp(-dt * FOLLOWERS[i].pull)
          s.x += (tx - s.x) * k
          s.y += (ty - s.y) * k
          tx = s.x
          ty = s.y
        })
      }
      if (glow > 0.01) {
        tail.forEach((s, i) =>
          star(s.x, s.y, FOLLOWERS[i].size, Math.sin(now / 420 + i) * 0.35, COLORS[i % COLORS.length], glow * (0.95 - i * 0.12))
        )
      }

      sparks = sparks.filter((s) => (s.age += dt) < s.life)
      for (const s of sparks) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vy += 38 * dt
        s.turn += s.spin * dt
        const left = 1 - s.age / s.life
        star(s.x, s.y, s.size * (0.4 + left * 0.6), s.turn, s.color, left * 0.9)
      }

      if (sparks.length || glow > 0.01 || moving) {
        frame = requestAnimationFrame(draw)
      } else {
        ctx.clearRect(0, 0, width, height)
        glow = 0
        frame = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !allowed.matches) return
      // Keep text boxes clear while someone is filling in a form.
      if ((e.target as Element | null)?.closest?.("input, textarea, select")) {
        mouse = null
        return
      }
      const { clientX: x, clientY: y } = e
      if (!mouse) {
        // Arriving from outside: start here instead of flying in from the last place.
        if (glow < 0.05) tail.forEach((s) => Object.assign(s, { x: x + OFFSET, y: y + OFFSET }))
      } else {
        travelled += Math.hypot(x - mouse.x, y - mouse.y)
      }
      mouse = { x, y }
      lastMove = performance.now()
      if (travelled > SPACING && sparks.length < MAX_SPARKS) {
        travelled = 0
        sparks.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 44,
          vy: (Math.random() - 0.7) * 36,
          size: 2.5 + Math.random() * 4,
          spin: (Math.random() - 0.5) * 5,
          turn: Math.random() * Math.PI,
          age: 0,
          life: 0.5 + Math.random() * 0.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
      if (!frame) {
        if (!width) resize()
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }
    const onLeave = () => {
      mouse = null
    }
    const onResize = () => {
      if (width) resize()
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("resize", onResize)
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("resize", onResize)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] size-full print:hidden" />
}
