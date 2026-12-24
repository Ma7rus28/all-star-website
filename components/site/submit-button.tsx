import { Check } from "lucide-react"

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
