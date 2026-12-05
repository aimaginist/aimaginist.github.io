import { site } from "@/lib/site";

/**
 * Founder, 5 Dec 2026: briefs come by WhatsApp or by email. Email is the
 * written route, offered beside the WhatsApp CTA and never instead of it.
 *
 * Every mailto on the site is built here, so the address lives in one place
 * (`site.email`). Wherever a mailto button appears, the address is also
 * printed as selectable text: on a desktop with no mail app set up, a mailto
 * link does nothing, and the visitor still needs a way to copy it.
 */
export function emailHref(subject = "A project for AImaginist Studio") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
