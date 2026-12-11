// Offers page (/offers): items the owner wants to push, such as one-off stock, limited offers
// and featured products. Each offer's video is uploaded to the YouTube channel
// (@allstarproductionsriyadh) and plays inside the page (components/site/youtube-player.tsx).
// An offer disappears by itself the day after `endsOn`.

export type OfferCopy = {
  title: string
  text: string
}

export type Offer = {
  slug: string
  /** The ID from the YouTube link, e.g. youtube.com/shorts/<id> or youtube.com/watch?v=<id>. */
  youtubeId: string
  /** true for vertical videos (YouTube Shorts). */
  vertical: boolean
  /** Date the video was uploaded to YouTube, YYYY-MM-DD. */
  uploaded: string
  durationSeconds: number
  /** Shown as a badge, e.g. "149 SAR". Leave out to show no price. */
  price?: string
  /** Last day of the offer, YYYY-MM-DD (Riyadh time). Leave out for no end date. */
  endsOn?: string
  /** Slug of a related product page in content/products.ts. */
  product?: string
  en: OfferCopy
  ar: OfferCopy
}

export const offers: Offer[] = []

const riyadhToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(new Date())

export const activeOffers = () => {
  const today = riyadhToday()
  return offers.filter((o) => !o.endsOn || o.endsOn >= today)
}

export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`
export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
