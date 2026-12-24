"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const HOLD_MS = 900

/**
 * Runs `onConfirm` only after being held down (mouse, touch, Enter or Space); letting go
 * early cancels. Screen readers send a plain click, which confirms directly.
 */
export function HoldButton({
  children,
  onConfirm,
  className,
}: {
  children: React.ReactNode
  onConfirm: () => void
  className?: string
}) {
  const [holding, setHolding] = useState(false)
  const timer = useRef(0)

  const cancel = () => {
    window.clearTimeout(timer.current)
    setHolding(false)
  }
  const start = () => {
    window.clearTimeout(timer.current)
    setHolding(true)
    timer.current = window.setTimeout(() => {
      setHolding(false)
      onConfirm()
    }, HOLD_MS)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const isKey = (e: React.KeyboardEvent) => e.key === "Enter" || e.key === " "

  return (
    <button
      type="button"
      data-holding={holding || undefined}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onBlur={cancel}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (!isKey(e)) return
        e.preventDefault()
        if (!e.repeat) start()
      }}
      onKeyUp={(e) => {
        if (!isKey(e)) return
        e.preventDefault()
        cancel()
      }}
      // Mouse and touch clicks have a detail of 1 or more; key presses are stopped above.
      onClick={(e) => e.detail === 0 && onConfirm()}
      className={cn("hold-btn", className)}
      style={{ "--hold": `${HOLD_MS}ms` } as React.CSSProperties}
    >
      <span aria-hidden="true" className="hold-btn-fill" />
      <span className="relative">{children}</span>
    </button>
  )
}
