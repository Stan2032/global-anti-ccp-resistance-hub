# Parked Work

> Started: Session 281 (2026-09-19)
> **Purpose:** Work that is understood and scoped but deliberately not done yet.
> Each entry says what, why parked, and what picking it up involves — enough
> to start cold without rediscovering the context.
>
> This is not a wish list. Things go here only when someone has actually
> looked at them. Speculative ideas belong in `TODO.md` under long-term.
>
> **Blocked on a human?** It belongs in `QUESTIONS_FOR_HUMANS.md`, not here.
> This file is for work an agent can pick up unaided.

---

## P1 — Normalise the data schema

**Size:** medium · **Value:** medium-high · **Risk:** low

Ten datasets (340 records) are still in raw research-pipeline shape,
`{input, output, error}`, where `input` is the original research query
(*"Jimmy Lai - Hong Kong media owner, Apple Daily founder, arrested 2020"*)
and `error` is always empty. That residue is **~5–6% of every data file** and
ships to users in the bundle.

Also: the same concept is spelled two ways — `last_verified` in seven
datasets, `lastVerified` in `emergency_alerts.json` and
`live_statistics.json`.

Worth doing together, with schema validation (Zod or JSON Schema) added at
the same time — that could replace a share of the 737 hand-written data
assertions with one declarative source of truth.

**Care required:** every consumer navigates `r.output.field`. Change the
shape and the readers, the API in `api/worker.js`, `dataApi.ts`, `DataExport`
and the tests all move together. Do it dataset by dataset, not in one commit.

**Never** let a reformatting pass rewrite records you have not re-verified —
see P2's note on JSON round-tripping.

---

## P2 — Bring component-embedded content under provenance

**Size:** large · **Value:** high (integrity) · **Risk:** low, but tedious

**38 components hold 14,081 lines of content outside `src/data`**, and so
outside every freshness guard, the public API, and `DataExport`. Of six
sampled, **none carries a verification date** and only `MemorialWall` has a
source field — and that one holds victims' names.

The site has two tiers of content with very different provenance, and nothing
tells a reader which they are looking at. That is hidden precisely because
the JSON tier's machinery looks so thorough.

Biggest holders: `WorldThreatMap` (59 records), `SafetyChecklist` (47),
`ConfuciusInstitutes` (40), `LegalResourcesHub` (33), `IPACMembers` (31),
`ContactRepresentatives` (30), `ReadingList` (30), `DonationGuide` (29).

Deferred by the owner on 2026-09-19. Asked again on 2026-10-22 as Q24 (start with the audit?); wait for the answer.

Two routes were offered: migrate into `src/data` with `source` and
`last_verified` fields, or add provenance in place and extend the guards to
cover TSX. An audit-and-classify pass first (sourced / unsourced /
aspirational) would size it properly.

**Method note:** when editing data files, use exact string replacement, not a
JSON round-trip. Round-tripping silently re-encodes `\uXXXX` escapes across
the whole file and marks dozens of human-rights records as modified when
they have not been re-verified. Session 281 nearly shipped that.

---

## P3 — Major dependency upgrades

**Size:** one branch each · **Value:** medium · **Risk:** varies

Deliberately not bundled with the Session 281 security patch, which stayed
within existing majors. Five of the seven are done (October 2026); what each
one found is in `docs/MODERNIZATION.md` §18.

| Upgrade | From → To | Status |
|---|---|---|
| **ESLint** | 9.39.5 → 10.12 | **Done** (`d25b0bc`), with @eslint/js 10, react-refresh 0.5 and globals 17. |
| **Vitest + Vite** | 4.1.11 → 5.0, 7.3.6 → 8.3 | **Done** (`c0cafdc`). Vite 8 (Rolldown) rejects object-form `manualChunks`; the function form also fixed a chunk split that had been silently empty (see P5). Vitest 5 dropped the jest-dom matcher types, restored in `src/test/jest-dom-matchers.d.ts`. |
| **jsdom** | 28 → 30 | **Done** (`c0cafdc`). |
| **@vitejs/plugin-react** | 5.2 → 6.1 | **Done** (`c0cafdc`). |
| **lucide-react** | 0.555 → 1.56 | **Done** (`51c11f9`). Brand icons are gone in 1.x: `Twitter` became `AtSign`. |
| **TypeScript** | 5.9.3 → 7.x | **Blocked.** typescript-eslint supports TypeScript `>=4.8.4 <6.1.0` (checked 2026-10-13, TypeScript 7.0.2 is `latest`). Wait for typescript-eslint to widen its range, then check `tsgo` against it. |
| **Tailwind** | 3.4.19 → 4.x | **Optional.** The audit job is green without it since 2026-12-24 (Q22). Largest. v4 moves theme config into CSS, and **10 design-system tests assert on class names**. v4 also needs Safari 16.4, Chrome 111 or Firefox 128 and newer: decide which browsers readers in China need first. |

Tailwind 4 is the one worth pairing with a visible improvement rather than
shipping as bare maintenance — the dashboard work in P6, say.

---

## P4 — The live feed on `/intelligence` is empty without JavaScript

**Size:** small · **Value:** medium · **Risk:** low, but touches hydration

Since `f049dc8` the rest of `/intelligence` is static HTML: Regional Status
and CCP Operations reach a reader with JavaScript off (70,542 characters).
The **Live Feeds** section still cannot. Its articles come from
`dataProcessor.aggregateFeeds()` in a `useEffect`, so without JavaScript it
shows "Loading…" and *"0 of 9 sources loaded"* and never changes.

The section's own description now says "Needs JavaScript", and so does the
global `<noscript>` banner, so the page no longer pretends. But the live
feed is still empty for exactly the readers the pre-rendering work was for.

Looked at again in October 2026 and left. Option 1 is less small than it
reads: the client must hydrate with the same feed data the build inlined, so
the snapshot has to be serialised into the page and read back before the
first render, and the build has to fetch nine external feeds, which makes it
depend on the network. Option 3 is the current state.

Options, roughly in order of effort:

1. Pre-render a **snapshot** of the feed at build time — the aggregation runs
   in Node, so `scripts/prerender.mjs` could fetch once and inline the result
   with an honest "as of <build time>" label. Reuses the freshness pattern
   already in `LiveStatistics`.
2. Serve the last snapshot from the Workers API and have the page fall back
   to it.
3. Leave it and rely on the banner.

**Careful with `<noscript>` inside React.** The obvious fix — a `<noscript>`
block in the component — risks a hydration mismatch, because a browser with
JavaScript on parses `<noscript>` contents as plain text while React expects
elements. That would undo the clean hydration §17 just established. Verify
with the browser check, not by reasoning.

---

## P7 — Content re-verification at scale

**Size:** large, ongoing · **Value:** high · **Risk:** none technical

**0 of 65** prisoner records, 0 of 25 legal cases and
0 statistics are past verification (2026-12-26). The sanctions tracker was
checked on 2026-12-26 against the US, UK, Canadian and Australian list files
(and EU listings on 2026-12-25); the US delisted six Hong Kong officials on
17 July 2026. The US also lists Hong Kong and NPC officials the tracker leaves
out (39 people remain under the Hong Kong Autonomy Act). `GenocideLegalFramework.tsx`
shows a "recognitions" count on each article (8 to 25) with no source; it needs one
or should go. The dashboard
cards readers see come from `live_statistics.json`, re-sourced 2026-12-25 and
now covered by the freshness test. Confucius Institutes: gao.gov refuses
automated reading, so the count is cited from press reports. `npm run test:content` lists
exactly what is overdue.

Triage by time-sensitivity, not alphabetically. Of the first three records
picked that way, **three were materially wrong**: Yu Wensheng had been free
for five months while the site said DETAINED, Andy Li had been sentenced
seven months earlier while the record said sentencing was deferred, and
Sophia Huang Xueqin's term had just expired. A scan of every DETAINED record
for an already-expired sentence found no others, so the remaining errors will
be of a different shape — sentences served but not recorded, appeals, deaths
in custody, health changes.

Sixteen records have been re-verified so far — see `docs/MODERNIZATION.md`
§11 for the method and the worked examples: two independent Tier 1–2 sources
minimum, a third where available, exact string replacement, and any
discrepancy left unresolved rather than guessed. The third pass (Hong Kong
appeals, 2026-10-13) found Cardinal Zen's appeal decided five weeks earlier
while the site said "case ongoing", and the Hong Kong 47 appellants' records
eight months behind.

**Where the notes go:** what each prisoner record was checked against is in
`docs/prisoner-verification-notes.json`, keyed by name. It was a
`verification_note` field in the record until 24 December 2026, when it had
grown to a fifth of a file that every reader downloads.

**Waiting on a source** (check these first next time):
- **Gwyneth Ho, Leung Kwok-hung (Hong Kong 47):** the Court of Final Appeal
  hears their appeal on 7 April 2027. Leave was granted on 24 December 2026.
- **Jimmy Lai:** reported in hospital on 22 December 2026, on unnamed
  sources. Neither the authorities nor his family had confirmed it by
  24 December. Check this one first.
- **Sophia Huang Xueqin:** released on 18 September 2026 (Amnesty, RFI). No
  report yet of anyone reaching her.
- **Ren Zhiqiang:** re-verified 24 December 2026; nothing confirmed since his
  daughter's October 2024 letter. A friend, Xue Jian, wrote in China Change
  (2026-11-28) that she told him recently her father sometimes struggles to
  speak on the phone. That is one source, so the site does not say it. Autumn
  2026 claims of his death, house arrest or cancer (Vision Times, X) are
  unverified: do not repeat them.
- **Kwok Yin-sang:** his 8-month term ended by late October 2026 at the latest.
  Searched in English and Chinese on 24 December 2026: no report of a release
  or an appeal. The record says so and the status stays DETAINED until one
  appears.
- **Joshua Wong:** sentenced to 10 years on 5 November 2026; appeal filed on
  3 December, no hearing date.
- **Andy Li (waiting on a source):** SCMP and Ming Pao reported on
  2 November 2026, from unnamed sources, that he was released early, along
  with Tong Ying-kit, Cheung Kim-hung and Wayland Chan. Move him to RELEASED
  once a source readable in full confirms it. The Tong Ying-kit legal case
  mentions these reports (25 December 2026); the Apple Daily one does not yet.
- **`ChinaExitBan.tsx`:** every entry checked 24 December 2026; the date is on
  the page. Removed "Liu Kai" and "Dominic Barton (family)": no source found.
  Not found: whether Ian Stones has been freed. Yu Wensheng's family was stopped
  from leaving in June 2026 according to Amnesty; add it once a second Tier 1-2
  source is found.
- **Xu Zhiyong:** re-verified 24 December 2026. His sister says four guards
  carried him out of a 24 November 2026 visit, and his partner Li Qiaochu says
  blurred vision in his right eye was still untreated on 22 December. Both
  accounts reached us only through activist sites (Minsheng Guancha,
  Weiquanwang, chinahrc.org), so the site does not say this yet. Look for RFA,
  HRW, CHRD, Front Line Defenders or Amnesty picking it up.
- **Cardinal Zen:** leave applications FAMC 48-51/2026, no hearing date on
  24 December 2026. The court's own lists need a browser (Playwright):
  `hkcfa.hk/en/work/forthcoming/leave_applications/index.html`. The same site
  lists hearings with dates, useful for every Hong Kong appeal here.
- **Chang Weiping:** the two-year travel ban should have ended in July 2026. No
  report on it was found on 25 December 2026.
- **Chen Guangcheng:** his Tokyo defamation case had a second hearing set for
  7 April 2026. No report of it was found on 25 December 2026.
- **Tam Tak-chi:** supporters' accounts point to a release between March and
  May 2027. No Tier 1-2 source gives a date.
- **Tashi Wangchuk (status in doubt):** the sources conflict on whether he is
  free.
  - RFA (2024-11-13) reports a 15-day detention, 20 October to 4 November
    2024, then release under surveillance.
  - Tibet Times reports he was arrested again at home on 10 November 2024 and
    not heard from since; Phayul reported a "state security" arrest.
  - Nothing found after November 2024, searched again on 25 December 2026 in
    English and Chinese.

  The record says RELEASED, and it and the profile now say that his current
  situation is unclear. Change the status only when a new source settles it.

**Sources worth knowing (December 2026):**
- The CECC report of 10 December 2026, "The Human Cost of China's Repression"
  (cecc.gov, PDF), is a US government record and covers 12 people. Used for
  Ilham Tohti, Ding Jiaxi, Go Sherab Gyatso, Hada, Zhang Zhan and Gao
  Zhisheng. Wang Yi, Peng Lifa and Niu Tengyu are in the report but have no
  record here.
- **Zhang Zhan:** sources differ on where she is held. CECC says Shanghai
  Women's Prison (March 2026), RSF says Pudong Detention Centre (August
  2026). The site shows the later report. Both judgments are published:
  (2020) No. 4002 and (2025) No. 286, on Weiquanwang.
- The CECC Political Prisoner Database (ppdcecc.gov) has a sourced entry per
  prisoner, but its robots.txt disallows all automated reading. Do not fetch
  it. It offers people a spreadsheet download: if the owner adds that file to
  the repository, it can check most of the overdue records.
- **Ding Jiaxi:** Weiquanwang and ChinaAid name Jiangbei Prison and report a
  family visit on 23 June 2026. The record says only "prison in Hubei" until a
  Tier 1-2 source names it.

Other notes from the third pass:
- **Hada:** still missing as of the CECC report of 10 December 2026.
- **The 612 Fund case:** settled 24 December 2026. The appeal is HCMA 446/2022
  (The Witness, hkcourtnews and the court's list). "WKCC 986/2022" had no
  source and is gone. The Witness gives the original summonses as WKS
  4829-4834/2022.

Two cautions from that pass. A status must never be advanced on an
*expected* event: Huang Xueqin's release was reported as due by five
organisations and confirmed by none, so her status was left alone. And
identical sentence lengths recur across unrelated cases — "7 years 3 months"
belongs to both Andy Li and Chow Hang-Tung in different trials — so read the
source, never a search summary.

**A content-freshness failure is never fixed by editing a `last_verified`
date.** That fabricates provenance, which this project forbids.

Sensible batching: the most time-sensitive cases first (anyone with an active
trial or an approaching sentence or release date), then sanctions, then the
long tail.

---

**2026-12-27: directory, community and resources pages re-read.** Findings:
- Front Line Defenders no longer publishes +353 1 210 0489; its emergency page is now a secure contact
  form (linked on the site). Its "who we are" page still says it runs a 24-hour phone line. **The number
  is unconfirmed and still shown in about a dozen places: someone should call it or ask the organisation.**
- Safeguard Defenders' published address is info@, not contact@ (fixed).
- The IPAC list was years old. It now shows co-chairs of 11 parliaments from ipac.global/the-alliance.
- Organisation founding years, headquarters and donation ratings were not re-checked.

**2026-12-27: Chinese-language check, Zhang Zhan, Gao Zhisheng, Chang Weiping, Pu Zhiqiang.** Zhang Zhan is in
Ward 5 of Shanghai Women's Prison, not Pudong Detention Centre (support group via Weiquanwang, Tenchu database, CECC;
RSF's August wording looks like a mix-up). Nothing newer found for Gao or Pu. Chang's exit ban was still in force in
January 2025. Reported by one database only, so not added: Liu Xiaobo Human Rights Prize for Zhang Zhan, July 2026.
Same day, second step: nothing newer for Chen Mei or Cai Wei (last reports August 2021), Rahile Dawut, Gulshan Abbas,
Perhat Tursun, Yalqun Rozi, Go Sherab Gyatso or the Panchen Lama. Zhengis Reskhan added (HRW and Amnesty), 66 records.
Not searched in Chinese: Lobsang Lhundup, Rinchen Tsultrim, Rachung Gendun.

**2026-12-27: sanctioned officials table.** Six people delisted in July 2026 showed as US-sanctioned (parser bug, fixed
and tested; all six checked against the congressional letter of 14 August 2026). SenseTime's date and source were wrong.
**Next:** `ChinaTechThreats.tsx` shows UK and EU flags on Hikvision and UK on SenseTime as sanctions, with no sources;
no such sanctions are known. Check every company there.

**2026-12-27: Chinese tech companies list (`ChinaTechThreats.tsx`).** All eight companies now show dated government
actions, each linked to a page that was read. Removed: UK and EU "sanctions" on Hikvision and UK sanctions on SenseTime
(no source found; the UK measure is guidance on sensitive sites), a Japanese flag on Huawei, unsourced country counts,
and a claim that BGI data could be used for bioweapons. ZTE is not on the Entity List: its 2018 denial order was lifted.
Still unsourced on that page: the infrastructure table, app user numbers, headline counts, the Japan row and Canada's
TikTok device ban. Watch: DJI v FCC (Ninth Circuit, February 2027) and the EU high-risk supplier proposal.

**2026-12-27: Kalsang Tsultrim added** (Tibetan monk, died in police custody, ashes returned about November 15, 2026; RFA,
TCHRD, Phayul/Tibet Watch). The cause is not established: keep the beating claim attributed. Also seen: lawyer Zhou
Shifeng held about 27 hours and freed December 24, 2026 (RFA only, one source, not added); Dhargye, 64, seven years
for offerings to the Dalai Lama (TCHRD, reported April 2026, second source needed).

**2026-12-27: Peng Lifa, Pastor Wang Yi and Zan Aizong added.** Peng's nine-year sentence is reported, never confirmed:
keep the status DISAPPEARED until a place of detention is known. The pastor's liver cancer is unverified, and only Church in
Chains reports the November 2026 visit (normal health): re-check both. Not to be confused with foreign minister Wang Yi.
Zou Wei, Li Yingqiang, Dai Zhichao and Chen Yunfei were added the same day. Sources differ on whether the Early Rain case
is with prosecutors or back with police. Huang Yizi, Zhou Zixun and Wu Huaiyun followed. Watch: Huang's appeal. ChinaAid's December count of eight still held at
Jiaquan Church conflicts with RFA (seven bailed October 23). Candidate: Jia Xuewei.

**Data changelog (2026-12-27):** `DataChangelog.tsx` had typed-in dates (2026-03-11), record counts and claims. It now
reads check dates from the records and judges each dataset by its oldest one. That shows what is left: 13 of 37
sanctioned officials had no check date and 12 more were last checked in February; 5 of 30 forced labour companies
(Samsung Electronics Co., Ltd., Dell Technologies Inc., HP Inc., Huawei Technologies Co., Ltd., Xiaomi Corp.) have none; no detention facility or timeline event has one. **Next:** the sanctioned officials without a date, then the detention facilities.

**Xinjiang officials (2026-12-27):** Zhu Hailun, Wang Junzheng, Wang Mingshan and Chen Mingguo checked. Posts come from the
EU Council's text of 24 November 2026 renewing the listings (ST 14187/26, on data.consilium.europa.eu; eur-lex does not
open here), which is behind on Wang Junzheng: savetibet.org has the September replacement and on.cc the November post.
Zhu's 2021 exit rests on Wikipedia alone. Removed as unsourced: "thousands" of detention orders, "Named in Xinjiang Police
Files", "Expanded camp system", Tibet training camps.
**Hong Kong officials (2026-12-27):** Carrie Lam, John Lee, Teresa Cheng, Chris Tang and Xia Baolong checked. Tang's post is
in the government directory (tel.directory.gov.hk, updated daily). Xia's latest readable report in office is RTHK, June
2026. John Lee has not said whether a second term is wanted; the vote is due in spring 2027.
**Last four undated officials (2026-12-27):** Wang Yi, Zhao Kezhi, Guo Shengkun and Pema Thinley checked, so every
official now has a check date. Zhao's and Guo's retirement and Pema Thinley's 2023 exit still rest on Wikipedia. China
Daily named Pema Thinley as president of the China Society for Human Rights Studies in late 2025; not used. Removed from
Zhao as unsourced: DNA database, Fox Hunt, secret detention; from Wang Yi: "threatened" the UK and Philippines. Source
labels on both officials pages now come from `src/utils/officialSource.ts`: add a new publisher there.
**Xinjiang, Tibet and United Front officials (2026-12-27):** Chen Quanguo, Zhang Qingli, Erkin Tuniyaz, Shohrat Zakir,
Peng Jiarui, Huo Liujun, Zhang Hongbo and You Quan checked against the US Treasury texts; Radio Free Asia names Canada's
eight, because canada.ca does not open for us. Zakir's defense of the camps: Al Jazeera, 16 October 2018. Zhang Hongbo's
2025 move rests on Chinese state-linked reports (The Paper), not cited. Retirement and post dates for Chen, Zhang Qingli,
Zakir and You rest on Wikipedia. Peng's and Huo's current positions are not confirmed. December 2026 rumors that Chen is
under investigation are social media only: not used, watch for an official notice.
**Last four February officials (2026-12-27):** Xi Jinping, Dong Jingwei, Paul Lam and Sonny Au checked; no official
record is now older than March. The six officials from the March 2025 US list link to Al Jazeera, because state.gov does not
open for us. Lam's no-jury order: Voice of America, August 2022. In office: Lam 23 December and Dong 25 December 2026;
Au's latest dated report is RTHK, April 2026.
**Xinjiang detention facilities (2026-12-27):** Dabancheng, Artux, Konasheher (was "Kashgar Detention Center"), Hotan and
Turpan checked. Removed as unsourced: capacities of 8,000+, 5,000+, 7,000+ and 3,000+, coordinates, drone footage, and
"torture and deaths" at Turpan. Statuses give the year of the latest report instead of "Active". Turpan rests on one RFA report. An AP report of
11 December 2026 counts 294 deaths in the leaked police files; not used yet. The regional table above the facilities in
the same file (`results`) is unchecked and has counts with no clear source and several Wikipedia links.
**Other six facilities (2026-12-27):** Drapchi, Chushur, Lai Chi Kok, Stanley, Qincheng and RSDL checked; all 11 now have
check dates and links. Hong Kong capacities are the Correctional Services Department's (1,084 and 1,511). Drapchi's current
use rests on the International Campaign for Tibet's undated list. Safeguard Defenders' 60,000 RSDL estimate was seen only in
search results: not used.
**Regional table (2026-12-27):** the 20 `results` rows in `detention_facilities_research.json` are no longer published. The
page's source list, the data export and `/api/v1/facilities` used them; the page and the other two now use the 11 checked records.
Known errors in the table: 79 facilities put down to Lhasa alone, a Turpan capacity of "100,000+", list pages on Wikipedia as sources.
The rows stay in the file until the owner says whether to delete them.

**Timeline events (2026-12-27):** ids 1-7 (1989-2008) checked and dated; the page shows each event's check date. The two Falun
Gong events were rewritten: the "evil cult" label came in October 1999, not July 20, and the claims about neighbours, forensics
and a UN statement on the 2001 fire had no source that opens. Philip Pan's Washington Post report does not open here.
Ids 8-14 (2008-2014) checked the same day.
Ids 15-21 (2015-2020) too; the
Uyghur detention statistic now links to Zenz's paper instead of ASPI's homepage. Ids 22-35 (August 2020 to February 2026) as well.
Ids 36-44 (March to December 2026) finish the set: all 43 events are checked and dated. China's sanctions on two Canadian groups
were dated March 2026; they were announced on December 22, 2024, so the event moved.
**Next:** the links the checker reports as unknown (P11).

## P11 — Citations that lead nowhere

**Size:** large · **Value:** high (integrity) · **Risk:** none technical

`npm run check:links` (with `NODE_USE_ENV_PROXY=1` behind a proxy) checked
930 cited links in October 2026; on 26 December it was 1,078, with 107
broken, and 90 after that day's fixes to the help, donation, petition and
contact links. In October 169 returned 404, and another 167 could not
be checked because the sites refuse bots, rate-limit, or did not answer.
- **Most of the 404s were never real pages.** They are plausible slugs on
  the right site: HRW's Jimmy Lai page cited as
  `.../hong-kong-jimmy-lai-sentenced-20-years`, when it is
  `.../hong-kong-publisher-jimmy-lai-sentenced-to-20-years`, and BBC
  article IDs that return "Page cannot be found".
- **Where they are:** `timeline_events.json` (38, all replaced 2026-12-26), the profile pages
  (Xu Zhiyong 16 (replaced 2026-12-24), Tashi Wangchuk 15 (replaced 2026-12-25), Nathan Law 15 (replaced 2026-12-25), Ren Zhiqiang 14 (replaced
  2026-12-24), Benny
  Tai 13 (replaced 2026-12-24), Agnes Chow 12 (replaced 2026-12-25), Cardinal Zen 11 (replaced 2026-12-26), Joshua Wong 10 (replaced 2026-12-26), Gao Zhisheng 10,
  Jimmy Lai 8), then `ForcedLabourList`, `live_data_feeds.json` and
  `data_sources.json`, `MediaNarrativeTracker` and `GenocideLegalFramework`
  (all replaced 2026-12-26), Ilham Tohti 3 and `CaseStudies` 2 (replaced
  2026-12-26) and about 36 other files. The counts
  are occurrences: a page often cites one link several times.

**Link check (2026-12-26):** the 22 links the checker still found dead are
replaced. Behind one of them the site named Che Dalha as Tibet's party chief;
he never was. It was Wang Junzheng (2021 to September 2026), and is now Hu
Changsheng. Hu is on none of the US, UK, EU or Canadian lists; Australia's
list could not be downloaded that day.

**Forced labour companies (2026-12-26):** `forced_labor_companies_research.json`
was checked against ASPI's full PDF and the UFLPA Entity List page. Records
re-checked in full carry `last_verified`. Still without a readable source for
the company's response: Samsung, Dell, HP, Huawei and Xiaomi. "Target Corporation" was
really Target Australia and is renamed.

**Wrong domains (2026-12-28):** the donation guide linked `uyghuramerican.org` and `cfhk.org`, which are not the sites of the groups
it named; the real ones are `uyghuraa.org` and `thecfhk.org`. Four other linked domains were not registered at all
(`dui-hua.org`, `hongkongdc.org`, `hamiltonindex.net`, `xinjiangvictimsdb.org`), and `propornot.com` and `taiwandefense.com` were parked.
All replaced or removed. The checker now reports parked domains as broken and lists links that give no answer.

**Legal help contacts (2026-12-28):** the legal resources list named several office lines as emergency or legal hotlines, had wrong
numbers for Hong Kong Watch and Human Rights First, and offered a commercial firm as free UK advice. All checked against official pages
except `help.unhcr.org` and INTERPOL's request page, which refuse bots and were confirmed by search. ASIO links now go to the National
Security Hotline page.

**Donation links and documents page (2026-12-28):** wrong or closed donation pages replaced, and "N/A" no longer shows as a Donate link.
On the documents page the Karakax List pointed to a China Cables file, the China Cables carried the Xinjiang Papers' page count, and
page counts that could not be confirmed are gone.

**Legal framework figures (2026-12-28):** "birth rates fell 84%" was credited to AP, which reported more than 60%; 84% is Zenz's figure
for population growth. "880,000 separated children" was the total of all boarding pupils in Xinjiang. Both corrected, with the UN
torture committee quote and the FBI link.

**Government responses (2026-12-28):** law entries updated for the UK, Taiwan, New Zealand and South Korea, with their pages in the new
`law_sources` field. Watch: the UK bill, whether New Zealand's new Parliament brings its bill back, and Japan's Xinjiang import bill
(no report that it was submitted; the record still says February 2026). Australia: no source newer than March 2025 confirms it has
sanctioned no Chinese officials.
Second pass, same day: the December 2026 UN statement (13 signatories), the Dutch motion on EU sanctions (the 106 to 44 count rests on
Bitter Winter alone), the EU renewal to December 8, 2027 and Poland's supplier law. Watch: Poland's Constitutional Tribunal (case K 19/26).

**Overseas police stations (2026-12-28):** ten records corrected; France is closed, and nine places wrongly shown as "under
investigation" are now "unknown". Safeguard Defenders' full 2026 report has per-country tables
(safeguarddefenders.com/sites/default/files/2026-11/). The other
eight countries were re-checked the same day: Argentina, Serbia and Tanzania are now "unknown"; Spain, Italy, Portugal and Greece
opened inquiries with no reported outcome; "Melbourne" was wrong (one Sydney office, one online contact point).

**Blocked links and experts (2026-12-28):** the doubtful OHCHR, OMCT, ASPI "cultural erasure" and CSIS links all turned up in search.
Not confirmed: ASPI `mapping-more-chinas-tech-giants` and `party-speaks-you`, `hongkongwatch.org/sanctions`. Expert records checked for posts and
"targeting"; pages for Millward, Thum and Tuttle could not be read.
**Confucius Institutes (2026-12-28):** the table was rebuilt with a source per row. Removed for lack of a source: MIT and University of Florida
(neither is in the NAS closure list), Stanford (open in March 2022, nothing newer), Manitoba (never opened), University of Toronto (it was the
school board), Brock, Edinburgh, Düsseldorf, FU Berlin, Lund, Groningen, Waseda, Paris, Copenhagen Business School.

**Success stories (2026-12-28):** all 25 entries are checked and link to sources. The Lai, Zhang Zhan and Kwok
alerts were searched again at 12:10 UTC with nothing newer to add. The `uyghur-forced-labor` alert was re-checked and rewritten on 2026-12-28; it now expires on 2027-04-29. **Watch:** the EU directive (2023/0463), the name of Taiwan's
Vilnius office, and the US chip export bill S.6088. **Next:** P7.

**Prisoner file split (2026-12-26):** the records are in two files of about
50 KB, joined by `src/data/politicalPrisonersResearch.ts`. Import that module.
Add new people to the end of `political_prisoners_2_research.json`.

**Chinese-language check (2026-12-26):** searched in Chinese for Ekpar Asat,
Xin Ruoyu, Ren Zhiqiang, Huang Qi, Qin Yongmin, Hada and Kwok Yin-sang. No
status was wrong; Ren, Huang and Qin were updated. A second round covered Xu
Zhiyong, Ding Jiaxi, Li Yuhan, Yu Wensheng, Wang Quanzhang, Jiang Tianyong, Li
Qiaochu, Huang Xueqin, Wang Jianbing, Liu Feiyue and Wu Gan: nobody found
detained again; Xu and Ding updated. Still to search: Zhang Zhan, Gao Zhisheng,
Chang Weiping, Pu Zhiqiang, Chen Mei, Cai Wei, and the Tibetans and Uyghurs.
Watch Xu Zhiyong's right eye. Weiquanwang's monthly
list (wqw2010.blogspot.com) is a quick cross-check, but absence proves nothing.

**Recent news (2026-12-26):** seven repeated items were removed from
`recent_news_research.json` (34 to 27) and six corrected. Items are shown
newest first. Not every remaining item was re-read. Prisoner records can miss
Chinese-language reports: Du Bin's August sentence was missed in October.

**Officials' posts (2026-12-26):** 19 of the 37 records in
`sanctioned_officials_research.json` were updated, most because the post or
status was out of date (Raymond Siu, Erick Tsang, Luo Huining, Liu Jianchao, Pema
Thinley and others). `Not confirmed` means no readable source for the current
post. Not re-checked against a current source: Paul Lam, Sonny Au,
Dong Jingwei. Three posts rest on Wikipedia alone:
Zhao Kezhi, Guo Shengkun and Pema Thinley's dates.

**Research papers (2026-12-26):** the citation counts had no source and are
gone. Seven of the 15 entries named reports that could not be found by that
title, author or year; each now names the real report by the same group
(Architecture of Repression is by ASPI, not Jamestown). Page counts come from
the PDFs themselves. The Uyghur Tribunal's own site shows automated visitors a
browser check, so its links elsewhere need checking by hand.

**Quotes (2026-12-26):** most quotes in `SurvivorStories` and `VictimStories`
could not be traced and were replaced with ones read at source. "Glaciar
Chow" was removed there and from `VideoTestimonials`: no source knows the
name, and the two entries contradicted each other.
`VideoTestimonials` was rebuilt the same day: most of its links were dead,
generic or to an unrelated programme, and its durations and "Consent
Verified" labels had nothing behind them. The unsourced Jimmy Lai and Panchen
Lama quotes in `CaseStudies` were never displayed and are removed, and the
reactions to the Lai verdict there and on the Lai profile are re-sourced. The
reactions on all 16 profile pages now carry a source except where listed on
`LiuXiaobo`, whose sources are in its own list. Still to check: links on those
pages to sites that refuse automated reading (OHCHR, ChinaAid, Amnesty
documents).

**How to fix each one:** find the real page for the same claim, read it,
and replace the link only if it says what the site says. If it doesn't,
the claim needs re-sourcing like any P7 record.

Never "fix" a link by guessing a slug: that is how these were made. A link
the checker calls unknown (401, 403, 429) has to be checked by hand before
it counts as good.

Done so far (`c8d6399`): the seven broken links in the Hong Kong legal
cases, and Du Bin's. No legal case cites a missing page as of
25 December 2026.

Related: the legal cases' case numbers.
- Two invented ones were removed; the test that required a number on every
  case is what invited them.
- 25 December 2026: both US cases had wrong numbers. The police station case is
  now 23-CR-316, from the indictment. Fox Hunt has none: search results give
  21-CR-265, but no page that shows it could be opened.
- Ilham Tohti's ("Criminal No. 21") was removed: no source gives it. Tong
  Ying-kit's (HCCC 280/2020) is real.
- The World Uyghur Congress case and the German police station case were
  largely invented. The first now covers the real 2024 judgment. No German
  prosecution over a police station was found, so that entry was replaced by
  the Jian G. spying case. The Argentine complaint is real; its details were not.
- The EU court challenge by Xinjiang officials was invented; the entry now
  covers the 2021 EU sanctions themselves.
- Belgium: confirm the date of the full chamber's vote (a lawmaker's post dated
  8 July 2021 announces it; the parliament's own site could not be reached).
- Apple Daily executives: "HCCC 428/2022" was wrong. The court's reasons for
  sentence of 9 February 2026 give HCCC 52/2022. Gui Minhai's incomplete
  number and all internal IDs for non-court items were removed.
- Rule for new entries: take the number from a judgment or a news report, or
  leave it empty. The tracker shows it to readers as "Case Number".

---

## Small items

- **The threat map's region totals and its country lists disagree.** Europe
  states 54 stations, but its countries add up to 52; Asia Pacific states 28
  against 26. Checking which is right is content work (P7).
- **Ren Zhiqiang's charges list leaves out abuse of power.** His verified
  record gives the sentence as "18 years for corruption, bribery,
  embezzlement of public funds, and abuse of power", and his page's header
  now says so (`363f695`). The page's Charges section still lists three
  charges, one of them "Embezzlement and misuse of public funds", and no
  abuse of power. Writing that charge's card needs its detail sourced:
  content work (P7).
- **`main.tsx` storage cleanup is temporary.** `LEFT_BY_EARLIER_VERSIONS`
  tidies keys that versions before September 2026 wrote on every visit.
  Delete it once returning readers have had time to visit again (mid-2027 is
  generous).

---

## Closed

| Item | Outcome |
|---|---|
| **P6 — Dashboard length** | **Done** (Q27, `edbcd66`). Alerts, the three figures, the urgent-case timer and one call to action are in view; the other seven sections are closed `<details>` under "More on this page". 9,506 → 3,249 px on desktop, 19,139 → 5,769 px at 390 px. |
| Small item: `recent_updates` feed stale and partly internal | **Done** (Q26, `44ab73f`). Reader-facing changes only; 24 entries removed, 8 verified ones added, the rest rewritten for readers. |
| Small items: `/prisoners` lists prisoners twice; snake_case panel headings | Moved to `QUESTIONS_FOR_HUMANS.md` as Q25 and Q28: both are the owner's call. |
| Snapshot pre-rendering via headless Chromium | Rejected — Cloudflare Workers Builds has no browser. Findings in §12; `scripts/prerender-spike.mjs` deleted once the no-JS work finished. |
| Move deployment to Cloudflare Pages | Rejected — Workers with static assets is Cloudflare's recommendation; the official migration runs Pages → Workers. See §15. |
| **P5 — Bundle budget** | **Closed by the Vite 8 upgrade** (`c0cafdc`). The main chunk had been 339–341 KB against a 350 KB budget because the object-form `manualChunks` had never split React out: under Vite 7 the `vendor-react` chunk was empty and React sat in the main chunk. With the function form Vite 8 requires, React and the router get their own cacheable chunks: the main chunk is now **147 KB** and `vendor-react` 219 KB. First-load JavaScript is about the same gzipped (127.5 KB, from 125.7 KB), so this restored headroom under the budget; it did not make the site lighter. |
| Eager page registry alone as the #418 fix | Reverted — made no-JS output strictly worse. The diagnosis behind it was wrong; see §17. |
| **P1 — make every lazy component eager during pre-render** | **Done differently, and P1's premise was false.** The 41 deferred sections and React #418 had nothing to do with `React.lazy`. React outlines any Suspense boundary whose markup exceeds `progressiveChunkSize` (12,800 bytes by default), suspension or not. One option in `src/entry-server.tsx` fixed both. The full 120-site eager sweep P1 asked for was built and tested first: it changed the output by zero bytes. See §17. |
| **P9 — Card expanders hide their details without JavaScript** | **Done.** Every card expander is a native `<details>` now, on every route: the 16 profiles, `/security`, `/prisoners`, `/intelligence`, `/education`, `/take-action`, `/`, `/resources`, `/directory` and `/data-sources`. Of the 941 `aria-expanded` elements in the pre-rendered pages, 56 remain, and all are controls, not hidden content: the language picker (twice on each of the 27 routes), the letter generator's prisoner picker and the case-timeline combobox. Five more that used no `aria-expanded` turned up later, in a scan for click handlers on non-controls: the prisoner grid, the memorial wall's modal, the academic experts' cards, the threat map and the quick facts (`d136284`). Eight more, behind real `<button>`s with no `aria-expanded`, turned up in a third scan, for state that a click sets and that gates markup: the timeline's events, the home page's alerts, company responses, ethical alternatives, and the officials and facilities databases (`d7c399c`, `2b63161`). `DisclosureSection.test.tsx` now fails on both shapes. The alerts fix also closed a small item: dismissing every alert no longer removes the button that brings them back. Numbers, and the faults the conversions turned up, are in `docs/MODERNIZATION.md` §18; the rules for new disclosures are in `STYLE_GUIDE.md` §4. |
| **P10 — Text cut off at phone width** | **Done.** At 390px, 171 text elements on five routes ran past a box that clipped them; none do now (`fd10bd7`). Tables scroll sideways, rows wrap, long tokens break, and text cut on purpose shows in full. A second pass lifted 28 more cuts: summary previews expand when opened, other cut text wraps (`dce786e`). Tests guard clipped tables and summary clamps; the element-level check itself needs a browser and lives outside the repo. See `docs/MODERNIZATION.md` §18. |
| **P8 — Filter bars announced as tabs** | **Done.** Sixteen filter rows in 14 components on `/education`, `/take-action`, `/directory` and `/profiles` were tab widgets over a single list, so a screen reader announced "tab, 1 of 6" and promised panels that did not exist. Each is now a named group of toggle buttons: `role="group"`, an `aria-label` that says what it filters and by what, `aria-pressed` and `type="button"`. Four `<label>`s that labelled no control went with them. A test fails on any tab role in `src`, and `accessibility-filter-bars.test.tsx` checks every group. The profiles index had said "65 total cases" for six months after a duplicate record was removed; it says 64, and its test reads the count from the data. The rule is in `STYLE_GUIDE.md` §4 (Filters). |
