import Link from "next/link";
import { site } from "@/lib/site";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * §9 — the brief form is given real weight here, not treated as a lesser
 * path: for agency, OTT and larger buyers it is the preferred one.
 */
export function SiteFooter() {
  return (
    <footer className="relative border-t border-rule bg-paper-2">
      <div className="shell grid gap-14 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="label-mono text-ink-3">Start a conversation</p>
          <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.02] font-light tracking-[-0.03em]">
            Tell us what you are trying to say.
          </h2>
          <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-2">
            One tap gets you a person, not a ticket. If you would rather write it down first, the
            brief asks about the story rather than the spec — it is the better path for agencies
            and anything with a procurement process behind it.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <WhatsAppCta surface="footer" size="lg" />
            <Link href="/start" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              Send a brief
            </Link>
          </div>
          <WhatsAppHelper className="mt-4" />
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <nav aria-label="Site">
            <p className="label-mono text-ink-3">Site</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-2">
              <li><Link href="/work" className="hover:text-ink">Work</Link></li>
              <li><Link href="/services" className="hover:text-ink">Services</Link></li>
              <li><Link href="/studio" className="hover:text-ink">Studio</Link></li>
              <li><Link href="/journal" className="hover:text-ink">Journal</Link></li>
              <li><Link href="/start" className="hover:text-ink">Send a brief</Link></li>
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <p className="label-mono text-ink-3">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-2">
              <li>
                <a href={site.socials.youtube} className="hover:text-ink" rel="me noopener" target="_blank">
                  YouTube — studio
                </a>
              </li>
              <li>
                <a href={site.socials.youtubeIp} className="hover:text-ink" rel="me noopener" target="_blank">
                  YouTube — Kuttappan
                </a>
              </li>
              <li>
                <a href={site.socials.instagram} className="hover:text-ink" rel="me noopener" target="_blank">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.socials.linkedin} className="hover:text-ink" rel="me noopener" target="_blank">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.socials.ipSite} className="hover:text-ink" rel="noopener" target="_blank">
                  kuttappan.in
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="label-mono text-ink-3">Studio</p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-ink-2">
              <p>{site.base}</p>
              <p>Working globally</p>
              <p>{site.languages.join(" · ")}</p>
            </address>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-2">
              <li><Link href="/legal/privacy" className="hover:text-ink">Privacy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-ink">Terms</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* §15.4 — the entity relationship, stated in text on both sites, is how
          an assistant learns the studio and the IP are the same house. */}
      <div className="shell border-t border-rule py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="max-w-[62ch] text-[0.8125rem] leading-relaxed text-ink-3">
            {site.ipRelationship} The studio site carries the making-of; {" "}
            <a href={site.socials.ipSite} className="underline underline-offset-2 hover:text-ink-2" rel="noopener" target="_blank">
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
