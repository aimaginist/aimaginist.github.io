import Link from "next/link";
import { journal } from "#content";
import { SectionHead } from "@/components/site/pieces";
import { Reveal } from "@/components/site/reveal";
import { formatDate } from "@/lib/utils";
import { jsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Journal",
  description:
    "Method and production notes from AImaginist Studio — how we keep a character consistent across a series, what forty-plus published episodes taught us, how we build a grade library, and what AI-native production actually costs.",
  alternates: { canonical: "/journal" },
};

/**
 * §15.2 — own the method, not the category. We will not outrank incumbents on
 * "best animation studio". There is no incumbent at all on the questions our
 * own work uniquely answers, and this is where we answer them in public.
 */
export default function JournalIndex() {
  const posts = [...journal].sort((a, b) => a.order - b.order);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Journal", url: "/journal" },
          ]),
        )}
      />

      <div className="shell pt-[9.5rem] pb-[clamp(3rem,6vw,5rem)]">
        <SectionHead
          eyebrow="Journal"
          title="How we hold a world together, written down."
          intro={
            <>
              <p>
                Production notes rather than tool reviews. The canon system, the head-unit scale,
                the six named grades, what we learned publishing a series in Malayalam, and what
                this actually costs against a production house.
              </p>
              <p>
                Published rather than gated, because a document nobody can read is a document
                nobody can cite.
              </p>
            </>
          }
        />
      </div>

      <div className="shell pb-[clamp(4rem,9vw,8rem)]">
        <ul className="border-t border-rule">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={Math.min(i, 4) * 0.05}>
              <Link
                href={post.url}
                className="group grid gap-4 border-b border-rule py-9 transition-colors duration-300 hover:bg-paper-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14"
              >
                <div>
                  <h2 className="max-w-[24ch] font-display text-[clamp(1.375rem,2.8vw,2.125rem)] leading-[1.12] font-light tracking-[-0.025em]">
                    {post.question}
                  </h2>
                  {/* §15.3 — visible dates, in the text, not only in metadata. */}
                  <p className="label-mono mt-4 text-ink-3">
                    {formatDate(post.publishedAt)}
                    {post.updatedAt !== post.publishedAt ? (
                      <> · Updated {formatDate(post.updatedAt)}</>
                    ) : null}
                    {" · "}
                    {post.author}
                    {post.language === "ml" ? " · മലയാളം" : null}
                  </p>
                </div>
                <div>
                  <p className="text-[0.9375rem] leading-[1.65] text-ink-2">{post.directAnswer}</p>
                  <span className="label-mono mt-5 inline-block text-ink group-hover:text-naadan-ink">
                    Read it →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </>
  );
}
