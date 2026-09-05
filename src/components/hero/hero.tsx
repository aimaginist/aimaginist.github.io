"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { grades, defaultGradeIndex } from "@/lib/grades";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/**
 * §11 — THE HERO. The one place boldness is spent.
 *
 * The rules this is built against, in order of how easy they are to break:
 *  · The <h1> is real text in the initial HTML. It is not injected, not SVG,
 *    and it carries the positioning sentence rather than a mood line.
 *  · LCP is the poster <Image priority>. The video fades in over it once it
 *    can actually play, so the animation is never the LCP element.
 *  · The intro runs once per session; a returning visitor gets the settled
 *    composition immediately.
 *  · prefers-reduced-motion gets the final composition as a still, with the
 *    same information — the grade rail and the strip still work, they just
 *    do not animate.
 *  · Nothing here traps the scroll. Scroll on second one and it resolves.
 *  · No sound, ever, on load.
 *
 * What makes this ours rather than the reference's: the grade rail. Six named
 * grades are the strongest raw material in the brand, and here a buyer feels
 * them on our own footage instead of reading their names in a caption.
 */

const SESSION_KEY = "aim.hero.played";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  const [grade, setGrade] = useState(defaultGradeIndex);
  const [ready, setReady] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hintGone, setHintGone] = useState(false);
  const [duration, setDuration] = useState(11);

  const g = grades[grade];

  /* ── the plate ─────────────────────────────────────────────────────
     Loaded after paint, and at 720p on narrow screens. §12 assumes Indian
     4G rather than fibre, so the phone never pulls the 2 MB cut.          */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const small = window.matchMedia("(max-width: 820px)").matches;
    const load = () => {
      v.src = small ? "/media/hero-plate-sm.mp4" : "/media/hero-plate.mp4";
      v.load();
      v.play().catch(() => {
        /* autoplay refused — the poster is already the composition */
      });
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 400));
    const id = idle(load);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id as number);
    };
  }, []);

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
          duration: 0.95,
          stagger: 0.085,
          delay: 0.12,
        })
          .from(".hero-fade", { opacity: 0, y: 14, duration: 0.7, stagger: 0.09 }, "-=0.55")
          .from(".hero-rail-item", { opacity: 0, x: 12, duration: 0.5, stagger: 0.045 }, "-=0.5");
        return () => tl.kill();
      });

      /* The headline drifts up as you leave. Scrubbed, never pinned —
         §11 forbids scroll-jacking and this must feel tied to the bar. */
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

  /* ── the shuttle ───────────────────────────────────────────────────── */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      if (v.duration) setProgress(v.currentTime / v.duration);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  const seek = (clientX: number) => {
    const el = trackRef.current;
    const v = videoRef.current;
    if (!el || !v || !v.duration) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    v.currentTime = p * v.duration;
    setProgress(p);
  };

  const onDown = (e: React.PointerEvent) => {
    setScrubbing(true);
    setHintGone(true);
    videoRef.current?.pause();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    seek(e.clientX);
  };
  const onMove = (e: React.PointerEvent) => scrubbing && seek(e.clientX);
  const onUp = () => {
    if (!scrubbing) return;
    setScrubbing(false);
    videoRef.current?.play().catch(() => {});
  };

  const timecode = (p: number) => {
    const t = p * duration;
    const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
    return `00:00:${pad(t % 60)}:${pad((t % 1) * 24)}`;
  };

  return (
    <section
      ref={root}
      data-plate-hero
      aria-label="AImaginist Studio"
      className="plate-scrim relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-plate"
    >
      {/* LCP. A static, immediately-decodable frame — never the animation. */}
      <Image
        src="/media/hero-poster.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={72}
        className="object-cover"
        style={{ filter: g.filter }}
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onCanPlay={() => setReady(true)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 11)}
        className="absolute inset-0 size-full object-cover transition-[opacity,filter] duration-700 ease-[var(--ease-out-quart)]"
        style={{ filter: g.filter, opacity: ready ? 1 : 0 }}
      />
      {/* The grade's tint. Soft-light so it colours the plate rather than veiling it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 mix-blend-soft-light transition-[background-color] duration-700 ease-[var(--ease-out-quart)]"
        style={{ backgroundColor: g.tint }}
      />

      <div className="shell relative z-10 grid gap-10 pt-28 pb-[7.5rem] text-ink-inv lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div ref={headRef}>
          <h1 className="max-w-[15ch] font-display text-[clamp(2.375rem,6.4vw,6rem)] leading-[0.99] font-light tracking-[-0.035em]">
            {["Story-led film,", "held to a", "series standard."].map((line) => (
              <span key={line} className="hero-line block overflow-hidden pb-[0.06em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-6 max-w-[46ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-[1.58] text-ink-inv-2">
            A Kerala-based animation and film studio. Malayalam, Tamil and English — character
            canon locked, colour graded and mixed to broadcast spec.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap gap-2.5">
            <WhatsAppCta surface="hero" size="lg" fallbackVariant="solidInv" />
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "onPlate", size: "lg" }))}
            >
              See the work
            </Link>
          </div>
          <WhatsAppHelper className="hero-fade mt-4 !text-ink-inv-3" />
        </div>

        {/* The grade rail. Our colour system, applied to our own plate, live. */}
        <div className="min-w-0 lg:w-[13.5rem]">
          <p className="hero-fade label-mono mb-3 text-ink-inv-3">Grade · applied live</p>
          <ul className="flex flex-wrap gap-x-1 gap-y-px lg:block">
            {grades.map((item, i) => (
              <li key={item.id} className="hero-rail-item">
                <button
                  type="button"
                  aria-pressed={i === grade}
                  title={item.note}
                  onClick={() => {
                    setGrade(i);
                    track("grade_changed", { grade: item.id, surface: "hero" });
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 border px-2.5 py-2 text-left transition-colors duration-300",
                    i === grade
                      ? "border-[rgb(251_250_247/0.6)] bg-[rgb(251_250_247/0.14)]"
                      : "border-transparent hover:bg-[rgb(251_250_247/0.1)]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 border border-black/30"
                    style={{ backgroundColor: item.swatch }}
                  />
                  <span className="label-mono !tracking-[0.07em] text-ink-inv">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The shuttle. A real film strip: one tick a frame, a tall tick a second. */}
      <div className="shell relative z-10 flex items-center gap-4 pb-6 text-ink-inv">
        <span className="label-mono hidden tabular-nums text-ink-inv-3 sm:block">
          {timecode(progress)}
        </span>
        <div
          ref={trackRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="slider"
          tabIndex={0}
          aria-label="Shuttle the hero footage"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onKeyDown={(e) => {
            const v = videoRef.current;
            if (!v?.duration) return;
            if (e.key === "ArrowRight") v.currentTime = Math.min(v.duration, v.currentTime + 0.5);
            if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 0.5);
          }}
          className="relative h-9 flex-1 cursor-ew-resize touch-none"
        >
          <div aria-hidden="true" className="absolute inset-0 flex items-center gap-[3px] overflow-hidden">
            {Array.from({ length: 132 }, (_, i) => (
              <i
                key={i}
                className="block flex-1 bg-[rgb(251_250_247/0.3)]"
                style={{ height: i % 24 === 0 ? 22 : 10 }}
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 bg-naadan shadow-[0_0_0_3px_rgba(201,134,43,0.24)]"
            style={{ left: `${progress * 100}%` }}
          />
        </div>
        <span
          className={cn(
            "label-mono hidden text-ink-inv-3 transition-opacity duration-500 md:block",
            hintGone && "opacity-0",
          )}
        >
          Drag to shuttle
        </span>
      </div>
    </section>
  );
}
