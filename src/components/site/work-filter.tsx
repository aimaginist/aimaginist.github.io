"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * §7 wants /work filterable and deep-linkable; §19 wants it to render in full
 * with JavaScript disabled. On a static host there is no server to filter on,
 * so the page renders every case study and this narrows it from the query
 * string after mount.
 *
 * With JavaScript off nothing is ever hidden and the visitor sees the whole
 * portfolio — which is the right direction for that failure, and better for a
 * retrieval agent than an empty grid.
 */
export function WorkFilter() {
  const params = useSearchParams();
  const offer = params.get("offer") ?? "";
  const format = params.get("format") ?? "";

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-work-item]");
    let visible = 0;

    items.forEach((el) => {
      const offers = (el.dataset.offers ?? "").split("|").filter(Boolean);
      const formats = (el.dataset.formats ?? "").split("|").filter(Boolean);
      const match = (!offer || offers.includes(offer)) && (!format || formats.includes(format));
      el.hidden = !match;
      if (match) visible += 1;
    });

    const empty = document.querySelector<HTMLElement>("[data-work-empty]");
    if (empty) empty.hidden = visible > 0;

    /* The chips are plain links, so mark the live one for assistive tech. */
    document.querySelectorAll<HTMLElement>("[data-chip]").forEach((el) => {
      const isActive =
        (el.dataset.chip === "offer:" + offer && offer) ||
        (el.dataset.chip === "format:" + format && format) ||
        (el.dataset.chip === "offer:" && !offer) ||
        (el.dataset.chip === "format:" && !format);
      el.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }, [offer, format]);

  return null;
}
