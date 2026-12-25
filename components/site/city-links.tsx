import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Dict } from "@/content"
import { cities } from "@/content/cities"
import type { Locale } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { SectionHead } from "./sections"

/** Home page: one photo card per city outside Riyadh, each with a finished job from that city. */
export function CityLinks({ t, lang }: { t: Dict["cityLinks"]; lang: Locale }) {
  return (
    <section id="cities" className="border-t border-border py-24 md:py-32">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {cities.map((c) => {
            const work = c.works.find((w) => w.product === "3d-led-letter-signage") ?? c.works[0]
            return (
              <li key={c.slug}>
                <Reveal>
                  <Link
                    href={`/${lang}/${c.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-gold"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={work.src}
                        alt={work[lang].alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 p-6">
                      <h3 className="text-xl font-bold md:text-2xl">
                        {t.cta} <span className="text-gold">{c[lang].city}</span>
                      </h3>
                      <ArrowRight aria-hidden="true" className="size-6 shrink-0 text-gold rtl:rotate-180" />
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
