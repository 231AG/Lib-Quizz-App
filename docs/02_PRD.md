# QuizArena — Product Requirements Document
**Version:** 0.1 handoff | **Date:** 29 November 2026 | **Status:** implementation planning input

## 1. Product vision
A competitive trivia game where knowledge is the advantage. Launch in Liberia with local history and general knowledge; expand globally after establishing a reliable, engaging game. The initial web release is intentionally offline-capable in its game logic, local-only and free. Do not promise offline reload until tested caching is shipped. Target students and casual/competitive trivia players, including low-cost Android phone browsers and slow networks.

### Personas
- Curious learner: wants untimed practice, helpful explanations and correct source-backed information.
- Competitive casual player: wants short battles, a challenging opponent, visible improvement and rematch.
- Returning player: wants consistent progress, history, streaks and an accessible interface without signing in.
- Product owner/content reviewer: wants reliable question provenance, controlled release and an easy route to a future backend.

### Product principles
Accuracy before speed; human knowledge before monetization; no fake online activity; transparent local data; accessible interaction; gameplay before infrastructure. Preserve both themes and a clean gaming identity. No external AI call required for bots.

## 2. Scope and priorities
The MVP contract (01_MVP.md) defines all current requirements. Gameplay rules (04_GAMEPLAY_REQUIREMENTS.md) control numerical behavior. UI specification controls screens and states; the approved image is a visual reference, not a source of game rules. If documents differ, confirmed user decisions > MVP/PRD scope > gameplay rules for numerical mechanics > written UI spec for UX > illustrative image. Raise material conflicts in Phase 0. Future features are design commitments only, not current implementation tasks.

## 3. Functional requirements
| ID | Requirement | Testable behavior |
|---|---|---|
| F01 | Welcome/local setup | No email/password. Nickname 2–20 chars, preset avatar, optional category interests, tutorial skippable, local storage disclosure. Returning player bypasses onboarding. Back retains input. |
| F02 | Home | Real level/XP/streaks, two modes, two categories, recent session/personal best; meaningful first-run empty state. |
| F03 | Question data | Canonical JSON schema; stable option IDs, four choices, one key, source, explanation, version, review status. Shuffle independently of key. Validate before use. |
| F04 | Practice setup | One category, difficulty easy/medium/hard/mixed, length 5/10/15/20, default 10; timer off by default, 15s when on. Disable unavailable lengths. |
| F05 | Practice play | Correct answer 100, wrong/timeout 0; feedback immediately, explanation and reference, Next. No speed bonus. |
| F06 | Battle setup | One category, current adaptive tier, rules summary, 3s countdown. No manual difficulty in MVP. |
| F07 | Battle play | Seven questions, 15s each, 3s reveal; same question for both, fixed bot decisions, lock first answer, hide bot answer until reveal. |
| F08 | Outcome | Correct count wins; if tied higher score wins; exact tie draw. Display accuracy and points, explain tie-break. |
| F09 | Adaptive bot | Initial Casual; tier-specific probabilities/time windows and difficulty offsets; use 3-match rule per category. Pure deterministic engine with injected RNG and clock. |
| F10 | Session lifecycle | Start/configure/countdown/active/reveal/completed/abandoned; no late or duplicate submits; quit confirmation; refresh abandons; tab background cannot reset timer. |
| F11 | Results | Mode/category, outcome, correct count, score, accuracy, XP, streak/achievement changes, review/rematch/home. |
| F12 | Review | All questions, user's selection or timeout, correct answer, explanation and source. Use original version/answer snapshot. |
| F13 | Progress | XP rules exactly per gameplay spec; level 1+floor(XP/100); track lifetime/category counts, daily streak, win streak, correct streak and 10 achievements. |
| F14 | Records | Store completed summaries locally; filter personal by comparable mode/category/length/difficulty/timer/bot tier; separate fictional demo data. |
| F15 | Preferences | Dark default; light and system options; sound off default, motion preference, replay tutorial, edit nickname/avatar, reset with confirmation. |
| F16 | Storage | Versioned adapter; validate and recover corrupt data; warn when unavailable; no claim of permanent or cross-device storage; prevent duplicate completion across tabs. |
| F17 | Content gate | Internal draft mode explicitly labeled; public build must reject pending/rejected questions. Do not manufacture approvals. |
| F18 | Navigation | Desktop sidebar, mobile tabs, logical focus management; active session exit confirmation; direct URLs without session show a safe redirect. |

## 4. Game rules and balancing
Use 04_GAMEPLAY_REQUIREMENTS.md verbatim as normative rules. Seven-round battle, score formula `100 + round(20 * clamp((15000 - elapsedMs)/15000, 0, 1))` for accepted correct answers, otherwise zero. Deadline inclusive rejection (`elapsed >= deadline`) means 840 is a theoretical upper bound achievable only with ideal zero-time responses; never fake timing. Correct count first prevents speed from overriding knowledge. Practice timed or not remains 100 per correct. Bot probabilities are targets, not guaranteed outcomes; choose answer/time before human input. Three completed matches at current category tier determine one-step change; reset window after change. Track daily calendar days, not elapsed 24 hours. Use fixed fixtures, injected RNG, fake clock tests; no network-dependent timing.

## 5. Screen map and interaction design
| Route (illustrative) | Primary content | Critical states |
|---|---|---|
| /welcome, /onboarding | Welcome, player setup, category interests, tutorial | invalid nickname, skip/back, persistence failure |
| / | Home, modes, category cards, progress | new player, returning, no records |
| /play | Mode and category selection | unavailable category |
| /practice/setup | Length/difficulty/timer | insufficient pool |
| /battle/setup, /battle/intro | Bot tier/rules/countdown | cancel, invalid pool |
| /practice/play | Question and four answers | correct/wrong/timeout, next, quit |
| /battle/play | Score panels, timer, question, bot status | locked, reveal, timeout, hidden-tab resume |
| /results, /review | Outcome/rewards, review | victory/defeat/draw, practice complete, empty invalid route |
| /leaderboard | Personal records, separate demo | filters, empty, demo disclosure |
| /profile, /settings | Avatar, stats, history, achievements, preferences | locked achievements, reset warning, storage error |

See 03_UI_UX_SPECIFICATION.md for design tokens and detailed layout. Use latest approved visual reference for brand feel, typography hierarchy, dark palette, category emphasis and onboarding. Create coherent desktop and light variants before coding. Flat surfaces and restrained accent use; avoid generic gradient overload, oversized decorative trophies, fake system notifications, unreadable text or inaccurate sample statistics. Use real components and actual data, never a flattened image background. Touch targets at least 44 CSS px where practical; visible focus; keyboard and screen-reader support; respect reduced motion. Support 320, 390, 768, 1024, 1440 widths; test without horizontal scrolling. Local assets, no unnecessary external trackers or font dependencies during play. Use accurate Liberian flag if used (11 stripes, blue canton with one white star); licensed or original assets only.

## 6. Current architecture (recommended, validate in planning)
Use a single Next.js TypeScript web app with React; choose stable compatible versions and lock dependencies. Prefer simple CSS variables/design tokens and a small reusable component layer; Tailwind optional if justified. State management: reducer/state-machine for active game and small application store for local profile/settings; no heavyweight framework unless needed. Use bundled JSON, runtime schema validation (Zod or equivalent), pure TypeScript engine, browser storage adapter (localStorage acceptable for small prototype; IndexedDB if size/atomicity justify it). Use Vitest or equivalent and Playwright for browser flows. No server database, API routes for gameplay, credentials, authentication or hosted dependencies. Use static export if practical; if Next.js setup complicates local delivery, propose alternative before switching. Avoid adding native projects or monorepo infrastructure prematurely.

Suggested structure:
```
src/app/                 # routes, layouts
src/components/          # design system and screen components
src/features/onboarding/
src/features/practice/
src/features/battle/
src/features/progression/
src/features/records/
src/domain/game/         # pure state machine/scoring
src/domain/bot/          # decision and adaptation
src/domain/content/      # schema/filter/sampling
src/domain/progress/     # XP/streak/achievement rules
src/ports/               # repository/clock/RNG contracts
src/adapters/local/      # browser-only implementations
src/data/                # generated canonical bank import or pointer
tests/unit/ tests/e2e/
public/                  # licensed/local assets
```
Keep canonical data/questions.json as source, no manual copy drift. Pure domain modules must not import browser/React APIs. Dependency direction UI → application use cases → domain/ports; adapters implement ports. Use an injected clock (`nowMs`, scheduling/cancel), random source, and storage repository. The future server can reuse rules without trusting client values.

## 7. Local data model and persistence
| Entity | Required fields (illustrative) |
|---|---|
| LocalProfile | id (UUID), nickname, avatarId, createdAt, onboardingComplete, interests |
| Preferences | theme, soundEnabled, reducedMotion, optional practice defaults |
| Question | id, category, subcategory, difficulty, type, question, options[id,text], correctOptionId, explanation, sources, reviewStatus, version |
| Session | id, mode, category, config, tier, status, startedAt, completedAt, question version snapshots, answers/outcomes, score, correct count, XP |
| Progress | lifetimeXP, daily current/best, lastCompletedLocalDate, winning current/best, answer streak best, category counts, completed session IDs |
| BotState | category, tier, recent outcomes at current tier |
| Achievement | key, awardedAt, progress (derived where possible) |
| LocalEnvelope | schemaVersion, revision, profile, settings, progress, history, botStates, achievements |

Persist one logical completion transaction, identified by immutable session UUID. Prefer a single envelope or transactional IndexedDB; no separate partially committed rewards. Use cross-tab lock/transaction where supported, and a documented safe fallback (e.g. read-only secondary tab during active play). Detect storage exceptions and prevent misleading success. Keep history bounded or use IndexedDB; never discard lifetime totals/award IDs silently. Implement migration tests. No sensitive personal data, cloud transfer, or analytics by default. Reset removes prototype keys only. Local records untrusted; no ranked migration.

## 8. Content pipeline
Source bank contains 100+100 authored draft records, not certified. Review each record's stem, all distractors, correct key, explanation and supporting source; independently recompute math. Avoid disputed or ambiguous historical questions, time-sensitive facts without dates, and duplicate meanings. If a source is inaccessible, locate a reliable replacement or keep blocked. Record reviewer, date, source URL/document locator and decision; only explicit authorized approval changes reviewStatus to `approved` (define allowed states in schema); retain question version and audit history. Public build filters approved only, and release checks target count and minimum pool sizes. Internal draft build has persistent visible notice, no false verified label. Do not send the answers early in future ranked online games; local code/data is necessarily inspectable now.

## 9. Nonfunctional and acceptance requirements
- Correctness: deterministic boundary tests for timers, scores, ties, adaptation, question keys, all XP/streak/achievement rules. No duplicate reward on retries, tabs or double clicks.
- Reliability: reload abandons unfinished sessions; active tab background catches up deadlines; corruption and unavailable storage gracefully handled. No timer leaks; zero uncaught errors on defined happy/negative paths.
- Performance: target fast interaction on modest Android browsers; measured mobile Lighthouse performance target >=85 on production build where applicable, not a guarantee; minimize bundle/assets, lazy-load optional views, no per-question remote requests. Measure and document actual environment/results.
- Accessibility: WCAG 2.2 AA target for applicable UI, automated checks plus manual keyboard/focus, contrast, screen-reader and reduced motion. Battle timing is essential to mode; untimed practice alternative.
- Security/privacy: validate all local data, render text safely, no dangerously injected HTML, no secrets, no external trackers; inspect dependencies and audit results. Local storage not tamper-proof.
- Browser matrix: current Chromium desktop/mobile emulation, Firefox and WebKit where available; real Android Chrome and iOS Safari manual tests if hardware accessible. Mark untested combinations honestly.
- Offline: game logic has no external dependence after load; true offline reload only if optional service worker/PWA separately approved and tested. Avoid misleading install/offline claims.

## 10. Future architecture — not implementation scope
### Phase F1: Identity, database and sync
Recommended candidate: managed Supabase Auth + PostgreSQL, web backend API, Oracle Cloud hosting as appropriate (confirm pricing, region, capacity and security later). Implement account creation, email/OAuth choice, verification/recovery, session refresh/logout, deletion/export, privacy consent. Store UUID-linked profiles; least privilege RLS, server-only service roles, migrations, test/staging/prod isolation. Never expose service keys to browser. Add opt-in migration from local nickname/preferences and eligible practice history; preview and resolve conflicts. Imported bot scores and XP cannot become authoritative ranked results. Retain local-only play as product decision.

Proposed relational domains:
| Domain | Tables / data |
|---|---|
| Identity | profiles, preferences, roles, account consent |
| Content | categories, questions, question_versions, options, sources, review_decisions |
| Gameplay | matches, match_players, match_questions, answers, match_events |
| Progression | xp_ledger, achievement_unlocks, streak_state, player_stats |
| Competition | player_ratings, rating_history, seasons |
| Social | friendships, challenges, blocked_users |
| Moderation | reports, admin_audit_logs, sanctions |
| Operations | app_config, job/audit records |
Use unique constraints (match/player/question, reward event id), FK integrity, UTC timestamps and explicit calendar-day policy, immutable match/version snapshots, indexes on lookup/leaderboard queries. Define authorization for each table, RLS tests, backups/restore before public migration. Only approved content available to ordinary clients; correct answers exposed after round closure by server. Separate admin access.

### Phase F2: Real multiplayer and leaderboards
Dedicated authoritative TypeScript server (Fastify/Socket.IO candidates); authenticated connections; server clock, match state machine, deadlines, matchmaking, submission validation, reconnect, forfeits, idempotent result transaction. Redis optional after measured scaling need. Human 1v1 mixed/category queues, private challenges, skill rating and placement, overall/category Elo with documented rules, national/global/friends filters. No hidden bots; bot matches not ranked. Anti-cheat rate limiting, event replay, abuse reports, no correct answers before reveal. Server failure voids unresolved match without unfair rating loss. Load test target 200 simultaneous players initially; p95 answer processing <100ms under agreed test environment; validate, not promise. Real leaderboards server-generated only.

### Phase F3: Admin/content and operations
Role-based Super Admin, Content Manager, Moderator; draft/review/publish workflow, bulk imports, question versioning, audit, content reports, match investigations, account moderation and basic analytics. Deploy secure HTTPS, CI/CD, secrets management, monitoring, tested off-server backups, incident runbook and rollback. Oracle Cloud + managed Supabase is a candidate, not a signed-off provider or price. Plan costs and data protection before deployment.

### Phase F4: Android and expansion
Evaluate React Native + Expo and shared pure game rules/validation vs PWA packaging after web test. Android first, iOS later. Native accessibility, notifications opt-in, store packaging and signed builds, device QA. Later daily challenges, tournaments, friends, seasons, cosmetics and expanded regional/global categories. Monetization deferred until retention and community justify it; no pay-to-win or cash rewards.

## 11. Implementation phases and gates
P0 Planning: audit package, verify repo, choose stack, decisions, architecture, screen layouts, test matrix, risks, content gate, dependency versions. Human approval before coding.
P1 Foundation/design: scaffold, design tokens, shell, onboarding, local adapters, content validation. Gate: responsive both themes, reload, storage failure, draft notice, no backend.
P2 Practice: pure engine, sampling, practice configuration, timer/feedback/results/review. Gate: unit and e2e across modes, filters, deadline boundaries.
P3 Bot battle: countdown, independent bot choices, timing, score/outcome, adaptation, abandon and background. Gate: seeded tests, win/loss/draw, timer race, no leakage, bot distribution checks.
P4 Progression/records: XP, levels, streaks, achievements, history, separate demo, reset. Gate: duplicate completion, day transitions, filters and persistence.
P5 QA/polish: responsive review, accessibility, performance, browser tests, visual comparison and content audit. Gate: no unresolved high/critical defects, measured evidence, approval status explicit.
P6 Handover: clean repo, README, beginner run guide, build, deploy guide (optional public deployment only after approval/content gate), screenshots, known issues, future roadmap. No future phase starts automatically. Human phase approvals proposed default.

## 12. Definition of done
Each phase: requirement IDs traced to code/tests, lint/typecheck/tests/build pass or documented blocker, independent audit and fixes, screenshots when relevant, change summary and next gate. Final prototype: all MVP functionality working, honest draft/public distinction, data validation report, actual browser tests, no mock-only interactions, no secret or cloud dependency. Public release is blocked until independent content approval and explicit human go-ahead. No claim of 100% factual accuracy or zero bugs solely from automated tests.
