# AImaginist Studio — working notes

The source of truth is `AIMAGINIST_SITE_BRIEF_v3_FINAL.md`. Read §1, §2, §6, §10,
§11 and §15 before changing anything. This file is the short version, kept so
later sessions do not have to re-derive the decisions.

---

## The idea (§1)

**The story is the constant. The medium is the variable.**

Every age has a new tool for telling. AI is this one. Most people use it to make
_content_; this studio exists to use it to tell _stories_. Everything on the site
descends from that.

**Structural rule for the whole site: claim, then proof, immediately. Never a
claim on its own.** Kuttappan is the proof — a locked character canon, a
head-unit scale, six named grades, forty-plus published episodes.

## The position (§2)

Series-grade discipline on an AI-native pipeline. Unlike a production house, we
hold a look across a season without a season's budget. Unlike a freelancer or a
content shop, the character still looks like the character in episode eleven.

The stated trade-off is load-bearing and must not be softened: **we are not the
cheapest per asset, and we do not take work that arrives fully specced as a shot
list.**

## The wedge (§3)

Brands, agencies and IP owners anywhere in India and worldwide (founder,
5 Dec 2026), with Tamil, Malayalam and English work as the strength, plus brands
targeting the Gulf diaspora. Serve national brands and white-label agency work;
do not contort the site for OTT or government.

No location claim (founder, 5 Dec 2026): never call the studio Kerala-based or
Tamil Nadu-based. `site.base` is "India"; the copy says "working across India
and worldwide".

---

## Design direction — 02 · The Cutting Room

Chosen from five prototypes (`design/concepts.html`). The register is a light
paper ground with full-bleed dark plates, huge quiet display type and mono
micro-labels — plus the thing that makes it ours: **the grade rail**, our six
named grades applied to a live plate.

### Tokens

All in `src/app/globals.css` under `@theme`. Do not introduce a colour that is
not there.

- Ground `--color-paper` `#FBFAF7`, recessed `--color-paper-2` `#F3F1EB`
- Plate `--color-plate` `#0C0B09` — the dark ground under footage
- Ink `#151310` / `#57524A` / `#8A837A`, never pure black
- Accent `--color-naadan` `#C9862B` — one of our own grades, used sparingly
- The six grades live in `src/lib/grades.ts` and are the palette architecture
- WhatsApp green `#25D366` is Meta's mark, **never** our accent, never redrawn

**One committed light world.** No dark-mode toggle. `color-scheme: light` is set
deliberately — the whole argument is a cutting room where the plate is dark and
everything around it is quiet paper. Revisit only with a reason.

### Type

- Display **Funnel Display** 300 for headlines, tracking −0.035em, leading ~1.0
- Body **Funnel Sans**
- Mono **JetBrains Mono** — every label, at 9.5px / 0.19em, uppercase (`.label-mono`)
- **Anek Malayalam** for Malayalam
- Self-hosted at build by `next/font/google`, `display: swap`

### Motion

GSAP + ScrollTrigger + Lenis, registered once in `src/lib/gsap.ts`. Lenis is
wired into ScrollTrigger through the GSAP ticker in `SmoothScroll` — do not
duplicate that wiring anywhere else, and do not add a second animation library.

`Reveal` animates **from** a hidden state so content is present and visible in
the served HTML. Never invert that.

### Signature elements

Frame furniture (`.frame-marks`), the plate scrim (`.plate-scrim`), the grade
rail, the shuttle strip, mono micro-labels. Reuse them; do not invent a second
visual language per page.

---

## Hard rules

### WhatsApp first, email second (§10, changed by the founder 5 Dec 2026)

WhatsApp stays the main CTA. Briefs are also taken by email at
`hello@aimaginist.in` (`site.email`). Email appears as `EmailCta` or a plain
mailto beside the WhatsApp CTA (footer, `/start`, the home close), always with
the address printed as selectable text, and never replaces the WhatsApp button.
Every mailto is built by `emailHref()` in `src/lib/email.ts`.

Still no contact form that emails, no Calendly, no chat widget, no phone-dial
link, no `/contact` page. The number lives in **one place**:
`src/lib/whatsapp.ts`, from `NEXT_PUBLIC_WHATSAPP_NUMBER` (`919385389220`
since 5 Dec 2026). Every CTA goes through `waLink(surface, subject)` so the
prefill carries its source. Reply hours: `NEXT_PUBLIC_RESPONSE_HOURS` =
`9 AM–9 PM IST, every day`.

Instagram (founder, 5 Dec 2026): `@noolfilms` (films, micro-drama-style reels,
motion graphics), `@aruntamilpattu` (Tamil Pattu music videos) and
`@kuttappan.official`, all three in `site.socials` and the footer.

### Discovery (§15)

- Everything that argues our case is server-rendered text. Content that appears
  only after hydration does not exist to a retrieval agent.
- `robots.ts` explicitly allows the training crawlers **and** the live retrieval
  agents. Check the CDN too — Vercel bot mitigation can override it silently.
- Redirects are single-hop, never chained.
- Structured data per page type via `src/lib/schema.ts`.
- Journal posts show visible published and updated dates in the text.
- The §2 entity paragraph (`site.entityDescription`) is used **verbatim**
  everywhere. Never paraphrase it per surface.

### Journal structure (§15.6) — enforced in `velite.config.ts`

`question` is the H1 and is the question a human would type. `directAnswer` is
80–600 characters and is the first thing on the page — no throat-clearing, no
"in today's rapidly evolving landscape". Then question-shaped H2s, then an FAQ
block with `FAQPage` schema.

### Named clients (§7)

The credibility gap is closed. **Colachel FC**, **Travel Connection India** and
**PinPoint Migration Services** are real, delivered, and linkable. They live in
`src/lib/clients.ts` and render through `ClientStrip` as text, not logos — we do
not hold their brand assets, and §12 wants text to be text.

Only add a client here once the work is delivered and public. Nothing
aspirational, nothing "in discussion".

### Four offers, not three (§4)

The brief compresses to three offers on purpose — eight reads as "we'll do
anything". The founder added **Digital experiences** on 31 Aug 2026 because
website work is a live revenue line with three named clients behind it. Four is
the ceiling; do not add a fifth without going back to §4 first.

### No prices on the site (founder's call, 31 Aug 2026)

Nothing on this site shows a figure — no bands, no "from" rows, no `Offer`
block in the `Service` schema. Scope and numbers are settled in the WhatsApp
conversation. This overrides §5, which argues the opposite; the reasoning is in
`TODO.md` under known deviations.

The cost-shaped FAQ questions stay, because they are query-map targets (§15.7).
Answer them with _how_ we price and where the number comes from, never with a
number.

### Never invent (§15.9)

No view counts, awards, client names, testimonials or metrics that the founder
has not confirmed. Missing → a visible placeholder plus a line in `TODO.md`.
`PendingFigures` exists for exactly this. Subscriber count is never published.

### Voice (§14)

Plain, confident, specific. Sentence case. Active voice. Buttons name the
outcome. Errors explain what happened and how to fix it. The word
"storytelling" should be rare — lean on proof, not on the claim.

Twelve load-bearing strings are the founder's to write or approve: the tagline,
the hero subtext, the three offer names and one-liners, the three case study
opening lines, and the two CTA labels.

---

## Stack

Next.js 16 App Router · TypeScript strict · Tailwind v4 (`@theme`, no config
file) · Velite for MDX (**not** Contentlayer — unmaintained) · Drizzle +
Postgres · R2/S3 for uploads · Plausible · Upstash rate limiting · Vercel.

Content lives in `content/` and is imported from `#content`.

`npm run dev` runs Velite first. Editing content while the server is up needs
`npm run content:watch` in a second terminal.

## Layout of the repo

```
content/{work,offers,journal}/*.mdx   real copy, no lorem anywhere
src/lib/                              site facts, whatsapp, grades, schema, objections
src/components/site/                  nav, footer, pieces, reveal, smooth-scroll
src/components/hero/                  the hero (§11)
src/app/                              routes
docs/                                 DEPLOY, WHATSAPP, SEO, PHASE2
design/concepts.html                  the five prototypes, for reference
```

## Do not build

Auth, dashboards, a client portal, or file management. §13 is explicit: if you
are building those in this pass, you have drifted. The v1 win is a hero that
hooks, a site that proves, one WhatsApp tap, and one excellent form.
