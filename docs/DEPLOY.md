# Deploy

Vercel. The domain `aimaginist.studio` already exists — **do not change DNS from
here**; the cutover steps below are for whoever owns the registrar.

## 1. Provision

| Service | What for | Variables |
|---|---|---|
| Vercel | Hosting | — |
| Neon (or Supabase) Postgres | Brief storage — the source of truth | `DATABASE_URL` |
| Cloudflare R2 (or S3) | Brief attachments | `S3_*` |
| Upstash Redis | Rate limiting the submission endpoint | `UPSTASH_REDIS_REST_*` |
| Plausible | Analytics | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` |
| Meta Business | WhatsApp Cloud API notifications | `WHATSAPP_*` — see `WHATSAPP.md` |

Copy `.env.example` into Vercel's environment variables. Everything there is
listed with a comment explaining what breaks without it. No secret is ever in
the repo.

## 2. Database

```bash
npm run db:generate   # writes the migration from src/db/schema.ts
npm run db:push       # applies it
```

Enable automated backups on day one, and **write down the restore path**. The
briefs table is the sales pipeline; losing it loses the pipeline (§24).

## 3. Build settings

Nothing custom. `npm run build` runs Velite first via `prebuild`, then
`next build`. Node 20+.

## 4. DNS cutover

1. Confirm the old site's full URL inventory and put every one in the redirect
   list in `next.config.ts`. **Single hop each** — retrieval agents give up
   after very few hops (§15.3).
2. Deploy to a preview URL and walk the redirect list.
3. Point the apex and `www` at Vercel. Keep `www` → apex as one redirect.
4. Verify HTTPS, then submit the sitemap in Search Console and Bing Webmaster
   Tools.

## 5. Verify bot access — do this, it is the common silent failure

Vercel's bot-mitigation settings can override `robots.txt` intent without
saying so, and that is the single most common invisible cause of zero AI
visibility.

- Open `https://aimaginist.studio/robots.txt` and confirm GPTBot, ClaudeBot,
  OAI-SearchBot, Claude-SearchBot and PerplexityBot are allowed.
- In Vercel → Firewall, confirm no rule is challenging those user agents.
- A week after launch, check server logs and confirm they are actually
  arriving. If they are not, something upstream is blocking them.

## 6. JavaScript-disabled audit

Required by §19, page by page. In DevTools → Settings → Debugger → *Disable
JavaScript*, then load each of `/`, `/work`, `/work/kuttappan`, `/services`,
`/services/brand-films`, `/studio`, `/journal`, `/journal/[any]`, `/legal/*`.

Every headline, price, proof point, FAQ answer and case study body must be
present. The hero resolves to its static composition; the grade rail and the
shuttle stop working, which is fine — they are enhancements, not content.

## 7. Lighthouse

Target ≥ 90 mobile on all four categories, **measured with the hero animation
in place**, not disabled.

Record the run conditions so the number is reproducible:

```
Device: Moto G Power (or Lighthouse "Mobile" preset)
Network: Slow 4G throttling
Chrome: <version>
URL: https://aimaginist.studio/ (production, not preview)
Runs: 3, median reported
```

LCP is the hero poster image, never the video and never the animation. If LCP
regresses, check that `hero-poster.jpg` still has `priority` and that the video
still has `preload="none"`.

## 8. After launch

- Search Console and Bing Webmaster Tools connected.
- Plausible showing the referrer breakdown (§15.8) — segment `chatgpt.com`,
  `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`.
- Run the twenty prompt-panel questions in `SEO.md` and record the baseline.
- Confirm `/admin/briefs?token=…` loads and a test brief lands in the database.
