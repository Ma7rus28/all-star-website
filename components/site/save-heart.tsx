import { useId } from "react"

const HEART =
  "M12 21s-7.5-4.6-9.7-9.2C.8 8.5 2.4 4.6 6.1 4.1c2.3-.3 4.5.9 5.9 3 1.4-2.1 3.6-3.3 5.9-3 3.7.5 5.3 4.4 3.8 7.7C19.5 16.4 12 21 12 21Z"

/** Heart that fills up with liquid when pressed and drains when released. */
export function SaveHeart({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  const clip = useId()
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onToggle} className="heart-btn">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 overflow-visible">
        <clipPath id={clip}>
          <path d={HEART} />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <path
            className="heart-liquid"
            d="M-24 3q3-3 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0V30H-24Z"
          />
        </g>
        <path d={HEART} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
