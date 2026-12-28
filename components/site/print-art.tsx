import type { ReactNode } from "react"
import type { PrintProduct } from "@/content/print-quote"

// Drawings for the print quote page, in the site's own colours (app/globals.css).
const paper = "var(--paper)"
const line = "#cfc6b3"
const gold = "var(--gold)"
const light = "var(--gold-light)"
const deep = "var(--gold-deep)"
const dark = "#6f5318"
const metal = "var(--muted-foreground)"
const floor = "rgb(212 175 55 / 16%)"

const lines = (x: number, y: number, w: number, n: number, gap = 12) =>
  Array.from({ length: n }, (_, i) => <rect key={`${x}-${y}-${i}`} x={x} y={y + i * gap} width={i === n - 1 ? w * 0.6 : w} height="4" fill={line} />)

const art: Record<PrintProduct, ReactNode> = {
  cards: (
    <>
      <path d="M70 236l170-34 60 34z" fill={floor} />
      <g transform="rotate(-9 200 150)">
        <rect x="96" y="92" width="210" height="118" fill={gold} />
        <rect x="80" y="70" width="210" height="118" fill={paper} />
        <circle cx="118" cy="108" r="18" fill={deep} />
        <rect x="150" y="98" width="100" height="9" fill="var(--ink)" />
        {lines(150, 116, 80, 1)}
        {lines(100, 148, 120, 2)}
      </g>
    </>
  ),
  boxes: (
    <>
      <path d="M60 236h250l50-24H140z" fill={floor} />
      <path d="M90 110l110 26v110L90 214z" fill={gold} />
      <path d="M200 136l110-26v104l-110 32z" fill={deep} />
      <path d="M90 110l110-28 110 28-110 26z" fill={light} />
      <path d="M136 98l110 27v30l-22 5v-29L114 104z" fill={paper} />
      <circle cx="256" cy="184" r="20" fill={paper} />
    </>
  ),
  bags: (
    <>
      <path d="M90 240h200l50-18H150z" fill={floor} />
      <path d="M150 84c0-60 80-60 80 0" fill="none" stroke={gold} strokeWidth="5" />
      <path d="M110 80h160v164H110z" fill={paper} />
      <path d="M270 80l32-12v160l-32 16z" fill={line} />
      <circle cx="190" cy="160" r="36" fill={gold} />
      <path d="M190 136l24 24-24 24-24-24z" fill={paper} />
    </>
  ),
  stickers: (
    <>
      <path d="M80 236h230l40-16H120z" fill={floor} />
      <path d="M90 30h200v160l-50 50H90z" fill={paper} />
      <g fill={gold}>
        <circle cx="140" cy="80" r="32" />
        <circle cx="236" cy="156" r="32" />
      </g>
      <g fill={deep}>
        <circle cx="236" cy="80" r="32" />
        <circle cx="140" cy="156" r="32" />
      </g>
      <path d="M240 240v-50h50z" fill={line} />
    </>
  ),
  menus: (
    <>
      <path d="M70 242h250l40-18H110z" fill={floor} />
      <path d="M80 34l114 18v192L80 226z" fill={gold} />
      <path d="M194 52l114-18v192l-114 18z" fill={paper} />
      <circle cx="137" cy="124" r="30" fill={paper} />
      <circle cx="137" cy="124" r="19" fill={gold} />
      <g transform="skewY(-9)">
        {lines(214, 116, 74, 4, 14)}
        {lines(214, 186, 74, 4, 14)}
      </g>
    </>
  ),
  brochures: (
    <>
      <path d="M50 240h290l30-16H90z" fill={floor} />
      <path d="M60 52l90 22v168l-90-22z" fill={deep} />
      <path d="M150 74l90-22v168l-90 22z" fill={paper} />
      <path d="M240 52l90 22v168l-90-22z" fill={gold} />
      <g transform="skewY(-14)">{lines(166, 140, 58, 5, 14)}</g>
      <path d="M60 170l90-30v102l-90-22z" fill={dark} />
    </>
  ),
  banners: (
    <>
      <path d="M120 246h170l50-14H170z" fill={floor} />
      <rect x="140" y="16" width="120" height="220" fill={gold} />
      <path d="M140 150q60-50 120 0v86H140z" fill={deep} />
      <rect x="156" y="36" width="88" height="12" fill={paper} />
      <rect x="156" y="56" width="58" height="8" fill={paper} />
      <rect x="130" y="234" width="140" height="12" rx="3" fill={metal} />
    </>
  ),
  books: (
    <>
      <path d="M70 240h250l40-18H110z" fill={floor} />
      <path d="M90 210h190l30-18v24l-30 24H90z" fill={paper} />
      <path d="M90 236h190l30-22v8l-30 24H90z" fill={deep} />
      <path d="M90 206h190l30-22-30-120H120z" fill={gold} />
      <path d="M140 92h110l6 28H146z" fill={paper} />
    </>
  ),
  other: (
    <>
      <path d="M70 240h250l40-18H110z" fill={floor} />
      <rect x="92" y="34" width="216" height="200" fill={paper} />
      <g stroke="var(--ink)" strokeWidth="3" fill="none">
        <circle cx="200" cy="112" r="34" />
        <path d="M200 64v96M152 112h96" />
      </g>
      <rect x="112" y="196" width="40" height="22" fill={deep} />
      <rect x="152" y="196" width="40" height="22" fill={gold} />
      <rect x="192" y="196" width="40" height="22" fill={light} />
      <rect x="232" y="196" width="40" height="22" fill="var(--ink)" />
    </>
  ),
}

/** Decorative: the chosen product is already named in the form and the summary. */
export function PrintArt({ product, className }: { product: PrintProduct; className?: string }) {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true" data-art={product} className={className}>
      {art[product]}
    </svg>
  )
}
