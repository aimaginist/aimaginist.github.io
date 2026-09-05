export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { work, offers, journal } from "#content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const statics: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/studio`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/legal/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/legal/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  return [
    ...statics,
    ...work.map((w) => ({
      url: `${site.url}${w.url}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...offers.map((o) => ({
      url: `${site.url}${o.url}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    /* §15.3 — freshness is a real retrieval signal, so journal entries carry
       their own dateModified rather than the build date. */
    ...journal.map((p) => ({
      url: `${site.url}${p.url}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
