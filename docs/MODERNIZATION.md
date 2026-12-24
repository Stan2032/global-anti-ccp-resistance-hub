# Modernization Audit — September 2026

> Audit date: 2026-09-19. Previous commit: 2026-03-14 (Session 280).
> Roughly six months of drift. This document records what was found, what was
> fixed, and what still needs a decision from the project owner.

---

## 1. Headline findings

| # | Finding | Severity | Status |
|---|---------|----------|--------|
| **0** | **Site served 217 chars without JS — and told at-risk readers to enable JS in Tor**, contradicting its own security guidance | **Critical (mission)** | ⚠️ Message fixed; pre-render is the real fix (§12) |
| 1 | 18 npm vulnerabilities (1 critical, 12 high), incl. `react-router-dom`, which ships to users | **Critical** | ✅ Fixed — 0 remaining |
| 2 | "Last updated" on the statistics dashboard rendered *today's date* regardless of data age | **High (integrity)** | ✅ Fixed |
| 3 | A live, unhardened duplicate of the site at `stan2032.github.io` with 1 of 9 security headers | **High** | ⚠️ Owner chose to retire it (Q14); disabling Pages is a repository setting only the owner can change |
| 4 | No CI ran tests, lint, typecheck or audit on any push or PR | **High** | ✅ Fixed |
| 5 | All site content unverified for ~195 days; 9 freshness guards firing | **High (content)** | ⚠️ Needs re-verification |
| 6 | `backend/` is undeployed, unreferenced dead code carrying 26 more vulnerabilities | Medium | ✅ Archived to the `archive/backend` branch and removed (Q16, §20) |
| 7 | Supabase is integrated in code but **no Supabase project exists** — all 4 forms are inert | Medium | ⚠️ Needs owner action |
| 8 | Chow Hang-Tung's profile was missing from `sitemap.xml` — unindexed by search engines | Medium | ✅ Fixed |
| 9 | 15 stale Dependabot PRs open since April–July | Low | ✅ 9 superseded; 6 are `backend/`, now archived. All 15 to close once this lands (Q17) |
| 10 | 14,081 lines of content in 38 components, outside every freshness guard, the API and exports | Medium | 📋 Documented as deferred debt (§13) |

---

## 2. The integrity bug (finding 2)

`LiveStatistics.tsx` contained:

```js
const [lastUpdated] = useState(new Date());
// ...
<div>Last updated: {lastUpdated.toLocaleDateString()}</div>
```

This rendered the **current date on every page load**. A visitor on 19 September
2026 was told the political-prisoner and detention figures were "Last updated:
9/19/2026" when the underlying `live_statistics.json` had `lastVerified:
"2026-03-08"` — 195 days earlier.

This matters more here than it would elsewhere. The project's stated values are
"Truth — every claim sourced, every date verified" and "Transparency — honest
about limitations", and its own documented anti-patterns list *"Optimistic
documentation: never claim something works without verifying it."* The component
was asserting a freshness the data did not have.

**Fix:** the component now derives the date from the *oldest* `lastVerified`
across the dataset — the conservative claim, since the set is only as current as
its stalest entry — renders it via the existing `getFreshnessInfo()` helper
("Verified 195 days ago (2026-03-08)"), and shows an amber caution line when the
data is stale, telling readers to check the per-statistic source before citing.

A regression test (`LiveStatistics.test.tsx`) now fails if the render date is
ever substituted for the verification date again.

---

## 3. Content freshness — separated from code correctness

Nine tests were failing, all purely because time had passed:

```
data-freshness            statistics / sanctions / prisoners stale beyond 180 days
data-staleness-guard      prisoner + legal-case records stale beyond 90 days
cross-data-consistency    critical alert lastVerified 193 days old (max 60)
sitemap-data              lastmod 198 days old (max 30)
EmergencyAlerts (×2)      two alerts expired, so the component filtered them out
```

These guards did their job — they are a dead-man's switch and it fired. But a
permanently-red suite is worse than no suite: real regressions hide in the
noise. That is not hypothetical. Upgrading dependencies introduced three genuine
test failures during this audit, and they were only obvious because the
pre-existing failures had been catalogued first.

So the two signals are now separated:

- **`npm test`** — code correctness. Must be green. Gates every PR. **3691 tests
  across 199 files, all passing.**
- **`npm run test:content`** — content freshness. Runs weekly via
  `.github/workflows/content-freshness.yml` and on demand. **Currently failing,
  correctly**, with 7 signals.

The guards were not weakened and no thresholds were moved. They were routed to
where they are actionable.

> **A content-freshness failure must never be "fixed" by editing a
> `last_verified` date.** That fabricates provenance, which this project
> forbids. It is fixed by re-checking the entry against a Tier 1–2 source.

The two `EmergencyAlerts` failures were a different problem: a *test* defect, not
a content one. Those component tests asserted against the live alerts feed, which
is deliberately transient, so they broke as real alerts aged out. They now run
against `src/test/fixtures/emergency_alerts.fixture.json` and no longer decay.

---

## 4. The duplicate site (finding 3)

`https://stan2032.github.io/global-anti-ccp-resistance-hub/` is **live and
serving HTTP 200**, published by a `deploy.yml` workflow that targeted GitHub
Pages long after the project moved to Cloudflare Workers.

Header comparison:

| | Cloudflare (canonical) | github.io mirror |
|---|---|---|
| Security headers present | **8** | **1** (GitHub's own HSTS) |
| Content-Security-Policy | ✅ | ❌ |
| Referrer-Policy | ✅ | ❌ |
| X-Frame-Options | ✅ `DENY` | ❌ |
| Permissions-Policy | ✅ | ❌ |
| Content currency | current build | whenever master last deployed |

The security headers live in `public/_headers`, which is a Cloudflare mechanism.
GitHub Pages cannot serve them at all, so the mirror **cannot be hardened in
place**.

The missing `Referrer-Policy` is the one that matters most for this audience: without
it, outbound clicks leak the referring URL, which can reveal that a reader was
on an anti-CCP human-rights site. The project's own values say "Users of this
site may be in danger. Never compromise their safety."

`deploy.yml` has been **deleted**, not replaced — see §14: Cloudflare Workers
Builds already deploys this repo through its own Git integration, so a GitHub
Actions deploy would have been a second, competing deployer.

**Deleting the workflow does not take the mirror down.** GitHub Pages keeps
serving its last deployment until Pages is disabled in repository settings.

**Decision needed.** `_agents/TODO.md` lists "Mirror Sites: multiple domain
mirrors for accessibility" as a deliberate censorship-resistance goal, so the
mirror may have been wanted. But an *unhardened, silently stale* mirror is not
that. Either:

- **(a) Retire it** — Settings → Pages → disable. Simplest, removes the risk.
- **(b) Do it properly** — run the mirror somewhere that can serve headers
  (a second Cloudflare Worker, Netlify, Cloudflare Pages), deploy it from the
  same CI, and add it to the mirror list in the docs.

Option (b) is the better fit for the project's goals, but it is real work and
should be a deliberate choice rather than an accident of an old workflow.

---

## 5. Dependency upgrade performed

`npm audit fix` and `npm update` both crashed with `Cannot read properties of
null (reading 'edgesOut')` — an npm 10.9.7 arborist bug resolving vitest 4.1.x's
peer graph, not a corrupt lockfile. Resolved by regenerating the lockfile under
npm 12 (`npx npm@12 install`).

Floors were raised explicitly in `package.json` rather than relying on
`npm update`, so a future clean install cannot silently resolve back to a
vulnerable version. All upgrades stayed **within existing majors**.

| Package | From | To | Why |
|---|---|---|---|
| `react-router-dom` | 7.10.0 | 7.18.4 | **HIGH — ships to users** |
| `vitest` | 4.0.18 | 4.1.11 | **CRITICAL** (`@vitest/mocker` path traversal) |
| `vite` | 7.2.4 | 7.3.6 | HIGH (path traversal, `fs.deny` bypass) |
| `postcss` | 8.5.6 | 8.5.28 | HIGH |
| `@supabase/supabase-js` | 2.97.0 | 2.116.0 | pulls patched `ws` |
| `react` / `react-dom` | 19.2 | 19.3 | current |
| `@typescript-eslint/*` | 8.56.1 | 8.70.0 | current |
| `recharts` | 3.5.1 | 3.10.1 | current |
| + 8 others | | | current |

**Result: 18 vulnerabilities → 0.**

### Fallout, and what it exposed

1. **`@types/node` was missing.** It had only ever been present by accidental
   hoisting from a transitive dependency; the clean lockfile dropped it and
   `tsc` broke on `fs`, `path` and `__dirname` in the test suite. It is now a
   declared `devDependency` — latent fragility that the upgrade surfaced rather
   than caused.

2. **Three tests broke on React 19.3.** All asserted that a Suspense fallback
   (`$ loading`) was synchronously visible. React no longer guarantees this when
   a lazy chunk resolves immediately — and in these suites the lazy components
   are `vi.mock`ed, so they resolve instantly. The tests were weak anyway: two
   were named for content they never checked (`"defaults to Assess tab with
   SecurityQuiz"` only asserted a spinner existed). They now assert the lazy
   component actually renders.

3. **A new `react-hooks` rule** (`set-state-in-effect`, plugin 7.1) flagged
   `useLiveData.ts`. This is an async fetch-on-mount, not the derived-state
   anti-pattern the rule targets, so it carries a scoped exemption with a
   written justification rather than a restructure.

4. **Bundle grew 310 KB → 339 KB** (99 → 107 KB gzip). The budget test allows
   350 KB, so this is now at **97% of budget**. Not a problem today; it will
   become one. See §7.

---

## 6. Deferred major upgrades

None of these were attempted. Each is a project in its own right, and doing them
alongside a security patch would have made the diff unreviewable.

| Upgrade | Current → Latest | Effort | Notes |
|---|---|---|---|
| **Tailwind** | 3.4.19 → 4.3.3 | **High** | v4 moves theme config from `tailwind.config.js` into CSS (`@theme`). This project has a 613-line `index.css` plus a custom terminal palette, and **10 design-system compliance tests** assert on class names. Do this alone, on its own branch. |
| **ESLint** | 9.39.5 → 10.11.0 | Medium | npm already warns 9.x is **end of support**. Flat config is already in use, which is the hard part. Mostly rule-preset churn. Do this next. |
| **Vitest** | 4.1.11 → 5.0.1 | Medium | 201 test files. Note `--reporter=basic` was already removed in v4. |
| **Vite** | 7.3.6 → 8.3.0 | Medium | Pairs naturally with the Vitest bump. |
| **TypeScript** | 5.9.3 → 7.0.2 | Medium–High | TS 7 is the native port. Large speed win on a 375-file codebase; check `tsgo` compatibility with the ESLint TS plugin first. |
| **lucide-react** | 0.555.0 → 1.47.0 | Low–Medium | First stable major. Icon names may have changed; used very widely here. |
| **jsdom** | 28.1.0 → 30.1.0 | Low | Two majors of test-env behaviour. |
| **`@vitejs/plugin-react`** | 5.2.0 → 6.1.1 | Low | Pairs with Vite 8. |

**Suggested order:** ESLint 10 (end-of-support, cheapest) → Vitest 5 + Vite 8
(paired) → lucide-react 1 → TypeScript 7 → Tailwind 4 (last, largest).

---

## 7. Architecture observations

### `backend/` should probably go

`backend/` is an Express + PostgreSQL + Socket.io server that is **not deployed,
not referenced by any frontend code, and not covered by the frontend CI**. The
frontend's `SocketContext` was deleted during the TypeScript migration; nothing
imports it.

It carries its own `package-lock.json` with **26 vulnerabilities (15 high)** that
nothing audits, and it generates continuous Dependabot noise — 6 of the 15 open
Dependabot PRs target `backend/` alone.

Its role has been taken over by `api/worker.js` (Cloudflare Workers, 13 REST
endpoints, live) and Supabase.

**Recommendation:** delete it, or move it to an `archive/` branch or tag so the
history is preserved without the maintenance and audit burden. This deletes real
work, so it is the owner's call, not mine.

**Done (October 2026, Q16):** the owner chose to archive it. It is on the
`archive/backend` branch and gone from `master` (`0b98814`); see §20.

### Supabase is wired to nothing

The code is complete: `supabaseClient.ts`, `supabaseService.ts`, `AuthContext`,
`ProtectedRoute`, `AdminLogin`, `AdminDashboard`, and all four forms
(IncidentReport, VolunteerSignup, NewsDigest, ContactForm). Setup guides exist
(`SUPABASE_SETUP.md`, `SUPABASE_AUTH_SETUP.md`).

But there is **no Supabase project**. The only project on the account is
"kTasks", which is unrelated. Every form therefore falls back to its "Coming
Soon" state.

The fallback is honest and degrades gracefully — that part is right. But the
feature has been "implemented" since Session 157 and has never once worked in
production.

**Needed from the owner:** create a Supabase project, run the SQL in
`SUPABASE_SETUP.md` steps 2–4, and set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
This is 20 minutes of work and it turns four dead forms live. *(Creating a
project bills to the account, so it was not done unilaterally.)*

### Bundle budget

The main chunk is at 339 KB against a 350 KB budget. The next dependency bump
will likely breach it. Options when that happens: route-level splitting for the
profile pages (16 profiles, ~25 KB each, already lazy), or moving the largest
JSON datasets behind the existing Workers API instead of bundling them.
`political_prisoners_research.json` alone is 73 KB in the bundle.

---

## 8. UI observations

The terminal aesthetic is coherent and well executed. Checked at 1440×900 and
390×844 across Dashboard, Prisoners, Intelligence and a profile page:
**zero horizontal overflow at either width.** Contrast, focus states and ARIA
coverage are genuinely good — this is better than most projects of its size.

Two things stood out:

1. **The Dashboard is 9,151 px tall** on desktop — roughly twelve stacked
   sections (alerts, dashboard, intelligence overview, quick actions, detention
   timers, recent updates, latest intelligence, essential tools, statistics,
   data sources, news digest, notification centre). `_agents/TODO.md` sets the
   target at "3–5 key sections per page, not 10–15", and every other page was
   simplified to meet it. The Dashboard was reduced from 8 lazy components to 5,
   but the *page* kept growing around them. It is the first page every visitor
   sees and currently asks them to scroll past nine screens of content to reach
   the footer.

   Worth considering: promote the 3–4 things a first-time visitor needs
   (urgent alerts, the human-cost figures, one clear call to action) and move
   the rest behind the existing tab/expander patterns already used elsewhere in
   the app.

2. **The onboarding tour overlaps content.** The 7-step welcome popup renders
   over the statistics cards at 1440 px wide, obscuring the fourth tile. Minor,
   but it lands on first visit, which is exactly when it is most visible.

Neither was changed — both are design decisions rather than defects.

---

## 9. What is needed from the project owner

Ranked by impact:

1. **Re-verify content** (or delegate it). ~195 days stale: **63 of 64** prisoner
   records, 25 legal cases, sanctions metadata, 8 statistics.
   `npm run test:content` lists exactly what is overdue. **Do not bump the dates
   without checking the sources.**
   - **Joshua Wong was done during this audit** — see §11. It is the worked
     example of what the rest of this task looks like.
   - Two emergency alerts expired (23 and 26 August) and are now filtered out of
     the UI. Worth deciding whether those events should move to the timeline.
   - The `jimmy-lai-verdict` alert is now the oldest active critical alert at
     193 days.
2. **Decide on the github.io mirror** — retire, or re-host somewhere it can be
   hardened (§4).
3. **Create the Supabase project** to make the four forms live (§7).
4. ~~**Decide on `backend/`**~~ — archived (§20).
5. **Close the 15 Dependabot PRs** once this lands: 6 targeted `backend/`, now
   archived, and the other 9 are superseded by §5.
6. **Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`** as Actions secrets
   if automatic deploys are wanted; the workflow skips cleanly without them.

---

## 10. Changes made in this sweep

**Security**
- 18 vulnerabilities → 0; 22 dependency floors raised; lockfile regenerated
- `@types/node` declared explicitly
- Removed two no-op `<meta http-equiv>` security tags (browsers ignore them;
  the X-Frame-Options one said `SAMEORIGIN` while the served header says `DENY`)

**CI** — none of this existed before
- `ci.yml` — lint, typecheck, test, build, plus `npm audit --audit-level=high`
- `content-freshness.yml` — weekly content-staleness alarm
- `deploy.yml` — **deleted**; Cloudflare Workers Builds already deploys via its
  own Git integration (§14). The old workflow published to GitHub Pages.
- `.nvmrc` pinning Node 22
- `npm run verify` / `npm run typecheck` / `npm run test:content` scripts

**Correctness and integrity**
- Statistics dashboard reports real verification dates (§2)
- Chow Hang-Tung added to `sitemap.xml`; the test now derives expected profiles
  from disk, so a missing entry fails loudly instead of going unindexed
- 3 lazy-loading tests fixed and strengthened for React 19.3
- `EmergencyAlerts` tests moved onto a fixture; no longer decay over time
- `caughtErrorsIgnorePattern` added to ESLint config so the repo's `_` prefix
  convention covers catch params (ESLint 9+ defaults `caughtErrors: "all"`)
- `theme-color` corrected `#0f172a` → `#0a0e14` to match the manifest

**Verification:** lint clean, `tsc --noEmit` clean, **3691/3691 tests passing
across 199 files**, production build succeeds, `npm audit` reports 0
vulnerabilities.

---

## 11. Content re-verified during this audit

The single most time-sensitive item was checked and updated, as a worked example
of the process the remaining records need.

**What the site said:** "Joshua Wong Foreign Collusion Case — Transferred to High
Court, **Next Hearing Sept 5**" — presented as an upcoming event.

**What actually happened:** Wong **pleaded guilty on 2 September 2026** at the
High Court to conspiracy to collude with foreign forces — his second National
Security Law conviction. Judge William Tam adjourned sentencing, saying he would
decide "as soon as possible". **No sentencing date has been set.** He is already
serving four years and eight months from the Hong Kong 47 case, was originally
due for release in January 2027 before this prosecution, and will not receive
remission on the earlier sentence. Foreign collusion carries a maximum of life.

Verified against two independent Tier 1–2 sources, per the project's
two-source rule, and corroborated by a third:

- [Hong Kong Free Press](https://hongkongfp.com/2026/09/02/breaking-jailed-hong-kong-pro-democracy-campaigner-joshua-wong-pleads-guilty-to-foreign-collusion-charge/)
- [Hong Kong Watch](https://www.hongkongwatch.org/all-posts/2026/9/2/joshua-wong-joshua-wong-pleads-guilty-in-second-hong-kong-national-security-law-trial)
- [Al Jazeera](https://www.aljazeera.com/news/2026/9/2/hong-kong-activist-joshua-wong-pleads-guilty-in-national-security-case)

Updated: the `joshua-wong-hearing` alert (title, summary, details, dates, source
links) and his `political_prisoners_research.json` record (sentence,
latest_news, source_url), both with `last_verified: 2026-09-19`.

**One discrepancy left unresolved.** The site's previous alert said the case was
transferred to the High Court on 6 March 2026; Hong Kong Watch says the transfer
was in May 2026. Rather than pick one, the transfer date was dropped from the
updated copy. It needs a third source before being restated.

Edits were made with exact string replacement rather than a JSON round-trip.
A structured rewrite silently re-encoded `\uXXXX` escapes across unrelated
records — cosmetically harmless, but it would have shown dozens of
human-rights entries as modified when they had not been re-verified.

### Second pass: the records where being stale is most likely to be wrong

Rather than work down the list alphabetically, the remaining records were
triaged by how time-sensitive they are — anyone with an active trial, an
approaching sentence, or a term about to expire. **Three of the first three
checked were materially wrong.**

**Yu Wensheng — released five months ago; the site still said DETAINED.**
He walked out of Zhenjiang Prison in Jiangsu on **13 April 2026** having
served his three-year sentence in full. His wife Xu Yan was released on
13 January 2025. The site was asking people to campaign for the release of a
man who was already out — which wastes the advocacy it exists to direct and
costs credibility if a reader notices. Both
[Front Line Defenders](https://www.frontlinedefenders.org/en/case/human-rights-lawyer-yu-wensheng-released-after-completing-sentence)
and [Amnesty International](https://www.amnesty.org/en/documents/asa17/1264/2026/en/)
(ASA 17/1264/2026) confirm the date independently. Both also stress that
release is not the end of it: the family still faces surveillance,
harassment and restrictions on movement and expression, and the record now
says so.

**Andy Li — sentenced seven months ago; the record still said "sentencing
deferred".** He received **7 years 3 months on 9 February 2026**, the same
day Jimmy Lai received 20 years, his sentence reduced because he testified
against Lai. Confirmed by
[Human Rights Watch](https://www.hrw.org/news/2026/02/09/hong-kong-publisher-jimmy-lai-sentenced-to-20-years)
and [HKFP](https://hongkongfp.com/2026/02/09/breaking-jimmy-lai-jailed-for-20-years-in-hong-kong-after-nat-security-conviction/).

> **A trap worth recording.** "7 years 3 months" is *also* Chow Hang-Tung's
> sentence in the entirely separate Hong Kong Alliance case, and a keyword
> search returns both cases interleaved. Both sources above were read in full
> to confirm the figure belonged to Andy Li. A search-result summary would
> have produced the right number attached to the wrong reasoning.

**Sophia Huang Xueqin — status deliberately left unchanged.** Her five-year
term ended on **18 September 2026**, the day before this check. Every source
— [CPJ](https://cpj.org/2026/09/cpj-partners-urge-china-to-ensure-metoo-journalist-sophia-huangs-freedom-as-jail-term-nears-end/),
Amnesty, RSF, CHRD, HKFP — describes the release as *due* or *expected*, and
not one confirms it happened; 60 organisations had publicly urged China to
release her immediately and without conditions. Marking her RELEASED would
have fabricated precisely the fact they were worried would not occur, so the
status stays DETAINED, with the expiry and the doubt stated in the record.
She also carries a supplementary **four years' deprivation of political
rights**, to 2030, which bars her from practising journalism.

**A systematic check, with a clean result.** Every `DETAINED` record was
scanned for a sentence whose term should already have expired. It surfaced
only two names, both already handled: Huang Xueqin above, and Zhang Zhan,
who is correctly detained on a *second* four-year sentence from September
2025. So there is no third Yu Wensheng hiding in the data.

**Two tests changed, and why that is not the forbidden thing.**
`data-consistency.test.ts` asserted `Yu Wensheng … status === 'DETAINED'`.
That assertion was true when written and became false on 13 April 2026 — the
test encoded a fact about the world, not about the code, and the fact moved.
It now asserts `RELEASED` and pins the release date. Separately, `cpj.org`
was missing from the Tier 1–2 source allowlist in `source-url-quality.test.ts`
and was added; the Committee to Protect Journalists plainly belongs there.

**Neither is the forbidden move.** No `last_verified` date was edited to
silence a failure. The freshness suite still fails, and should: **10 of 64
records are now current, up from 7.**

### Third pass (2026-10-13): Hong Kong appeals

The Hong Kong records with live court proceedings. Every source below was read
in full, not taken from a search summary.

**Cardinal Joseph Zen: the appeal had been decided, but the site still said
"case ongoing".** On **3 September 2026** the Court of Appeal dismissed the
appeals of Zen and the four other former trustees of the 612 Humanitarian
Relief Fund and upheld their convictions. They said they would go to the Court
of Final Appeal. Sources: [HKFP](https://hongkongfp.com/2026/09/03/hong-kong-court-upholds-convictions-of-cardinal-joseph-zen-trustees-of-2019-protester-relief-fund/)
(Hans Tse) and AP (Kanis Leung). The site also said four times that his "NSL
charge… remains under review", but he was never charged under the NSL. He was
arrested on suspicion of foreign collusion in May 2022 and no charge followed,
which both sources state. Fixed: his record, his profile page (timeline,
charges, legal status, sources), his card on `/profiles`, and the case in
`legal_cases_research.json`. That case had two more errors:
- The trial started on **26 September 2022**, not 19 September. It was put
  back a week because the magistrate had COVID; Reuters and RFA, 26–27
  September 2022, both give the 26th.
- Not everyone was fined HK$4,000. The fund's secretary, Sze Ching-wee, was
  fined HK$2,500 (Al Jazeera, CNN, 25 November 2022).

The case number, WKCC 986/2022, could not be confirmed by any source. (It was
replaced on 24 December 2026 with HCMA 446/2022, from the court's own list.)

**Gwyneth Ho and Leung Kwok-hung: the record was eight months behind.** The
news still read "Filed an appeal" (Nov–Dec 2024). The Court of Appeal
dismissed all 12 Hong Kong 47 appeals on **23 February 2026**
([HKFP](https://hongkongfp.com/2026/02/23/breaking-court-rejects-appeals-of-all-12-activists-in-landmark-hong-kong-47-national-security-case/),
[Al Jazeera](https://www.aljazeera.com/news/2026/2/23/hong-kong-court-rejects-appeal-in-landmark-subversion-case),
and Amnesty for the dismissal). HKFP adds a detail the old record had wrong:
Ho appealed only her conviction, not her sentence. **One later development is
deliberately left out.** On 10 August 2026 the Court of Appeal granted 11 of
the 12, Ho and Leung among them, certificates to seek leave at the Court of
Final Appeal. HKFP reports this, but the only other report found is Dim Sum
Daily, which the project rates Tier 3. It is noted in both records'
`verification_note` until a second Tier 1–2 source is found. The Judiciary's
own judgment would settle it, but HKLII could not be reached from the agent
environment.

**The `jimmy-lai-verdict` alert**, active until February 2027, had last been
checked in March 2026. Every claim in it was re-checked:
- the 20 years and "all charges" (HKFP, HRW);
- not appealing, which covered both the conviction and the sentence (AP and
  Reuters, 6 March 2026; the old copy named only the conviction);
- the UN call for release (UN News, 9 February 2026).

"Lai, age 78" would have gone wrong on 8 December, two months before the
alert expires, so it now reads "78 when he was sentenced".

**Checked, and left alone:**
- **Joshua Wong** has still not been sentenced (HKFP, re-read in full). His
  record was the only one re-verified in September without a
  `verification_note`; it now has one naming the sources.
- **Sophia Huang Xueqin:** no source yet confirms she was released, so the
  status stays.
- **Kwok Yin-sang:** nothing reported since his 8-month sentence of
  26 February 2026. The term ends by late October 2026 at the latest, but a
  release is an expected event until someone reports it, so the status stays
  DETAINED. Check again in November.
- **Tam Tak-chi:** no 2026 report from any source.
- **Hada:** no 2026 report from any source.

These last three are not re-dated: a search that finds nothing has verified
nothing.

**Then the long-sentence records**, checked for anything new in 2026: deaths in
custody, health, release.
- **Ekpar Asat** had news from October 2025 and health "Unknown". Amnesty's
  urgent action of 26 March 2026 (ASA 17/0843/2026) reports two things: his
  family's first visit to Aksu Prison, in mid-2025, and their fears for his
  physical and mental health. The Tom Lantos Human Rights Commission, read
  separately, confirms the 15 years and Aksu, and Senator Durbin's speech of
  22 September 2026. The health concerns appear only in Amnesty's account, so
  the record attributes them to Amnesty.
- **Tashi Wangchuk: a conflict that may change his status.** The record says
  RELEASED and omits a detention in late 2024.
  - RFA (13 November 2024, read in full) reports a 15-day administrative
    detention from 20 October to 4 November 2024, over videos on Douyin, then
    release under surveillance. Tibet Watch and the Tibet Post agree.
  - Tibet Times (read in full) reports he was arrested again at home on
    10 November and not heard from since, and Phayul reported a "state
    security" arrest.
  - Nothing later than November 2024 was found.

  Whether he is free is the question, and two exile outlets against one
  Tier 2 source does not settle it. The record and his profile page are
  unchanged; the conflict is in the record's `verification_note` and at the
  top of PARKED_WORK P7's waiting list.
- **No change found** for Ilham Tohti, Huang Qi, Xu Zhiyong, Gulshan Abbas,
  Rahile Dawut, Gui Minhai, Go Sherab Gyatso, Ding Jiaxi, Qin Yongmin,
  Xin Ruoyu, Perhat Tursun, Yalqun Rozi or Du Bin. Du Bin was charged in
  December 2025, and no trial has been reported.

**15 of 64 prisoner records are now current.**

**Then the legal cases, which contradicted the site's own verified
records** (`c8d6399`). Six of the eight Hong Kong cases were wrong, and the
corrections come from sources already read for this pass or read for it:
- **Jimmy Lai** was convicted on "all 3 NSL charges"; one of the three is
  sedition under the Crimes Ordinance.
- **Hong Kong 47:** "47 convicted"; 45 were. Its appeals were dismissed on
  23 February, not 14 February.
- **Joshua Wong's collusion case** was still pending trial a month after
  his guilty plea.
- **Kwok Yin-sang** was tried in the wrong court for the wrong offence
  ("sedition"), with the sentencing date given as the verdict date. His
  arrest was dated December 2025; it was 30 April 2025 (HRW, and RFA,
  2 May 2025).
- **Stand News:** Patrick Lam's sentence was "suspended". He got 11
  months and was released for time served.
- **Apple Daily:** "7 to 13 months". The six executives got between 6
  years 9 months and 10 years.
- **Du Bin's** location "unknown" is Beijing's Shunyi Detention Center.

**Many of the sources were never real.** Seven of these records cited
links that do not exist: BBC article IDs that return "Page cannot be
found", and HKFP and HRW slugs that were never published. A check of every
link the site cites found 161 of 919 returning 404, nearly all of the same
kind. That is P11; `npm run check:links` now lists them.

**Two case numbers were invented** ("HCCC 2025/FC-01", "ESCC 2026/Art23-01").
They are not Hong Kong court-number formats, and Kwok's sat beside the
wrong court. A test required a case number on every case, which is what
invited them. The test now requires only that the numbers given are unique,
and the two invented ones are gone.

**16 of 64 prisoner records and 7 of 25 legal cases are now current.**

---

## 12. The one that matters: the site is unreadable to the readers it is for

Added 2026-09-19 after a second pass looking for structural rather than
maintenance problems.

### The contradiction

The site's own guidance tells readers in China to *"use Tor Browser
exclusively"* and to *"consider using Tails OS for maximum security"*
(`FAQ.tsx`), and `DiasporaSecurityAdvisor` says *"use Tor Browser for all
CCP-related research and posting"*.

Tor Browser's **Safer** and **Safest** levels disable JavaScript. That is the
point of them: JavaScript is the primary deanonymisation and fingerprinting
vector.

With JavaScript disabled, the site served **217 characters** — and those
characters said:

> "For security, we recommend using Tor Browser **with JavaScript enabled**."

So a reader who took the site's advice, arrived on Safest, and then read the
fallback message was being told to give up their strongest protection in order
to read us. Everything else — 64 prisoner records, 16 profiles, 69 timeline
events — was invisible.

The `<noscript>` block has been rewritten: it now tells readers on Safer or
Safest to **stay there**, and points to the read-only JSON API, which needs no
JavaScript and is already live (`/api/v1/prisoners` returns 64 records as
`application/json`, verified).

**That is a stopgap, not a fix.** The fix is to pre-render.

### Spike: can this SPA be pre-rendered?

Measured, not estimated. `scripts/prerender-spike.mjs` renders each route in
headless Chromium, snapshots `#root`, and splices it into the real shell —
**zero source changes**.

| Route | Text without JS | gzip | Hydration (JS on) |
|---|---|---|---|
| *(current SPA)* | **667 chars** | — | — |
| `/` | **11,561 chars** | 19.7 KB | ✅ 0 errors |
| `/prisoners` | **17,588 chars** | 22.9 KB | ✅ 0 errors |
| `/profiles/jimmy-lai` | **2,939 chars** | 10.1 KB | ✅ 0 errors |

The prisoner database renders as real HTML — Jimmy Lai, Ilham Tohti and Chow
Hang-Tung all present in the static markup. A no-JS reader on a hostile network
downloads ~23 KB of HTML instead of ~107 KB of JavaScript, and gets content
immediately.

Build cost: ~4s per route, so **≈111s for all 27 sitemap routes**.

### What the spike surfaced

1. **Transient client state gets baked in.** The first run captured the 7-step
   onboarding tour into the static HTML — a no-JS reader would have seen a
   popup they could not dismiss. Fixed by seeding `localStorage` via
   `addInitScript` before the app mounts. Any client-only overlay needs the
   same treatment.
2. **Live-feed pages pre-render to an empty state.** `/intelligence` produced
   only 2,513 chars because its RSS feeds are fetched client-side. That is
   correct behaviour, but those pages keep needing JavaScript for their value
   and should probably be excluded from pre-rendering.
3. **Hydration is clean.** React 19 re-attached to the pre-rendered markup with
   zero console errors on both content routes. The errors on `/` were RSS
   fetches blocked by the sandbox network, not hydration.

### If a proper SSG is preferred over post-build snapshotting

Only **~5 files** touch a browser global on the render or init path and would
need a guard:

```
contexts/ThemeContext.tsx        localStorage + window.matchMedia in useState initialisers
contexts/LanguageContext.tsx     localStorage in useState initialiser
components/EmergencyAlerts.tsx   localStorage in useState initialiser
components/QuickStartGuide.tsx   localStorage in useState initialiser
components/PWAInstallBanner.tsx  window / matchMedia in useState initialiser
```

An earlier count of 62 files was wrong: nearly all of those touch `navigator`
or `document` inside click handlers (clipboard copy, file download), which
never run during server rendering.

This is a much smaller obstacle than the size of the codebase suggests, and it
makes a real SSG (`vite-react-ssg`, or React Router 7's own `prerender`
option) a genuine alternative to snapshotting rather than a rewrite.

### Why this reframes the upgrade plan

Pre-rendering, in one change, addresses four things listed separately as
long-term goals in `_agents/TODO.md`: **Offline Mode**, **Mirror Sites**,
**Tor Hidden Service** and **IPFS Integration**. Static HTML is trivially
mirrorable to an onion service, to IPFS, to a USB stick, or to paper. A
JavaScript bundle is not.

It also means **Tailwind 4 should ride along with this work**, not be done as
its own project — §6's largest deferred item becomes part of a change that has
a mission justification rather than a maintenance one.

---

## 13. Known debt, deliberately deferred

Recorded here rather than acted on, per the owner's decision on 2026-09-19.

### Two-tier content provenance

The integrity apparatus — freshness guards, `last_verified`, source-URL health
checks, CCP-media never-cite enforcement, `DataExport`, the public API, the
data changelog — all operates on `src/data/*.json` (551 KB, ~340 records).

**38 components hold 14,081 lines of content that sits entirely outside it.**
WorldThreatMap (59 records), SafetyChecklist (47), ConfuciusInstitutes (40),
LegalResourcesHub (33), IPACMembers (31), MemorialWall (victims' names).

Of six sampled, **none carries a verification date** and only one
(`MemorialWall`) has any source field. None is covered by a freshness guard,
exposed through the API, or included in exports. Nothing tells a reader which
tier they are looking at.

The thoroughness of the JSON machinery is what hides this: guards going green
says nothing about half the content.

### Data-shape residue

Ten datasets (340 records) are still in raw research-pipeline shape,
`{input, output, error}`, where `input` is the original research query
(*"Jimmy Lai - Hong Kong media owner, Apple Daily founder, arrested 2020"*) and
`error` is always an empty string. That residue is **~5-6% of every data file**
and ships to users in the bundle. Normalising it would also let schema
validation replace a share of the 737 hand-written data assertions.

### Field naming split

The same concept is spelled two ways: `last_verified` in seven datasets,
`lastVerified` in `emergency_alerts.json` and `live_statistics.json`. Worth
settling whenever the schema work happens.

### A correction to an earlier assumption

An initial hypothesis that the test suite had become a bureaucratic conformance
harness was **wrong** and is recorded here so nobody re-derives it. Measured
composition of the 3,521 counted assertions:

| Bucket | Tests | Share |
|---|---|---|
| Component & page behaviour | 2,553 | 72.5% |
| Data & dataset assertions | 737 | 20.9% |
| Conformance / meta / lint-as-test | 231 | 6.6% |

The suite is mostly genuine behaviour coverage. It is not the problem.

---

## 14. Deployment is already automated — by Cloudflare, not GitHub Actions

Found from the PR event stream rather than the repository, which is why it was
missed in the first pass.

Pushing to this branch produced three `cloudflare-workers-and-pages[bot]`
comments reporting **successful production-service builds** for commits
`a72ad38`, `b4b32cf` and `1eeb661`, each with a commit preview URL and a
branch preview URL. Meanwhile GitHub Actions shows **no `deploy.yml` runs at
all** — only `ci.yml`.

So **Cloudflare Workers Builds owns deployment**, via the Git integration,
building from `wrangler.jsonc`. Nothing in the repository says so: there is no
workflow, and neither `CLOUDFLARE_DEPLOY.md` nor the agent handoff mentions
it, which is why the first pass assumed the stale GitHub Pages workflow was
the deploy path.

The Cloudflare Workers deploy workflow written earlier in this audit has
therefore been **deleted**. Had anyone later added `CLOUDFLARE_API_TOKEN` as
an Actions secret, every push to `master` would have deployed twice — once by
Cloudflare Builds and once by Actions, racing each other.

**What this means going forward**

- Deploys happen automatically on push. No secrets to configure; item 6 in §9
  is withdrawn.
- Branch pushes get preview URLs, so changes can be reviewed on a real
  Cloudflare deployment before merge — the branch preview for this work is
  `claude-project-audit-modern-ebde-global-anti-ccp-resistance-hub.stane203.workers.dev`.
- `ci.yml` and `content-freshness.yml` stay in GitHub Actions. Testing and
  deployment live in different systems, which is fine, but worth knowing: **a
  red CI run does not block the Cloudflare deploy.** If gating deploys on tests
  matters, that has to be configured on the Cloudflare side.
- This should be written into `CLOUDFLARE_DEPLOY.md`, which currently describes
  manual `npx wrangler deploy` as the deployment method.

---

## 15. Pre-rendering: implemented (WIP)

> **Superseded in part by §17.** This section's explanation of *why* React
> hid the content — "React can only defer a subtree if there is a boundary
> to defer to" — is wrong. The real cause was a size threshold, and the
> workaround described here (removing the boundary during SSR) is no longer
> in the code. The measurements are accurate; the diagnosis is not.

Built 2026-09-19 after the §12 spike. **Static generation, not browser
snapshotting** — Cloudflare Workers Builds preinstalls Node but no Chromium,
so the snapshot approach measured in §12 could never have run at deploy time.

### What it does

`vite build` now runs `scripts/prerender.mjs`, which builds a small SSR bundle
and renders every route from `public/sitemap.xml` to real HTML using
`prerender()` from `react-dom/static`. No browser. **27 routes in 0.9s** —
against ~111s for the Chromium approach.

`/prisoners`, measured in a browser with JavaScript disabled:

| | visible text |
|---|---|
| before | 2,186 chars (the noscript notice, and nothing else) |
| after | **11,336 chars** — the prisoner database, readable |

Jimmy Lai, Ilham Tohti and Gao Zhisheng all render without JavaScript.

### The part that was not obvious

`prerender()` alone was not enough. With a `<Suspense>` boundary around the
routes, React put the **entire page** inside `<div hidden id="S:0">` with a
`$RC()` script to swap it in, and emitted the `$ loading` fallback in its
place. The content was in the HTML but invisible without JavaScript — so the
first working version still showed readers an empty page.

React can only defer a subtree if there is a boundary to defer *to*.
`RouteBoundary` in `src/App.tsx` therefore renders its children bare when
`import.meta.env.SSR`, leaving React nowhere to defer and forcing it to wait
for the lazy route and inline the markup. The browser keeps the real boundary.

A build-time guard fails the build if `$ loading` ever reappears in a
pre-rendered route, because that regression is invisible to anyone testing
with JavaScript on.

### Known limitations

1. **41 inner sections still defer.** Components with their own nested
   `<Suspense>` still land in `<div hidden>` and need JavaScript. Page-level
   content is inlined; some sub-sections are not. `/prisoners` inlines its
   database; `/take-action` and `/education` inline less.
2. **Hydration reports React error #418.** The server tree has no route-level
   Suspense boundary and the client's does, so React discards the markup and
   re-renders on the client. Everything works and nothing is lost relative to
   before — JavaScript users were already fully client-rendering — but the
   hydration saving is not yet realised.
   The fix is to keep the boundary on both sides and stop the pages
   suspending: resolve route components eagerly in the SSR build only (an
   `import.meta.glob` page registry aliased per environment), so the boundary
   exists in both trees but never defers. Not done yet.

### Supporting changes

- `src/utils/ssr.ts` — `readStoredValue`, `matchesMediaQuery`, `isBrowser`,
  and `useBrowserValue` (a `useSyncExternalStore` wrapper for values that
  legitimately differ between server and client).
- Eight components read a browser global on the render path and were guarded.
  The §12 estimate of "~5 files" was **wrong**: the scan missed
  `useState<T>(...)` calls because the regex did not allow a generic type
  parameter. `MemorialWall`, `NotificationCenter` and `SafetyChecklist` were
  found only when the build crashed on them.
- `QuickStartGuide` renders nothing during pre-render, via `useBrowserValue`,
  so the onboarding tour is not baked into static HTML where a reader without
  JavaScript could not dismiss it. It still appears normally for everyone else.
- `main.tsx` now calls `hydrateRoot` when markup is present, `createRoot`
  otherwise.
- The `<noscript>` block was rewritten again: it previously said the site
  needed JavaScript to show content, which pre-rendering has made untrue.

### Platform question: should this move to Cloudflare Pages?

**No.** Cloudflare's own guidance is Workers with static assets for new
projects; Pages gets bug fixes while Workers gets the roadmap, and the
official migration guide runs Pages → Workers, not the reverse. This project
is already on the recommended platform, and `api/worker.js` would have to be
rewritten as Pages Functions to move. The only reason to think otherwise was
`CLOUDFLARE_DEPLOY.md` describing Pages, which was simply wrong and is now
corrected.

---

## 16. Attempted and reverted: SSR-only eager page registry

> **Superseded by §17.** The measurements below are real and repeatable.
> The cause they were attributed to is not, and "What would actually work"
> below is wrong — it was tried in full and changed nothing. Read §17.

Tried 2026-09-19, measured, reverted. Recorded so nobody spends the time again.

§15 said the fix for the React #418 hydration mismatch was to keep the
Suspense boundary on both sides and stop the pages suspending, by resolving
route components eagerly in the SSR build only. That was built: a
`src/registry.ts` (lazy, browser) and `src/registry.server.ts` (eager,
pre-render), selected by an `@app-registry` alias pointing at one or the
other per build, with `RouteBoundary` restored to always rendering
`<Suspense>`.

**It fixed the mismatch and broke the thing that matters.**

| | before | after the registry |
|---|---|---|
| React #418 | present | **gone** |
| `<div hidden>` blocks | 41 | **67** |
| routes emitting `$ loading` | 0 | **all 27** |
| `/prisoners` text without JS | 11,336 chars | **1,906** — shell only |

### Why

Making the *pages* eager is not enough. Around 80 sub-components inside the
pages are still `React.lazy` with their own Suspense boundaries. Once a
route-level boundary exists again, the first inner component that suspends
defers **the entire route subtree** to that boundary — pages included. The
eager page registry removed one source of suspension while leaving eighty.

With no route boundary, React has nowhere to defer to and must wait, which is
exactly why the shipped version inlines the content.

### What would actually work

Every lazy component reachable during a render must be eager in the SSR
build — the ~80 sub-component `lazy()` calls inside page files as well as the
route components. Then nothing suspends, the boundary can return to both
trees, hydration matches, and all 41 currently-deferred sections inline too.

That is a mechanical sweep of roughly twenty page files, moving their
`lazy()` declarations into the shared registry. It is the right end state.
It was not attempted here because a half-done version is worse than none, as
the table above shows.

### The trade-off as it stands

Shipped: readers without JavaScript get the content; readers with JavaScript
get a hydration mismatch and a client re-render. Since they were fully
client-rendering before this work anyway, nobody is worse off than the
starting point and the at-risk readers are much better off. That is the right
side of the trade to be on while the sweep is outstanding.

**Measure before believing.** Both the #418 fix and this revert were decided
by numbers from a real browser with JavaScript disabled, not by reasoning
about React's behaviour. The reasoning was wrong twice.

---

## 17. The actual cause: `progressiveChunkSize`

Resolved 2026-09-19. **§15 and §16 both had the mechanism wrong.** This is
what was really happening, and the fix is one line.

### The symptom

Two things were outstanding after §15:

- 41 sections across 7 routes were written into `<div hidden>` and needed
  JavaScript to appear.
- Hydration reported React #418 on every route, because `RouteBoundary` had
  to omit its `<Suspense>` during the pre-render while rendering it in the
  browser, so the two trees did not match.

Both were blamed on `React.lazy`: the theory was that a lazy component
suspends, React defers it, so the cure was to make every lazy component eager
during the pre-render. §16 called that "the right end state".

### It was tested in full, and it changed nothing

A Vite plugin was written that rewrote **all 120** `lazy(() => import(...))`
call sites in the server bundle to static imports — every route component and
every sub-component, the whole sweep §16 asked for, not half of it.

The pre-rendered output was **byte-for-byte identical**. Still 41 hidden
blocks, still the same character counts on every route.

So `React.lazy` was never the cause. It could not have been: `prerender()`
from `react-dom/static` *waits* for suspended content — that is the entire
difference between it and `renderToString`. A three-case probe confirmed it
inlines a synchronous child, a microtask-suspended child and a
`setTimeout`-suspended child alike.

### What it actually is

Isolating the seven suspect components one at a time made the pattern
obvious:

| component | rendered bytes | deferred? |
|---|---|---|
| `NotificationCenter` | 26,142 | yes |
| `NewsDigest` | 15,221 | yes |
| `LiveStatistics` | 14,252 | yes |
| `RecentUpdates` | 8,616 | no |
| `EmergencyAlerts` | 6,624 | no |
| `UrgentCaseTimer` | 760 | no |
| `NewsAggregator` | 399 | no |

The line is between 8,616 and 14,252 bytes. React's streaming renderer
outlines a Suspense boundary — writes the fallback in place and parks the
real markup in a trailing `<div hidden>` for a `$RC()` script — when the
boundary's markup exceeds **`progressiveChunkSize`, which defaults to 12,800
bytes.** It does that whether or not anything suspended. Nothing in this app
was suspending at all.

The threshold is a *streaming* optimisation: on a slow connection it lets the
browser paint the shell before a large section has finished. At build time
there is no shell to paint sooner — the file is written whole either way.
All it bought us was that the **largest** sections disappeared for readers
without JavaScript, because size was the trigger.

### The fix

```js
prerender(tree, { progressiveChunkSize: Number.MAX_SAFE_INTEGER, onError })
```

One option in `src/entry-server.tsx`. With it:

- **0 deferred sections**, down from 41.
- `RouteBoundary` renders a real `<Suspense>` on both sides again, so the
  trees match and **React #418 is gone**. The routed page is far over 12,800
  bytes, which is why restoring the boundary had deferred all 27 routes in
  §16 — nothing to do with suspension either.
- The three warm-up render passes in `entry-server.tsx` are deleted. They
  existed to pre-resolve lazy imports, which was never the problem.
  **27 routes in 0.5s**, down from 0.9s.

### Measured in a real browser with JavaScript disabled

| route | before | after |
|---|---|---|
| `/take-action` | 3,355 | **69,908** |
| `/data-sources` | 4,919 | **28,147** |
| `/education` | 2,991 | **24,603** |
| `/` | 2,519 | **11,005** |
| `/prisoners` | 11,390 | **16,101** |
| `/resources` | 3,932 | **9,451** |
| `/security` | 1,968 | **3,996** |

Chow Hang-Tung's record was **absent** from `/prisoners` without JavaScript
before this and is present now. Hydration errors went from one on every route
to none.

### A measurement trap worth writing down

`vite preview` SPA-falls-back to `dist/index.html` for any path it does not
recognise, so **every route returns the Dashboard** and all of them measure
identically. The first run of this verification reported 11,005 visible
characters for all nine routes and a hydration error on routes that did not
have one. Cloudflare Workers Static Assets resolves `/prisoners` to
`dist/prisoners/index.html`; `vite preview` does not. Verify against
something that resolves folder indexes the way production does.

### What this cost, and the lesson

Three diagnoses, two of them wrong, both stated confidently in this document
with correct measurements attached. The measurements were never the problem —
every number in §15 and §16 is reproducible. The problem was explaining them
by reasoning about React's behaviour instead of testing the explanation.

The thing that broke it open was cheap and should have come first: render one
component at a time and look at where the boundary falls. Twenty minutes,
and it produced a table no amount of reasoning about Suspense would have
produced.

**When an explanation predicts a fix, build the fix and check the prediction
before writing the explanation down.** The §16 sweep was a day of mechanical
work justified entirely by an untested theory. Testing the theory took one
build.

---

## 18. Site-quality sweep: test the site the way its readers use it

In September 2026 the owner asked for the site itself to come first — how it
operates, how clean and useful it is — ahead of content re-verification
(P7, paused until October; see §11). This section records what that sweep
found and changed.

One thread runs through all of it. Every earlier check ran the way
developers run checks: JavaScript on, a fresh browser profile, storage
allowed, eyes on the screen. This site's readers are often none of those.
Almost every significant bug below was invisible under that default setup
and obvious the moment the test was set up like a reader: JavaScript off (Tor
Browser on Safer or Safest), returning with saved state, a hardened browser
that blocks site data, a screen reader.

### Third parties and the CSP

| | before | after |
|---|---|---|
| RSS feeds | fetched by the **reader's browser** through `api.rss2json.com` and `api.allorigins.win`, which saw the reader's IP and interests and chose the text rendered | fetched by the Worker (`/api/v1/feed?source=KEY`, allowlist only, fresh request, 10-minute edge cache) — `a8a5158` |
| CSP violations | 4 | 0 — `28ea7fd` |
| Service worker | shipped in every deploy, **never once registered** (inline script refused by the CSP) | registers and activates |
| Third-party hosts per page view | fonts.googleapis.com and two feed proxies | none |
| Readers' IPs in the API Worker's rate limiter | kept until that IP came back, or until 10,000 others had arrived | forgotten within two minutes of the last request — `ef1c9cb` |

### Content that needed JavaScript

React-state tabs render only the active panel, so every other panel was
missing from the pre-rendered HTML. The fix throughout is `DisclosureSection`,
a native `<details>` that opens without any script.

| where | before | after |
|---|---|---|
| `/take-action` | 147.8 mobile screens, fifteen tools stacked | 14.6 — `e04cfb6` |
| `/education` | 6 of 22 sections reachable without JS; 58.8 mobile screens | 22 of 22; 9.5 — `50b4ea9` |
| 16 profile pages | 1 of 5 sections without JS, **Sources absent** | 5 of 5 — `8ccb0e8` |
| `/security` | 4,367 pre-rendered characters | 28,030 — `f049dc8` |
| `/intelligence` | 2,404 (only the live feed, which cannot work without JS) | 70,542 — `f049dc8` |
| 15 embedded components (region panels, trackers, guides) | default view only | every view — `8f41daf` |
| Safety checklist, contact-your-representatives, phrase guide | 1 of 6 safety categories; US links and 1 of 7 letters only; 1 of 5 languages | all of each |

### Controls a screen reader can name

- Twenty-one search boxes and filters had generic or wrong names:
  `/education` had seven boxes all named "Search", and a facility-type filter
  was announced as "Region filter". Each is now named for what it does —
  `241ca08`.
- The safety checklist's ten tick boxes had no name at all. Each is now a
  checkbox named after its item, with its state — `3b7270d`.
- `scripts/prerender.mjs` fails the build when a page has two form controls
  sharing a name, or a button with no name.
- The skip links, the first thing a keyboard or screen-reader user meets on
  every page, read "skipToMain" and "skipToNav": they looked up keys that
  live under `accessibility.*`, and `t()` returns the key when a lookup
  misses. The tests accepted either text. A test now resolves every `t()`
  key in `src/` — `33e7dec`.
- Sixteen rows of filter buttons were marked up as tab widgets over a
  single list, so a screen reader announced "tab, 1 of 6" and promised a
  panel for each. They are groups named for what they filter ("Filter
  sanctions by country"), of buttons that say whether they are on (P8). A
  test fails on any tab role in `src` — `efbeaef`.

### Returning readers and hardened browsers

- **Hydration broke for returning readers.** Anyone who had dismissed an
  alert, ticked a checklist item, lit a candle, or chosen any theme but dark
  made React discard the page on every visit and render it again (#418). The
  theme case covered every page. In Chromium, 5 of 8 returning-visitor cases
  failed, and 0 after. `useStoredString` and `useStoredJson` in
  `src/utils/ssr.ts` render the default while hydrating and apply the saved
  value straight afterwards — `49959a1`.
- **Blocked site data broke every page.** With storage blocked, every page
  became a 71-character error screen, because `LanguageProvider` read
  `localStorage` unguarded at the root. It now renders in full with no errors
  — `65a7c4e`.
- **Reading left traces.** A first-time reader browsing five pages had three
  keys written without acting on anything; one of them, `rss_feed_cache`,
  held the fetched headlines. On an inspected device that is a list of
  articles about repression. Before `49959a1` the theme and checklist keys
  were written too. Now nothing is stored until the reader changes
  something, saving the default deletes the key, the feed cache lives in
  memory, and `main.tsx` tidies what earlier versions left — `65a7c4e`.

### Bugs this sweep introduced, and caught

- The script that converted the 15 components turned every
  `{view === 'x' && (…)}` block into a section, including four that held only
  the filter dropdown for that view. The result was stray collapsibles
  containing a lone `<select>`. It can't tell a panel from a panel-specific
  control. After a transform like that, scan for sections whose body is only
  form controls, and for duplicate section titles.
- `ResearchDashboard` fed one status filter to two dropdowns with different
  status lists. Tabs hid that, although only just: the filter was never reset
  on a tab switch. With both lists on screen it would have emptied one.
- **Every disclosure inside an open section looked open.** Tailwind's
  `group-open:` matches any open `.group` ancestor, and the conversions nest
  cards inside sections inside sections. Closed cards showed the "open"
  chevron, closed case studies offered "Close the case ↑" with their summary
  hidden, and `DisclosureSection`'s `group` lit up every `group-hover:` card
  in a section at once. 137 elements on twelve routes showed the wrong
  state. `summary-open:` (`details[open] > summary &`) replaced it, and a
  test keeps `group-open:` out — `e030323`. No test or text measurement
  could see this. A screenshot of one closed card did.
- **Card checks passed on no cards.** `cardsIn(section).forEach(expect…)`
  passed on the old components, which render no cards before a click: six
  such checks proved nothing. `cardsIn()` now fails on an empty section —
  `bf9198d`.
- **Headings inside summaries.** A `<summary>` may hold phrasing content,
  plus a heading only as its direct child. The conversions left 33 headings
  nested inside summary layout spans (30 company names, 3 case names).
  Browsers render that without complaint, so nothing showed.
  `scripts/prerender.mjs` now fails the build on a summary that holds block
  content or a nested heading. Run before the fix, it found exactly those 33,
  plus 10 in a conversion then in progress — `ba05696`.

### Keyboard, #links and hydration

- **Keyboard users never met the skip links.** `ScrollToTop` moved focus
  to `<main>` 100ms after every page load, so the first Tab went past "Skip
  to main content" and the whole header. It also scrolled to the top, so a
  link to a `#section`, such as the survivor stories' share link, opened
  3,654px above its target. The page a reader arrives on is now left alone
  — `2dbf8b3`.
- **The skip links overlapped.** Once revealed, the second link ran off a
  390px screen. Each now slides into view only while focused, and "Skip to
  navigation" appears only where the sidebar exists — `2dbf8b3`.
- **Pages flashed their loading screen while hydrating.** Pages load their
  code lazily. Any update from above that reached a page still waiting for
  its code made React throw the pre-rendered page away and show "$ loading
  system" until the code arrived. The theme read the colour scheme for every
  theme, so every light-mode reader triggered it, on 10 of 12 routes. So did
  every reader with a saved theme or language. Now only the "system" theme
  reads the colour scheme. Both providers apply a saved choice through
  `useDeferredValue` with a stable context object, and the change waits
  until each page has its code — `2dbf8b3`, `327fa8e`. Nothing logged an
  error. A `#link` landing in the wrong place was the only sign.

### The days after the build

Every check above ran on the day of the build. Readers arrive on any day
after it, and the page treated those days differently.

The pre-render computed everything that depends on "now" from the build's
clock: day counters ("2,041+ days detained"), "verified N days ago", ages,
today's date on the home page, the footer's year. The reader's browser
computed them again from its own clock, and wherever they disagreed React
discarded the pre-rendered page and rendered it again (#418). Measured in
Chromium against the built site, with the browser clock moved forward:

| visit | routes that failed hydration |
|---|---|
| 3 days after a build | 11 of 27: `/`, `/data-sources`, `/prisoners`, `/take-action` and seven profiles |
| after New Year | 27 of 27 (the footer's "© year") |
| the day of the build, west of UTC | `/take-action`: its source dates, parsed as UTC, showed a day early |
| after any of these fixes | 0 of 27, at 0, 3, 60 and 400 days, in five timezones |

`useClock` (`src/utils/ssr.ts`) gives every page one moment to render with.
While pre-rendering and hydrating it is the moment of the build, which the
pre-render writes on `#root` as `data-rendered-at`. Straight afterwards it
is the reader's clock. Ages and day counts are worked out in UTC, so the
build and every reader get the same answer for the same moment. A reader
without JavaScript keeps the page as built, so whatever the build-time
value would make false waits for the reader's clock: today's date, "N days
ago" (until then, the date itself), a ticking countdown (until then, the
event's date). Counts written as a minimum, "2,041+ days", stay true and
stay as built — `737f5a0`.

`ssr-later-visit.test.tsx` renders each affected component as the build
does and hydrates it 3, 60 and 400 days later, and west of UTC. It fails
against each old component, and the date tests fail against the old date
maths in five timezones.

### Phone width

At 390px, 171 text elements on five routes ran past a box that clipped them.
None do now. Tables scroll sideways, rows wrap and long tokens break. Text
that was cut on purpose now shows in full: truncated cities, clamped
government responses, and sanctions text cut at 100 characters — `fd10bd7`.
A second pass lifted 28 more cuts. Previews in summaries now expand when
opened, and cut text elsewhere wraps — `dce786e`. Tests fail on a table
placed directly in an `overflow-hidden` box, and on a clamp in a summary
that does not lift when opened.

### A threat assessment that never saw its data

Two components checked police stations for `'ACTIVE'`, but the data says
`'OPERATING'`. The four operating stations (Belgrade, Sydney, Johannesburg,
Dar es Salaam) counted for nothing. The diaspora advisor told a reader in
Australia their risk was LOW, with no warning about the station in Sydney.
The tracker rated three of the four countries LOW. Both now compare against
`STATION_STATUS`, which the data test checks too — `1666180`. A scan of
every status comparison against the values the data uses found no other
mismatch.

### Expanders

Tabs were the visible half of the problem. Card expanders (a React-state
button with `aria-expanded`) hide their details the same way, one level
down. There were 941 on the pre-rendered pages. Opening each one on its own
in Chromium, they hid **+55%** of the text on a profile page, **+94%** on
`/security` and **+92%** on `/intelligence`. A first, bulk measurement said
+2–5%, because single-open components close each card as the next opens.
Each card became a native `<details>` (P9, now closed in `_agents/PARKED_WORK.md`).
Readable without JavaScript, every section open:

| where | before | after |
|---|---|---|
| Jimmy Lai's profile (all 16 now share `ProfileTimeline`) | 6,719 | 11,803 — `638cf15` |
| `/security` | ~38,400 | 74,930 — `50bbd04` |
| `/prisoners` (prisoner rows, case files, then the card grid and memorial) | 16,645 | 120,415 — `7d1a4e7`, `d136284` |
| `/intelligence` (ten trackers, the Influence Network, the threat map, officials, facilities) | 179,612 | 407,235 — `170cbb6`, `68e2378`, `89b2b5c`, `d136284`, `2b63161` |
| `/education` (then the timeline's 41 events) | 87,289 | 179,734 — `051592c`, `e9b4c47`, `d136284`, `d7c399c` |
| `/take-action` (then company responses and alternatives) | 78,929 | 127,306 — `051592c`, `e9b4c47`, `d136284`, `d7c399c` |
| `/` (the update and notification feeds, then the emergency alerts) | 11,565 | 52,070 — `e9b4c47`, `d7c399c` |
| `/resources` | 10,000 | 30,725 — `051592c` |
| `/directory` | 9,814 | 12,150 — `bf86398` |
| `/data-sources` | 29,007 | 65,973 — `bf86398` |

Of the 941 `aria-expanded` elements in the pre-rendered pages, 56 remain,
and all are controls, not hidden content: the language picker (twice on each
of the 27 routes), the letter generator's prisoner picker and the
case-timeline combobox.

That count missed five more, which used no `aria-expanded` at all. A scan for
click handlers on elements that are not controls found them — `d136284`:

- the `/prisoners` card grid, which showed 15 of 64 cases, each opening a
  JavaScript-only modal;
- the memorial wall's modal;
- the academic experts' cards, each a `<div>` that no keyboard could reach;
- the threat map's regions, and its hotspots, which appeared only on mouse
  hover;
- the quick facts, copied by clicking a `<div>`.

What still takes a click on a non-control: modal backdrops, the map's region
shapes (their content is in the list below the map), and the case timeline's
listbox options.

Both counts missed eight more, behind real `<button>`s with no
`aria-expanded`. A third scan, for state that a click sets and that then
gates markup, found them:

- `/education`'s timeline showed one event at a time in a panel opened by
  its dot. None of the 41 events' details, and 9 of their descriptions,
  was on any pre-rendered page. The events are a list of native
  `<details>` now, and each dot is a link to its event — `d7c399c`.
- The home page rendered 2 of its 4 live emergency alerts, and each
  alert's details only on a click — `d7c399c`.
- `/take-action`'s company tracker hid all 30 companies' responses, and the
  forced-labour list 19 lists of ethical alternatives — `d7c399c`.
- `/intelligence`'s officials and facilities databases replaced their list
  with a detail view when a card was clicked: 34 officials'
  responsibilities, actions and sanctions, and 11 facilities' evidence.
  Each card is a native `<details>` — `2b63161`.

`DisclosureSection.test.tsx` now fails on disclosure-style state gating
markup (`{isExpanded && …}`, `{showAll && …}`) and on a view swapped in by
a selection. Run against the old components, they name all eight.

### What the conversions turned up

Rewriting each component exposed faults that had nothing to do with
JavaScript, and that no test had caught:

- **Lists cut short.** The Influence Network's region sections listed 8 of
  29 sanctions and 8 of 21 events without saying so, and 10 of 36 prisoners
  with a "+ 26 more" that led nowhere: 76 entries no reader could see, with
  JavaScript or without. Inside a closed `<details>` a cap saves no room, so
  the caps are gone and each title's count matches its list — `89b2b5c`.
- **Controls that did nothing.** A scan for buttons with no handler found
  seven that did nothing for anyone. Among them: every headline in the live
  feed carried a share and a bookmark icon with no handler and no name, and
  the Activist Toolkit's 20 "Download" buttons pointed at `#`, because no
  file was ever made (Q20). The share links on `/take-action` shared an
  empty URL to every reader without JavaScript: the URL came from
  `window.location`, which pre-rendering does not have — `6d686d2`.
- **Invalid markup that looked fine.** Each directory card was a `<button>`
  wrapping the organisation's website link, so the link was missing from the
  page without JavaScript — `bf86398`. VictimStories opened each story in a
  modal only JavaScript could render, with no focus handling and a close
  button named "✕" — `e9b4c47`.
- **A survivor's words replaced by a filter.** Both quotes attributed to
  Tursunay Ziawudun had her words about sexual violence replaced with
  "China", in an entry marked verified. They were removed rather than
  rewritten from a secondary summary; Q19 asks for them word for word from
  the BBC report — `461a6af`.
- **Phone width.** In the Influence Network, sanction badges ran past the
  card edge at 390px and overlapped officials' names, and positions were cut
  to "Vice ...". Rows wrap now, and nothing there is truncated — `89b2b5c`.
  The rest of this is P10.

### The Dashboard

The first page every visitor sees (P6) — `3421899`.

- **Each alert three times.** The notification feed at the foot of the page
  repeated every emergency alert the banner at its top already showed. It
  checked only `active`, not the expiry date, so two alerts that had expired
  in August still read as current there. Dismissing an alert in the banner
  left it in the feed. The feed no longer lists alerts; while any is live,
  it points to the banner.
- **A tour over the alerts.** The quick-start guide opened by itself on
  every first visit. At 390 px it covered a quarter of the screen, over the
  first alert's sources. It now opens by itself only at 1024 px and wider.
  On smaller screens its button waits in the corner, and the button has a
  name.
- **"sec, link".** On phones, the header's link to `/security` read "sec",
  which was also its whole accessible name. It is named "Security".
- **Three more places ignored the expiry date.** `/education`'s analytics
  counted "6 active" alerts when four were current. The embed widget on
  `/data-sources` built its alert banner from any alert flagged active. The
  API called its alerts dataset "Active emergency alerts" while serving
  expired ones too. The first two now use `getActiveAlerts(now)`; the API's
  description now says what it serves. The two alerts that expired in
  August are flagged inactive — `0961d63`.

The page's length is the owner's design call and stays in P6.

### Things the site said that were not so

Most of this sweep was about whether readers could reach what the site
says. This part is about whether what it says is true. None of it needed
new research: each statement contradicted the site's own data, or
described something that does not exist.

- **Courses and downloads that were never made.** `/education` opened with
  "Total Courses 5 — Comprehensive modules", "Resources 5 — Downloadable
  materials" and "Topics Covered 20+" (the data lists 19). Below them were
  five course cards with durations and lesson counts, and five PDFs with
  file sizes. Every course ended "Course content coming soon", every
  download was a disabled icon, and the sizes were invented. The cards were
  also buttons that showed each course's topics only with JavaScript. The
  page now opens with its real sections. The outlines sit in one closed
  section at the end, labelled as never written, until the owner decides
  (Q21). `/resources` advertised "8 Courses", and "21 Books" over a reading
  list of 20. The meta description and the structured data promised
  "interactive courses", and the site search "courses" — `88ecdcc`.
- **A network that is not one.** `/community` called itself a "Community
  Support Network — Mutual aid network connecting activists with volunteers
  and resources". Its four "support resources", among them an "Emergency
  Relocation Guide", were cards that led nowhere. Three now go to the
  sections that cover them: the emergency procedures, the diaspora
  mental-health listings and the legal resources hub. Nothing on the site
  covers the fourth, fundraising, so that card is gone. The site search
  offered "Contact Us — Send a message to the Resistance Hub team", through
  a contact form that has never been connected (Q15) — `e01fa36`.
- **Counts typed in by hand.** The profiles index said "65 total cases in
  database" for six months after a duplicate record was removed; the
  database holds 64 — `efbeaef`. Its test pinned 65, as others pinned "21
  Books" and "20+". Those tests now read the count from the data, or from
  the list it counts.
- **Profile pages behind their records.** Re-verifying a prisoner record
  never touched the person's profile page, which retells the record in its
  own words. After September's re-verification, Chow Hang-Tung's page still
  said she was on trial: she was sentenced to 7 years 3 months on 11
  September. Joshua Wong's page said he had not entered a plea; he pleaded
  guilty on 2 September. Gao Zhisheng's kept the "last seen" wording his
  record had corrected to a seizure by police. Each page now says what its
  record says, from the sources recorded there. A new test names the
  verification each page was last checked against, and fails when a record
  is re-verified after it — `c5719af`.

- **"Last updated: today".** The research dashboard said "Last updated"
  over the moment its code loaded, so it told every visitor the research
  had been updated that day. The same fault as the one fixed at the start
  of this audit, in another component. The claim is gone — `737f5a0`.
- **Dates more precise than their sources.** A source dated "2024-03" was
  shown as "Published: Mar 1, 2024", 30 times on `/take-action`, and one
  dated "2020" as "Jan 1, 2020". Sources now read as precisely as they were
  written — `737f5a0`.
- **Numbers typed in once.** The Panchen Lama's page gave his age and years
  missing as 36 and 30; he turned 37 in April, and May marked 31 years. The
  directory's "Years Combined" was the current year minus the oldest
  founding year: the age of one organisation, not a sum. Both are now what
  they say. The directory shows the oldest founding year, 1921 — `737f5a0`.
- **Facts kept but never shown.** Twelve profile pages held each person's
  sentence and present location in their `PROFILE` objects without
  rendering them, so a correction made there changed nothing on screen.
  Joshua Wong's page never said he is held in Stanley Prison, nor Gui
  Minhai's that China will not say where he is. Every page now shows where
  the person is, their sentence and their nationality, each checked
  against the verified record first; a test fails on any `PROFILE` field a
  page does not show — `363f695`.

Two guards came out of this. The build fails on a link to a section
(`/security#guides`) whose id is not on the page it names — `e01fa36`. And
`data-profile-review.test.ts` sends each re-verification back to the page
that retells it.

### Lessons

1. **Test as the reader is.** Add a returning-visitor profile, a blocked-storage
   profile and a JavaScript-off profile to any browser check, not only the
   fresh default. Each found real bugs no other check could.
2. **Mutation-test every new guard and regression test.** Put the bug back
   and watch it fail. All the new tests here fail against the old code, and
   both build guards fail the build when their bug is reintroduced.
3. **A storage key is a disclosure.** On this site, what a page writes to
   the reader's browser is part of its security surface, not an
   implementation detail.
4. **Look at it.** jsdom computes no CSS, and character counts cannot tell
   an open chevron from a closed one. After any change to how something
   looks in a given state, screenshot that state, at phone width too.
5. **Scan for the behaviour, not the attribute meant to go with it.**
   Counting `aria-expanded` found the expanders that announced themselves.
   Five that did not showed up only in a scan for click handlers on
   elements that are not controls, and eight more only in a scan for
   state that a click sets and that gates markup. Each scan approximated
   the behaviour ("content appears only after a click") and missed what
   the approximation did not cover. The guards now check that behaviour's
   common shapes directly.
6. **Check code against the data it reads.** A literal the data never uses
   (`'ACTIVE'`) silently disables a branch. A test that only checks a label
   passes while the number beside it is always 0.
7. **Follow the small symptom.** A `#link` landing in the wrong place led
   to a hydration fault that logged nothing at all.
8. **A number in the text is data.** "65 cases", "21 Books", "8 Courses",
   "20+ topics": every hand-typed count checked was wrong, and three had a
   test pinning the wrong value. Derive it, or test it against what it
   counts.
9. **When a fact changes, find every place that repeats it.** The
   re-verified records were right, and the profile pages that retell them
   were not. Updating one copy of a fact updates only that copy.
10. **Test on a later day.** A pre-rendered page is read long after it is
    built. Moving the browser's clock forward a few days, then a year, and
    into another timezone found a fault on 27 of 27 routes that every
    check made on the day of the build had passed.

Remaining items are in `_agents/PARKED_WORK.md`.

---

## 19. Major upgrades (October 2026)

Five of P3's seven majors, one per commit, each checked with lint,
typecheck, the full suite, the build and its guards, and in Chromium by
hydrating all 27 routes some days after the build. Lockfiles were updated
with npm 12: npm 10 strips the `libc` fields from the native packages.

| Upgrade | Commit | What it turned up |
|---|---|---|
| ESLint 9 → 10, @eslint/js 10, react-refresh 0.5, globals 17 | `d25b0bc` | ESLint 9 was end of support. The new recommended set found four things, each fixed rather than switched off: a value always overwritten (`DetentionFacilities`); a default export nothing imported, the only way to reach two hooks nothing called (`Accessibility.tsx`, all removed); and two backend services that threw a new error without the one they caught, which they now pass as its `cause`. The workflows moved to `actions/checkout@v5` and `setup-node@v5`, which run on Node 24. |
| Vite 7 → 8, plugin-react 6, Vitest 4 → 5, jsdom 28 → 30, jest-dom 7 | `c0cafdc` | Vite 8 bundles with Rolldown, which takes `manualChunks` only as a function. The object form had never worked: under Vite 7 the `vendor-react` chunk was empty and React sat in the main chunk, 341 KB of the 350 KB budget (P5). The main chunk is now 147 KB; first-load JavaScript is about the same gzipped. Vitest 5 changed `Assertion<T>` to `Assertion<R, T>`, so jest-dom's matcher types stopped applying (48 typecheck errors). `src/test/jest-dom-matchers.d.ts` declares them on Vitest 5's `Matchers<R, T>`, and a deliberate misuse still fails to typecheck. |
| lucide-react 0.555 → 1.56 | `51c11f9` | 1.x dropped brand logos (`Twitter` became `AtSign`). One removed icon, `Chrome`, was imported but never drawn, and lint had not noticed: the TypeScript unused-vars rule ignored every capitalised name, a pattern meant for plain JavaScript, where core ESLint cannot see a component used in JSX. typescript-eslint can, so in `.ts` and `.tsx` the pattern only hid dead code. With it reduced to a leading underscore, lint found **79 unused names in 47 files**: icon imports, three components never rendered, an unused local interface in each of nine profile pages, and a `declare module 'react'` that typed `<style jsx>`, a Next.js idiom. All removed. |

Two remain. **TypeScript 7** is blocked: typescript-eslint supports TypeScript
below 6.1. **Tailwind 4** is optional since December 2026, when the `braces` advisory
stopped appearing (Q22). In October it was the only fix for the dev-only
`braces` advisory that kept CI's audit job red. Moving to it still needs a decision on
which browsers readers in China use.

The lesson: **an upgrade is an audit.** Two of the
three upgrades exposed a configuration that had been silently doing nothing
for months: a chunk split that split nothing, and a lint rule that ignored
the names it was meant to check. Neither failed anything until a major
version refused the old form.

---

## 20. The owner's decisions (22 October 2026)

The owner took the agent's recommendation on every open question. One commit
per decision, each with lint, typecheck, the full suite and the build; the two
that change pages were also checked in Chromium with JavaScript on and off.

| Q | Decision | Commit | What changed |
|---|---|---|---|
| Q23 | The Uyghur detention figure should say what its sources support | `5096587` | "1–1.8 million currently detained" became "more than a million detained since 2017, estimates up to 1.8 million". Zenz (2019), whose study the range comes from, gives 900,000 as a minimum and 1.8 million as a "speculative upper limit", and nobody has a current count. Ten places repeated the old wording; all now match. |
| Q21 | Drop the course outlines nobody wrote | `6c7fb71` | The `/education` outlines and `educational_modules.json` are gone. |
| Q20 | List a toolkit resource only once its file exists | `9377cb3` | The toolkit listed twenty files with sizes and Download buttons, and none existed. It now offers the seven letter templates, moved to `src/data/letterTemplates.ts`, as plain-text downloads that work without JavaScript. |
| Q16 | Archive `backend/` | `0b98814` | 36 files moved to the `archive/backend` branch; README, setup guides, ESLint and `.gitignore` no longer refer to them. |
| Q26 | The recent-updates feed shows reader-facing changes only | `44ab73f` | Internal audits, test counts and superseded notes removed (24 entries). One entry cited a UN report that could not be found, and one said Joshua Wong's appeal was dismissed when he never appealed: removed, and replaced with the HK 47 appeals judgment. Eight verified updates added, tool entries rewritten for readers, and a test keeps developer wording out. |
| Q27 | The Dashboard leads with alerts, figures and one call to action | `edbcd66` | 9,506 → 3,249 px on desktop and 19,139 → 5,769 px at 390 px. The other seven sections are closed `<details>`, so they open without JavaScript. The figures and detention dates, which were blank without JavaScript, now show. |

**Redone in December.** Q16, Q26, Q27 and these notes were finished in October
but not pushed, and were lost when the session moved to a new container. They
were redone on 24 December from the session log, so their commits date from
then. Push each step as soon as it passes.

Still with the owner: a domain (Q12), disabling GitHub Pages (Q14), whether
the forms are wanted (Q15), closing the Dependabot PRs after the merge (Q17),
the BBC text for Ziawudun's quotes (Q19), and three new questions (Q24, Q25,
Q28). Q18 is agents re-verifying content, which continues.
