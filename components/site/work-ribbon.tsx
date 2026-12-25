import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Dict } from "@/content"
import { projects } from "@/content/projects"
import type { Locale } from "@/lib/i18n"
import { SectionHead } from "./sections"
import { WorkRibbonStage } from "./work-ribbon-stage"

// The projects in the ribbon, in order, with the part of each photo to keep when it is cropped to a card.
const SHOWN: [slug: string, focusX: number, focusY: number][] = [
  ["riyadh-season-concert", 50, 72],
  ["haier-product-launch", 50, 50],
  ["cat-idea-exhibition-stand", 50, 45],
  ["isuzu-3d-letter-signs", 10, 50],
  ["namq-cafe-tabuk", 50, 50],
  ["my-ideas-wall-lettering", 50, 40],
]

/**
 * Project photos that sweep past on a 3D ribbon as the page scrolls, then settle into a grid of links.
 * The grid is ordinary HTML: it is what search engines, screen readers, short screens and visitors who
 * asked for reduced motion get. The ribbon is drawn over it by WorkRibbonStage.
 */
export function WorkRibbon({ t, lang }: { t: Dict["work"]; lang: Locale }) {
  return (
    <section id="work" className="pt-24 md:pt-32">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      </div>
      <WorkRibbonStage words={t.words}>
        <ul className="ribbon-grid">
          {SHOWN.map(([slug, x, y]) => {
            const p = projects.find((q) => q.slug === slug)!
            const c = p[lang]
            return (
              <li key={slug}>
                <Link href={`/${lang}/projects#${slug}`} data-ribbon-card="" className="ribbon-card group">
                  <span className="ribbon-photo">
                    <Image
                      src={p.media.kind === "video" ? p.media.poster : p.media.src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 60vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: `${x}% ${y}%` }}
                      data-fx={x / 100}
                      data-fy={y / 100}
                    />
                  </span>
                  <span className="ribbon-caption">{c.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        <Link href={`/${lang}/projects`} className="btn btn-line ribbon-all">
          {t.all}
          <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
        </Link>
      </WorkRibbonStage>
    </section>
  )
}
