import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppCta } from "@/components/site/whatsapp-cta";
import { cn } from "@/lib/utils";

export const metadata = { title: "Not found" };

/** §14 — empty states invite an action rather than apologising. */
export default function NotFound() {
  return (
    <div className="shell flex min-h-[70svh] max-w-[46rem] flex-col justify-center py-[9rem]">
      <p className="label-mono text-ink-3">404</p>
      <h1 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.04] font-light tracking-[-0.03em]">
        Nothing at this address.
      </h1>
      <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-2">
        Either the link is wrong or we moved something. The work is the best place to start.
      </p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link href="/work" className={cn(buttonVariants({ variant: "solid", size: "lg" }))}>
          See the work
        </Link>
        <WhatsAppCta surface="footer" variant="outline" size="lg" showMark={false} />
      </div>
    </div>
  );
}
