export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * §15.3 — robots.txt must explicitly allow AI crawlers. Many starter templates
 * and CDN bot-protection defaults ship blocking them, and that is the single
 * most common invisible cause of zero AI visibility.
 *
 * Both sets are allowed on purpose: the training crawlers so we end up in the
 * models, and the live retrieval agents so we end up in the answers.
 *
 * Verify at the CDN and hosting layer too — Vercel's bot-mitigation settings
 * can silently override the intent expressed here. See docs/SEO.md.
 */

const TRAINING = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "meta-externalagent",
  "CCBot",
  "Applebot-Extended",
];

const RETRIEVAL = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

const disallow = ["/admin/", "/start", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...TRAINING.map((userAgent) => ({ userAgent, allow: "/", disallow })),
      ...RETRIEVAL.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
