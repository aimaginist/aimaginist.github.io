import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { journal, work, offers } from "#content";
import { MDXContent } from "@/components/mdx";
import { WorkCard } from "@/components/site/pieces";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import { site } from "@/lib/site";
import { jsonLd, articleSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return journal.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.question,
    description: post.directAnswer,
    alternates: { canonical: post.url },
    openGraph: {
      type: "article",
      title: post.question,
      description: post.directAnswer,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 675 }] } : {}),
    },
  };
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedWork = work.filter((w) => post.relatedWork.includes(w.slug));
  const relatedOffers = offers.filter((o) => post.relatedOffers.includes(o.slug));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleSchema(post))} />
      {post.faqs.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(post.faqs))} />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Journal", url: "/journal" },
            { name: post.question, url: post.url },
          ]),
        )}
      />

      <article>
        <header className="shell pt-[9.5rem] pb-[clamp(2rem,4vw,3rem)]">
          <p className="label-mono text-ink-3">
            <Link href="/journal" className="hover:text-ink">
              Journal
            </Link>
          </p>
          {/* §15.6 — the H1 is the question a human would actually type. */}
          <h1 className="mt-6 max-w-[22ch] font-display text-[clamp(2rem,4.8vw,3.75rem)] leading-[1.02] font-light tracking-[-0.032em]">
            {post.question}
          </h1>

          {/* §15.6 — the direct answer, in the first breath. This is the
              paragraph an assistant lifts, so nothing precedes it. */}
          <p className="mt-8 max-w-[62ch] border-l-2 border-naadan pl-6 text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-[1.55] text-ink">
            {post.directAnswer}
          </p>

          <p className="label-mono mt-8 text-ink-3">
            Published {formatDate(post.publishedAt)}
            {post.updatedAt !== post.publishedAt ? (
              <> · Last updated {formatDate(post.updatedAt)}</>
            ) : null}{" "}
            ·{" "}
            <Link href="/studio" className="underline underline-offset-4 hover:text-ink">
              {post.author}
            </Link>
            {post.language === "ml" ? " · മലയാളം" : null}
          </p>
        </header>

        {post.image ? (
          <div className="shell pb-[clamp(2rem,4vw,3rem)]">
            <div className="frame-marks relative aspect-[16/9] overflow-hidden bg-plate text-ink-inv">
              <Image
                src={post.image}
                alt={post.imageAlt ?? ""}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>
        ) : null}

        <div className="shell prose-editorial pb-[clamp(3rem,6vw,5rem)]">
          <MDXContent code={post.body} />
        </div>

        {post.faqs.length > 0 ? (
          <section className="shell pb-[clamp(3rem,6vw,5rem)]">
            <h2 className="font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-tight font-light tracking-[-0.025em]">
              Questions people ask about this
            </h2>
            <dl className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
              {post.faqs.map((f) => (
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
      </article>

      {/* §15.2 — the journal speaks to a different reader on a different
          surface. Its job is authority. The sales register stays on /services,
          so the handoff here is one quiet line, not a pitch. */}
      <section className="shell border-t border-rule py-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="label-mono text-ink-3">Who wrote this</p>
            <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-[1.65] text-ink-2">
              {post.author} is {site.founderRole.toLowerCase()} at {site.name}, a{" "}
              {site.base.split(",")[0]}-based animation and film studio working in{" "}
              {site.languages.join(", ")}. Everything above comes out of our own productions rather
              than out of a survey.
            </p>
            <Link
              href="/studio"
              className="label-mono mt-5 inline-block underline decoration-naadan underline-offset-4"
            >
              About the studio →
            </Link>
          </div>
          <div>
            {relatedOffers.length > 0 ? (
              <>
                <p className="label-mono text-ink-3">If you need this done</p>
                <ul className="mt-4 space-y-2">
                  {relatedOffers.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={o.url}
                        className="font-display text-[1.0625rem] underline decoration-naadan underline-offset-4"
                      >
                        {o.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <WhatsAppCta surface="journal" subject={post.question} />
              <Link href="/start" className={cn(buttonVariants({ variant: "outline" }))}>
                Send a brief
              </Link>
            </div>
            <WhatsAppHelper className="mt-4" showNumber={false} />
          </div>
        </div>
      </section>

      {relatedWork.length > 0 ? (
        <section className="shell pb-[clamp(4rem,8vw,7rem)]">
          <p className="label-mono text-ink-3">Where this shows up in the work</p>
          <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {relatedWork.map((item) => (
              <WorkCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
