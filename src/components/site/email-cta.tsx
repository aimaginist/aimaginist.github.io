"use client";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { emailHref } from "@/lib/email";
import { track } from "@/lib/analytics";

type Props = {
  /** Where the click came from, for the email_click event. */
  surface: string;
  subject?: string;
  label?: string;
  variant?: "outline" | "onPlate" | "solid" | "solidInv" | "inherit" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * The written route, beside the WhatsApp CTA (founder, 5 Dec 2026).
 * A real mailto link, never a form that emails.
 */
export function EmailCta({
  surface,
  subject,
  label = "Email a brief",
  variant = "outline",
  size = "lg",
  className,
}: Props) {
  return (
    <a
      href={emailHref(subject)}
      onClick={() => track("email_click", { surface })}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {label}
    </a>
  );
}
