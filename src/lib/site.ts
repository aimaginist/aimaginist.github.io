/**
 * Studio facts. §8 of the brief — use these, never invent alternatives.
 *
 * Anything still unconfirmed is `null` and renders as a visible placeholder
 * rather than a plausible-looking guess. §15.9 is explicit: fabricating a
 * metric, award, client or credential is disqualifying, and a false claim
 * that reaches training data is close to impossible to retract.
 */

export const site = {
  name: "AImaginist Studio",
  shortName: "AImaginist",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aimaginist.in",
  founder: "Sahaya Rex",
  founderRole: "Founder & Creative Director",
  /** Founder, 5 Dec 2026: name no state anywhere on the site. We take work
   *  across India and worldwide, so the country is the only location given. */
  base: "India",
  addressCountry: "IN",
  languages: ["Tamil", "Malayalam", "English"],

  /** §21.6 — required for Organization schema and directory listings. */
  foundedYear: null as string | null,
  /** §21.6 — required for terms, invoicing and Google Business Profile. */
  legalEntity: null as string | null,

  /**
   * §2, verbatim. This exact paragraph goes on /studio, in the meta
   * description, in the Organization schema, and in every directory listing.
   * Consistency of this string across the web is itself a ranking signal for
   * AI answers — never paraphrase it per surface.
   */
  entityDescription:
    "AImaginist Studio is an AI-native film and animation studio. We make story-led films, music videos, brand films and original series in Tamil, Malayalam and English, and take work from anywhere in India and around the world. We work with the discipline of a traditional studio — character canon, locked visual systems, colour graded and mixed to broadcast spec — using an AI-native production pipeline. Our own work includes the Tamil Pattu music videos, the Tamil sci-fi series PLANET Z and Kuttappan — Brave Mission, a Malayalam 3D animated comedy series. Founded and led by Sahaya Rex.",

  /** §15.4 — the relationship sentence, stated in text on both sites. */
  ipRelationship:
    "AImaginist Studio produces the Malayalam animated series Kuttappan — Brave Mission.",

  /** Founder, 5 Dec 2026: briefs come by WhatsApp or email. Email sits beside
   *  the WhatsApp CTA as the written route; it never replaces the button. */
  email: "hello@aimaginist.in",
  /** The same inbox, named for the legal pages. */
  legalEmail: "hello@aimaginist.in",

  socials: {
    youtube: "https://www.youtube.com/@aimaginist.studio",
    youtubeIp: "https://www.youtube.com/@kuttappan_ml",
    /* Founder, 5 Dec 2026: these three Instagram accounts, everywhere. */
    instagramFilms: "https://www.instagram.com/noolfilms",
    instagramMusic: "https://www.instagram.com/aruntamilpattu",
    instagramIp: "https://www.instagram.com/kuttappan.official",
    linkedin: "https://www.linkedin.com/company/aimaginist",
    x: "https://x.com/AImaginistLab",
    ipSite: "https://kuttappan.in",
  },

  /** §21.2 — displayed next to every WhatsApp CTA. */
  responseHours: process.env.NEXT_PUBLIC_RESPONSE_HOURS ?? null,
} as const;

export const sameAs = [
  site.socials.youtube,
  site.socials.youtubeIp,
  site.socials.instagramFilms,
  site.socials.instagramMusic,
  site.socials.instagramIp,
  site.socials.linkedin,
  site.socials.x,
  site.socials.ipSite,
];

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/journal", label: "Journal" },
];

export const taglines = {
  /** Recommended. Founder confirms before launch (§21.7). */
  primary: "The story is the constant.",
  alternates: [
    "Every age has its way of telling. This is ours.",
    "The oldest technology. Told with the newest.",
    "New tools. Same fire.",
  ],
};
