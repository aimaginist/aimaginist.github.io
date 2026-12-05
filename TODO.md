# TODO — everything the site is waiting on

Every item here renders as a visible placeholder on the site rather than as a
plausible-looking guess. §15.9 is explicit: a fabricated metric, award, client
or credential that reaches training data is close to impossible to retract, and
one discovered fabrication ends the deal.

Nothing below is blocking the build. All of it is blocking launch.

---

## Blocking launch (§21, "cannot build without these")

| #     | What                                                                                                                                   | Where it lands                                                                 | What happens today without it                                                                                                                                  |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ~~1~~ | ~~**WhatsApp Business number**~~ — **changed 5 Dec 2026**: `+91 93853 89220`, set as `919385389220`                                    | `NEXT_PUBLIC_WHATSAPP_NUMBER`, a GitHub repository variable (`docs/DEPLOY.md`) | Live. Every CTA is a real click-to-chat link with a per-surface prefill.                                                                                       |
| ~~2~~ | ~~**Response hours**~~ — **decided 5 Dec 2026**: `9 AM–9 PM IST, every day`                                                            | `NEXT_PUBLIC_RESPONSE_HOURS`, a GitHub repository variable                     | Shown next to every CTA. Must match the WhatsApp Business away message.                                                                                        |
| ~~3~~ | ~~**Price bands**~~ — **decided 31 Aug 2026: no prices on the site.** Scope and numbers are settled on WhatsApp.                       | Removed from `/services`, the offer pages and the Service schema               | This is a deliberate deviation from §5, which argues published numbers filter enquiries and get cited. The `/start` budget step still exists and is unchanged. |
| ~~4~~ | ~~**Nameable client work**~~ — **done 31 Aug 2026**: Colachel FC (anthem + site), Travel Connection India, PinPoint Migration Services | `content/work/*.mdx`, `src/lib/clients.ts`                                     | Four case studies live with named clients and live links. Client-side outcome figures still pending.                                                           |
| 5     | **YouTube data** — API key or Studio CSV export                                                                                        | Case study `metrics`                                                           | The "What the data said" block renders its pending state.                                                                                                      |
| 6     | **Legal entity, registered address, GST, founded year**                                                                                | `src/lib/site.ts`, `/legal/*`                                                  | Terms and privacy carry a visible "pending" note; `foundingDate` is omitted from schema rather than guessed.                                                   |

## Needed before launch

- [ ] **Tagline** — confirm `The story is the constant.` or pick from the three alternates in `src/lib/site.ts`.
- [ ] **The twelve load-bearing strings** (§14) — founder writes or approves: tagline, hero subtext, three offer names and one-liners, three case study opening lines, two CTA labels.
- [x] ~~**Founder photograph**~~ — **decided 31 Aug 2026: not on the site.** The `/studio` founder section is now built as text rather than as a layout with a hole in it. If a real photograph is ever added, rebuild the section around it; do not drop stock imagery in.
- [ ] **Data-handling policy** (§21.16) — the specific tool list and exact wording in `/legal/terms` under "How your material is handled". A vague answer loses enterprise deals; a clear one wins them.
- [ ] **Lawyer review** of `/legal/privacy` and `/legal/terms`. Drafted here, approved by a human.
- [ ] **Old-site URL list** for the redirect map. `next.config.ts` has the obvious guesses; replace them with the real inventory and confirm nothing that currently ranks 404s.
- [ ] **Cloud API** — Meta business verification and template approval (`docs/WHATSAPP.md`). Until then the DB + `/admin/briefs` fallback carries it.
- [ ] **Confirm the anthem case study title.** The brief calls it _KULACHAL — The Sea Remembers_; the published video is _Colachel FC Official Anthem | குளச்சல் FC | The Battlefield Never Changed. Only The Weapon Did._ The site uses the published title, with `/work/kulachal` redirecting to `/work/colachel-anthem`. Say if the brief's name is the one you want.
- [ ] **Confirm imagery attribution** — `public/media/work/kulachal-0*.jpg` (used in the anthem gallery) were selected from the clips folder and are **not confirmed** as anthem footage. Replace or confirm before launch.
- [ ] **Client strip back on home and `/work`** once there are paying clients for the film work. Founder, 6 Dec 2026: the strip ("Clients we have delivered for") did not suit the site yet, so it is off both pages. `ClientStrip` and `src/lib/clients.ts` are kept for when it returns.
- [ ] **Written permission to name clients.** Colachel FC, Travel Connection India and PinPoint Migration Services are named in their `/work` case studies with links to their live sites. §6 says portfolio consent is written — get it in writing even where the relationship is warm.
- [ ] **Client-side outcome figures** for the three websites and the anthem — enquiry volume, reach. They belong to the clients; publish only with permission.
- [ ] **Malayalam journal posts** — two of the five translated, with a human pass. Machine translation would damage the exact credibility being built (§15.6).
- [ ] **Set Upstash** (`UPSTASH_REDIS_REST_URL` / `_TOKEN`). The in-process fallback is per-instance and is a speed bump, not a control.
- [ ] **Google Business Profile** — needs the business phone number (§21.19).
- [ ] **Target for qualified conversations per month** (§22). Even roughly. An unmeasured site cannot be improved.

## Can follow launch

- [ ] Journal posts 6+ — cadence and author.
- [ ] Concept Cuts — three brand categories to make spec films for. `isConceptWork: true` already drives a visible unsolicited-work label.
- [ ] Proposal / SOW template.
- [ ] Capabilities one-pager PDF for the `/start` success screen.
- [ ] Logo wall — `logos` exists on the case study model and renders nothing until earned.

## Known deviations from the brief, for the record

- **No prices anywhere.** §5 argues hard that pricing is positioning, that silence reads as "we'll quote whatever we think you'll pay", and that pages with concrete numbers get cited by assistants while "contact us for pricing" does not. The founder's call is that scope and numbers are settled on WhatsApp instead. The FAQ questions that target cost queries are kept — only the promise of a published band is gone.
- **No founder photograph.** The founder's call. `/studio` is built as text rather than showing a pending frame.

- **No Sentry.** §16 names it. The form path logs to the platform logger instead, and the error surface is designed so a failure is never silent. Run `npx @sentry/wizard@latest -i nextjs` when you want it; nothing in the code needs to change first.
- **No dark mode.** Not requested by the brief either way. `docs`/`CLAUDE.md` record it as a deliberate single-world decision rather than an omission.
