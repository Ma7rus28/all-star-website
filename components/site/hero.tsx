"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { ReplyNote } from "./reach";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Dict } from "@/content";
import type { Locale } from "@/lib/i18n";

// Resized copy of the cover picture (the original is about 90 KB).
const demoPoster = getImageProps({
  src: "/videos/event-accreditation-hero-loop.jpg",
  alt: "",
  width: 480,
  height: 235,
}).props.src;

export function Hero({
  t,
  lang,
  reach,
  cityLead,
  cities,
}: {
  t: Dict["hero"];
  lang: Locale;
  reach: Dict["reach"];
  cityLead: string;
  cities: { href: string; label: string }[];
}) {
  const hostRef = useRef<HTMLElement>(null);
  const demoRef = useRef<HTMLVideoElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setWord((w) => (w + 1) % t.words.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, [t.words.length]);

  // The demo loop (1.7 MB) downloads and plays only once most of it is on screen, and pauses when it
  // leaves. Not for people who asked for reduced motion or to save data.
  useEffect(() => {
    const v = demoRef.current;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (
      !v ||
      saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.75 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // The pointer carries a pool of light behind the dot screen.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = host.getBoundingClientRect();
        host.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        host.style.setProperty("--my", `${e.clientY - rect.top}px`);
        host.style.setProperty("--glow", "1");
      });
    };
    host.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      ref={hostRef}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24"
      style={
        { "--mx": "70%", "--my": "30%", "--glow": "0" } as React.CSSProperties
      }
    >
      <div aria-hidden="true" className="halftone -z-10">
        <div className="halftone-blob -end-[12%] -top-[18%] h-[70%] w-[62%] opacity-90" />
        <div
          className="halftone-blob -start-[18%] bottom-[-22%] h-[62%] w-[58%] opacity-75"
          style={{
            animationDuration: "23s",
            animationDirection: "alternate-reverse",
          }}
        />
        <div
          className="absolute size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500"
          style={{
            left: "var(--mx)",
            top: "var(--my)",
            opacity: "var(--glow)",
            background:
              "radial-gradient(closest-side, #fff8e1, var(--gold) 45%, rgb(212 175 55 / 85%) 56%, rgb(212 175 55 / 50%) 72%, rgb(212 175 55 / 15%) 88%, rgb(212 175 55 / 0%) 100%)",
          }}
        />
      </div>
      <div aria-hidden="true" className="halftone-fade -z-10" />

      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-8">
          <p className="eyebrow">{t.eyebrow}</p>
          <p className="flex flex-wrap items-center gap-x-3 text-foreground/80 drop-shadow-[0_1px_12px_rgb(6_5_3)]">
            {cityLead}
            {cities.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4 hover:text-foreground"
              >
                {c.label}
              </Link>
            ))}
          </p>
        </div>
        <h1
          aria-label={`${t.before} ${t.words.join(" / ")} ${t.after}`}
          className="mt-6 max-w-5xl text-[clamp(2.75rem,9vw,7.5rem)] font-extrabold drop-shadow-[0_2px_24px_rgb(6_5_3/0.9)]"
        >
          <span aria-hidden="true" className="block">
            {t.before}
          </span>
          <span aria-hidden="true" className="block">
            <span
              key={word}
              className="gold-text inline-block pb-[0.08em]"
              style={{ animation: "word-in 0.55s cubic-bezier(0.2,0.7,0.2,1)" }}
            >
              {t.words[word]}
            </span>
          </span>
          <span aria-hidden="true" className="block">
            {t.after}
          </span>
        </h1>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
          <div>
            <p className="max-w-xl text-lg text-foreground/85 drop-shadow-[0_1px_12px_rgb(6_5_3)] md:text-xl">
              {t.sub}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/${lang}/contact`} className="btn btn-gold">
                {t.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 rtl:rotate-180"
                />
              </Link>
              <Link
                href={`/${lang}/services`}
                className="btn btn-line [&:not(:hover)]:bg-ink/60 backdrop-blur-sm"
              >
                {t.cta2}
              </Link>
            </div>
            <ReplyNote
              t={reach}
              className="mt-5 text-foreground/80 drop-shadow-[0_1px_12px_rgb(6_5_3)]"
            />
          </div>

          <Link
            href={`/${lang}/riyadh/event-management-company#spotlight`}
            className="group block max-w-md overflow-hidden rounded-2xl border border-gold/60 bg-ink/80 shadow-2xl shadow-ink/60 backdrop-blur-sm transition hover:border-gold"
          >
            <video
              ref={demoRef}
              className="block aspect-[960/470] w-full bg-ink"
              src="/videos/event-accreditation-hero-loop.mp4"
              poster={demoPoster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={t.demo.label}
            />
            <span className="block p-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-gold">
                {t.demo.eyebrow}
              </span>
              <span className="mt-1 block font-heading font-bold leading-snug">
                {t.demo.title}
              </span>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                {t.demo.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
