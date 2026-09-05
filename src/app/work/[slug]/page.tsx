import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { work, offers } from "#content";
import { MDXContent } from "@/components/mdx";
import { Reveal } from "@/components/site/reveal";
import { PendingFigures, ObjectionList } from "@/components/site/pieces";
import { LiteYouTube } from "@/components/site/lite-youtube";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { jsonLd, caseStudySchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: item.url },
    openGraph: {
      title: `${item.title} · ${site.name}`,
      description: item.summary,
      images: [{ url: item.heroImage, width: 1600, height: 900 }],
      type: "article",
    },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  if (!item) notFound();

  const relatedOffers = offers.filter((o) => item.offers.includes(o.slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(caseStudySchema(item))}
      />
      {item.faqs.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(item.faqs))} />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Work", url: "/work" },
            { name: item.title, url: item.url },
          ]),
        )}
      />

      {/* Plate hero. The h1 is real text over it, never baked into the image. */}
      <header
        data-plate-hero
        className="plate-scrim relative isolate flex min-h-[72svh] flex-col justify-end overflow-hidden bg-plate"
      >
        <Image
          src={item.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={74}
          className="object-cover"
        />
        <div className="shell relative z-10 pt-32 pb-14 text-ink-inv">
          {item.isConceptWork ? (
            <p className="label-mono mb-5 inline-block bg-naadan px-2.5 py-1.5 text-plate">
              Concept cut · unsolicited spec work
            </p>
          ) : null}
          <p className="label-mono text-ink-inv-3">
            {item.client} · {item.year}
          </p>
          <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,5.6vw,4.75rem)] leading-[1.0] font-light tracking-[-0.035em]">
            {item.title}
          </h1>
          <p className="mt-6 max-w-[54ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-[1.58] text-ink-inv-2">
            {item.summary}
          </p>
          <p className="label-mono mt-7 text-ink-inv-3">
            {[...item.formats, ...item.languages].join(" · ")}
          </p>

          {item.links.length > 0 ? (
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {item.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "onPlate", size: "sm" }))}
                    title={l.note}
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </header>

      {/* The spine: story → telling → proof. */}
      <section className="shell grid gap-10 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="label-mono text-ink-3">The story we had to tell</p>
          <p className="mt-5 font-display text-[clamp(1.25rem,2.4vw,1.875rem)] leading-[1.28] font-light tracking-[-0.02em]">
            {item.theStory}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="label-mono text-ink-3">How we told it</p>
          <p className="mt-5 text-[1.0625rem] leading-[1.65] text-ink-2">{item.howWeToldIt}</p>
        </Reveal>
      </section>

      {item.heroVideoId && item.heroVideoPoster ? (
        <section className="shell pb-[clamp(3rem,6vw,5rem)]">
          <LiteYouTube
            id={item.heroVideoId}
            title={item.heroVideoTitle ?? item.title}
            poster={item.heroVideoPoster}
            caption={item.heroVideoTitle}
          />
        </section>
      ) : null}

      <article className="shell prose-editorial pb-[clamp(3rem,6vw,5rem)]">
        <MDXContent code={item.body} />
      </article>

      {/* §7 — "What the data said". The most disarming block on the site,
          because every other studio's case study ends at "and it looked great". */}
      {item.metrics.length > 0 || item.dataNotes ? (
        <section className="bg-paper-2 py-[clamp(3.5rem,7vw,6rem)]">
          <div className="shell">
            <p className="label-mono text-ink-3">What the data said</p>
            <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.08] font-light tracking-[-0.03em]">
              We do not just make films. We publish them and read what happens.
            </h2>
            {item.metrics.length > 0 ? (
              <dl className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
                {item.metrics.map((m) => (
                  <div key={m.label} className="bg-paper-2 p-6">
                    <dt className="label-mono text-ink-3">{m.label}</dt>
                    <dd className="mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] tabular-nums">
                      {m.value}
                    </dd>
                    {m.note ? <p className="mt-2 text-[0.8125rem] text-ink-3">{m.note}</p> : null}
                  </div>
                ))}
              </dl>
            ) : (
              <PendingFigures note={item.dataNotes} />
            )}
          </div>
        </section>
      ) : null}

      {/* Pipeline + deliverables. A sequence, so it is numbered. */}
      <section className="shell grid gap-12 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="label-mono text-ink-3">Pipeline</p>
          <ol className="mt-6 border-t border-rule">
            {item.pipeline.map((step, i) => (
              <li key={step} className="flex gap-5 border-b border-rule py-4">
                <span className="label-mono w-8 shrink-0 text-naadan-ink tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] text-ink-2">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="label-mono text-ink-3">Delivered</p>
          <ul className="mt-6 border-t border-rule">
            {item.deliverables.map((d) => (
              <li key={d} className="border-b border-rule py-4 text-[0.9375rem] text-ink-2">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {item.gallery.length > 0 ? (
        <section className="shell pb-[clamp(3.5rem,7vw,6rem)]">
          <p className="label-mono text-ink-3">Process</p>
          <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {item.gallery.map((g, i) => (
              <Reveal key={g.src} delay={(i % 2) * 0.06}>
                <figure>
                  <div className="frame-marks relative aspect-[16/9] overflow-hidden bg-plate text-ink-inv">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  {g.caption ? (
                    <figcaption className="label-mono mt-3 text-ink-3">{g.caption}</figcaption>
                  ) : null}
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {item.faqs.length > 0 ? (
        <section className="shell pb-[clamp(3.5rem,7vw,6rem)]">
          <p className="label-mono text-ink-3">Asked about this project</p>
          <ObjectionList className="mt-6" />
          <dl className="mt-px grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {item.faqs.map((f) => (
              <div key={f.question} className="flex flex-col gap-3 bg-paper p-6 lg:p-7">
                <dt className="font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.01em]">
                  {f.question}
                </dt>
                <dd className="text-[0.9375rem] leading-[1.6] text-ink-2">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {/* §7 — every case study ends with the WhatsApp CTA, prefilled with
          this project's name. */}
      <section className="shell border-t border-rule py-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <h2 className="max-w-[18ch] font-display text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.06] font-light tracking-[-0.03em]">
              Something like this, for you.
            </h2>
            {relatedOffers.length > 0 ? (
              <p className="mt-5 text-[0.9375rem] text-ink-2">
                This project sits under{" "}
                {relatedOffers.map((o, i) => (
                  <span key={o.slug}>
                    {i > 0 ? " and " : ""}
                    <Link href={o.url} className="underline decoration-naadan underline-offset-4">
                      {o.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
          <div>
            <div className="flex flex-wrap gap-2.5">
              <WhatsAppCta surface="case-study" subject={item.whatsappSubject} size="lg" />
              <Link href="/start" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
                Send a brief
              </Link>
            </div>
            <WhatsAppHelper className="mt-4" />
          </div>
        </div>
      </section>
    </>
  );
}
