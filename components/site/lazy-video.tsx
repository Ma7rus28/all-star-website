"use client"

import { getImageProps } from "next/image"
import { useEffect, useRef, useState } from "react"

/**
 * A video with controls whose cover picture loads only when it is about to scroll into view.
 * Browsers fetch every `poster` at once, at full size; this waits, and asks for a resized copy.
 * The video itself downloads when the visitor presses play. `eager` is for one at the top of a page.
 */
export function LazyVideo({
  src,
  poster,
  width,
  height,
  label,
  eager = false,
  muted,
}: {
  src: string
  poster: string
  width: number
  height: number
  label?: string
  eager?: boolean
  muted?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(eager)

  useEffect(() => {
    const el = ref.current
    if (near || !el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: "400px 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  // `src` is the 2x size, sharp enough for the widest place these videos are shown.
  const cover = getImageProps({ src: poster, alt: "", width: 600, height: Math.round((600 * height) / width) }).props.src

  return (
    <video
      ref={ref}
      className="block w-full"
      style={{ aspectRatio: `${width} / ${height}` }}
      width={width}
      height={height}
      src={src}
      poster={near ? cover : undefined}
      controls
      playsInline
      muted={muted}
      preload="none"
      aria-label={label}
    />
  )
}
