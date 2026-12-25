"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/**
 * Pictures of one offer, browsed inside its card: arrows, a swipe, or a tap on the picture for the
 * next one. It never leaves the page. After the last picture it starts again from the first.
 */
export function OfferGallery({
  title,
  images,
  previous,
  next,
  eager = false,
}: {
  title: string
  images: { src: string; width: number; height: number; caption: string }[]
  previous: string
  next: string
  /** The offer is at the top of the page: load its first picture straight away. */
  eager?: boolean
}) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  const go = (to: number) => {
    const el = track.current
    if (!el) return
    const i = (to + images.length) % images.length
    // Offsets are negative in Arabic, where the track scrolls the other way.
    const left = (el.children[i] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Jump rather than race through every picture when wrapping round.
    el.scrollTo({ left, behavior: calm || Math.abs(i - index) > 1 ? "instant" : "smooth" })
    setIndex(i)
  }

  const arrow =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-foreground/25 bg-ink/75 text-foreground transition-colors hover:border-gold hover:text-gold"

  return (
    <section aria-label={title} className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative">
        <ul
          ref={track}
          onScrollEnd={(e) => {
            const el = e.currentTarget
            setIndex(Math.min(images.length - 1, Math.round(Math.abs(el.scrollLeft) / el.clientWidth)))
          }}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {images.map((p, i) => (
            <li
              key={p.src}
              aria-hidden={i !== index}
              onClick={() => go(i + 1)}
              className="relative aspect-square w-full shrink-0 cursor-pointer snap-center snap-always overflow-hidden bg-ink"
            >
              {/* Soft copy behind, so wide and tall pictures both fill the square without being cut. */}
              <Image src={p.src} alt="" fill sizes="64px" className="scale-125 object-cover opacity-45 blur-2xl" />
              <Image
                src={p.src}
                alt={p.caption}
                fill
                loading={eager && i === 0 ? "eager" : "lazy"}
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-contain"
              />
            </li>
          ))}
        </ul>
        <button type="button" aria-label={previous} onClick={() => go(index - 1)} className={`${arrow} start-3`}>
          <ChevronLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
        <button type="button" aria-label={next} onClick={() => go(index + 1)} className={`${arrow} end-3`}>
          <ChevronRight aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
      </div>
      <p aria-live="polite" aria-atomic="true" className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5 text-sm">
        <span className="font-semibold">{images[index].caption}</span>
        <span dir="ltr" className="shrink-0 text-muted-foreground tabular-nums">
          {index + 1} / {images.length}
        </span>
      </p>
    </section>
  )
}
