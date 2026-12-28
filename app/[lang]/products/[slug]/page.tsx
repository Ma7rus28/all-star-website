import { Fragment } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BadgePercent, Check, Zap } from "lucide-react"
import { getDict } from "@/content"
import { citiesFor } from "@/content/cities"
import { giftOrder, inGiftOrder } from "@/content/gift-order"
import { printQuote, printQuoteFor } from "@/content/print-quote"
import { industries } from "@/content/industries"
import { landings } from "@/content/landings"
import { hubFor } from "@/content/product-hubs"
import { getProduct, products } from "@/content/products"
import { productExtras } from "@/content/product-faqs"
import { ProductVisual } from "@/components/site/product-visual"
import { Reveal } from "@/components/site/reveal"
import { Intelligence } from "@/components/site/intelligence"
import { RelatedProjects } from "@/components/site/related-projects"
import { SearchAnswer } from "@/components/site/search-answer"
import { CtaBand } from "@/components/site/sections"
import { hasLocale, locales } from "@/lib/i18n"
import { faqJsonLd, ldText, pageMeta, siteUrl } from "@/lib/seo"
import { orderTerms } from "@/lib/order-terms"
import { isSet, site, waHref } from "@/lib/site"
import { CallButton, ReplyNote } from "@/components/site/reach"

export const dynamicParams = false

export const generateStaticParams = () =>
  locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })))

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params
  const product = getProduct(slug)
  if (!hasLocale(lang) || !product) return {}
  const c = product[lang]
  return {
    ...pageMeta(lang, `/products/${slug}`, c.title, c.description),
    // The title already names the product and place; skip the brand suffix to keep it short.
    title: { absolute: c.title },
  }
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, slug } = await params
  const product = getProduct(slug)
  if (!hasLocale(lang) || !product) notFound()
  const t = getDict(lang)
  const c = product[lang]
  const brand = lang === "ar" ? site.nameAr : site.name
  const url = `${siteUrl}/${lang}/products/${slug}`
  // Hand-picked related products first, then the ones after this product in its category, starting again
  // from the top, so every product gets links and not only the first few of each category.
  const sameCat = products.filter((p) => p.cat === product.cat)
  const place = sameCat.indexOf(product)
  const related = [
    ...(product.related ?? []).map(getProduct),
    ...sameCat.slice(place + 1),
    ...sameCat.slice(0, place),
  ]
    .filter((p, i, all): p is NonNullable<typeof p> => !!p && p.slug !== slug && all.indexOf(p) === i)
    .slice(0, 6)
  const catLabel = t.catalogue.filters.find((f) => f.id === product.cat)?.label
  // The quote button opens WhatsApp with the product and its page already in the message;
  // the contact form stays the fallback if no WhatsApp number is set.
  const quoteHref = isSet(site.whatsapp)
    ? `${waHref(site.whatsapp)}?text=${encodeURIComponent(`${t.whatsapp.productMessage} ${c.name}.\n${url}`)}`
    : `/${lang}/contact#service=advertising&needs=${encodeURIComponent(c.name)}`

  const extra = productExtras[slug]?.[lang]

  // Prices only where the page itself shows them.
  const offers = product.prices?.map((p) => ({
    "@type": "Offer",
    name: p[lang],
    price: p.sar,
    priceCurrency: "SAR",
    url,
    ...(p.quantity > 1 && { eligibleQuantity: { "@type": "QuantitativeValue", value: p.quantity } }),
    seller: { "@id": `${siteUrl}/#business` },
  }))

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      description: c.intro,
      serviceType: c.name,
      url,
      ...(offers && !product.physical && { offers }),
      ...(product.photo && { image: `${siteUrl}${product.photo.src}` }),
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: [
        { "@type": "City", name: lang === "ar" ? "الرياض" : "Riyadh" },
        { "@type": "Country", name: lang === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: brand, item: `${siteUrl}/${lang}` },
        { "@type": "ListItem", position: 2, name: t.nav.catalogue, item: `${siteUrl}/${lang}#catalogue` },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
    ...(offers && product.physical
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: c.name,
            description: c.intro,
            url,
            ...(product.photo && { image: `${siteUrl}${product.photo.src}` }),
            offers,
          },
        ]
      : []),
    ...(extra ? [faqJsonLd(extra.faq)] : []),
  ]

  const hub = hubFor(slug, lang)
  const usedBy = industries.filter((i) => i.products.includes(slug))
  // Event pages that list this product link to it; link back so those pages are easy to reach too.
  const eventPages = landings.filter((l) => l.productSlugs?.includes(slug))

  const terms = orderTerms(slug)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldText(jsonLd) }}
      />
      <header className="dots border-b border-border pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${lang}`} className="underline-offset-4 hover:text-foreground hover:underline">
                    {t.catalogue.home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/${lang}#catalogue`} className="underline-offset-4 hover:text-foreground hover:underline">
                    {t.nav.catalogue}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {c.name}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">{c.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={quoteHref}
                {...(isSet(site.whatsapp) && { target: "_blank", rel: "noopener noreferrer" })}
                aria-label={`${t.catalogue.quoteFor} ${c.name}`}
                className="btn btn-gold"
              >
                {t.catalogue.quote}
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 rtl:rotate-180" />
              </a>
              <CallButton t={t.reach} />
            </div>
            <ReplyNote t={t.reach} className="mt-4" />
            {(terms.bulk || terms.sameDay) && (
              <ul className="mt-3 grid gap-2 text-sm">
                {terms.bulk && (
                  <li className="flex gap-2">
                    <BadgePercent aria-hidden="true" className="size-5 shrink-0 text-gold" />
                    {t.catalogue.terms[terms.bulk]}
                  </li>
                )}
                {terms.sameDay && (
                  <li className="flex gap-2">
                    <Zap aria-hidden="true" className="size-5 shrink-0 text-gold" />
                    {t.catalogue.terms.sameDay}
                  </li>
                )}
              </ul>
            )}
            {inGiftOrder(slug) && (
              <p className="mt-4">
                {giftOrder[lang].linkLead}{" "}
                <Link href={`/${lang}/gift-order#gift=${slug}`} className="font-semibold text-gold underline underline-offset-4">
                  {giftOrder[lang].link}
                </Link>
              </p>
            )}
            {printQuoteFor[slug] && (
              <p className="mt-4">
                {printQuote[lang].linkLead}{" "}
                <Link href={`/${lang}/print-quote#product=${printQuoteFor[slug]}`} className="font-semibold text-gold underline underline-offset-4">
                  {printQuote[lang].link}
                </Link>
              </p>
            )}
            <Intelligence key={`${lang}-${slug}`} t={t.helper} lang={lang} product={c.name} variant="link" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted">
            <ProductVisual
              photo={product.photo}
              cat={product.cat}
              alt={c.h1}
              hero
              large
              label={catLabel}
              sizes="(min-width: 1024px) 45vw, 92vw"
              className={product.photo?.zoom ? "scale-[1.45] object-cover" : "object-cover"}
            />
          </div>
        </div>
      </header>

      <SearchAnswer path={`/products/${slug}`} lang={lang} />

      <div className="wrap grid gap-6 py-16 md:grid-cols-2 md:py-24">
        <section aria-labelledby="features" className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <h2 id="features" className="text-2xl font-extrabold md:text-3xl">
            {t.catalogue.features}
          </h2>
          <ul className="mt-6 grid gap-3">
            {c.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
                {f}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="uses" className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <h2 id="uses" className="text-2xl font-extrabold md:text-3xl">
            {t.catalogue.uses}
          </h2>
          <ul className="mt-6 grid gap-3">
            {c.uses.map((u) => (
              <li key={u} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
                {u}
              </li>
            ))}
          </ul>
        </section>
        {extra?.more.map((p) => (
          <p key={p} className="text-lg md:col-span-2">
            {p}
          </p>
        ))}
        {/* The NFC cards have fixed prices and no quote, so this does not apply to them. */}
        {["custom", "print", "gifts"].includes(product.cat) && !slug.includes("nfc") && (
          <section aria-labelledby="care" className="rounded-3xl border border-border bg-card p-6 md:col-span-2 md:p-10">
            <h2 id="care" className="text-2xl font-extrabold md:text-3xl">
              {t.catalogue.care.title}
            </h2>
            <ul className="mt-6 grid gap-3">
              {[t.catalogue.care.sample, t.catalogue.care.delivery, t.catalogue.care.wrong].map((line) => (
                <li key={line} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href={`/${lang}/refund-policy`}
              className="mt-6 inline-block font-semibold text-gold underline underline-offset-4"
            >
              {t.catalogue.care.policy}
            </Link>
          </section>
        )}
        {!product.supplied && <p className="text-lg text-muted-foreground md:col-span-2">{t.catalogue.area}</p>}
        {hub && (
          <p className="text-lg md:col-span-2">
            {hub.lead}{" "}
            <Link href={hub.href} className="font-semibold text-gold underline underline-offset-4">
              {hub.link}
            </Link>
            .
          </p>
        )}
        {eventPages.length > 0 && (
          <p className="text-lg md:col-span-2">
            {t.catalogue.seeAlso}{" "}
            {eventPages.map((l, i) => (
              <Fragment key={l.slug}>
                {i > 0 && (lang === "ar" ? "، " : ", ")}
                <Link href={`/${lang}/riyadh/${l.slug}`} className="font-semibold text-gold underline underline-offset-4">
                  {l[lang].h1}
                </Link>
              </Fragment>
            ))}
            .
          </p>
        )}
        {citiesFor(slug).map((x) => (
          <p key={x.slug} className="text-lg md:col-span-2">
            {x[lang].linkLead}{" "}
            <Link href={`/${lang}/${x.slug}`} className="font-semibold text-gold underline underline-offset-4">
              {x[lang].link}
            </Link>
            .
          </p>
        ))}
        {usedBy.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 md:col-span-2">
            <p id="used-by" className="text-lg">
              {t.industries.usedBy}
            </p>
            <ul aria-labelledby="used-by" className="flex flex-wrap gap-3">
              {usedBy.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/${lang}/industries/${i.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 font-semibold underline-offset-4 hover:underline"
                  >
                    {i[lang].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {extra && (
        <section aria-labelledby="faq" className="border-t border-border py-16 md:py-24">
          <div className="wrap [&>*]:max-w-4xl">
            <h2 id="faq" className="text-3xl font-extrabold md:text-4xl">
              {t.industries.faq}
            </h2>
            <dl className="mt-8 grid gap-6">
              {extra.faq.map((f) => (
                <div key={f.q} className="rounded-2xl border border-border bg-card p-6">
                  <dt className="font-heading text-lg font-bold">{f.q}</dt>
                  <dd className="mt-2 text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <RelatedProjects path={`/products/${slug}`} lang={lang} t={t.projectsPage} />

      {related.length > 0 && (
        <section aria-labelledby="related" className="paper border-t border-border py-16 md:py-24">
          <div className="wrap">
            <h2 id="related" className="text-3xl font-extrabold md:text-4xl">
              {t.catalogue.related}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.slug}>
<Reveal delay={(i % 3) * 70} className="h-full">
<div data-spot="" className="group h-full overflow-hidden rounded-2xl border border-border bg-card">
                  <Link href={`/${lang}/products/${p.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <ProductVisual
                        photo={p.photo}
                        cat={p.cat}
                        alt=""
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                        className={
                          p.photo?.zoom
                            ? "scale-[1.45] object-cover"
                            : "object-cover transition-transform duration-500 group-hover:scale-105"
                        }
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-lg font-bold">{p[lang].name}</h3>
                      <p className="mt-2 text-[0.9375rem] text-muted-foreground">{p[lang].card}</p>
                    </div>
                  </Link>
                </div>
</Reveal>
</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand t={t.cta} lang={lang} item={c.name} />
    </>
  )
}
