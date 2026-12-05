import Link from "next/link";
import { SectionHead, ObjectionList, GradeStrip } from "@/components/site/pieces";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { process, objections } from "@/lib/objections";
import {
  jsonLd,
  localBusinessSchema,
  personSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/schema";

export const metadata = {
  title: "Studio",
  description: site.entityDescription,
  alternates: { canonical: "/studio" },
};

/** §9 — the pipeline shown as a real pipeline. A sequence, so it is numbered. */
const pipeline = [
  { name: "Script", body: "Written in the language the film will run in, not translated into it." },
  { name: "Design", body: "Characters, world, locations. Reference before production." },
  {
    name: "Canon lock",
    body: "Sheets, head-unit scale, grade library, frame law, banned-word list. Two revision rounds happen before this point.",
  },
  {
    name: "Shot generation",
    body: "Produced against the locked canon and checked against it, shot by shot.",
  },
  { name: "Assembly", body: "Edit, pacing, and the cut that decides whether any of it worked." },
  {
    name: "Grade",
    body: "To one of the six named grades, or to a bespoke library built for your world.",
  },
  { name: "Mix", body: "Voice, sound design and mix to broadcast spec." },
  {
    name: "Deliver",
    body: "Every cut the film has to run in — 16:9, 9:16, 1:1, subtitles, platform specs.",
  },
];

export default function StudioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(localBusinessSchema())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personSchema())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          faqSchema(objections.map((o) => ({ question: o.question, answer: o.answer }))),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Studio", url: "/studio" },
          ]),
        )}
      />

      {/* §1 in full — the manifesto page. */}
      <header className="shell pt-[9.5rem] pb-[clamp(3rem,6vw,5rem)]">
        <p className="label-mono text-ink-3">Why we exist</p>
        <h1 className="font-display mt-6 max-w-[17ch] text-[clamp(2.25rem,6vw,5rem)] leading-[0.99] font-light tracking-[-0.035em]">
          The story is the constant. The medium is the variable.
        </h1>
      </header>

      <section className="shell prose-editorial max-w-none pb-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <div>
            <p>
              Humans have communicated one way for as long as there have been humans: by telling
              each other stories. Cave wall, palm-leaf manuscript, temple mural, stage, printing
              press, celluloid, broadcast, the feed. The technology of telling has changed in every
              single age. The need to be told to never has.
            </p>
            <p>
              Every age, a new tool arrives. The tellers who matter are the ones who pick it up
              first — and still remember why they are holding it.
            </p>
            <p>
              AI is this age&rsquo;s tool. Most people are using it to make <em>content</em>.{" "}
              <strong>AImaginist Studio exists to use it to tell stories.</strong> That is the whole
              company, and every service and every sentence on this site descends from it.
            </p>
          </div>
          <div>
            <p>
              A brand does not need more assets. It needs to be understood, remembered and believed.
              Nobody remembers your feature list. They remember how you made them feel and what you
              stood for — and a story is the only delivery system for that which has ever worked.
            </p>
            <p>
              So our job for a client is narrow: take what the brand actually is, and tell it in the
              medium their audience is living in right now, at a quality bar that earns attention
              rather than buying it.
            </p>
            <blockquote>
              Anyone can generate a beautiful eight seconds. Almost nobody can hold a character, a
              world and a tone consistent across a whole season.
            </blockquote>
            <p>
              Every agency on earth claims to be a storyteller. So we never leave the claim standing
              on its own — <Link href="/work/kuttappan">Kuttappan</Link> is the proof, and the canon
              behind it is a document we will show you.
            </p>
          </div>
        </div>
      </section>

      {/* Position. A belief inspires; a position wins the brief. */}
      <section className="bg-plate text-ink-inv py-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <p className="label-mono text-ink-inv-3">Where we sit</p>
          <p className="font-display mt-7 max-w-[34ch] text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.12] font-light tracking-[-0.03em]">
            Series-grade discipline, on an AI-native pipeline.
          </p>
          <div className="text-ink-inv-2 mt-10 grid gap-8 text-[1.0625rem] leading-[1.62] lg:grid-cols-2 lg:gap-16">
            <p>
              For brands, agencies and IP owners who need story-led film at volume and at a
              consistent quality bar. Unlike a production house, we can hold a look across a season
              without a season&rsquo;s budget. Unlike an AI freelancer or a content shop, the
              character still looks like the character in episode eleven.
            </p>
            <p className="border-naadan text-ink-inv border-l-2 pl-6">
              The trade-off we accept and state openly: we are not the cheapest per asset, and we do
              not take work that arrives fully specced as a shot list. We are bought for the
              telling, not the rendering.
            </p>
          </div>
        </div>
      </section>

      {/* §9 — the founder story as credibility with a technical buyer. No
          photograph: the founder's decision, and a placeholder frame reads
          worse than a section that never wanted one. So this is built as a
          text section rather than as a layout with a hole in it. */}
      <section className="shell py-[clamp(4rem,8vw,7rem)]">
        <div className="border-rule grid gap-10 border-t pt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="label-mono text-ink-3">Who is doing the work</p>
            <h2 className="font-display mt-5 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.06] font-light tracking-[-0.03em]">
              {site.founder}
            </h2>
            <p className="label-mono text-ink-3 mt-3">{site.founderRole}</p>
          </div>
          <div className="prose-editorial">
            <p>
              Sixteen years in software engineering before moving into AI-native filmmaking. That is
              not a résumé line — it is the reason the pipeline is engineered rather than
              improvised, and the reason the canon exists as a document instead of as a habit.
            </p>
            <p>
              Founder-led means one point of contact from your first message to delivery. You are
              not handed to an account team after the pitch, because there is no account team to be
              handed to. It also means the person who answers on WhatsApp is the person who will
              direct the film.
            </p>
          </div>
        </div>
      </section>

      {/* §9 — the pipeline, shown as a real pipeline. */}
      <section
        id="pipeline"
        className="bg-paper-2 relative isolate overflow-hidden py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="shell">
          <SectionHead
            eyebrow="The pipeline"
            title="Eight steps, and the third one is the whole business."
            intro={
              <p>
                Canon lock is where a series either becomes possible or becomes a slow accident.
                Everything before it is cheap to change. Everything after it is not.
              </p>
            }
          />
          <ol className="border-rule bg-rule mt-12 grid gap-px border sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((p, i) => (
              <li
                key={p.name}
                className={cn(
                  "bg-paper-2 p-6",
                  p.name === "Canon lock" && "bg-paper ring-naadan/40 ring-1 ring-inset",
                )}
              >
                <span className="label-mono text-ink-3 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-3 text-[1.0625rem] font-medium">{p.name}</h3>
                <p className="text-ink-2 mt-2 text-[0.875rem] leading-[1.55]">{p.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-ink-3 mt-8 max-w-[68ch] text-[0.9375rem] leading-relaxed">
            The canon is the asset, not the model. Our pipeline is tool-agnostic by design, so when
            a generative tool is retired or repriced the visual system survives the swap.
          </p>
        </div>
      </section>

      <section className="shell py-[clamp(4rem,8vw,7rem)]">
        <SectionHead eyebrow="The colour system" title="Six named grades, written on every shot." />
        <GradeStrip className="mt-10" />
      </section>

      {/* §10 — the four-step process, published. */}
      <section className="bg-plate text-ink-inv py-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <SectionHead
            invert
            eyebrow="What happens after the first message"
            title="WhatsApp is the front door, not the whole building."
            intro={
              <p>
                We publish the process rather than adding channels, because the unstated worry
                behind one contact method is whether there is a studio behind it.
              </p>
            }
          />
          <ol className="border-rule-inv mt-12 grid gap-px border bg-[rgb(251_250_247/0.14)] md:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="bg-plate p-7">
                <span className="label-mono text-naadan">{p.step}</span>
                <h3 className="font-display mt-4 text-[1.125rem] font-medium">{p.title}</h3>
                <p className="text-ink-inv-2 mt-2.5 text-[0.9375rem] leading-[1.6]">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* §6 — the full objection stack, as a designed block. */}
      <section id="working-with-us" className="shell py-[clamp(4rem,8vw,7rem)]">
        <SectionHead
          eyebrow="Working with us"
          title="The questions that decide it."
          intro={
            <p>
              Flat answers, one or two sentences each. If an answer here needed a paragraph, it
              would mean we had not decided the policy — so we decided them.
            </p>
          }
        />
        <Reveal className="mt-12">
          <ObjectionList />
        </Reveal>

        <div className="border-rule bg-rule mt-14 grid gap-px border sm:grid-cols-3">
          <div className="bg-paper p-6">
            <p className="label-mono text-ink-3">Based</p>
            <p className="mt-2.5 text-[0.9375rem]">{site.base}</p>
            <p className="text-ink-2 mt-1 text-[0.875rem]">Working across India and worldwide</p>
          </div>
          <div className="bg-paper p-6">
            <p className="label-mono text-ink-3">We produce in</p>
            <p className="mt-2.5 text-[0.9375rem]">{site.languages.join(", ")}</p>
            <p className="text-ink-2 mt-1 text-[0.875rem]">Written and voiced natively</p>
          </div>
          <div className="bg-paper p-6">
            <p className="label-mono text-ink-3">Time zones</p>
            <p className="mt-2.5 text-[0.9375rem]">IST, working across Gulf, UK and US hours</p>
          </div>
        </div>

        {/* §15.4 — the entity paragraph, verbatim, on the page an assistant is
            most likely to read as authoritative about who we are. */}
        <p className="border-rule text-ink-2 mt-14 max-w-[76ch] border-t pt-10 text-[0.9375rem] leading-[1.7]">
          {site.entityDescription}
        </p>
      </section>

      <section className="shell border-rule border-t py-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className="font-display max-w-[17ch] text-[clamp(1.75rem,4vw,3rem)] leading-[1.04] font-light tracking-[-0.03em]">
            One tap, and you are talking to the person who will direct it.
          </h2>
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
          </div>
        </div>
      </section>
    </>
  );
}
