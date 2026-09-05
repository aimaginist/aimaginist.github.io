import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy",
  description:
    "How AImaginist Studio collects, uses and deletes personal data, under India's Digital Personal Data Protection Act 2023.",
  alternates: { canonical: "/legal/privacy" },
};

/**
 * §18 — India's DPDP Act 2023 is operational; the Rules were notified in
 * November 2025 with obligations phased to May 2027. We collect personal data
 * through /start, so we are a Data Fiduciary.
 *
 * Drafted by the build, approved by a human. See TODO.md — a lawyer reviews
 * this before launch, and the entity details below are still pending.
 */
export default function PrivacyPage() {
  return (
    <div className="shell prose-editorial max-w-[52rem] pt-[9.5rem] pb-[clamp(4rem,8vw,7rem)]">
      <p className="label-mono text-ink-3">Legal</p>
      <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.04] font-light tracking-[-0.03em]">
        Privacy
      </h1>
      <p className="label-mono mt-4 text-ink-3">Last updated 30 August 2026</p>

      <p>
        This explains what we collect, why, how long we keep it, and how to make us delete it. It is
        written to be read rather than to be survived.
      </p>

      <h2>Who we are</h2>
      <p>
        {site.name}, {site.base}. We are the Data Fiduciary for the personal data described here
        under India&rsquo;s Digital Personal Data Protection Act 2023.
      </p>
      <p className="!text-ink-3">
        <strong className="!text-ink-3">Pending:</strong> registered legal entity name, registered
        address and GST number are added here before launch.
      </p>

      <h2>What we collect, and why</h2>
      <p>
        Only what you give us through the brief form at <Link href="/start">/start</Link>: your
        name, company, WhatsApp number, optional email, country, what you told us about your
        project, any reference links, and how you heard about us.
      </p>
      <p>
        We collect it for one purpose — to reply to your enquiry and discuss the project. We do not
        sell it, we do not use it to build advertising profiles, and we do not send marketing to it.
      </p>
      <p>
        We also record the time you gave consent, because the law requires us to be able to show it.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Plausible, which is privacy-preserving by design: it sets no cookies, collects no
        personal data, and does not track you across sites. That is why this site has no cookie
        banner — there is nothing to ask you about.
      </p>

      <h2>WhatsApp</h2>
      <p>
        Our only contact channel is WhatsApp. When you message us, that conversation is handled by
        WhatsApp under Meta&rsquo;s own terms and privacy policy, which we do not control. We keep
        our copy of the conversation for as long as the enquiry is live, and for two years
        afterwards.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries that do not become projects: two years from your last message, then deleted.
        Client project records: seven years, because tax and contract law require it.
      </p>

      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what we hold about you</li>
        <li>correct anything that is wrong</li>
        <li>delete it</li>
        <li>withdraw your consent, at any time, without giving a reason</li>
      </ul>
      <p>
        Email <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a> and we will action it
        within thirty days. That address exists for this purpose and for the grievance contact
        below; it is not a sales channel.
      </p>

      <h2>Grievance contact</h2>
      <p>
        {site.founder}, {site.founderRole} — <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a>.
        If we have not resolved your complaint, you may escalate to the Data Protection Board of
        India.
      </p>

      <h2>If something goes wrong</h2>
      <p>
        If personal data we hold is exposed, we will notify the Data Protection Board and every
        affected person without undue delay, describe what happened and what we are doing about it,
        and tell you what you should do.
      </p>

      <h2>If you are in the EU or UK</h2>
      <p>
        Our lawful basis is legitimate interest for replying to a business enquiry you initiated,
        and consent for keeping your details afterwards. You have the rights above plus the right to
        object and to lodge a complaint with your local supervisory authority.
      </p>

      <h2>Files you upload</h2>
      <p>
        Decks and reference files attached to a brief are stored in object storage, not in our
        database, behind signed links that expire. They are deleted on the same schedule as the
        enquiry they belong to.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this, the date at the top changes with it. Material changes are flagged in your
        next conversation with us rather than published quietly.
      </p>
    </div>
  );
}
