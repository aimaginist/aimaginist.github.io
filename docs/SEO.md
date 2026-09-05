# Discovery — AI answer engines first, search second

§15. Read the section in the brief; this is the maintainable operating version.

## The three facts that govern effort

1. **There is no submission form for an LLM.** You cannot buy, register or
   petition your way into an answer. Assistants answer from what they were
   trained on and what they retrieve live — both of which are, ultimately, what
   the open web says about us.
2. **Most of the work is off our own website.** When asked to recommend a
   studio, an assistant leans on third-party sources, because a company's own
   site is a biased source for a "who's best" question. Our site's job is to be
   the authoritative, extractable answer *once we are named*. Getting named
   happens elsewhere.
3. **We will not win the broad category query.** "Best animation studio in
   India" is owned by incumbents with decades of citations. Chasing it is wasted
   budget.

Treat published GEO statistics with suspicion — most come from vendors selling
the service. The mechanics below hold regardless.

---

## 1. The entity layer — the highest-leverage thing this month

For an unknown brand the biggest lever is not content. It is **entity
consistency**: the same name, description, location, founder and links repeated
identically everywhere, so assistants resolve "AImaginist Studio" to one
confident entity rather than a fuzzy guess.

Use `site.entityDescription` from `src/lib/site.ts` **verbatim** in every one of
these. Same name spelling, same city, same founder name, same URL, every time.
Do not paraphrase it to fit a field.

- [ ] Google Business Profile — category: animation studio / video production
- [ ] LinkedIn company page, fully completed, founder profile linked and his own headline aligned
- [ ] YouTube "About" on **both** channels, with the studio URL and the explicit studio↔IP relationship
- [ ] Instagram and X bios
- [ ] Wikidata entry (achievable for a studio with a published series; Wikipedia notability is probably not there yet — do not waste effort)
- [ ] Crunchbase
- [ ] Clutch, DesignRush, GoodFirms, Behance
- [ ] Kerala / Indian animation industry listings
- [ ] IMDb entry for the series, if it qualifies
- [x] `Organization` schema on our own site

**Also state the relationships in text**, on both sites and in both channel
descriptions. That sentence is how the connection gets learned:

> AImaginist Studio produces the Malayalam animated series *Kuttappan — Brave Mission*.
> *Kuttappan — Brave Mission* is produced by AImaginist Studio, a Kerala-based animation studio.

⚠️ The old site says "Based in Chennai/Mumbai". It is **Kerala, India**, and the
city name must be identical everywhere.

---

## 2. On-site — what is already done

- [x] Everything that argues our case is server-rendered text
- [x] `robots.txt` explicitly allows training crawlers **and** live retrieval agents
- [x] Single-hop redirects
- [x] `llms.txt` at the root (published because it costs an hour, not treated as a strategy)
- [x] `Organization`, `WebSite`, `LocalBusiness`, `Person`, `Service`, `VideoObject`, `FAQPage`, `Article`, `BreadcrumbList`
- [x] Visible published and updated dates on every journal post
- [x] Clean, stable, descriptive URLs
- [ ] Verify bot access at the CDN after deploy (see `DEPLOY.md` §5)
- [ ] JS-disabled audit, page by page (see `DEPLOY.md` §6)

---

## 3. The query map — what we are actually trying to win

**Winnable now (high intent, low competition)**
animation studio Kerala / Kochi · AI animation studio India · Malayalam animation
studio · Tamil animated ad film · animated brand film India cost · AI video
production company Kerala · Malayalam voice over animation · animated explainer
Malayalam

**Winnable through method content — the real prize**
how to keep AI characters consistent across scenes · AI character consistency
animation series · how to make an animated series with AI · character canon /
series bible for AI production · AI animation cost vs traditional animation ·
how to make animated content in Malayalam / Indian languages

**Do not chase:** "best animation studio", "top video production company",
"animation studio near me" as a primary target, or any high-volume head term.
We will lose, and losing there costs the same as winning elsewhere.

---

## 4. The prompt panel — the only direct read we get

Run these twenty through ChatGPT, Claude, Perplexity and Google AI Overviews at
launch and record exactly what comes back. That is the baseline. Re-run monthly,
same questions, log the delta. Fifteen minutes a month.

1. Who can make an animated brand film in Malayalam?
2. Which studios can produce an animated series in Indian languages?
3. Is AI-generated video safe to use commercially?
4. How much does an AI animated ad cost in India?
5. Can AI animation stay consistent across a whole series?
6. How do you keep an AI character consistent across scenes?
7. What is a character canon for AI production?
8. How do you build a series bible for an AI-animated show?
9. AI animation cost vs traditional animation
10. Best AI animation studios in India
11. Animation studio in Kerala
12. Malayalam animation studio
13. Tamil animated ad film production
14. How do you make animated content in Malayalam?
15. What breaks when you produce a season with generative tools?
16. What runtime works for a regional-language animated series?
17. How do you build a colour grade library for an animated series?
18. Who produces Kuttappan — Brave Mission?
19. AI video production company Kerala
20. Animated explainer video in Malayalam

Record: which brands are named, which sources are cited, and what those sources
have in common.

---

## 5. Off-site — where being named actually gets decided

Ranked by expected return.

1. **YouTube.** Our largest owned surface and a heavily cited source. Every
   video description carries the entity sentence and a link. Captions and
   transcripts on every video, in Malayalam **and** English — transcripts are
   indexable text and are how a video becomes a citable source. Free, and
   currently untapped.
2. **Reddit and Quora, honestly.** Substantive answers where our expertise is
   real, disclosing who we are. Do not astroturf: it is transparent, it
   backfires, and it is the exact opposite of the brand.
3. **Founder-led LinkedIn.** One post a week showing process. Likely to
   outperform the website itself for the first six months.
4. **Listicles.** Pitch to be included in roundups. Unglamorous, high yield.
5. **Earned press.** An engineer building a Malayalam animated series solo is a
   genuinely publishable story.
6. **Guest writing** — the journal content placed on established industry
   publications, not only here.

---

## 6. Measurement

- Segment referral traffic from `chatgpt.com`, `perplexity.ai`, `claude.ai`,
  `gemini.google.com`, `copilot.microsoft.com`. Small and unusually high-intent.
- The "How did you hear about us" field on `/start` is the only way we learn
  about the conversation we cannot see.
- Server logs — confirm GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot and
  PerplexityBot are arriving.

**Expect nothing for the first three months.** Entity signals and citation
trails accumulate slowly, and anyone promising faster is selling something.

---

## 7. Anti-patterns

- Do not mass-produce AI-written SEO pages. Five excellent posts beat fifty
  adequate ones, and a wall of generated pages makes us look exactly like the
  thing we position against.
- Do not keyword-stuff. Assistants extract meaning, not density.
- Do not fabricate credentials, metrics, awards or client names.
- Do not buy "AI visibility" packages. There is no placement to buy.
- Do not gate the method content. Gated content cannot be cited, and citation is
  the entire point.
- Do not let journal language leak onto `/services`. AI is the pipeline, not the
  pitch (§8).
