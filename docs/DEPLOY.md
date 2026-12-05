# Deploy

**Live at https://aimaginist.in** — GitHub Pages, built from
`aimaginist/aimaginist.github.io` by `.github/workflows/deploy.yml` on every
push to `main`. The www host `www.aimaginist.in` 301s to the apex.

The previous single-page site is at the `old-site-final` tag:

```bash
git checkout old-site-final
```

---

## How a deploy happens

Push to `main`. The workflow runs `npm ci`, generates content with Velite,
type-checks, lints, then runs `npm run build:static` and publishes `out/`.
It fails the build if `CNAME` or `.nojekyll` go missing, because losing either
silently takes the site off the custom domain.

Nothing else is needed. There is no manual step.

## What GitHub Pages costs us

Pages serves static files and runs no server, so `scripts/build-static.mjs`
parks three routes for the duration of the build and restores them afterwards.
**Nothing is deleted** — the same source still deploys in full to a Node host.

| Parked on Pages        | Consequence                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `/start` server action | The brief form cannot submit. `/start` becomes a real page that sends people to WhatsApp or email, which is where briefs are handled anyway. |
| `/api/upload`          | No file uploads.                                                                                                                             |
| `/admin/briefs`        | No admin view — there are no submissions to read without the form.                                                                           |

Two more things degrade rather than disappear:

- **Redirects.** A static host cannot issue a 301. The old-URL map in
  `next.config.ts` is re-created in `out/` as meta-refresh stubs with a
  `rel=canonical`. Search engines follow these, but they are weaker than a
  301 and §15.3 prefers a real single hop. Keep both lists in sync — the
  config and `REDIRECTS` in the build script.
- **Image optimisation.** No optimiser on Pages, so `images.unoptimized` is
  on and everything in `public/media` ships as authored. That is why the
  media is already sized and compressed at source rather than relying on
  `next/image` to fix it at request time.

`/work` filtering also moved from the server to `WorkFilter`, which narrows
the list after mount. With JavaScript off nothing is hidden and the whole
portfolio shows — the right direction for that failure.

## Turning the brief form back on

Point any Node host (Vercel is what §16 specifies) at this repo and let it run
`npm run build`. Everything parked above comes back with no code changes.
Then set the runtime variables from `.env.example`: `DATABASE_URL`,
`ADMIN_TOKEN`, the `S3_*` set, the `UPSTASH_*` pair and the `WHATSAPP_*`
Cloud API values. Run `npm run db:push` once. Then move the DNS.

## Build-time variables

Public values only — `NEXT_PUBLIC_*` is compiled into the client bundle. Set
in **Settings → Secrets and variables → Actions → Variables**:

| Variable                       | Set to                      | Without it                                                      |
| ------------------------------ | --------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`  | `919385389220` (5 Dec 2026) | Every CTA falls back to `/start` and says the number is pending |
| `NEXT_PUBLIC_SITE_URL`         | `https://aimaginist.in`     | Canonicals, sitemap and schema point at the wrong origin        |
| `NEXT_PUBLIC_RESPONSE_HOURS`   | `9 AM–9 PM IST, every day`  | The helper line omits hours                                     |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | `aimaginist.in`             | No analytics script is loaded at all                            |

## Verify bot access — the common silent failure

Pages does not have Vercel's bot mitigation, so `robots.txt` is served as
written. Still worth confirming after any host change:

- Open `/robots.txt` and check GPTBot, ClaudeBot, OAI-SearchBot,
  Claude-SearchBot and PerplexityBot are allowed.
- A week after launch, confirm from logs that they are actually arriving.
  GitHub Pages gives no server logs, which is a real limitation of this host —
  Search Console and Bing Webmaster Tools are the only visibility you get.

## JavaScript-disabled audit

Required by §19, page by page. DevTools → Settings → Debugger → _Disable
JavaScript_, then load `/`, `/work`, `/work/kuttappan`, `/services`,
`/services/brand-films`, `/studio`, `/journal`, a journal post, and `/legal/*`.

Every headline, proof point, FAQ answer and case study body must be present.
The hero resolves to its static composition; the grade rail, the shuttle and
the work filter stop working, which is fine — they are enhancements.

## Lighthouse

Target ≥ 90 mobile on all four, **measured with the hero animation in place**.
Record the conditions so the number is reproducible:

```
Device:  Lighthouse "Mobile" preset
Network: Slow 4G throttling
URL:     https://aimaginist.in/ (live, not local)
Runs:    3, median reported
```

LCP is the hero poster. If it regresses, check `hero-poster.jpg` still has
`priority` and the video still has `preload="none"`.

## After launch

- Search Console and Bing Webmaster Tools connected, sitemap submitted.
- Plausible showing referrers (§15.8) — segment `chatgpt.com`,
  `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`.
- Run the twenty prompt-panel questions in `SEO.md` and record the baseline.
