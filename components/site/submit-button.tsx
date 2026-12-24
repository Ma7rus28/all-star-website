import { Check } from "lucide-react"
import { useEffect, useRef } from "react"
import { Notice } from "./form-bits"

/** Shows the full bar and tick for a moment before the form moves on (skipped for reduced motion). */
export async function finish(show: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  show()
  await new Promise((r) => setTimeout(r, 650))
}

export type SubmitPhase = "idle" | "sending" | "finished"

/** Submit button that turns into its own progress bar, then a tick. */
export function SubmitButton({ phase, label, sending }: { phase: SubmitPhase; label: string; sending: string }) {
  return (
    <button type="submit" disabled={phase !== "idle"} data-phase={phase} className="btn btn-gold btn-progress">
      <span aria-hidden="true" className="btn-progress-fill" />
      <span className="relative inline-flex items-center gap-2" aria-live="polite">
        {phase === "finished" && <Check aria-hidden="true" className="btn-progress-tick size-5" />}
        {phase === "idle" ? label : sending}
      </span>
    </button>
  )
}

/**
 * Stands in for the form the moment it is submitted, while the server confirms in the background.
 * It says the request is being sent, never that it has arrived.
 */
export function OptimisticNotice({ phase, text, sending }: { phase: SubmitPhase; text: string; sending: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div ref={ref} tabIndex={-1} className="scroll-mt-28 outline-none">
      <Notice tone="success">
        <p className="mb-4">{text}</p>
        <SubmitButton phase={phase} label={sending} sending={sending} />
      </Notice>
    </div>
  )
}

/** Moves focus (and the screen) to a result that appears after submitting. */
export function FocusOnShow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div ref={ref} tabIndex={-1} className="scroll-mt-28 outline-none">
      {children}
    </div>
  )
}
