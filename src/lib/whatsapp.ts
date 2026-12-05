/**
 * §10 — WhatsApp is the main channel the site surfaces. Since 5 Dec 2026
 * the founder also takes briefs by email (`site.email`, links built in
 * `src/lib/email.ts`), offered beside the WhatsApp CTA, never instead of it.
 * Still no contact form that emails us, no Calendly, no chat widget, no
 * phone-dial links.
 *
 * The number lives here once and nowhere else. Every CTA on the site builds
 * its link through `waLink()` so the prefill always carries the surface it
 * came from, and so changing the number is a one-line change.
 */

/** International format, no `+`, no spaces — e.g. 919876543210. §21.1. */
const RAW = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

export const whatsappNumber = RAW;
export const whatsappConfigured = RAW.length >= 10;

/** Human-readable, selectable, for the blocked-network fallback below. */
export const whatsappDisplay = whatsappConfigured
  ? `+${RAW.slice(0, 2)} ${RAW.slice(2, 7)} ${RAW.slice(7)}`
  : "TODO: WHATSAPP_NUMBER";

export type WaSurface =
  | "hero"
  | "nav"
  | "footer"
  | "floating"
  | "offer"
  | "case-study"
  | "journal"
  | "start-confirmation";

/**
 * §10 — prefill with context, so we know where they came from before we
 * read a word. `subject` is the offer or case study name where there is one.
 */
export function waMessage(surface: WaSurface, subject?: string) {
  switch (surface) {
    case "hero":
      return "Hi AImaginist — I saw your site and I'd like to talk about a project.";
    case "offer":
      return `Hi AImaginist — I'm interested in ${subject ?? "your work"}.`;
    case "case-study":
      return `Hi AImaginist — I saw the ${subject ?? "work"} work. I have something similar in mind.`;
    case "journal":
      return `Hi AImaginist — I read ${subject ?? "your journal"} and I'd like to talk.`;
    case "start-confirmation":
      return `Hi AImaginist — I just sent a brief${subject ? ` for ${subject}` : ""}.`;
    case "nav":
    case "footer":
    case "floating":
    default:
      return "Hi AImaginist — I'd like to start a conversation.";
  }
}

/**
 * Returns the click-to-chat URL. When the number is not yet configured we
 * send people to /start rather than to a broken wa.me link — the brief is
 * clear that a silently failing contact path is the worst failure this site
 * can have, and a plausible-looking fake number would be worse still.
 */
export function waLink(surface: WaSurface, subject?: string) {
  if (!whatsappConfigured) return "/start";
  return `https://wa.me/${RAW}?text=${encodeURIComponent(waMessage(surface, subject))}`;
}

/** §10 — descriptive accessible name on every WhatsApp link. */
export function waAriaLabel(surface: WaSurface, subject?: string) {
  return whatsappConfigured
    ? `Message AImaginist Studio on WhatsApp${subject ? ` about ${subject}` : ""}`
    : `Send AImaginist Studio a brief${subject ? ` about ${subject}` : ""}`;
}
