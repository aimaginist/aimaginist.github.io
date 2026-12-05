# AImaginist Studio

**Live at [aimaginist.in](https://aimaginist.in)** — deployed to GitHub Pages on every push to `main`.

The studio site. Next.js 16 (App Router), TypeScript strict, Tailwind v4, Velite
for content, Drizzle + Postgres for briefs.

```bash
npm install
cp .env.example .env.local     # fill in what you have; nothing is required to run
npm run dev
```

Content is compiled by Velite before `dev` and `build`. To edit MDX while the
server is running, run `npm run content:watch` in a second terminal.

## Scripts

|                                                  |                                                                |
| ------------------------------------------------ | -------------------------------------------------------------- |
| `npm run dev`                                    | Velite, then Next dev                                          |
| `npm run build`                                  | Velite (clean), then production build                          |
| `npm run build:static`                           | Static export to `out/` for GitHub Pages                       |
| `npm run typecheck`                              | `tsc --noEmit`                                                 |
| `npm run lint`                                   | ESLint                                                         |
| `npm run format`                                 | Prettier                                                       |
| `npm run content:watch`                          | Velite in watch mode                                           |
| `npm run db:generate` / `db:push`                | Drizzle migrations                                             |
| `npm run test:e2e`                               | Playwright smoke tests                                         |
| `node scripts/capture-sites.mjs`                 | Re-capture client-site screenshots for the websites case study |
| `node scripts/shot.mjs <url> <out.jpg> [height]` | Screenshot a page for a visual check                           |

## Where things are

```
AIMAGINIST_SITE_BRIEF_v3_FINAL.md   the source of truth — read §1, §2, §6, §10, §11, §15
CLAUDE.md                           the short version, for later sessions
TODO.md                             everything the site is waiting on
docs/DEPLOY.md                      hosting, DNS, bot access, Lighthouse, JS-off audit
docs/WHATSAPP.md                    the only contact channel, and how briefs reach you
docs/SEO.md                         entity checklist, query map, the twenty prompt-panel questions
docs/PHASE2.md                      the client portal — designed for, not built
content/                            case studies, offers, journal posts (MDX)
design/concepts.html                the five hero prototypes; 02 was chosen
clips/                              source footage
scripts/                            screenshot helpers for case study imagery
```

## Two rules that are easy to break

**WhatsApp first, email second.** WhatsApp is the main CTA; since 5 Dec 2026
briefs are also taken by email at `hello@aimaginist.in` (`site.email`, links
built by `src/lib/email.ts`). Still no contact form that emails, no scheduler,
no chat widget. The number lives in `src/lib/whatsapp.ts` and nowhere else.

**Never publish a figure the founder has not confirmed.** Missing numbers render
as a visible pending state and get a line in `TODO.md`. There is a
`PendingFigures` component for exactly this.

Everything else is in `CLAUDE.md`.
