"use client";

import { useEffect, useRef } from "react";

/**
 * A short, silent loop that only downloads and plays while it is on screen.
 * Under reduced motion it never loads; the poster carries the frame.
 */
export function InViewVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  /** Leave out when the video is decorative (the card around it is labelled). */
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!v.src) v.src = src;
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

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    />
  );
}
