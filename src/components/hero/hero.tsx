"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { films } from "@/lib/reel";
import { WhatsAppCta } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/**
 * §11 — THE HERO. The first thing a buyer sees is the work, playing.
 *
 * Five published films, one after another, from a single reel: three Tamil
 * music videos, a Tamil sci-fi series and a Malayalam animated series. The
 * words stay out of the way: one headline, one line of what we make, two
 * buttons, and an index that names each film as it plays (click to seek).
 *
 * The rules this is built against:
 *  · The <h1> is real text in the initial HTML, never baked into the video.
 *    The reel carries no type at all; the page sets every word.
 *  · LCP is the poster (art-directed: a portrait frame for phones). The video
 *    fades in over it once it can play, so the video is never the LCP.
 *  · The reel loads after idle: AV1 where the browser decodes it, H.264
 *    elsewhere, a 720×1280 cut on portrait screens. Nothing loads under
 *    reduced motion or Save-Data; those visitors get the poster and an index
 *    that swaps in each film's still.
 *  · It pauses off-screen, and a visible pause control stops it for good
 *    (WCAG 2.2.2: anything that moves for more than five seconds).
 *  · The intro runs once per session. Nothing traps the scroll. No sound.
 */

const SESSION_KEY = "aim.hero.played";
const PORTRAIT = "(max-aspect-ratio: 4/5)";
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';

const pad = (n: number) => String(n).padStart(2, "0");

function chapterAt(t: number) {
  for (let i = films.length - 1; i >= 0; i -= 1) if (t >= films[i].start) return i;
  return 0;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activeRef = useRef(0);
  const userPaused = useRef(false);

  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const film = films[active];

  const posterPhone = getImageProps({
    src: "/media/hero-reel-poster-m.jpg",
    alt: "",
    width: 720,
    height: 1280,
    sizes: "100vw",
  }).props;
  const posterWide = getImageProps({
    src: "/media/hero-reel-poster.jpg",
    alt: "",
    width: 1920,
    height: 1080,
    sizes: "100vw",
  }).props;

  /* ── the reel ──────────────────────────────────────────────────────── */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const load = () => {
      const base = window.matchMedia(PORTRAIT).matches ? "/media/hero-reel-m" : "/media/hero-reel";
      const av1 = v.canPlayType(AV1) === "probably";
      v.src = `${base}${av1 ? ".av1" : ""}.mp4`;
      v.load();
      v.play().catch(() => {
        /* autoplay refused — the poster is already a frame of the reel */
      });
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 400));
    const id = idle(load);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id as number);
    };
  }, []);

  /* The index and its progress bars follow the playhead. Progress is written
     to the DOM directly so the hero does not re-render sixty times a second. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !ready) return;
    let raf = 0;
    const tick = () => {
      const t = v.currentTime;
      const i = chapterAt(t);
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
      films.forEach((f, k) => {
        const el = barRefs.current[k];
        if (!el) return;
        const p = k < i ? 1 : k > i ? 0 : (t - f.start) / (f.end - f.start);
        el.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  /* Off-screen, the reel stops decoding. */
  useEffect(() => {
    const v = videoRef.current;
    const el = root.current;
    if (!v || !el || !ready) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) v.pause();
      else if (!userPaused.current) v.play().catch(() => {});
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);

  const goTo = (i: number) => {
    track("reel_chapter", { film: films[i].id });
    activeRef.current = i;
    setActive(i);
    const v = videoRef.current;
    if (!v || !ready) return;
    v.currentTime = films[i].start + 0.01;
    if (!userPaused.current) v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      setPaused(false);
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      setPaused(true);
      v.pause();
    }
  };

  /* ── the intro ─────────────────────────────────────────────────────── */
  useGSAP(
    () => {
      const seen = sessionStorage.getItem(SESSION_KEY);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (seen) return;
        sessionStorage.setItem(SESSION_KEY, "1");
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-line > span", {
          yPercent: 106,
          duration: 1,
          stagger: 0.12,
          delay: 0.15,
        })
          .from(".hero-fade", { opacity: 0, y: 14, duration: 0.7, stagger: 0.09 }, "-=0.55")
          .from(".hero-seg", { opacity: 0, y: 8, duration: 0.5, stagger: 0.06 }, "-=0.45");
        return () => tl.kill();
      });

      /* The headline drifts up as you leave. Scrubbed, never pinned. */
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const t = gsap.to(headRef.current, {
          yPercent: -14,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        return () => t.kill();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-plate-hero
      aria-label="AImaginist Studio — five of our films"
      className="plate-scrim bg-plate relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* LCP. A frame of the reel itself, so the hand-over to video is invisible. */}
      <picture>
        <source media={PORTRAIT} srcSet={posterPhone.srcSet ?? posterPhone.src} />
        <img
          {...posterWide}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      </picture>
      {/* Without the reel (reduced motion, Save-Data), the index swaps stills. */}
      {!ready && active > 0 ? (
        <Image
          key={film.id}
          src={film.still}
          alt=""
          fill
          sizes="100vw"
          className="object-cover motion-safe:animate-[fade-in_600ms_ease-out]"
        />
      ) : null}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onCanPlay={() => setReady(true)}
        className="absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[var(--ease-out-quart)]"
        style={{ opacity: ready ? 1 : 0 }}
      />

      <div className="shell text-ink-inv relative z-10 pt-28 pb-10 md:pb-12">
        <div ref={headRef} className="max-w-[58rem]">
          <h1 className="font-display text-[clamp(3rem,13.5vw,5rem)] leading-[0.96] font-light tracking-[-0.04em] md:text-[clamp(4rem,6.6vw,6.25rem)]">
            {["Cinema,", "made with AI."].map((line) => (
              <span key={line} className="hero-line block overflow-hidden pb-[0.07em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade text-ink-inv-2 mt-5 text-[clamp(1rem,1.5vw,1.25rem)] leading-[1.45]">
            Music videos, micro-dramas, series and ads.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap gap-2.5">
            <WhatsAppCta surface="hero" size="lg" fallbackVariant="solidInv" />
            <Link href="#films" className={cn(buttonVariants({ variant: "onPlate", size: "lg" }))}>
              Watch the films
            </Link>
          </div>
        </div>
      </div>

      {/* ── The index: one segment per film, in play order. ───────────── */}
      <div className="shell text-ink-inv relative z-10 pb-6">
        {/* Phone: the film now playing, in one line. */}
        <div className="hero-fade mb-3 flex items-end justify-between gap-4 md:hidden">
          <p className="min-w-0">
            <span className="label-mono text-ink-inv-3">
              {pad(active + 1)} / {pad(films.length)} · {film.kind}
            </span>
            <span className="font-display mt-1 block truncate text-[1.0625rem] font-medium">
              {film.title}
            </span>
          </p>
          <Link
            href={film.href}
            className="label-mono text-ink-inv decoration-naadan shrink-0 underline underline-offset-4"
          >
            The film →
          </Link>
        </div>

        <div className="flex items-start gap-3 md:gap-5">
          <button
            type="button"
            onClick={togglePlay}
            disabled={!ready}
            aria-label={paused ? "Play the reel" : "Pause the reel"}
            className="hero-fade text-ink-inv mt-[-0.4rem] grid size-8 shrink-0 place-items-center border border-[rgb(251_250_247/0.35)] transition-colors hover:bg-[rgb(251_250_247/0.14)] disabled:opacity-40"
          >
            {paused ? (
              <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5 fill-current">
                <path d="M2 1l7 4-7 4z" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5 fill-current">
                <path d="M2 1h2v8H2zM6 1h2v8H6z" />
              </svg>
            )}
          </button>

          <ol className="grid flex-1 grid-cols-5 gap-1.5 md:gap-4">
            {films.map((f, i) => (
              <li key={f.id} className="hero-seg min-w-0">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Play ${f.title}, ${f.kind}`}
                  aria-current={i === active ? "true" : undefined}
                  className={cn(
                    "group block w-full text-left transition-opacity duration-500",
                    i === active ? "opacity-100" : "opacity-55 hover:opacity-95",
                  )}
                >
                  <span className="relative block h-[2px] overflow-hidden bg-[rgb(251_250_247/0.28)]">
                    <span
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      className="bg-ink-inv absolute inset-0 origin-left"
                      style={{ transform: `scaleX(${i < active ? 1 : 0})` }}
                    />
                  </span>
                  <span className="mt-3 hidden items-baseline gap-2.5 md:flex">
                    <span className="label-mono text-ink-inv-3 tabular-nums">{pad(i + 1)}</span>
                    <span className="font-display truncate text-[clamp(0.875rem,1.15vw,1rem)] font-medium tracking-[-0.01em]">
                      {f.short ?? f.title}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
