"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { embedUrl, thumbUrl } from "@/content/offers"

/**
 * Click-to-play YouTube video. Until the visitor presses play only the thumbnail loads
 * (no YouTube code, no YouTube cookies); then the player loads from youtube-nocookie.com
 * and plays inside the page.
 */
export function YouTubePlayer({
  id,
  title,
  playLabel,
  vertical,
}: {
  id: string
  title: string
  playLabel: string
  vertical: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const frame = `relative w-full overflow-hidden rounded-2xl border border-border bg-ink ${
    vertical ? "mx-auto aspect-[9/16] max-w-sm" : "aspect-video"
  }`

  if (playing) {
    return (
      <div className={frame}>
        <iframe
          src={`${embedUrl(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${playLabel}: ${title}`}
      className={`${frame} group block cursor-pointer`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, already sized */}
      <img
        src={thumbUrl(id)}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-18 place-items-center rounded-full bg-gold text-ink shadow-lg shadow-gold-deep/60 transition-transform group-hover:scale-110">
          <Play aria-hidden="true" className="size-8 translate-x-0.5 fill-current" />
        </span>
      </span>
    </button>
  )
}
