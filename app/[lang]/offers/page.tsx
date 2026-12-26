import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, MessageCircle } from "lucide-react";
import { getDict } from "@/content";
import { giftOrder } from "@/content/gift-order";
import {
  activeOffers,
  embedUrl,
  thumbUrl,
  videoOffers,
} from "@/content/offers";
import { getProduct } from "@/content/products";
import { OfferGallery } from "@/components/site/offer-gallery";
import { PageHead } from "@/components/site/sections";
import { YouTubePlayer } from "@/components/site/youtube-player";
import { hasLocale, type Locale } from "@/lib/i18n";
import { ldText, pageJsonLd, pageMeta, siteUrl } from "@/lib/seo";
import { site, waHref } from "@/lib/site";

// Rebuild at least daily so offers past their end date drop off.
export const revalidate = 3600;

const waOrder = (text: string) =>
  `${waHref(site.whatsapp)}?text=${encodeURIComponent(text)}`;

const formatDate = (date: string, lang: Locale) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Riyadh",
  }).format(new Date(`${date}T12:00:00+03:00`));

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/offers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang).offersPage;
  return {
    ...pageMeta(lang, "/offers", t.metaTitle, t.metaDescription),
    title: { absolute: t.metaTitle },
  };
}

export default async function Offers({ params }: PageProps<"/[lang]/offers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang).offersPage;
  const list = activeOffers();
  // With one or two offers, each gets a full row with its text beside it.
  const sideBySide = list.length <= 2;

  // Lets each offer video appear in Google's video results; it plays from YouTube.
  const videoLd = videoOffers().map((o) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: o[lang].title,
    description: o[lang].text,
    thumbnailUrl: thumbUrl(o.media.youtubeId),
    embedUrl: embedUrl(o.media.youtubeId),
    uploadDate: `${o.media.uploaded}T00:00:00+03:00`,
    duration: `PT${o.media.durationSeconds}S`,
    inLanguage: lang,
    publisher: { "@id": `${siteUrl}/#business` },
  }));

  // Only offers whose price is shown on the page.
  const priced = list.flatMap(({ slug, priceSar, endsOn, media, ...o }) =>
    priceSar && media.kind !== "gallery"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: o[lang].title,
            description: o[lang].text,
            image: media.kind === "video" ? thumbUrl(media.youtubeId) : `${siteUrl}${media.src}`,
            offers: {
              "@type": "Offer",
              url: `${siteUrl}/${lang}/offers#${slug}`,
              price: priceSar,
              priceCurrency: "SAR",
              ...(endsOn && { priceValidUntil: endsOn }),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: priceSar,
                priceCurrency: "SAR",
                valueAddedTaxIncluded: false,
              },
              seller: { "@id": `${siteUrl}/#business` },
            },
          },
        ]
      : [],
  );
  const pageLd = pageJsonLd(lang, "CollectionPage", "/offers", t.title, t.metaDescription);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldText([...pageLd, ...videoLd, ...priced]),
        }}
      />
      <PageHead title={t.title} sub={t.sub} />
      <div className="wrap py-16 md:py-24">
        <p className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-3xl border border-gold/40 bg-gold/8 p-6 text-lg font-semibold">
          {giftOrder[lang].linkLead}
          <Link href={`/${lang}/gift-order`} className="btn btn-line">
            {giftOrder[lang].link}
            <ArrowRight aria-hidden="true" className="size-5 shrink-0 rtl:rotate-180" />
          </Link>
        </p>
        {list.length === 0 ? (
          <div className="rounded-3xl border border-gold/40 bg-gold/8 p-6 text-center md:p-10">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              {t.emptyTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              {t.emptyText}
            </p>
            <a
              href={waHref(site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mt-6"
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              {t.emptyButton}
            </a>
          </div>
        ) : (
          <ul
            className={`grid gap-12 ${
              sideBySide
                ? "max-w-5xl md:gap-20"
                : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {list.map((o, i) => {
              const c = o[lang];
              const product = o.product ? getProduct(o.product) : undefined;
              return (
                <li key={o.slug} id={o.slug} className="flex flex-col">
                  <article
                    aria-labelledby={`${o.slug}-title`}
                    className={
                      sideBySide
                        ? "grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12"
                        : "flex flex-1 flex-col"
                    }
                  >
                    {o.media.kind === "video" ? (
                      <YouTubePlayer
                        id={o.media.youtubeId}
                        title={c.title}
                        playLabel={t.play}
                        vertical={o.media.vertical}
                      />
                    ) : o.media.kind === "gallery" ? (
                      <OfferGallery
                        title={c.title}
                        images={o.media.images.map(({ en, ar, ...i }) => ({ ...i, caption: lang === "ar" ? ar : en }))}
                        previous={t.previous}
                        next={t.next}
                        eager={i === 0}
                      />
                    ) : (
                      <Image
                        src={o.media.src}
                        width={o.media.width}
                        height={o.media.height}
                        alt={c.alt ?? c.title}
                        loading={i === 0 ? "eager" : "lazy"}
                        sizes="(min-width: 768px) 420px, 100vw"
                        className="mx-auto h-auto w-full max-w-md rounded-2xl border border-border"
                      />
                    )}
                    <div className="flex flex-col">
                      <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-0">
                        {c.badge && (
                          <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-ink">
                            <bdi>{c.badge}</bdi>
                          </span>
                        )}
                        {o.endsOn && (
                          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                            <CalendarClock
                              aria-hidden="true"
                              className="size-4"
                            />
                            {t.endsOn} {formatDate(o.endsOn, lang)}
                          </span>
                        )}
                      </div>
                      <h2
                        id={`${o.slug}-title`}
                        className="mt-4 text-2xl font-extrabold md:text-3xl"
                      >
                        {c.title}
                      </h2>
                      <p className="mt-3 flex-1 text-muted-foreground">
                        {c.text}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <a
                          href={waOrder(`${t.orderMessage} ${c.title}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-gold"
                        >
                          <MessageCircle
                            aria-hidden="true"
                            className="size-5"
                          />
                          {t.order}
                        </a>
                        {product && (
                          <Link
                            href={`/${lang}/products/${product.slug}`}
                            className="inline-flex items-center gap-2 font-semibold text-gold underline-offset-4 hover:underline"
                          >
                            {t.details}
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 shrink-0 rtl:rotate-180"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
