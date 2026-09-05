import { defineConfig, defineCollection, s } from "velite";

/**
 * Content model — §17 of the brief, enforced in Zod so the structure the
 * discovery strategy depends on cannot quietly drift.
 *
 * Velite rather than Contentlayer: §16 rules Contentlayer out as effectively
 * unmaintained since 2024, and names Velite as the closest typed replacement.
 */

const faq = s.object({
  question: s.string(),
  answer: s.string(),
});

const work = defineCollection({
  name: "CaseStudy",
  pattern: "work/**/*.mdx",
  schema: s
    .object({
      slug: s.path().transform((p) => p.split("/").slice(1).join("/")),
      title: s.string(),
      client: s.string(),
      year: s.string(),
      offers: s.array(s.string()),
      languages: s.array(s.string()),
      formats: s.array(s.string()),
      summary: s.string().max(240),
      /** The three-part case study spine: story → telling → proof. */
      theStory: s.string(),
      howWeToldIt: s.string(),
      pipeline: s.array(s.string()),
      deliverables: s.array(s.string()),
      heroImage: s.string(),
      /* §16 — a self-hosted poster, so a case study's LCP never depends on
         someone else's CDN. The iframe mounts only on click. */
      heroVideoId: s.string().optional(),
      heroVideoTitle: s.string().optional(),
      heroVideoPoster: s.string().optional(),
      /* Live URLs for work a visitor can go and look at themselves. */
      links: s
        .array(s.object({ label: s.string(), href: s.string(), note: s.string().optional() }))
        .default([]),
      gallery: s
        .array(s.object({ src: s.string(), alt: s.string(), caption: s.string().optional() }))
        .default([]),
      /** §7 — only ever populated with figures the founder has confirmed. */
      metrics: s
        .array(s.object({ label: s.string(), value: s.string(), note: s.string().optional() }))
        .default([]),
      dataNotes: s.string().optional(),
      logos: s.array(s.string()).default([]),
      /** §17 — mandatory. Drives the visible "Concept Cut" label. */
      isConceptWork: s.boolean(),
      faqs: s.array(faq).default([]),
      featured: s.boolean().default(false),
      order: s.number().default(99),
      whatsappSubject: s.string(),
      body: s.mdx(),
    })
    .transform((d) => ({ ...d, url: `/work/${d.slug}` })),
});

const offers = defineCollection({
  name: "Offer",
  pattern: "offers/**/*.mdx",
  schema: s
    .object({
      slug: s.path().transform((p) => p.split("/").slice(1).join("/")),
      name: s.string(),
      shortDesc: s.string().max(200),
      longDesc: s.string(),
      /** §4 — every offer is framed as a way of telling a story. */
      storyFraming: s.string(),
      capabilities: s.array(s.string()),
      deliverables: s.array(s.string()),
      typicalTimeline: s.string(),
      engagementModels: s.array(s.string()),
      objections: s.array(s.string()),
      faqs: s.array(faq).default([]),
      relatedWork: s.array(s.string()).default([]),
      proof: s.string(),
      order: s.number().default(99),
      body: s.mdx(),
    })
    .transform((d) => ({ ...d, url: `/services/${d.slug}` })),
});

const journal = defineCollection({
  name: "JournalPost",
  pattern: "journal/**/*.mdx",
  schema: s
    .object({
      slug: s.path().transform((p) => p.split("/").slice(1).join("/")),
      /** §15.6 — the H1 is the question a human would actually type. */
      question: s.string(),
      /** §15.6 — the extractable opening. This is what an assistant lifts. */
      directAnswer: s.string().min(80).max(600),
      author: s.string(),
      publishedAt: s.isodate(),
      updatedAt: s.isodate(),
      language: s.enum(["en", "ml"]).default("en"),
      translationOf: s.string().optional(),
      image: s.string().optional(),
      imageAlt: s.string().optional(),
      faqs: s.array(faq).default([]),
      relatedWork: s.array(s.string()).default([]),
      relatedOffers: s.array(s.string()).default([]),
      order: s.number().default(99),
      body: s.mdx(),
    })
    .transform((d) => ({ ...d, url: `/journal/${d.slug}` })),
});

export default defineConfig({
  root: "content",
  output: { data: ".velite", clean: true },
  collections: { work, offers, journal },
});
