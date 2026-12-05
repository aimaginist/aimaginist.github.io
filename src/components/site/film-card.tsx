import Image from "next/image";
import Link from "next/link";
import type { Film } from "@/lib/reel";
import { cn } from "@/lib/utils";

/**
 * One published film on the home page: the still, what it is, the story in a
 * line, what to look for, and two ways in — the film itself, and how it was
 * made. The first card runs wide (21:9); the rest sit in pairs (4:3).
 */
export function FilmCard({
  film,
  index,
  wide = false,
}: {
  film: Film;
  index: number;
  wide?: boolean;
}) {
  return (
    <article className={cn("group", wide && "md:col-span-2")}>
      <Link
        href={film.href}
        className="bg-plate block overflow-hidden"
        aria-label={`${film.title}: how we made it`}
      >
        <Image
          src={film.still}
          alt={film.stillAlt}
          width={wide ? 1920 : 1200}
          height={wide ? 823 : 900}
          sizes={wide ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className={cn(
            "w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-quart)] group-hover:scale-[1.025]",
            wide ? "aspect-[21/9]" : "aspect-[4/3]",
          )}
        />
      </Link>

      <div
        className={cn(
          "mt-5 grid gap-x-10 gap-y-4",
          wide && "lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]",
        )}
      >
        <div>
          <p className="label-mono text-ink-3">
            {String(index + 1).padStart(2, "0")} · {film.kind} · {film.year}
          </p>
          <h3
            className={cn(
              "font-display mt-2 font-light tracking-[-0.025em]",
              wide
                ? "text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.02]"
                : "text-[clamp(1.375rem,2.2vw,1.875rem)] leading-[1.08]",
            )}
          >
            <Link href={film.href} className="hover:text-naadan-ink">
              {film.title}
            </Link>
          </h3>
          <p className="text-ink-2 mt-3 max-w-[54ch] text-[1rem] leading-[1.6]">{film.line}</p>
        </div>

        <div className={cn(wide && "lg:pt-7")}>
          <p className="text-ink-2 max-w-[54ch] text-[0.9375rem] leading-[1.6]">
            <span className="label-mono text-ink mr-2">Look for</span>
            {film.lookFor}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={film.watch.href}
              target="_blank"
              rel="noopener"
              className="label-mono text-ink decoration-naadan hover:text-naadan-ink underline underline-offset-4"
            >
              {film.watch.label} ↗
            </a>
            <Link href={film.href} className="label-mono text-ink-2 hover:text-ink">
              How we made it →
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
