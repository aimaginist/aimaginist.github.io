"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Scroll reveal, built the only way §15.3 allows: the content is in the DOM
 * and visible in the served HTML, and GSAP animates *from* a hidden state
 * after mount. With JavaScript disabled — or for a retrieval agent that does
 * not execute it — every word is simply there.
 *
 * `gsap.from` rather than `gsap.to`, and `matchMedia` for reduced motion,
 * which skips the tween and leaves the readable final state in place.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  y = 22,
  stagger,
  className,
}: {
  children: React.ReactNode;
  as?: React.ElementType;
  delay?: number;
  y?: number;
  /** When set, direct children are staggered instead of the container. */
  stagger?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets =
          stagger && ref.current ? Array.from(ref.current.children) : ref.current;
        if (!targets) return;
        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.72,
          ease: "power2.out",
          delay,
          stagger: stagger ?? 0,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
