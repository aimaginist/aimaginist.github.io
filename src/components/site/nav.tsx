"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppCta } from "@/components/site/whatsapp-cta";
import { Menu, X } from "lucide-react";

/**
 * The nav sits over the plate on pages that open with one, and on paper
 * everywhere else.
 *
 * Which of the two it is comes from CSS, not from JavaScript: `body:has(
 * [data-plate-hero])` in globals.css inverts it. That means it is correct on
 * the very first paint, correct with JavaScript disabled, and never flashes
 * dark-on-dark while an observer catches up. JS only adds `data-scrolled`,
 * which is a progressive enhancement.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const plate = document.querySelector("[data-plate-hero]");
      const past = plate
        ? plate.getBoundingClientRect().bottom <= 88
        : window.scrollY > 24;
      setScrolled(past);
    };
    /* Called from a frame callback rather than the effect body so a reload at
       mid-scroll still resolves, without a synchronous set during mount. */
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      data-site-nav
      data-scrolled={scrolled ? "" : undefined}
      data-menu-open={open ? "" : undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-out-quart)]",
        scrolled ? "border-b border-rule bg-paper/88 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em]"
          aria-label={`${site.name} — home`}
        >
          AImaginist
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-[clamp(1rem,2.2vw,2rem)]">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "label-mono transition-opacity duration-200",
                      active ? "opacity-100" : "opacity-70 hover:opacity-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppCta
            surface="nav"
            label="WhatsApp"
            size="sm"
            variant="inherit"
            showMark={false}
            className="hidden sm:inline-flex"
          />
          <button
            type="button"
            className="-mr-2 p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-rule bg-paper text-ink md:hidden">
        <ul className="shell flex flex-col py-2">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-rule last:border-0">
              <Link href={item.href} onClick={closeMenu} className="label-mono block py-4">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-4 pb-2">
            <WhatsAppCta surface="nav" size="sm" className="w-full" />
          </li>
        </ul>
      </div>
    </header>
  );
}
