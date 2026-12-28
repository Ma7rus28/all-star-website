// The owner's order terms, given 2026-12-25. No percentages and no prices: the owner does not want them on the site.

/** Quantity discount: banners and stickers over 100 m², signs over 10 m, small items over 500 pieces. */
const bulk = {
  area: ["large-format-banner-printing", "sticker-label-printing", "die-cut-stickers", "holographic-stickers", "vinyl-lettering-cut-stickers"],
  length: ["3d-led-letter-signage", "light-box-signage", "stainless-steel-signage", "halo-lit-arabic-illuminated-letters", "led-neon-signs"],
  pieces: ["corporate-gifts", "event-giveaways-lanyards", "custom-key-tags", "name-badges-name-tags", "parking-permits-hang-tags", "usb-mouse-pads-coasters", "founding-day-national-day-gifts", "ramadan-eid-giveaway-bags", "gift-boxes-packaging", "notebooks-notepads-folders", "custom-bags-caps-mugs", "custom-caps", "custom-mugs"],
}

/** Stickers and banners can be printed the same day, when the job and the day allow it. */
const sameDay = ["large-format-banner-printing", "sticker-label-printing", "die-cut-stickers", "vinyl-lettering-cut-stickers"]

export function orderTerms(slug: string) {
  const kind = (Object.keys(bulk) as (keyof typeof bulk)[]).find((k) => bulk[k].includes(slug))
  return { bulk: kind, sameDay: sameDay.includes(slug) }
}
