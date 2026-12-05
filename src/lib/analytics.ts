/**
 * §16 — Plausible. It captures the metric that actually matters (WhatsApp
 * click by source surface), is light enough not to fight the Lighthouse
 * target, and needs no cookie banner or consent-management build under GDPR
 * and DPDP. GA4 only if the founder needs ad-platform integration.
 *
 * §23 — the six numbers we instrument, and nothing else.
 */

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string | number> }) => void;
  }
}

export type TrackedEvent =
  | "whatsapp_click"
  | "email_click"
  | "brief_started"
  | "brief_step"
  | "brief_submitted"
  | "brief_failed"
  | "grade_changed"
  | "reel_played"
  | "reel_chapter";

export function track(event: TrackedEvent, props?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    /* analytics must never break a CTA */
  }
}

export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
