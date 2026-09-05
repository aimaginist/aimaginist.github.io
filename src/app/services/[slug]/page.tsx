import { notFound } from "next/navigation";
import Link from "next/link";
import { offers, work } from "#content";
import { MDXContent } from "@/components/mdx";
import { WorkCard, ObjectionList } from "@/components/site/pieces";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { engagementModels } from "@/lib/engagement";
import { site } from "@/lib/site";
import { jsonLd, serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = offers.find((o) => o.slug === slug);
  if (!offer) return {};
  return {
    title: offer.name,
    description: offer.shortDesc,
    alternates: { canonical: offer.url },
    openGraph: { title: `${offer.name} · ${site.name}`, description: offer.shortDesc },
  };
}

export default async function OfferPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = offers.find((o) => o.slug === slug);
  if (!offer) notFound();

  const related = work
    .filter((w) => offer.relatedWork.includes(w.slug))
    .sort((a, b) => a.order - b.order);
  const models = engagementModels.filter((m) => offer.engagementModels.includes(m.name));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema(offer))} />
      {offer.faqs.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(offer.faqs))} />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: offer.name, url: offer.url },
          ]),
        )}
      />

      <header className="shell pt-[9.5rem] pb-[clamp(2.5rem,5vw,4rem)]">
        <p className="label-mono text-ink-3">
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>
        </p>
        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.125rem,5.6vw,4.5rem)] leading-[1.0] font-light tracking-[-0.035em]">
          {offer.name}
        </h1>
        <p className="mt-6 max-w-[56ch] text-[clamp(1rem,1.5vw,1.1875rem)] leading-[1.6] text-ink-2">
          {offer.longDesc}
        </p>
        <p className="mt-8 max-w-[52ch] border-l-2 border-naadan pl-5 font-display text-[clamp(1.0625rem,1.8vw,1.375rem)] leading-[1.4]">
          {offer.storyFraming}
        </p>

        <div className="mt-9 flex flex-wrap gap-2.5">
          <WhatsAppCta surface="offer" subject={offer.name} size="lg" />
          <Link href="/start" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            Send a brief
          </Link>
        </div>
        <WhatsAppHelper className="mt-4" />
      </header>

      <section className="shell grid gap-px border border-rule bg-rule sm:grid-cols-2">
        <div className="bg-paper p-6">
          <p className="label-mono text-ink-3">Proof</p>
          <p className="mt-2.5 text-[0.9375rem]">{offer.proof}</p>
        </div>
        <div className="bg-paper p-6">
          <p className="label-mono text-ink-3">Typical timeline</p>
          <p className="mt-2.5 text-[0.9375rem]">{offer.typicalTimeline}</p>
        </div>
      </section>

      <article className="shell prose-editorial py-[clamp(3rem,6vw,5rem)]">
        <MDXContent code={offer.body} />
      </article>

      <section className="shell grid gap-12 pb-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="label-mono text-ink-3">What is inside</p>
          <ul className="mt-6 border-t border-rule">
            {offer.capabilities.map((c) => (
              <li key={c} className="border-b border-rule py-3.5 text-[0.9375rem] text-ink-2">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono text-ink-3">What you get</p>
          <ul className="mt-6 border-t border-rule">
            {offer.deliverables.map((d) => (
              <li key={d} className="border-b border-rule py-3.5 text-[0.9375rem] text-ink-2">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {models.length > 0 ? (
        <section className="bg-paper-2 py-[clamp(3.5rem,7vw,6rem)]">
          <div className="shell">
            <p className="label-mono text-ink-3">How this is usually bought</p>
            <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
              {models.map((m) => (
                <div key={m.id} className="bg-paper-2 p-7">
                  {m.tag ? <span className="label-mono text-naadan-ink">{m.tag}</span> : null}
                  <h2 className="mt-2 font-display text-[1.25rem] font-medium">{m.name}</h2>
                  <p className="mt-3 text-[0.9375rem] leading-[1.6] text-ink-2">{m.body}</p>
                </div>
              ))}
            </div>
            <Link
              href="/services#engagement"
              className="label-mono mt-6 inline-block underline decoration-naadan underline-offset-4"
            >
              All four engagement models →
            </Link>
          </div>
        </section>
      ) : null}

      {/* §6 — the four highest-stakes items repeat on every offer page. */}
      <section className="shell py-[clamp(3.5rem,7vw,6rem)]">
        <p className="label-mono text-ink-3">Before you have to ask</p>
        <ObjectionList ids={offer.objections} className="mt-6" />

        {offer.faqs.length > 0 ? (
          <dl className="mt-px grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {offer.faqs.map((f) => (
              <div key={f.question} className="flex flex-col gap-3 bg-paper p-6 lg:p-7">
                <dt className="font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.01em]">
                  {f.question}
                </dt>
                <dd className="text-[0.9375rem] leading-[1.6] text-ink-2">{f.answer}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>

      {related.length > 0 ? (
        <section className="shell pb-[clamp(3.5rem,7vw,6rem)]">
          <p className="label-mono text-ink-3">Where this has been done</p>
          <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 2) * 0.06}>
                <WorkCard item={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="shell border-t border-rule py-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className="max-w-[16ch] font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.04] font-light tracking-[-0.03em]">
            Start with {offer.name.toLowerCase()}.
          </h2>
          <div>
            <div className="flex flex-wrap gap-2.5">
              <WhatsAppCta surface="offer" subject={offer.name} size="lg" />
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
