"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

/**
 * The breakdown reel: plays silently while on screen, like a moving poster.
 * "Sound on" restarts it from the top with sound, because a breakdown makes
 * sense from its first frame. Under reduced motion nothing plays until asked.
 */
export function BreakdownPlayer({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!v.getAttribute("src")) v.src = src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.getAttribute("src")) v.src = src;
    if (v.muted) {
      v.muted = false;
      v.currentTime = 0;
      track("reel_played", { reel: "breakdown" });
    } else {
      v.muted = true;
    }
    setMuted(v.muted);
    v.play().catch(() => {});
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="aspect-[9/16] w-full bg-black object-cover"
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        className="label-mono text-ink hover:bg-paper absolute right-3 bottom-3 flex h-9 items-center gap-2 rounded-full bg-[rgb(251_250_247/0.92)] px-4 transition-colors"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 fill-current">
          <path d="M2 6h3l4-3v10l-4-3H2z" />
          {muted ? (
            <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.4" fill="none" />
          ) : (
            <path
              d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 4a6 6 0 0 1 0 8"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="none"
            />
          )}
        </svg>
        {muted ? "Sound on" : "Sound off"}
      </button>
    </div>
  );
}
