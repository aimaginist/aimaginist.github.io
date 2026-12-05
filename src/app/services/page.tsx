import Link from "next/link";
import { offers } from "#content";
import { SectionHead, ObjectionList, GradeStrip } from "@/components/site/pieces";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { engagementModels } from "@/lib/engagement";
import { objections } from "@/lib/objections";
import { jsonLd, faqSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Services",
  description:
    "Four ways of telling a story: music videos, series and micro-dramas, brand films and ads, and websites. Engagement models and the questions buyers actually ask — answered in one or two sentences each.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  const sorted = [...offers].sort((a, b) => a.order - b.order);

  return (
    <>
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
            { name: "Services", url: "/services" },
          ]),
        )}
      />

      <div className="shell pt-[9.5rem] pb-[clamp(3rem,6vw,5rem)]">
        <SectionHead
          eyebrow="What we sell"
          title="Four ways of telling a story."
          intro={
            <>
              <p>
                Four offers you can hold in your head. Everything else — localisation, native voice,
                colour and mix, finishing — is a capability inside one of them rather than a
                separate line on a menu.
              </p>
              <p>
                Frame each one as a way of telling a story rather than a media format. The
                deliverable is the format. The product is the story.
              </p>
            </>
          }
        />
      </div>

      <div className="shell">
        <div className="border-rule bg-rule grid gap-px border sm:grid-cols-2 xl:grid-cols-4">
          {sorted.map((o) => (
            <Link
              key={o.slug}
              href={o.url}
              className="group bg-paper hover:bg-paper-2 flex flex-col gap-6 p-7 transition-colors duration-300"
            >
              <div>
                <h2 className="font-display text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
                  {o.name}
                </h2>
                <p className="text-ink-2 mt-4 text-[0.9375rem] leading-[1.6]">{o.shortDesc}</p>
              </div>

              <p className="border-naadan font-display text-ink border-l-2 pl-4 text-[0.9375rem] leading-[1.5]">
                {o.storyFraming}
              </p>

              <dl className="border-rule mt-auto space-y-3 border-t pt-5">
                <div>
                  <dt className="label-mono text-ink-3">Proof</dt>
                  <dd className="mt-1.5 text-[0.9375rem]">{o.proof}</dd>
                </div>
                <div>
                  <dt className="label-mono text-ink-3">Typical timeline</dt>
                  <dd className="text-ink-2 mt-1.5 text-[0.9375rem]">{o.typicalTimeline}</dd>
                </div>
              </dl>

              <span className="label-mono text-ink group-hover:text-naadan-ink">
                What this includes →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* §5 — engagement models, shown explicitly. */}
      <section id="engagement" className="bg-paper-2 py-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <SectionHead
            eyebrow="Engagement"
            title="Four ways to work with us."
            intro={
              <p>
                Most first projects are a Pilot. It exists because the real objection is rarely
                price — it is risk.
              </p>
            }
          />
          <div className="border-rule bg-rule mt-12 grid gap-px border sm:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((m) => (
              <div key={m.id} className="bg-paper-2 flex flex-col gap-3 p-7">
                {m.tag ? <span className="label-mono text-naadan-ink">{m.tag}</span> : null}
                <h3 className="font-display text-[1.25rem] font-medium tracking-[-0.015em]">
                  {m.name}
                </h3>
                <p className="text-ink-2 text-[0.9375rem] leading-[1.6]">{m.body}</p>
                <p className="text-ink-3 mt-auto pt-3 text-[0.8125rem] leading-relaxed">
                  {m.forWho}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(4rem,8vw,7rem)]">
        <SectionHead
          eyebrow="Inside every offer"
          title="Localisation and finishing are not extras."
          intro={
            <p>
              Malayalam, Tamil and English are written, voiced and localised natively rather than
              translated at the end. Colour and mix are finished to broadcast spec — the thing AI
              work almost always lacks and that buyers can feel without naming.
            </p>
          }
        />
        <GradeStrip className="mt-10" />
        <p className="text-ink-3 mt-6 max-w-[68ch] text-[0.9375rem] leading-relaxed">
          Our six named grades. Every scene is graded to one of them and the name is written on the
          shot, which is why a note back reads &ldquo;this is marked Backwater Gold and it is
          not&rdquo; rather than &ldquo;can it be warmer&rdquo;.
        </p>
      </section>

      {/* §6 — the full objection stack, and the FAQPage schema above. */}
      <section id="working-with-us" className="bg-paper-2 py-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <SectionHead
            eyebrow="Working with us"
            title="The questions that decide it, answered before you have to ask."
            intro={
              <p>
                In this category the deal is rarely lost on craft. It is lost when someone loves the
                work, takes it to legal, and cannot answer one of these.
              </p>
            }
          />
          <Reveal className="mt-12">
            <ObjectionList />
          </Reveal>
        </div>
      </section>

      <section className="shell py-[clamp(4rem,8vw,7rem)]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <h2 className="font-display max-w-[18ch] text-[clamp(1.75rem,4vw,3rem)] leading-[1.04] font-light tracking-[-0.03em]">
              Not sure which of the four you need?
            </h2>
            <p className="text-ink-2 mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed">
              Describe the problem rather than the deliverable and we will tell you. It is usually
              obvious inside one message — and occasionally the answer is that you do not need us.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-2.5">
              <WhatsAppCta surface="offer" size="lg" />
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
