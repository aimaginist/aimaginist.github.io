"use client";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  waLink,
  waAriaLabel,
  whatsappConfigured,
  whatsappDisplay,
  type WaSurface,
} from "@/lib/whatsapp";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

/** The WhatsApp glyph, per Meta's brand guidelines. Not redrawn, not recoloured. */
function WhatsAppMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.49" />
    </svg>
  );
}

type Props = {
  surface: WaSurface;
  subject?: string;
  label?: string;
  variant?: "whatsapp" | "onPlate" | "outline" | "solid" | "solidInv" | "inherit";
  /** What to fall back to before the number is live. Plates want solidInv. */
  fallbackVariant?: "solid" | "solidInv";
  size?: "sm" | "md" | "lg";
  className?: string;
  showMark?: boolean;
};

export function WhatsAppCta({
  surface,
  subject,
  label = "Message us on WhatsApp",
  variant = "whatsapp",
  fallbackVariant = "solid",
  size = "md",
  className,
  showMark = true,
}: Props) {
  const href = waLink(surface, subject);
  /* Until the number is live this is a brief link, so it must not wear
     WhatsApp's mark or its green. Borrowing a channel's identity for a
     button that does not open that channel is the kind of small dishonesty
     §6 spends the whole site avoiding. */
  const resolved = whatsappConfigured
    ? variant
    : variant === "whatsapp"
      ? fallbackVariant
      : variant;
  return (
    <a
      href={href}
      /* §10 — real <a>, rel=noopener, descriptive accessible name. */
      {...(whatsappConfigured ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={waAriaLabel(surface, subject)}
      onClick={() => track("whatsapp_click", { surface, subject: subject ?? "" })}
      className={cn(buttonVariants({ variant: resolved, size }), className)}
    >
      {showMark && whatsappConfigured ? <WhatsAppMark className="size-4 shrink-0" /> : null}
      {whatsappConfigured ? label : "Send a brief"}
    </a>
  );
}

/**
 * §10 — the helper line. Response hours sit next to every CTA, and the number
 * is rendered as selectable plain text (not a tel: link) because a real slice
 * of agency and enterprise traffic sits behind networks that block wa.me.
 */
export function WhatsAppHelper({
  className,
  showNumber = true,
}: {
  className?: string;
  showNumber?: boolean;
}) {
  if (!whatsappConfigured) {
    return (
      <p className={cn("label-mono text-ink-3", className)}>
        WhatsApp number pending — briefs come through this site meanwhile
      </p>
    );
  }
  return (
    <p className={cn("label-mono text-ink-3 leading-relaxed", className)}>
      Opens WhatsApp Web or the desktop app
      {site.responseHours ? <> · {site.responseHours}</> : null}
      {showNumber ? (
        /* The separator hides with the number, so phones do not end on "·". */
        <span className="hidden sm:inline">
          {" "}
          ·{" "}
          <span className="tracking-[0.12em] select-all" translate="no">
            {whatsappDisplay}
          </span>
        </span>
      ) : null}
    </p>
  );
}
