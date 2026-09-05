"use client";

import { useState } from "react";
import Image from "next/image";
import { track } from "@/lib/analytics";

/**
 * §16 — never the full YouTube iframe on load. Until someone actually presses
 * play this is one self-hosted poster and a button: no YouTube script, no
 * cookies, no third-party requests, and nothing for a consent banner to be
 * needed for. The iframe is mounted only on click.
 *
 * The poster is self-hosted rather than hotlinked from i.ytimg.com so the LCP
 * of a case study never depends on someone else's CDN (§19).
 */
export function LiteYouTube({
  id,
  title,
  poster,
  caption,
}: {
  id: string;
  title: string;
  poster: string;
  caption?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="frame-marks relative aspect-video overflow-hidden bg-plate text-ink-inv">
        {playing ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              track("reel_played", { video: id });
            }}
            className="group absolute inset-0 size-full cursor-pointer"
          >
            <span className="sr-only">Play: {title}</span>
            <Image
              src={poster}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 1000px"
              className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-quart)] group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-plate/72 via-transparent to-plate/28"
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex size-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/92 text-ink transition-transform duration-300 ease-[var(--ease-out-quart)] group-hover:scale-[1.08]"
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="label-mono absolute bottom-4 left-4 z-10 max-w-[80%] text-left text-ink-inv">
              Play on YouTube
            </span>
          </button>
        )}
      </div>
      {caption ? (
        <figcaption className="label-mono mt-3 text-ink-3">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
