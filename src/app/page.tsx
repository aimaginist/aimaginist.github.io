import Link from "next/link";
import Image from "next/image";
import { work, offers } from "#content";
import { Hero } from "@/components/hero/hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHead, WorkCard, ObjectionList, ClientStrip } from "@/components/site/pieces";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { topFourObjections, process } from "@/lib/objections";
import { site } from "@/lib/site";
import { clients } from "@/lib/clients";
import { jsonLd, faqSchema } from "@/lib/schema";

export const metadata = {
  title: "AImaginist Studio — animation and film studio in Kerala",
  description:
    "A Kerala-based animation and film studio. Story-led animated films, brand campaigns and original character series in Malayalam, Tamil and English — character canon locked, graded and mixed to broadcast spec.",
  alternates: { canonical: "/" },
};

/** §1 — the three-beat spine. Structures this page, /studio, and every pitch. */
const spine = [
  {
    beat: "Story is the constant",
    body: "Cave wall, palm leaf, temple mural, stage, celluloid, broadcast, the feed. The technology of telling has changed in every single age. The need to be told to never has.",
  },
  {
    beat: "Technology is the variable",
    body: "AI is this age's tool. Most people are using it to make content. We use it to tell stories — run by a founder with sixteen years in software engineering, on a pipeline built to move at the speed the tools are changing.",
  },
  {
    beat: "Craft is the proof",
    body: "Canon, consistency, finishing to broadcast spec. Anyone can generate a beautiful eight seconds. Almost nobody can hold a character, a world and a tone across a whole season.",
  },
];

export default function HomePage() {
  const featured = work.filter((w) => w.featured).sort((a, b) => a.order - b.order);
  const rest = work.filter((w) => !w.featured).sort((a, b) => a.order - b.order);
  const sortedOffers = [...offers].sort((a, b) => a.order - b.order);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          faqSchema(topFourObjections.map((o) => ({ question: o.question, answer: o.answer }))),
        )}
      />

      <Hero />

      {/* ── The thesis. Claim, then proof, immediately — never a claim alone. ── */}
      <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <Reveal>
          <p className="label-mono text-ink-3">Why we exist</p>
          <p className="mt-6 max-w-[19ch] font-display text-[clamp(2rem,5.6vw,4.5rem)] leading-[1.0] font-light tracking-[-0.035em]">
            The story is the constant. The medium is the variable.
          </p>
        </Reveal>

        <Reveal stagger={0.08} className="mt-16 grid gap-10 border-t border-rule pt-10 md:grid-cols-3 md:gap-12">
          {spine.map((s) => (
            <div key={s.beat}>
              <h2 className="font-display text-[1.125rem] font-medium tracking-[-0.01em]">
                {s.beat}
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.62] text-ink-2">{s.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── Proof. The most important part of the site. ─────────────────── */}
      <section className="shell pb-[clamp(4rem,8vw,7rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-rule pt-10">
          <SectionHead
            eyebrow="Selected work"
            title="A published series, not a showreel."
            intro={
              <p>
                Forty-plus episodes over months, in Malayalam, on a live channel with a real
                audience. Sustained output is the proof; a highlight reel is not.
              </p>
            }
          />
          <Link href="/work" className={cn(buttonVariants({ variant: "outline" }))}>
            See all work
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {featured[0] ? (
            <Reveal className="lg:col-span-8">
              <WorkCard item={featured[0]} size="lg" priority />
            </Reveal>
          ) : null}
          {featured[1] ? (
            <Reveal className="lg:col-span-4 lg:self-end" delay={0.08}>
              <WorkCard item={featured[1]} />
            </Reveal>
          ) : null}
          {rest[0] ? (
            <Reveal className="lg:col-span-5 lg:col-start-4" delay={0.05}>
              <WorkCard item={rest[0]} />
            </Reveal>
          ) : null}
        </div>

        <Reveal className="mt-16 border-t border-rule pt-10">
          <ClientStrip clients={clients} />
        </Reveal>
      </section>

      {/* ── What we sell. Three offers a buyer can hold in their head. ──── */}
      <section className="bg-paper-2 py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <SectionHead
            eyebrow="What we do"
            title="Four ways of telling a story."
            intro={
              <p>
                The deliverable is the format. The product is the story. Everything else we can do
                — localisation, native voice, colour and mix — lives inside one of these four.
              </p>
            }
          />

          <div className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-4">
            {sortedOffers.map((offer) => (
              <Link
                key={offer.slug}
                href={offer.url}
                className="group flex flex-col gap-5 bg-paper-2 p-7 transition-colors duration-300 hover:bg-paper"
              >
                <h3 className="font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-tight font-medium tracking-[-0.02em]">
                  {offer.name}
                </h3>
                <p className="text-[0.9375rem] leading-[1.6] text-ink-2">{offer.shortDesc}</p>
                <p className="mt-auto">
                  <span className="label-mono text-ink-3">Proof</span>
                  <span className="mt-2 block text-[0.9375rem] text-ink">{offer.proof}</span>
                </p>
                <span className="label-mono text-ink group-hover:text-naadan-ink">
                  What this includes →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work. The pipeline genuinely is a sequence, so it is
             numbered. Nothing else on this site is. ───────────────────── */}
      <section className="relative isolate overflow-hidden bg-plate py-[clamp(4.5rem,9vw,8rem)] text-ink-inv">
        <Image
          src="/media/studio-pipeline.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={62}
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-plate/72" />
        <div className="shell relative">
          <SectionHead
            invert
            eyebrow="How we work"
            title="Canon first. Then the frames."
            intro={
              <p>
                Four steps from your first message to delivery — published, because the unstated
                worry behind &ldquo;WhatsApp only&rdquo; is whether there is a studio behind the
                phone.
              </p>
            }
          />

          <ol className="mt-14 grid gap-px border border-rule-inv bg-[rgb(251_250_247/0.14)] md:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="bg-plate p-7">
                <span className="label-mono text-naadan">{p.step}</span>
                <h3 className="mt-4 font-display text-[1.125rem] font-medium">{p.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-ink-inv-2">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 border-t border-rule-inv pt-12">
            <p className="label-mono text-ink-inv-3">Before you have to ask</p>
            <ObjectionList
              invert
              ids={topFourObjections.map((o) => o.id)}
              className="mt-6 border-rule-inv bg-rule-inv"
            />
            <Link
              href="/studio#working-with-us"
              className="label-mono mt-6 inline-block text-ink-inv underline decoration-naadan underline-offset-4"
            >
              Everything else we get asked →
            </Link>
          </div>
        </div>
      </section>

      {/* ── The close. ──────────────────────────────────────────────────── */}
      <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <SectionHead
            eyebrow="Start here"
            title="Bring the problem, not the shot list."
            intro={
              <p>
                We are bought for working out what the film should say. That is the first question
                we will ask, so it may as well be the first thing you tell us.
              </p>
            }
          />
          <div>
            <div className="flex flex-wrap gap-2.5">
              <WhatsAppCta surface="hero" size="lg" />
              <Link href="/start" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
                Send a brief
              </Link>
            </div>
            <WhatsAppHelper className="mt-4" />
            <p className="mt-8 max-w-[46ch] border-t border-rule pt-6 text-[0.875rem] leading-relaxed text-ink-3">
              {site.base} · working globally · {site.languages.join(", ")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
