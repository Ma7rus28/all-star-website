import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Dict } from "@/content"
import { projects } from "@/content/projects"
import type { Locale } from "@/lib/i18n"
import { SectionHead } from "./sections"
import { WorkRibbonStage } from "./work-ribbon-stage"

type Shot = [slug: string, focusX: number, focusY: number]

// The projects that land in the grid, in order, with the part of each photo to keep when it is cropped to a card.
const LANDING: Shot[] = [
  ["riyadh-season-concert", 50, 72],
  ["artat-bionote-exhibition-stand", 50, 45],
  ["bedowin-storefront-sign", 45, 20],
  ["natua-liqa-exhibition-stand", 50, 55],
  ["studio-b-halo-lit-sign", 30, 0],
  ["haier-product-launch", 50, 50],
]

// Projects that only go past on the ribbon, ahead of the ones above.
const PASSING: Shot[] = [
  ["hanging-snowflake-decoration", 50, 45],
  ["cat-idea-exhibition-stand", 50, 45],
  ["giant-envelope-props", 50, 12],
  ["isuzu-3d-letter-signs", 10, 50],
  ["contour-wall-graphics", 50, 30],
  ["namq-cafe-tabuk", 50, 50],
  ["my-ideas-wall-lettering", 50, 40],
]

const projectOf = (slug: string) => projects.find((p) => p.slug === slug)!

function Photo({ shot: [slug, x, y], className }: { shot: Shot; className?: string }) {
  const m = projectOf(slug).media
  return (
    <Image
      src={m.kind === "video" ? m.poster : m.src}
      alt=""
      fill
      sizes="(max-width: 768px) 60vw, 33vw"
      className={className}
      style={{ objectPosition: `${x}% ${y}%` }}
      data-fx={x / 100}
      data-fy={y / 100}
    />
  )
}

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
          {LANDING.map((shot) => (
            <li key={shot[0]}>
              <Link href={`/${lang}/projects#${shot[0]}`} data-ribbon-card="" className="ribbon-card group">
                <span className="ribbon-photo">
                  <Photo shot={shot} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="ribbon-caption">{projectOf(shot[0])[lang].title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={`/${lang}/projects`} className="btn btn-line ribbon-all">
          {t.all}
          <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
        </Link>
        {/* Never shown: only downloaded, by the ribbon, when it starts. */}
        <div hidden data-ribbon-passing="">
          {PASSING.map((shot) => (
            <Photo key={shot[0]} shot={shot} />
          ))}
        </div>
      </WorkRibbonStage>
    </section>
  )
}
