import Link from "next/link";
import { site } from "@/lib/site";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { EmailCta } from "@/components/site/email-cta";

/**
 * §9 — the written route is given real weight here, not treated as a lesser
 * path: for agency, OTT and larger buyers it is the preferred one. Since
 * 5 Dec 2026 that route is email, beside the WhatsApp CTA.
 */
export function SiteFooter() {
  return (
    <footer className="border-rule bg-paper-2 relative border-t">
      <div className="shell grid gap-14 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="label-mono text-ink-3">Start a conversation</p>
          <h2 className="font-display mt-5 max-w-[16ch] text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.02] font-light tracking-[-0.03em]">
            Tell us what you are trying to say.
          </h2>
          <p className="text-ink-2 mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed">
            One tap gets you a person, not a ticket. If you would rather write it down first, email
            the brief — tell us the story rather than the spec. It is the better path for agencies
            and anything with a procurement process behind it.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <WhatsAppCta surface="footer" size="lg" />
            <EmailCta surface="footer" />
          </div>
          <WhatsAppHelper className="mt-4" />
          <p className="label-mono text-ink-3 mt-2">
            Email ·{" "}
            <span className="tracking-[0.06em] normal-case select-all" translate="no">
              {site.email}
            </span>
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <nav aria-label="Site">
            <p className="label-mono text-ink-3">Site</p>
            <ul className="text-ink-2 mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/work" className="hover:text-ink">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-ink">
                  Studio
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-ink">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/start" className="hover:text-ink">
                  Send a brief
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <p className="label-mono text-ink-3">Elsewhere</p>
            <ul className="text-ink-2 mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.socials.youtube}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  YouTube — studio
                </a>
              </li>
              <li>
                <a
                  href={site.socials.youtubeIp}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  YouTube — Kuttappan
                </a>
              </li>
              <li>
                <a
                  href={site.socials.instagramFilms}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  Instagram — Nool Films
                </a>
              </li>
              <li>
                <a
                  href={site.socials.instagramMusic}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  Instagram — Tamil Pattu
                </a>
              </li>
              <li>
                <a
                  href={site.socials.instagramIp}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  Instagram — Kuttappan
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin}
                  className="hover:text-ink"
                  rel="me noopener"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.socials.ipSite}
                  className="hover:text-ink"
                  rel="noopener"
                  target="_blank"
                >
                  kuttappan.in
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="label-mono text-ink-3">Studio</p>
            <address className="text-ink-2 mt-4 space-y-2.5 text-sm not-italic">
              <p>Working across India and worldwide</p>
              <p>{site.languages.join(" · ")}</p>
            </address>
            <ul className="text-ink-2 mt-5 space-y-2.5 text-sm">
              <li>
                <Link href="/legal/privacy" className="hover:text-ink">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-ink">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* §15.4 — the entity relationship, stated in text on both sites, is how
          an assistant learns the studio and the IP are the same house. */}
      <div className="shell border-rule border-t py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-ink-3 max-w-[62ch] text-[0.8125rem] leading-relaxed">
            {site.ipRelationship} The studio site carries the making-of;{" "}
            <a
              href={site.socials.ipSite}
              className="hover:text-ink-2 underline underline-offset-2"
              rel="noopener"
              target="_blank"
            >
              kuttappan.in
            </a>{" "}
            is the character&rsquo;s own home.
          </p>
          <p className="label-mono text-ink-3">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
