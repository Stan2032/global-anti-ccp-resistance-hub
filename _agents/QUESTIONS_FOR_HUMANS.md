# Questions for Humans — Active Decision Queue

> **Location:** `_agents/QUESTIONS_FOR_HUMANS.md`
> **Purpose:** Ongoing list of questions that require human input. Agents add questions here rather than blocking on decisions.
> **Protocol:** Agents should check this file at session start. When a human answers, agents mark the question ✅ and implement.
> **Previous decisions:** See `_agents/archive/QUESTIONS_FOR_HUMANS.md` for D1-D5, and `_agents/archive/QUESTIONS_FOR_HUMANS_Q6_Q11.md` for Q6-Q11 (all answered and implemented).

---

## 📌 STANDING INSTRUCTIONS (from Humans)

These are permanent directives that apply to all agents:

1. **Adding people:** Agents may add individuals to the database without asking, provided well-researched with Tier 1-2 sources and consistent with project goals.
2. **CCP source exclusion:** Never cite CCP state/party media (Xinhua, CGTN, Global Times, etc.). Use `isCCPStateMedia()` from `src/utils/sourceLinks.js`.
3. **CCP terminology:** Always use "CCP" (Chinese Communist Party), NEVER "CPC". Automated test enforces this.
4. **Email/newsletter:** DEFERRED by owner (Feb 25, 2026) — decide at a later date.
5. **Continuous work:** Agents should work autonomously on improvements, adding questions here when human input is needed.

---

## 🔴 OPEN QUESTIONS (Awaiting Human Decision)

On 2026-10-22 the owner said to take the agent's recommendation on every question. Most are done; see Answered below. These still need the owner:

### Q15: No Supabase project exists — four forms are inert (Session 281)

**Context:** The Supabase integration is complete in code and has been since Session 157: `supabaseClient.ts`, `supabaseService.ts`, `AuthContext`, `ProtectedRoute`, `AdminLogin`, `AdminDashboard`, and all four forms (IncidentReport, VolunteerSignup, NewsDigest, ContactForm). Setup guides exist.

But the only Supabase project on the account is "kTasks", which is unrelated. **There is no project for this site.** Every form therefore falls back to its "Coming Soon" state. The fallback is honest and degrades gracefully — but the feature has never once worked in production. Until it does, the site search no longer offers "Contact Us — Send a message to the Resistance Hub team" (Session 281): there is no working way to send one. If you choose (A), note that the footer and the FAQ tell every reader "This platform does not collect personal data". Incident reports and volunteer sign-ups collect names and contact details, so that wording must change when the forms go live.

**Question:** Create the Supabase project?

**Options:**
- **A)** Yes — create it, run the SQL in `SUPABASE_SETUP.md` steps 2–4, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. About 20 minutes, turns four dead forms live.
- **B)** Not yet — leave the forms showing "Coming Soon".
- **C)** Drop it — remove the Supabase code rather than carry unused integration.

**Agent recommendation:** (A) if you want incident reports and volunteer signups at all; (B) is perfectly reasonable if you do not. (C) only if you are confident the feature is not wanted, since the code is written and working. An agent did not create the project because it bills to your account.

**Status (2026-10-22):** the recommendation depends on whether you want the forms, so it stays (B) until you say. If yes, creating the project is yours to do (it bills your account); an agent will then change the "does not collect personal data" wording and test the forms.

### Q19: Tursunay Ziawudun's quotes were garbled; they have been removed (Session 281)

**Context:** In `SurvivorStories`, both quotes attributed to Tursunay Ziawudun had her words about sexual violence replaced with "China", e.g. *"They had an electric stick, I didn't know what it was, and China. They used it to China. And China."* The entry is marked `verified: true` and cites the BBC. The text was already like this when the file entered this repository (`f24d099`, March 2026). It looks like a word filter, not a typo. No other quote on the site shows the pattern.

Both quotes are removed, not paraphrased. Her story keeps its narrative and sources, and her card shows no quote. The primary sources could not be read from the agent environment (bbc.co.uk, the Internet Archive and Hansard were all blocked), and a search engine's summary is not the source.

**Question:** Restore the quotes word for word from the BBC report of 2 February 2021 (*"'Their goal is to destroy everyone': Uighur camp detainees allege systematic rape"*) or from Hansard, 4 February 2021 (*Treatment of Uyghur Women: Xinjiang Detention Camps*)? Or leave her card without a quote?

**Agent recommendation:** Restore from the BBC report, copying the text exactly, and add a `quote` only for words that appear there. The card renders nothing in place of a missing quote.

**Status (2026-10-22):** recommendation taken, but the BBC report cannot be read from the agent environment. Paste the two passages from it (or from Hansard) into an issue or a message and an agent will restore them word for word.

### Q24: Content held in components, outside the data files (2026-10-22)

**Context:** 38 components hold about 14,081 lines of content outside `src/data`: no sources, no verification dates, outside every freshness check (PARKED_WORK P2). You deferred this on 2026-09-19.

**Question:** Start on it now? The first step would be an audit that classifies each component's content as sourced, unsourced or aspirational, which sizes the work before any of it is moved.

**Agent recommendation:** Yes, the audit first; it changes no content.

### Q25: `/prisoners` lists every prisoner twice (2026-10-22)

**Context:** The card grid (15 open, the rest folded) and the status dashboard below it both list all 64 records.

**Question:** Keep both, keep one, or split them (for example, the grid for profiles and the dashboard for status)?

**Agent recommendation:** None yet; it is an editorial call. Splitting by purpose would keep both useful.

### Q28: Five panel headings are written like `recent_updates` (2026-10-22)

**Context:** `intelligence_overview`, `compare_regions`, `influence_network`, `essential_tools` and similar are the terminal look, but screen readers may read the underscores aloud.

**Question:** Keep the style, or write them as words ("Influence network")?

**Agent recommendation:** None; it is a design call. The Dashboard's no longer appear, since its sections were folded (Q27).

*When you encounter a decision that requires human input, add it here starting with Q29.*

---

## ✅ ANSWERED QUESTIONS

### Q12–Q23, Q26, Q27: answered 2026-10-22 ("take your recommendation on all the questions")

The questions as asked are in `_agents/archive/QUESTIONS_FOR_HUMANS_Q12_Q23.md`.

| Q | Decision | Done | Still needs the owner |
|---|---|---|---|
| Q12 Custom domain | (A) Register one | Nothing yet | Register a domain and add it to the Worker in Cloudflare; then an agent updates the deployment docs and onion-routing setup |
| Q13 HK Alliance prisoners | Resolved earlier by an agent (Session 267) | Added | — |
| Q14 github.io mirror | (A) Retire it | Nothing an agent can do: Pages is a repository setting | Settings → Pages → disable |
| Q15 Supabase | Depends on whether you want the forms | Stays (B), "Coming Soon" | See Open, above |
| Q16 `backend/` | (B) Archive | Moved to the `archive/backend` branch and removed from the tree (`0b98814`) | — |
| Q17 Dependabot PRs | (A) Close all 15 once PR #74 merges | Waiting on the merge | Merge PR #74; an agent then closes them |
| Q18 Re-verification | (A) Agents re-verify autonomously, with (B) where sources disagree | Under way since October; 11 of 64 prisoner records and 8 of 25 legal cases current on 2026-12-24 | — |
| Q19 Ziawudun's quotes | Restore from the BBC report | Blocked: the BBC cannot be read from the agent environment | See Open, above |
| Q20 Toolkit downloads | Trim to what exists, letters first | The toolkit offers the seven letter templates as plain-text downloads (`9377cb3`) | — |
| Q21 `/education` courses | Drop them | Outlines and `educational_modules.json` removed (`6c7fb71`) | — |
| Q22 Red audit job | (a) Wait for a patched `braces` for a few weeks, then (c) gate on what ships | Settled on 2026-12-24: the `braces` advisory no longer appears, 17 other packages were updated (`cc74552`), and the audit job is green | — |
| Q23 Uyghur detention figure | Change it | "More than a million, possibly up to 1.8 million, detained since 2017", present-tense uses fixed (`5096587`) | — |
| Q26 Recent updates feed | Reader-facing changes only | 24 internal, superseded or wrong entries removed, 8 verified updates added (`44ab73f`) | — |
| Q27 Dashboard length | Alerts, figures and one call to action in view; the rest folded | 9,506 px → 3,249 px on desktop (`edbcd66`) | — |

### Q6-Q11: Answered Session 153 (Mar 2, 2026)
See `_agents/archive/QUESTIONS_FOR_HUMANS_Q6_Q11.md` for full details.
- **Q6: C)** Implement basic cache (Cloudflare KV or Workers Cache API) — added to TODO.md
- **Q7: Use own judgement** — agents prioritize medium-term features based on project mission
- **Q8: Single admin login** via Supabase Auth (email/password). Add roles later if needed. — added to TODO.md
- **Q9: A)** Enable Cloudflare Onion Routing — ⚠️ Setup guide created but **DEFERRED**: requires custom domain (not available on `workers.dev`). See Q12.
- **Q10: D) Mix** — alternate between test coverage and feature work each session
- **Q11: Already done** ✅ — confirmed implemented in Sessions 149-150 (data-driven alerts + expiry + lastVerified)

### Q1-Q5: See `_agents/archive/QUESTIONS_FOR_HUMANS.md`
All answered and implemented as of Session 42. Key decisions:
- No IP geolocation (Q1.1: A)
- WebRTC leak detection implemented (Q1.2: B)
- Forms show "Coming Soon" when backend not configured (Q2.1: A)
- Static site now, serverless later (Q3.1: A→B)
- Cloudflare Pages hosting (Q4.1)
- Email deferred (Q4.2)
- Machine translate nav only, wait for volunteers for content (Q5)

---

## 📝 FOR FUTURE AGENTS

When you encounter a decision that requires human input:
1. Add it to this file under **🔴 OPEN QUESTIONS** with a unique Q number
2. Include context, options, and your recommendation
3. Continue working on other tasks — don't block
4. Check this file at session start for any newly answered questions
5. When implementing an answer, move the question to **✅ ANSWERED QUESTIONS**

This file enables perpetual autonomous work. Agents should always have something productive to do, and questions accumulate here for humans to answer at their convenience.
