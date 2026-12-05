import { Suspense } from "react";
import Link from "next/link";
import { work, offers } from "#content";
import { SectionHead, WorkCard } from "@/components/site/pieces";
import { Reveal } from "@/components/site/reveal";
import { WorkFilter } from "@/components/site/work-filter";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { jsonLd, breadcrumbSchema } from "@/lib/schema";

const instagram = [
  {
    href: site.socials.instagramFilms,
    name: "Nool Films",
    handle: "@noolfilms",
    note: "Micro-drama-style reels, PLANET Z and motion graphics.",
  },
  {
    href: site.socials.instagramMusic,
    name: "Tamil Pattu",
    handle: "@aruntamilpattu",
    note: "Reels cut from the Tamil Pattu music videos.",
  },
  {
    href: site.socials.instagramIp,
    name: "Kuttappan",
    handle: "@kuttappan.official",
    note: "The animated series, in shorts.",
  },
];

export const metadata = {
  title: "Work",
  description:
    "Case studies from AImaginist Studio — a Malayalam animated series, the Colachel FC anthem film, and websites for Travel Connection India, PinPoint Migration Services and Colachel FC. Each one structured as the story we had to tell, how we told it, and the proof it worked.",
  alternates: { canonical: "/work" },
};

/**
 * §7 — filterable by offer and format, and deep-linkable. Every case study is
 * server-rendered on this page and the filters are real URLs a crawler can
 * follow; the narrowing itself is done by `WorkFilter` after mount.
 *
 * That ordering matters for §19: with JavaScript disabled nothing is hidden,
 * so a retrieval agent sees the whole portfolio rather than an empty grid.
 */
export default function WorkIndex() {
  const allFormats = [...new Set(work.flatMap((w) => w.formats))].sort();
  const items = [...work].sort((a, b) => a.order - b.order);

  const chip =
    "label-mono border border-rule-2 px-3.5 py-2.5 text-ink-2 transition-colors duration-200 hover:border-ink hover:text-ink aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Work", url: "/work" },
          ]),
        )}
      />
      <Suspense fallback={null}>
        <WorkFilter />
      </Suspense>

      <div className="shell pt-[9.5rem] pb-[clamp(3rem,6vw,5rem)]">
        <SectionHead
          eyebrow="Work"
          title="The story we had to tell, how we told it, and the proof it worked."
          intro={
            <p>
              Every case study is structured the same way, because that is the order the decisions
              were actually made in. Where a figure is not yet confirmed, it says so rather than
              rounding up.
            </p>
          }
        />

        <div className="border-rule mt-12 flex flex-col gap-4 border-y py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono text-ink-3 mr-2">Offer</span>
            <Link href="/work" className={chip} data-chip="offer:" aria-current="true">
              All
            </Link>
            {offers
              .slice()
              .sort((a, b) => a.order - b.order)
              .map((o) => (
                <Link
                  key={o.slug}
                  href={`/work?offer=${o.slug}`}
                  className={chip}
                  data-chip={`offer:${o.slug}`}
                >
                  {o.name}
                </Link>
              ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono text-ink-3 mr-2">Format</span>
            <Link href="/work" className={chip} data-chip="format:" aria-current="true">
              All
            </Link>
            {allFormats.map((f) => (
              <Link
                key={f}
                href={`/work?format=${encodeURIComponent(f)}`}
                className={chip}
                data-chip={`format:${f}`}
              >
                {f}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="shell pb-[clamp(4rem,9vw,8rem)]">
        <div data-work-grid className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal
              key={item.slug}
              delay={(i % 2) * 0.06}
              className={cn(i === 0 && "md:col-span-2")}
            >
              <div
                data-work-item
                data-offers={item.offers.join("|")}
                data-formats={item.formats.join("|")}
              >
                <WorkCard item={item} size={i === 0 ? "lg" : "md"} priority={i === 0} />
              </div>
            </Reveal>
          ))}
        </div>

        <div data-work-empty hidden className="border-rule bg-paper-2 border p-10 text-center">
          <p className="font-display text-[1.25rem]">Nothing under that combination yet.</p>
          <p className="text-ink-2 mt-3 text-[0.9375rem]">
            Clear the filters to see everything, or tell us what you are looking for.
          </p>
          <Link href="/work" className="label-mono mt-6 inline-block underline underline-offset-4">
            Clear filters
          </Link>
        </div>

        {/* Founder, 5 Dec 2026: the three Instagram accounts carry the reels,
            motion graphics and micro-drama-style work that has no case study. */}
        <Reveal className="border-rule mt-20 border-t pt-10">
          <p className="label-mono text-ink-3">More on Instagram</p>
          <ul className="border-rule bg-rule mt-6 grid gap-px border sm:grid-cols-3">
            {instagram.map((a) => (
              <li key={a.href} className="bg-paper">
                <a
                  href={a.href}
                  target="_blank"
                  rel="me noopener"
                  className="hover:bg-paper-2 block h-full p-6 transition-colors duration-200"
                >
                  <span className="font-display block text-[1.0625rem] font-medium">{a.name}</span>
                  <span className="label-mono text-ink-3 mt-1.5 block normal-case">{a.handle}</span>
                  <span className="text-ink-2 mt-3 block text-[0.9375rem] leading-relaxed">
                    {a.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </>
  );
}
