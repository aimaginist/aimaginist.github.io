import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { objections as allObjections, type Objection } from "@/lib/objections";
import { grades } from "@/lib/grades";

/** Section heading. The eyebrow always names something true, never decorates. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  className,
  invert,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={cn("max-w-[62ch]", className)}>
      <p className={cn("label-mono", invert ? "text-ink-inv-3" : "text-ink-3")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-5 font-display text-[clamp(1.75rem,4vw,3.125rem)] leading-[1.03] font-light tracking-[-0.03em]",
          invert && "text-ink-inv",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <div
          className={cn(
            "mt-5 space-y-4 text-[1.0625rem] leading-[1.62]",
            invert ? "text-ink-inv-2" : "text-ink-2",
          )}
        >
          {intro}
        </div>
      ) : null}
    </div>
  );
}

export type WorkCardData = {
  url: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  heroImage: string;
  formats: string[];
  languages: string[];
  isConceptWork: boolean;
};

export function WorkCard({
  item,
  priority,
  size = "md",
}: {
  item: WorkCardData;
  priority?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <Link href={item.url} className="group block">
      <div className="frame-marks relative aspect-[16/9] overflow-hidden bg-plate text-ink-inv">
        <Image
          src={item.heroImage}
          alt={`${item.title} — ${item.client}`}
          fill
          priority={priority}
          sizes={size === "lg" ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, 45vw"}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-quart)] group-hover:scale-[1.035]"
        />
        {/* §7, §17 — unsolicited spec work is never presented in a way that
            could imply a client relationship. */}
        {item.isConceptWork ? (
          <span className="label-mono absolute top-3 left-3 z-10 bg-naadan px-2.5 py-1.5 text-plate">
            Concept cut · unsolicited
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3
          className={cn(
            "font-display font-medium tracking-[-0.015em]",
            size === "lg" ? "text-[clamp(1.25rem,2vw,1.75rem)]" : "text-[1.125rem]",
          )}
        >
          {item.title}
        </h3>
        <p className="label-mono text-ink-3">
          {item.client} · {item.year}
        </p>
      </div>
      <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-2">{item.summary}</p>
      <p className="label-mono mt-3 text-ink-3">
        {[...item.formats, ...item.languages].join(" · ")}
      </p>
    </Link>
  );
}

/**
 * §6 — the objection stack, built as a designed block rather than an accordion
 * of legalese. Rendered as a description list so the question/answer pairing is
 * structural, and marked up as FAQPage by the page that includes it.
 */
export function ObjectionList({
  ids,
  className,
  invert,
}: {
  ids?: string[];
  className?: string;
  invert?: boolean;
}) {
  const items: Objection[] = ids
    ? ids.map((id) => allObjections.find((o) => o.id === id)).filter((o): o is Objection => !!o)
    : allObjections;

  return (
    <dl className={cn("grid gap-px border border-rule bg-rule sm:grid-cols-2", className)}>
      {items.map((o) => (
        <div
          key={o.id}
          className={cn("flex flex-col gap-3 p-6 lg:p-7", invert ? "bg-plate-2" : "bg-paper")}
        >
          <dt
            className={cn(
              "font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.01em]",
              invert && "text-ink-inv",
            )}
          >
            {o.question}
          </dt>
          <dd
            className={cn(
              "text-[0.9375rem] leading-[1.6]",
              invert ? "text-ink-inv-2" : "text-ink-2",
            )}
          >
            {o.answer}
            {o.proof ? (
              <>
                {" "}
                <Link
                  href={o.proof.href}
                  className={cn(
                    "whitespace-nowrap underline decoration-naadan underline-offset-4",
                    invert ? "text-ink-inv" : "text-ink",
                  )}
                >
                  {o.proof.label}
                </Link>
              </>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The six grades as a static strip, for pages that are not the hero. */
export function GradeStrip({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3", className)}>
      {grades.map((g) => (
        <li key={g.id} className="flex gap-4 bg-paper p-5">
          <span
            aria-hidden="true"
            className="mt-0.5 size-9 shrink-0 border border-rule-2"
            style={{ backgroundColor: g.swatch }}
          />
          <div className="min-w-0">
            <p className="label-mono">{g.name}</p>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-2">{g.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A pending figure. Shown, never guessed at. §7, §15.9. */
export function PendingFigures({ note }: { note?: string }) {
  return (
    <div className="border border-rule bg-paper-2 p-6">
      <p className="label-mono text-ink-3">Figures pending confirmation</p>
      <p className="mt-3 max-w-[68ch] text-[0.9375rem] leading-relaxed text-ink-2">
        {note ??
          "Published here once confirmed on the day. We do not publish a number we have not checked, and we do not publish subscriber count."}
      </p>
    </div>
  );
}

/**
 * §7 — "Build a `logos` field so a logo wall can appear the moment it's
 * earned." It is earned. Rendered as names rather than logos: we do not hold
 * the clients' brand assets, and §12 wants text to be text anyway — a logo
 * wall is an image an assistant cannot read.
 */
export function ClientStrip({
  clients,
  className,
  invert,
}: {
  clients: { name: string; note: string; href?: string }[];
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={className}>
      <p className={cn("label-mono", invert ? "text-ink-inv-3" : "text-ink-3")}>
        Clients we have delivered for
      </p>
      <ul className="mt-6 grid gap-px border border-rule bg-rule sm:grid-cols-3">
        {clients.map((c) => (
          <li key={c.name} className={cn("p-6", invert ? "bg-plate" : "bg-paper")}>
            <p
              className={cn(
                "font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.012em]",
                invert && "text-ink-inv",
              )}
            >
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-naadan underline-offset-4"
                >
                  {c.name}
                </a>
              ) : (
                c.name
              )}
            </p>
            <p className={cn("mt-2 text-[0.875rem]", invert ? "text-ink-inv-2" : "text-ink-3")}>
              {c.note}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
