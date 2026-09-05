import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms",
  description:
    "How AImaginist Studio works with clients: IP assignment, originality warranty, how client material is handled, AI disclosure, revisions and change orders, and portfolio consent.",
  alternates: { canonical: "/legal/terms" },
};

/**
 * §18 — not boilerplate. These clauses are the proof behind half of §6, which
 * is why the objection stack links here rather than paraphrasing.
 *
 * Drafted by the build, approved by a human. A lawyer reviews before launch.
 */
export default function TermsPage() {
  return (
    <div className="shell prose-editorial max-w-[52rem] pt-[9.5rem] pb-[clamp(4rem,8vw,7rem)]">
      <p className="label-mono text-ink-3">Legal</p>
      <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.04] font-light tracking-[-0.03em]">
        Terms
      </h1>
      <p className="label-mono mt-4 text-ink-3">Last updated 30 August 2026</p>

      <p>
        These are the terms we work under. They are also the answers to the questions that decide
        most projects, which is why they are on the website rather than in an attachment.
      </p>
      <p className="!text-ink-3">
        <strong className="!text-ink-3">Pending:</strong> registered legal entity name, address and
        GST number are added here before launch. Each engagement is also covered by a signed
        agreement; where the two differ, the signed agreement wins.
      </p>

      <h2>Who owns the output</h2>
      <p>
        On final payment, we assign to you all rights in the final delivered work — the films, the
        characters we designed for you, and the canon documents behind them. In writing, without
        you having to ask.
      </p>
      <p>We retain:</p>
      <ul>
        <li>our production pipeline, methodology and internal tooling</li>
        <li>the process by which a canon is built, but not your canon</li>
        <li>
          a non-exclusive right to show the work in our portfolio and on our channels — and only
          after you have approved it in writing (see portfolio consent below)
        </li>
      </ul>

      <h2>Originality warranty</h2>
      <p>We warrant that the work we deliver:</p>
      <ul>
        <li>uses original characters designed by us, not existing copyrighted characters</li>
        <li>
          contains no real person&rsquo;s likeness or voice without a signed release from that
          person
        </li>
        <li>uses music that is either original or properly licensed for your stated use</li>
        <li>does not knowingly reproduce a third party&rsquo;s protected work</li>
      </ul>
      <p>
        If you supply material — brand assets, footage, music, a person&rsquo;s likeness — you
        warrant you have the rights to it, and that warranty passes to us for that material.
      </p>

      <h2>How your material is handled</h2>
      <p>
        We are NDA-friendly and will sign yours. You get one named point of contact. Nothing you
        give us is published, shown or referenced without your written approval.
      </p>
      <p>
        On tools: confidential client material is not submitted to generative services whose terms
        permit training on submitted content. Where a project requires a tool we are not comfortable
        putting your material through, we will tell you before the work starts rather than after.
      </p>
      <p className="!text-ink-3">
        <strong className="!text-ink-3">Pending founder sign-off:</strong> the specific tool list
        and the exact wording of this clause are confirmed before launch (§21.16). A vague answer
        here loses enterprise deals; a clear one wins them.
      </p>

      <h2>AI disclosure</h2>
      <p>
        Our pipeline is AI-native and we do not hide it. We label AI-generated content wherever the
        platform requires it or your own policy requires it, and we will match your disclosure
        policy rather than ask you to match ours.
      </p>

      <h2>Revisions and change orders</h2>
      <p>
        Two rounds of revision are included, and they happen before canon lock. Canon lock is the
        point at which the character, world, look and grade are fixed.
      </p>
      <p>
        Changes after canon lock are change orders: we quote the additional time before doing the
        work, and you approve it before we start. This is not us being inflexible — a change to a
        character sheet in week two costs an afternoon, and the same change in week twenty costs
        every frame produced since.
      </p>

      <h2>Payment</h2>
      <p>
        Structure is set per engagement in the signed agreement. Ownership transfers on final
        payment, as above. Invoices and delivery paperwork go by email — that is post-conversion
        administration, and nothing on this site invites an email before then.
      </p>

      <h2>Portfolio consent</h2>
      <p>
        We ask for written approval before publishing any client work. If you would rather we never
        show it, that is a normal answer and it does not change the price.
      </p>

      <h2>Concept work</h2>
      <p>
        Some work on this site is self-initiated spec work made for a brand category rather than for
        a client. It is labelled &ldquo;Concept cut&rdquo; wherever it appears, and it never implies
        a client relationship that does not exist.
      </p>

      <h2>Liability</h2>
      <p>
        Our liability for any engagement is limited to the fees paid for it. We are not liable for
        indirect or consequential loss. Nothing here limits liability that cannot be limited by law.
      </p>

      <h2>Contact</h2>
      <p>
        For anything commercial, message us on WhatsApp — that is how we work. For legal notices,
        which need a written address, use <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a>.
      </p>
      <p>
        See also our <Link href="/legal/privacy">privacy policy</Link>.
      </p>
    </div>
  );
}
