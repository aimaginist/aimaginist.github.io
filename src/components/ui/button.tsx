import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Buttons name the outcome (§14): "Message us on WhatsApp", "See the work",
 * "Send a brief". Pill geometry and mono labels come from the direction —
 * this is a cutting room, so every control reads like a deck control.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-mono uppercase tracking-[0.15em] transition-[transform,background-color,color,border-color] duration-300 ease-[var(--ease-out-quart)] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap",
  {
    variants: {
      variant: {
        /* WhatsApp green is Meta's mark, never our accent. Not redrawn, not recoloured. */
        whatsapp: "bg-whatsapp text-[#07260f] font-semibold hover:brightness-105",
        solid: "bg-ink text-paper hover:bg-naadan-ink",
        /* The same weight as `solid`, for use on a dark plate. */
        solidInv: "bg-paper text-ink hover:bg-taupe",
        outline: "border border-rule-2 text-ink hover:bg-ink hover:text-paper",
        onPlate: "border border-[rgb(251_250_247/0.45)] text-ink-inv hover:bg-paper hover:text-ink",
        /* Takes its colour from whatever it sits in — used by the nav, which
           is inverted over a plate and dark on paper, decided in CSS. */
        inherit: "border border-current text-current opacity-90 hover:opacity-100",
        ghost: "text-ink hover:bg-paper-2",
      },
      size: {
        sm: "h-9 px-4 text-[0.594rem]",
        md: "h-12 px-6 text-[0.625rem]",
        lg: "h-14 px-7 text-[0.6875rem]",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
