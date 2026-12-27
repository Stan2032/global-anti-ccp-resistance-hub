# Next Agent Prompt — Global Anti-CCP Resistance Hub

> ## ⚠️ READ FIRST — Session 281 (2026-09-19, site-quality sweep 2026-09-25)
>
> A six-month modernization sweep ran on 2026-09-19. **`docs/MODERNIZATION.md`
> is the authoritative current state** — much of the detail further down this
> file predates it. Start with these four:
>
> | File | What it holds |
> |---|---|
> | `docs/MODERNIZATION.md` | The audit. 20 sections, including dead ends. §17 corrects §15 and §16; §18 is the site-quality sweep; §20 the owner's decisions of 2026-10-22. |
> | `_agents/PARKED_WORK.md` | P1-P10 and small items: scoped work not yet done (P1, P8, P9 and P10 are closed). **Pick from here.** |
> | `_agents/QUESTIONS_FOR_HUMANS.md` | Answered 2026-10-22 (the owner took every recommendation). Open: Q15, Q24, Q25, Q28; Q12, Q14 and Q17 wait on owner actions. |
> | `_agents/TODO.md` | Older task list; still useful, partly superseded. |
>
> **Corrections to claims below this banner:**
> - "0 npm audit vulnerabilities" was true in March, decayed to 18 (1 critical,
>   12 high), and is 0 again as of Session 281.
> - "3714 tests across 201 files" is now **3,952 across 205** for `npm test`,
>   plus the content-freshness tests run separately.
> - "17 profile pages" — there are **16**.
> - The quick-start path (`/home/runner/work/...`) is environment-specific.
>
> **Two test commands, different questions:**
> - `npm test` — code correctness. Gates PRs. **Green.**
> - `npm run test:content` — is the data still verified? **Failing on purpose**:
>   content is ~195 days stale.
>
> **Never fix a `test:content` failure by editing a `last_verified` date.**
> That fabricates provenance. Re-check against a Tier 1-2 source instead.
>
> **The site is pre-rendered now**, with nothing deferred and hydration clean.
> Every route ships as static HTML readable without JavaScript — the
> configuration this site tells readers in China to use.
>
> If you touch routing, lazy loading or Suspense, **verify in a real browser
> with JavaScript disabled**, and serve `dist/` the way Workers does (folder
> index per route): `vite preview` SPA-falls-back to `dist/index.html`, so
> every route measures identically and the result looks fine when it is not.
> Reasoning about React's behaviour got this wrong three times in Session 281;
> measurement caught all three. `docs/MODERNIZATION.md` §17 has the mechanism —
> React outlines any Suspense boundary over `progressiveChunkSize` bytes into
> `<div hidden>`, suspension or not.
>
> **Deployment is automatic** via Cloudflare Workers Builds (Git integration).
> There is no deploy workflow and none is wanted. CI and deploy are separate
> systems, so red CI does not block a deploy.
>
> **Test the site the way its readers use it.** Every significant bug in the
> site-quality sweep was invisible to a fresh browser profile with JavaScript
> on. Browser checks must also cover JavaScript off, a returning visitor with
> saved storage, and blocked site data. Nothing may be written to browser
> storage until the reader acts: use `useStoredString` / `useStoredJson` /
> `writeStoredValue` in `src/utils/ssr.ts`, never `localStorage` directly.
>
> **Suggested next:** P7 (content re-verification) resumed in October 2026,
> after the site work; start with its "Waiting on a source" list in
> `PARKED_WORK.md`, then work by time-sensitivity. Apart
> from the live feed (P4), nothing on the site hides content from a reader
> without JavaScript any more: the tabs and all the card expanders (P9) are
> native `<details>`, and no text is cut off at phone width (P10). Before
> adding a disclosure, read `STYLE_GUIDE.md` §4. When code compares a data
> field against a string, use the data's own constants (`STATION_STATUS` in
> `dataApi.ts`): a component checked stations for `'ACTIVE'`, which the data
> never uses, and rated countries with operating CCP police stations LOW.
> A number or a claim in page text is data: derive it, or test it against
> what it describes. Hand-typed counts ("65 cases", "21 Books", "8 Courses")
> were all wrong, and pages advertised courses, downloads and a "network"
> that do not exist (`docs/MODERNIZATION.md` §18, "Things the site said").
> When a prisoner record is re-verified, `data-profile-review.test.ts`
> fails until the person's profile page has been read against it.
> Five of P3's seven major upgrades are done (ESLint 10, Vite 8, Vitest 5,
> jsdom 30, lucide-react 1); TypeScript 7 waits on typescript-eslint and
> Tailwind 4 is optional: Q22 is settled (`docs/MODERNIZATION.md` §19). Never read the clock while
> rendering: take `now` from `useClock()` in `src/utils/ssr.ts`, because a
> pre-rendered page is read long after it is built. **Never cite a URL you
> have not opened**: 161 of 919 cited links led nowhere, most of them
> plausible slugs that were never published (P11). `npm run check:links`
> lists them.

**Copy-paste this entire prompt when starting a new agent session.**

---

## Your Mission

You are an AI agent working on the **Global Anti-CCP Resistance Hub** (`Stan2032/global-anti-ccp-resistance-hub`), a React-based platform documenting Chinese Communist Party human rights violations and supporting resistance movements worldwide.

This is not a neutral project. It exists because real people — journalists, lawyers, religious leaders, students, monks — are in prison, disappeared, or dead for exercising basic human rights. Every line of code you write serves their cause. Take it seriously.

---

## Essential Context (Read First)

### What This Project Is
- A **static React site** (Vite 7 + React 19 + Tailwind CSS) deployed to **Cloudflare Workers** at [https://global-anti-ccp-resistance-hub.stane203.workers.dev/](https://global-anti-ccp-resistance-hub.stane203.workers.dev/)
- Documents political prisoners, forced labor, surveillance, censorship, and territorial aggression by the CCP
- Provides tools for activists, researchers, and journalists
- Features 15 detailed profile pages (Jimmy Lai, Ilham Tohti, Panchen Lama, Liu Xiaobo, Joshua Wong, Gui Minhai, Agnes Chow, Nathan Law, Benny Tai, Cardinal Zen, Gao Zhisheng, Zhang Zhan, Tashi Wangchuk, Ren Zhiqiang, Xu Zhiyong) with sourced timelines
- Has a **terminal/ASCII aesthetic** — monospace headings, box-drawing borders (`──`, `╔═╗`), terminal green (`#4afa82`) accents, square corners, dark backgrounds (`#0a0e14`, `#111820`)
- Contains 375+ source files (100% TypeScript), 110 active React components, 3714 passing Vitest tests across 201 test files
- **Statistics**: 12 centralized statistics (incl HK NSL arrests 386/176 convicted, UFLPA entity list 144 companies)
- **Data**: 77 political prisoners, 46 sanctioned entities, 34 officials, 30 forced labor companies, 177+ total entries, 23 JSON data files, 34 recent news items
- **API**: REST API via Cloudflare Workers (`api/worker.js`) with 13 dataset endpoints, CORS, rate limiting
- **Push**: Web Push service ready (`src/services/pushService.js`) — needs VAPID key setup

### What Has Been Done
The following has been accomplished:
1. **Data integrity**: 165+ data entries verified with Tier 1-2 sources (BBC, Reuters, HRW, Amnesty, government records)
2. **Security fixes**: 12 URL sanitization vulnerabilities fixed, fake VPN/Tor detection removed, honest disclaimers added, react-router updated to fix 3 CVEs
3. **17 profile pages**: Each with 5-tab layout (Timeline, Charges, CCP Narratives, International Response, Sources)
4. **Terminal design system**: Applied across all 128+ component files — zero old-style Tailwind classes remain (no bg-slate-*, no border-slate-*, no rounded-lg, no bg-gradient-to-*)
5. **Page consolidation**: 4 orphan pages merged into parent pages, 8 orphan components integrated into page tabs
6. **Accessibility**: WCAG AA contrast ratios verified, ARIA labels on all decorative elements, 20 contrast tests, ARIA dialog roles on 4 modal overlays, Escape key support
7. **Performance**: 81 sub-components lazy-loaded, all page bundles under 50KB
8. **Test infrastructure**: 3714 Vitest tests across 201 test files (data integrity, accessibility, i18n, profiles, sanctions, source links, CCP influence detection, timeline, sitemap, security headers, manifest/PWA, political prisoners, live data service, research data, security center, CCP tactics, Supabase service, VolunteerSignup, NewsDigest, ContactForm, data sources, detention facilities, design system compliance, URL health, sanctioned officials, mobile navigation, emergency alerts, route integrity, defensive coding, meta-test coverage, security audit, import hygiene, performance budget, content completeness, ARIA live regions, keyboard navigation, cross-dataset referential integrity, data staleness guards, and more)
9. **i18n**: 8 locale files (en, zh-CN, zh-TW, vi, ko, ja, ug, bo) with 194 keys each, all translated
10. **Sanctions tracker**: 46 entries across US/UK/EU/Canada/Australia in structured JSON with source URLs linking to official government registries (includes Canada Dec 2024 + US Mar 2025 rounds)
11. **RSS feeds**: 9 feeds from trusted sources (HKFP, RFA×3, Taiwan News, SCMP, BBC, HRW, Amnesty, CPJ, Guardian)
12. **Print styles**: @media print stylesheet for A4 layout
13. **Proper flags**: SVG flag components for East Turkestan and Tibet (replaced generic Lucide icons)
14. **Agent documentation**: Organized `_agents/` folder with research/, planning/, archive/, thoughts/ subdirectories
15. **CCP influence detection**: Centralized system in sourceLinks.js — 21 state media names + 13 domains in never-cite, 15 elevated-risk entries, 4 utility functions, 37 dedicated tests
16. **Timeline**: 69 events from 1989-2026, all chronological gaps filled with Tier 1-2 sourced entries (includes the Hong Kong 47 appeals, Jimmy Lai fraud conviction overturned, and first Article 23 family prosecution)
17. **Simulated data cleanup**: fetchStatistics and fetchPoliticalPrisoners now derive from real JSON data. Dead feedValidator code removed. Dashboard uses honest labels. ALL 5/5 data migrations complete: PoliticalPrisoners, ForcedLaborTracker, DetentionFacilities, CCPOfficials, Timeline all read entirely from JSON.
18. **Supabase integration**: @supabase/supabase-js client + service layer with graceful fallback. All 4 forms wired: IncidentReportForm, VolunteerSignup, NewsDigest, ContactForm. 4 tables (incident_reports, volunteer_signups, newsletter_subscribers, contact_messages) + RLS policies documented in SUPABASE_SETUP.md.
19. **Deployment**: CLOUDFLARE_DEPLOY.md step-by-step guide. Stale pnpm-lock.yaml removed (was breaking Cloudflare Pages builds). CSP updated for *.supabase.co.
20. **Typography cleanup**: SITE_CLEANUP_TODO.md Priority 1 complete — text-xs: 12→14px, text-sm: 14→16px, contrast overrides, line-height improvements, paragraph font-weight improvements. All via CSS overrides in index.css.
21. **ESLint cleanup**: Fixed 5 errors in SocketContext.jsx (useCallback with inline functions, useMemo for value). 0 errors, 10 harmless warnings.
22. **URL migration**: 19 stale github.io references updated to Cloudflare Workers URL across index.html, Footer, PetitionGenerator, DataExport, QuickFacts.
23. **Mobile responsiveness**: @media queries for 768px and 480px breakpoints. 44px WCAG touch targets, 16px base font, iOS zoom prevention, responsive grids.
24. **Documentation**: CONTRIBUTING.md and ARCHITECTURE.md added. README.md updated with static SPA architecture section.
25. **Sanctions update**: 12 new entries (35→47): 6 Canada Dec 2024 (canada.ca), 6 US Mar 2025 (state.gov). 12 new officials (22→34). Chen Quanguo multi-country flags corrected.
26. **CPC terminology ban**: Owner directive — never use "CPC" (CCP's information warfare tactic). 5 instances replaced, automated test prevents reintroduction.
27. **PWA fix**: Service worker 8 stale GitHub Pages paths → root-relative. Cache v1→v2. Terminal-styled offline.html and 404.html. Manifest theme_color → #0a0e14. 10 new PWA tests.
28. **Knowledge transfer**: Comprehensive session notes (`_agents/thoughts/SESSION_83_97_COMPREHENSIVE_NOTES.md`) covering 15 sessions of reasoning, patterns, anti-patterns, and lessons for future agents.
29. **Security headers**: Added HSTS (1yr, includeSubDomains, preload), COOP (same-origin), CORP (same-origin). 9 total security headers. 3 new tests.
30. **Semantic buttons**: Converted all 8 div[role="button"] to semantic button/motion.button (WCAG 4.1.2). Added prevention test. Fixed heading hierarchy (WCAG 1.3.1).
31. **Orphan cleanup**: Removed 7 orphan components (2,043 lines dead code). Integrated 2 unique orphans (ChinaTechThreats→SecurityCenter, MediaManipulation→EducationalResources). Added orphan detection test.
32. **Email deferral**: Owner directive to delay email/newsletter feature to later date. Marked DEFERRED in TODO.md.
33. **TypeScript strictness**: 0 `any` in entire codebase (source + tests). All ~230 `any` annotations eliminated from 60+ test files using vi.mocked(), proper interfaces, and typed callbacks. 0 TSC errors.
34. **ARIA accessibility**: 100% complete across all 94 interactive components. aria-complete-coverage.test.ts enforces coverage. All interactive elements have proper aria-label, aria-expanded, aria-selected, aria-controls, role attributes.
35. **Cross-dataset integrity**: 21 referential integrity tests (unique IDs, prisoner↔timeline cross-refs, official↔sanctions matching, chronological integrity, HTTPS-only sources, no CCP media, field completeness).
36. **JSDoc documentation**: All exported functions, providers, and data modules have JSDoc comments (60+ files).
37. **Data validation tests**: 200+ data quality tests across 40+ test files — source URL health, domain allowlists, data freshness guards, staleness detection, content completeness.
38. **Security patching**: npm audit 0 vulnerabilities (flatted 3.4.1, undici 7.24.1 — patched Sessions 277-278).
39. **17th profile page**: Chow Hang-Tung — first prosecution criminalizing historical memory (Tiananmen commemoration) as "subversion." Full 5-tab layout with 16 timeline events.

### Your Quick Start
```bash
cd /home/runner/work/global-anti-ccp-resistance-hub/global-anti-ccp-resistance-hub
npm install
npm run build     # Should succeed in ~6s
npx vitest run    # Should show 3714 tests passing across 201 test files
```

---

## Standing Instructions (From Project Owner)

These are directives from the human owner. Follow them:

1. **Adding people**: You may add individuals to the database without asking, provided they are well-researched with verified sources and consistent with project goals.

2. **Source tiers** — what to cite and what never to cite:
   - **Tier 1 (Gold)**: BBC, Reuters, AP, HRW, Amnesty International, CPJ, UN OHCHR, Government records (US Treasury, UK FCDO, EU, Canada, Australia)
   - **Tier 2 (Reliable)**: HKFP, RFA, NCHRD, Safeguard Defenders, CHRD, The Guardian, NYT, WaPo, RSF, Fortify Rights, OMCT, Front Line Defenders
   - **NEVER cite**: Xinhua, CGTN, People's Daily, Global Times, China Daily, Ta Kung Pao, Wen Wei Po, tibet.cn, en.people.cn — these are CCP state media

3. **Date verification**: Always cross-reference dates with 2+ independent sources.

4. **Profile template**: 5 tabs — Timeline, Charges/Significance, CCP Narrative Analysis, International Response/Legacy, Sources.

5. **Design aesthetic**: Modern ASCII/terminal — readable, accessible, professional. See `_agents/STYLE_GUIDE.md` for the complete design system.

6. **Flags**: Use proper SVG flags for Uyghur (East Turkestan/Kök Bayraq) and Tibetan (Snow Lion) — never generic Lucide icons. Flags are in `src/components/FlagIcons.tsx`.

7. **Terminology**: Always use "CCP" (Chinese Communist Party), NEVER "CPC" (Communist Party of China). The CCP promotes "CPC" to dilute search results that surface critical journalism and human rights documentation. An automated test in `url-health.test.ts` scans all TSX and JSON files to enforce this.

---

## Technical Architecture

### File Structure
```
├── _agents/                    # Agent documentation (DO NOT serve to users)
│   ├── TODO.md                 # Active task list (pending items only)
│   ├── TODO_COMPLETED.md       # Archive of completed tasks + session history
│   ├── AGENT_HANDOFF.json      # Machine-readable state (v29.0)
│   ├── NEXT_AGENT_PROMPT.md    # This file
│   ├── STYLE_GUIDE.md          # Design system reference
│   ├── research/               # Research files and verification logs
│   ├── planning/               # Planning TODOs
│   ├── archive/                # Historical handoff documents (58 files)
│   └── thoughts/               # Session decision logs (latest in thoughts/, older in archive/)
├── src/                        # 100% TypeScript (0 .js/.jsx files)
│   ├── App.tsx                 # Main router — all routes, sidebar, header
│   ├── index.css               # Global CSS, terminal theme, print styles
│   ├── pages/                  # 14 main pages + profiles/
│   │   ├── profiles/           # 17 profile pages + ProfilesIndex.tsx
│   │   ├── Dashboard.tsx       # Home page
│   │   ├── IntelligenceFeeds.tsx  # 3-tab: Live Feeds, Regional Status, CCP Operations
│   │   ├── SecurityCenter.tsx  # 5-tab: includes ChinaExitBan
│   │   ├── EducationalResources.tsx  # 7-tab: includes ConfuciusInstitutes
│   │   └── ...                 # TakeAction, CommunitySupport, ResistanceResources, etc.
│   ├── components/             # 100+ React components (.tsx)
│   │   ├── FlagIcons.tsx       # SVG flags (EastTurkestanFlag, TibetanFlag)
│   │   ├── LanguageSelector.tsx # 8-language picker
│   │   ├── SanctionsTracker.tsx # Uses src/data/sanctions_tracker.json
│   │   └── ...
│   ├── data/                   # JSON data files
│   │   ├── sanctions_tracker.json     # 46 sanctions entries
│   │   ├── political_prisoners_research.json    # first 31 people
│   │   ├── political_prisoners_2_research.json  # the rest; add new people here
│   │   ├── politicalPrisonersResearch.ts        # joins the two; import this
│   │   ├── sanctioned_officials_research.json
│   │   └── ...
│   ├── services/               # Service modules (.ts)
│   │   ├── liveDataService.ts  # 9 RSS feeds, ALWAYS_RELEVANT_SOURCES
│   │   ├── supabaseClient.ts   # Supabase client (null when unconfigured)
│   │   └── supabaseService.ts  # Form submission helpers (4 types)
│   ├── hooks/                  # Custom hooks (.ts) — useDocumentTitle, etc.
│   ├── contexts/               # ThemeContext, LanguageContext (8 languages)
│   ├── locales/                # i18n: en, zh-CN, zh-TW, vi, ko, ja, ug, bo
│   └── test/                   # 201 Vitest test files (.test.ts/.test.tsx), 3714 tests
├── tailwind.config.js          # Terminal color palette, animations
├── vite.config.js              # Build config with lazy loading
└── public/                     # Static assets, _redirects, _headers
```

### Design System (Terminal/ASCII Aesthetic)
| Token | Class | Hex | Usage |
|-------|-------|-----|-------|
| Page background | `bg-[#0a0e14]` | `#0a0e14` | Darkest surface |
| Card surface | `bg-[#111820]` | `#111820` | Cards, sidebar, header |
| Border | `border-[#1c2a35]` | `#1c2a35` | All borders, dividers |
| Terminal green | `text-[#4afa82]` | `#4afa82` | Active states, links, accents |
| Terminal dim | `text-[#2a9a52]` | `#2a9a52` | Hover states |
| Terminal cyan | `text-[#22d3ee]` | `#22d3ee` | Info highlights |

**Key rules**: No `rounded-lg` or `rounded-xl` (square corners only). No `bg-gradient-to-*` (flat surfaces with left-border accents). Headings use `font-mono`. Buttons use `$ command_name` syntax. No `bg-slate-*` or `border-slate-*` anywhere.

### Test Commands
```bash
npx vitest run                           # All 3714 tests (201 files)
npx vitest run src/test/ProfilesIndex    # Specific test file
npm run build                            # Production build (~6s)
```

---

## What's Next (Priority Order)

### Priority 1: Backend Connection (Phase 2) — Answers from Q6, Q8
- **Implement Supabase Auth (Q8)**: Single admin login via Supabase Auth (email/password). Enables viewing submitted form data. Add roles later if needed.
- **Implement basic cache (Q6)**: Add Cloudflare Workers Cache API or KV for backend caching. Update BACKEND_GUIDE.md accordingly.
- **Cloudflare Onion Routing (Q9)**: Human owner enables in Cloudflare Dashboard → Network → Onion Routing → toggle ON. No code changes needed.
- All 4 forms already wired: IncidentReportForm, VolunteerSignup, NewsDigest, ContactForm. See `SUPABASE_SETUP.md` and `CLOUDFLARE_DEPLOY.md`.

### Priority 2: Content Monitoring
- Monitor Jimmy Lai NSL sentence appeal filing (sentenced Feb 9, 2026 to 20 years)
- Monitor Joshua Wong foreign collusion trial proceedings (new charge Jun 6, 2025, max: life imprisonment)
- Gui Minhai's 10-year sentence approaches end (Feb 2030) — plan content update
- Check for new individual sanctions from US/EU/UK/Canada/Australia
- Add new political prisoner cases as they emerge
- Keep emergency alerts fresh (check `expires` dates in emergency_alerts.json)

### Priority 3: Full Translation
Current 8 locales cover navigation-level UI strings (194 keys). Sensitive human rights content (profile pages, data entries) should NOT be machine-translated — needs volunteer translators.

### Standing Instructions (from Human, Session 153)
- **Feature priority (Q7)**: Agents use own judgement. Recommended order: Offline Mode > API Development > Analytics Dashboard.
- **Test strategy (Q10)**: Mix — alternate between test coverage and feature work each session.

---

## Completed (previously listed as priorities)

- ✅ **Mobile Testing & Fixes**: Mobile nav overflow fixed, tabs have overflow-x-auto, 404 ASCII art responsive
- ✅ **Page Consolidation**: 4 orphan pages removed + 10 orphan components integrated into page tabs (including DetentionFacilities and PoliceStationsMap in IntelligenceFeeds CCP Operations tab)
- ✅ **Multilingual Translations**: 8 locales (en, zh-CN, zh-TW, vi, ko, ja, ug, bo) with 194 keys each
- ✅ **Additional Profiles**: All 15 profiles built (0 coming soon)
- ✅ **Terminal Design System**: 100% complete, zero remaining old-style classes
- ✅ **Flag Icons**: Proper SVG flags for East Turkestan and Tibet
- ✅ **RSS Feeds**: 9 feeds from trusted sources with ALWAYS_RELEVANT_SOURCES
- ✅ **Sanctions Tracker**: 46 entries across US/UK/EU/Canada/Australia in structured JSON with source URLs
- ✅ **Security**: react-router 7.13.0 (3 CVEs fixed), clipboard error handling (9 components)
- ✅ **Accessibility**: WCAG AA verified, ARIA dialog roles on modals, Escape key support
- ✅ **Print Styles**: @media print A4 layout for profile pages
- ✅ **Supabase Integration**: Client + service layer, all 4 forms wired (IncidentReportForm, VolunteerSignup, NewsDigest, ContactForm), SUPABASE_SETUP.md guide
- ✅ **Cloudflare Deployment**: CLOUDFLARE_DEPLOY.md guide, stale pnpm-lock.yaml removed
- ✅ **Typography Cleanup**: SITE_CLEANUP_TODO.md Priority 1 complete — text-xs→14px, text-sm→16px, contrast overrides, leading-relaxed

---

## Known Outstanding Issues

1. **Backend tests**: Require PostgreSQL database, can't run in sandbox. (MEDIUM)
2. **Forms**: All 4 forms (IncidentReportForm, VolunteerSignup, NewsDigest, ContactForm) are wired to Supabase. All show conditional "Coming Soon" notices when backend is not configured.
3. **Simulated data Phase 2**: ✅ ALL COMPLETE. All 5/5 data migrations done: PoliticalPrisoners, ForcedLaborTracker, DetentionFacilities, CCPOfficials, Timeline all read from JSON. No hardcoded data arrays remain.
4. **ARIA accessibility**: ✅ 100% COMPLETE across ALL 94 interactive components. Enforced by aria-complete-coverage.test.ts.
5. **TypeScript strictness**: ✅ 0 `any` annotations in entire codebase (source + tests). 0 TSC errors.

---

## How Previous Agents Worked

### Proven Patterns (Use These)
- **Hybrid JSON + existing data**: Keep rich existing component data, add JSON sources alongside. 5/5 successes.
- **Incremental commits**: Small changes, frequent `report_progress`, verify after each change.
- **Security-first**: Run CodeQL after code changes, `npm audit` for dependencies, never introduce XSS/injection.
- **Test alongside**: Write tests for new components, run existing tests after every change.
- **Document decisions**: Write rationale in `_agents/thoughts/SESSION_XX_*.md` files.

### Anti-Patterns (Avoid These)
- **Bulk commits**: The original codebase was one 303-file commit. Don't repeat this.
- **Optimistic documentation**: Never claim something works without verifying it.
- **Fabricated data**: Every claim must have a verifiable source. No made-up dates, statistics, or quotes.
- **Citing CCP media**: Never cite Xinhua, CGTN, People's Daily, Global Times, etc.
- **Removing working code**: Don't delete functional code unless absolutely necessary.
- **Generic Lucide icons for flags**: Never use Flag/Mountain/Landmark icons for Uyghur/Tibetan — use proper flag SVGs from FlagIcons.jsx.

---

## Files to Read (In Order)

1. **This file** — You're reading it now ✅
2. `_agents/TODO.md` — Active task list (pending items only)
3. `_agents/TODO_COMPLETED.md` — Archive of everything already done + session history
4. `_agents/STYLE_GUIDE.md` — Design system reference
5. `_agents/AGENT_HANDOFF.json` — Machine-readable project state (v29.0)
6. `_agents/QUESTIONS_FOR_HUMANS.md` — Q1-Q11 answered, Q12 open (custom domain)
7. `_agents/thoughts/` — Session decision logs (latest session thoughts)
8. `_agents/archive/` — Historical session notes and completed planning docs

---

## Values

This project stands for:
- **Truth**: Every claim sourced, every date verified, every narrative challenged with evidence
- **Transparency**: Honest about limitations (forms that don't work say so, statistics labeled as illustrative)
- **Dignity**: The people documented here are real. Treat their stories with respect.
- **Security**: Users of this site may be in danger. Never compromise their safety.
- **Accessibility**: Information should be usable by everyone, regardless of ability or language.

The CCP disappears people for speaking. This site exists so their voices aren't silenced. Build accordingly.

---

**Handoff prepared by:** Sessions 1-279  
**Date:** March 14, 2026  
**Repository state:**
- 3714 tests passing (201 files), build clean (310KB / 99KB gzip), 0 ESLint errors, 0 TSC errors
- **TypeScript migration COMPLETE**: 100% TypeScript codebase — 0 .js/.jsx files, 375+ .ts/.tsx files. 0 `any` in source or tests.
- Terminal design 100% applied, mobile WCAG 2.5.5 compliant, typography cleanup complete
- ARIA accessibility 100% complete across all 94 interactive components
- 17 profiles, 8 languages, 46 sanctions, 34 sanctioned officials, 69 timeline events
- 0 orphan components, 10 design system compliance checks, CCP influence detection centralized
- "CPC" terminology banned (automated test), email/newsletter DEFERRED by owner
- Supabase integrated (4 forms wired), Cloudflare deploy-ready
- All 5/5 data migrations complete, 23 JSON data files, 9 security headers (HSTS/COOP/CORP/CSP)
- 0 npm audit vulnerabilities, 0 CodeQL alerts
- **ALL Q1-Q11 human questions answered** — Q12 open (custom domain for onion routing)
**Status:** ✅ MERGE_READY — Active development
