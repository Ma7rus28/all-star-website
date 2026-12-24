"use client"

import Image, { type ImageProps } from "next/image"

const done = (img: HTMLImageElement) => delete img.dataset.loading

/**
 * A photo that hands over from a shimmering placeholder once it has loaded.
 * The photo is only ever hidden by script, so it still shows without JavaScript,
 * and one that is already in the browser cache appears straight away.
 */
export function SkeletonImage({ alt, ...props }: ImageProps) {
  return (
    <>
      <span aria-hidden="true" className="skeleton" />
      <Image
        {...props}
        alt={alt}
        data-skeleton=""
        ref={(img) => {
          if (img && !img.complete) img.dataset.loading = ""
        }}
        onLoad={(e) => done(e.currentTarget)}
        onError={(e) => done(e.currentTarget)}
      />
    </>
  )
}
