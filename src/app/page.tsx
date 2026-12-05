import Link from "next/link";
import Image from "next/image";
import { offers } from "#content";
import { Hero } from "@/components/hero/hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHead, ObjectionList } from "@/components/site/pieces";
import { FilmCard } from "@/components/site/film-card";
import { ReelGallery } from "@/components/site/reel-gallery";
import { BreakdownPlayer } from "@/components/site/breakdown-player";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { topFourObjections, process } from "@/lib/objections";
import { site } from "@/lib/site";
import { emailHref } from "@/lib/email";
import { films, sameFace } from "@/lib/reel";
import { microDramas, breakdown } from "@/lib/micro";
import { jsonLd, faqSchema } from "@/lib/schema";

export const metadata = {
  title: "AImaginist Studio — AI film and animation studio",
  description:
    "An AI-native film and animation studio. Music videos, series, micro-dramas, brand films and ads in Tamil, Malayalam and English — the same faces in every shot, graded and mixed for broadcast.",
  alternates: { canonical: "/" },
};

/**
 * The home page is told as a story, in the order a buyer's doubts arrive:
 *   1. the work, playing (hero reel)        — is it any good?
 *   2. the films, published                  — is it real?
 *   3. micro-dramas, played in place         — can they tell a story short?
 *   4. the same face, six scenes             — will my character hold?
 *   5. one ad, taken apart                   — how do they actually do it?
 *   6. what we make                          — can they make mine?
 *   7. how working together goes + answers   — is it safe to start?
 *   8. the close                             — how do I start?
 * docs/CLIENT-STUDY.md has the research behind that order. A client strip
 * comes back once there are paying clients to show (founder, 6 Dec 2026).
 */

const linkInv =
  "label-mono text-ink-inv underline decoration-naadan underline-offset-4 hover:decoration-ink-inv";

export default function HomePage() {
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

      {/* ── 2. The films. Proof before any claim. ───────────────────────── */}
      <section id="films" className="shell scroll-mt-16 py-[clamp(4.5rem,9vw,8rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Now showing"
            title="Five films. Published, with real audiences."
            intro={
              <p>
                Three Tamil music videos, a Tamil sci-fi series and a Malayalam animated series. All
                five were made in this studio and all five are live on public channels, so you can
                judge the work before you ever talk to us.
              </p>
            }
          />
          <Link href="/work" className={cn(buttonVariants({ variant: "outline" }))}>
            All work
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {films.map((film, i) => (
            <Reveal
              key={film.id}
              className={cn(i === 0 && "md:col-span-2")}
              delay={i % 2 ? 0.08 : 0}
            >
              <FilmCard film={film} index={i} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── 3. Micro-dramas. Vertical stories, played right here. ──────── */}
      <section
        id="micro-dramas"
        className="bg-plate text-ink-inv scroll-mt-16 overflow-hidden py-[clamp(4.5rem,9vw,8rem)]"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              invert
              eyebrow="Micro-dramas"
              title="Stories made for the phone."
              intro={
                <p>
                  Vertical episodes and shorts, each under forty seconds. Tap one to watch it with
                  sound.
                </p>
              }
            />
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={site.socials.instagramFilms}
                target="_blank"
                rel="noopener"
                className={linkInv}
              >
                @noolfilms ↗
              </a>
              <a href={site.socials.instagramIp} target="_blank" rel="noopener" className={linkInv}>
                @kuttappan.official ↗
              </a>
            </p>
          </div>

          <Reveal className="mt-12">
            <ReelGallery reels={microDramas} />
          </Reveal>
        </div>
      </section>

      {/* ── 4. The hard part, shown rather than claimed. ────────────────── */}
      <section className="bg-paper-2 py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <SectionHead
            eyebrow="The hard part"
            title="One beautiful shot is easy. A face that holds for a whole film is the job."
            intro={
              <p>
                Anyone who has tried AI video knows the problem: the character drifts. The hair
                changes, the face softens, and by shot forty it is someone else. These six frames
                are from one film, Mounam Kalaiyaatho. Rain, lamplight, frozen time and dawn, and
                the same woman every time.
              </p>
            }
          />

          <Reveal stagger={0.06} className="mt-12 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
            {sameFace.map((f) => (
              <figure key={f.src}>
                <Image
                  src={f.src}
                  alt={`The lead of Mounam Kalaiyaatho — ${f.label.toLowerCase()}.`}
                  width={560}
                  height={700}
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="label-mono text-ink-3 mt-2.5 !tracking-[0.06em]">
                  {f.label}
                </figcaption>
              </figure>
            ))}
          </Reveal>

          <p className="border-rule text-ink-2 mt-10 max-w-[68ch] border-t pt-8 text-[1.0625rem] leading-[1.62]">
            Every film on this page runs on the same rule. Before the first shot, each lead is
            locked as a face plate, a costume plate and a character sheet. Every frame is made
            against that lock, and checked against it afterwards.
          </p>
        </div>
      </section>

      {/* ── 5. One ad, taken apart. The real numbers from a real job. ───── */}
      <section className="bg-plate text-ink-inv py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] lg:grid-rows-[auto_1fr]">
          <SectionHead
            invert
            eyebrow="Breakdown"
            title="How a 27-second ad gets made."
            intro={
              <p>
                The Last Can is a spec ad: no client, made to show how we work. This is what it
                took.
              </p>
            }
          />

          <Reveal className="mx-auto w-full max-w-[20rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
            <BreakdownPlayer
              src="/media/micro/breakdown.mp4"
              poster="/media/micro/breakdown.jpg"
              label="Breakdown of The Last Can: the stills, the video takes and the fixes behind the finished ad."
            />
          </Reveal>

          <div className="lg:col-start-1">
            <dl className="border-rule-inv grid max-w-[36rem] grid-cols-3 gap-px border bg-[rgb(251_250_247/0.14)]">
              {breakdown.stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-plate flex flex-col-reverse justify-end p-4 sm:p-6"
                >
                  <dt className="label-mono text-ink-inv-3 mt-2 !tracking-[0.06em]">{s.label}</dt>
                  <dd className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-light tracking-[-0.03em] tabular-nums">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-ink-inv-2 mt-8 max-w-[56ch] text-[1.0625rem] leading-[1.62]">
              A can that split in two. A lid that popped open. Subtitles burned into the shot. A
              hand that read as a man&rsquo;s. Each one was caught frame by frame and fixed before
              the ad went out.
            </p>

            <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              <Link href="/work/the-last-can" className={linkInv}>
                The full case study →
              </Link>
              <a href={breakdown.instagram} target="_blank" rel="noopener" className={linkInv}>
                On Instagram ↗
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── 6. What we make. Four offers a buyer can hold in their head. ── */}
      <section className="py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <SectionHead
            eyebrow="What we make"
            title="Four kinds of work, one standard."
            intro={
              <p>
                Pick the one closest to your brief. Each comes with the same locked canon, the same
                finish and every cut you need to run it.
              </p>
            }
          />

          <div className="border-rule bg-rule mt-14 grid gap-px border sm:grid-cols-2 xl:grid-cols-4">
            {sortedOffers.map((offer) => (
              <Link
                key={offer.slug}
                href={offer.url}
                className="group bg-paper hover:bg-paper-2 flex flex-col gap-5 p-7 transition-colors duration-300"
              >
                <h3 className="font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-tight font-medium tracking-[-0.02em]">
                  {offer.name}
                </h3>
                <p className="text-ink-2 text-[0.9375rem] leading-[1.6]">{offer.shortDesc}</p>
                <p className="mt-auto">
                  <span className="label-mono text-ink-3">Proof</span>
                  <span className="text-ink mt-2 block text-[0.9375rem]">{offer.proof}</span>
                </p>
                <span className="label-mono text-ink group-hover:text-naadan-ink">
                  What this includes →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. How we work. The pipeline genuinely is a sequence, so it is
             numbered. ──────────────────────────────────────────────────── */}
      <section className="bg-plate text-ink-inv relative isolate overflow-hidden py-[clamp(4.5rem,9vw,8rem)]">
        <Image
          src="/media/studio-pipeline.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={62}
          className="object-cover opacity-25"
        />
        <div className="bg-plate/72 absolute inset-0" />
        <div className="shell relative">
          <SectionHead
            invert
            eyebrow="Working with us"
            title="From your first message to delivery."
            intro={
              <p>
                Four steps, written down, because the real question behind a WhatsApp number is
                whether there is a studio behind the phone.
              </p>
            }
          />

          <ol className="border-rule-inv mt-14 grid gap-px border bg-[rgb(251_250_247/0.14)] md:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="bg-plate p-7">
                <span className="label-mono text-naadan">{p.step}</span>
                <h3 className="font-display mt-4 text-[1.125rem] font-medium">{p.title}</h3>
                <p className="text-ink-inv-2 mt-2.5 text-[0.9375rem] leading-[1.6]">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="border-rule-inv mt-16 border-t pt-12">
            <p className="label-mono text-ink-inv-3">Before you have to ask</p>
            <ObjectionList
              invert
              ids={topFourObjections.map((o) => o.id)}
              className="border-rule-inv bg-rule-inv mt-6"
            />
            <Link
              href="/studio#working-with-us"
              className="label-mono text-ink-inv decoration-naadan mt-6 inline-block underline underline-offset-4"
            >
              Everything else we get asked →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. The close. ───────────────────────────────────────────────── */}
      <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <SectionHead
            eyebrow="Start here"
            title="Have a song, a story or a product? Tell us about it."
            intro={
              <p>
                Say what it is, who it is for and when you need it. The first thing we will ask is
                what the film should make people feel, so start there if you can.
              </p>
            }
          />
          <div>
            <div className="flex flex-wrap gap-2.5">
              <WhatsAppCta surface="hero" size="lg" />
              <Link
                href="/start"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Send a brief
              </Link>
            </div>
            <WhatsAppHelper className="mt-4" />
            <p className="text-ink-2 mt-3 text-[0.9375rem]">
              Prefer email?{" "}
              <a
                href={emailHref()}
                className="decoration-naadan hover:text-ink underline underline-offset-4"
                translate="no"
              >
                {site.email}
              </a>
            </p>
            <p className="border-rule text-ink-3 mt-8 max-w-[46ch] border-t pt-6 text-[0.875rem] leading-relaxed">
              Working across India and worldwide · {site.languages.join(", ")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
