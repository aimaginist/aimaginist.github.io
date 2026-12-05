"use client";

import { useEffect, useRef, useState } from "react";
import type { Reel } from "@/lib/micro";
import { InViewVideo } from "@/components/site/in-view-video";
import { track } from "@/lib/analytics";

/**
 * Vertical reels as phone-shaped cards. Each card plays a six-second silent
 * preview while it is on screen; a tap opens the full reel, with sound, in a
 * modal player. Full reels load only when opened.
 *
 * Phones get a swipeable row; wider screens get a grid of five.
 */
export function ReelGallery({ reels }: { reels: Reel[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Reel | null>(null);

  /* While a reel is open the page behind it stays still. */
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = before;
    };
  }, [open]);

  const show = (reel: Reel) => {
    setOpen(reel);
    track("reel_played", { reel: reel.id });
    dialogRef.current?.showModal();
  };

  const onClose = () => setOpen(null);

  return (
    <>
      <ul className="mx-[calc(-1*var(--spacing-gutter))] flex snap-x snap-mandatory scroll-px-[var(--spacing-gutter)] [scrollbar-width:none] gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-3 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-x-5 md:gap-y-12 md:overflow-visible md:px-0 lg:grid-cols-5">
        {reels.map((reel) => (
          <li key={reel.id} className="w-[64%] shrink-0 snap-start sm:w-[40%] md:w-auto">
            <button
              type="button"
              onClick={() => show(reel)}
              aria-label={`Watch ${reel.title}, ${reel.kind}, ${reel.duration}, with sound`}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-[9/16] overflow-hidden bg-[rgb(251_250_247/0.06)]">
                <InViewVideo
                  src={`/media/micro/${reel.id}-preview.mp4`}
                  poster={`/media/micro/${reel.id}.jpg`}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[rgb(12_11_9/0.85)] to-transparent"
                />
                <span className="text-ink-inv absolute bottom-3 left-3 flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="text-ink grid size-9 place-items-center rounded-full bg-[rgb(251_250_247/0.92)] transition-transform duration-300 group-hover:scale-110"
                  >
                    <svg viewBox="0 0 10 10" className="ml-0.5 size-3 fill-current">
                      <path d="M2 1l7 4-7 4z" />
                    </svg>
                  </span>
                  <span className="label-mono tabular-nums">{reel.duration}</span>
                </span>
              </span>
              <span className="label-mono text-ink-inv-3 mt-4 block !tracking-[0.06em]">
                {reel.series} · {reel.kind}
              </span>
              <span className="font-display text-ink-inv mt-1.5 block text-[1.1875rem] leading-snug font-medium">
                {reel.title}
              </span>
              <span className="text-ink-inv-2 mt-1.5 block text-[0.875rem] leading-[1.55]">
                {reel.line}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        aria-label={open ? `${open.title}, ${open.kind}` : "Reel player"}
        data-lenis-prevent
        className="text-ink-inv m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[rgb(12_11_9/0.9)] backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div className="flex flex-col items-center">
            <video
              key={open.id}
              src={`/media/micro/${open.id}.mp4`}
              poster={`/media/micro/${open.id}.jpg`}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] h-[min(80svh,calc((100vw-2rem)*16/9))] bg-black"
            />
            <div className="mt-4 flex w-full max-w-[calc(80svh*9/16)] items-start justify-between gap-6 px-1">
              <p className="min-w-0">
                <span className="label-mono text-ink-inv-3 block !tracking-[0.06em]">
                  {open.series} · {open.kind}
                </span>
                <span className="font-display mt-1 block text-[1.125rem] font-medium">
                  {open.title}
                </span>
              </p>
              <a
                href={open.instagram}
                target="_blank"
                rel="noopener"
                className="label-mono text-ink-inv decoration-naadan shrink-0 pt-1 underline underline-offset-4"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close the player"
          className="text-ink-inv fixed top-4 right-4 grid size-11 place-items-center rounded-full border border-[rgb(251_250_247/0.4)] transition-colors hover:bg-[rgb(251_250_247/0.14)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-3.5 stroke-current"
            strokeWidth="1.6"
          >
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
