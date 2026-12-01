# QuizArena — MVP scope and release contract
**Version:** 0.1 | **Product type:** responsive local-first competitive trivia web app | **Market:** Liberia first; global expansion later

## Purpose
Prove that a player can onboard without friction, enjoy repeated solo and adaptive bot games, learn from errors and track meaningful progress. This is a playable prototype, not an online competitive service. Free at launch. No cash or purchasable advantages.

## Confirmed boundaries
| Area | Included in v0.1 | Deferred |
|---|---|---|
| Platform | Responsive web, mobile/tablet/desktop | Android, iOS |
| Content | Liberian History and General Knowledge; 100 draft records each | Additional categories/languages, dynamic content |
| Modes | Solo Practice, Player vs adaptive Bot | Human matches, friends, tournaments, daily challenge |
| Profile | Local nickname, preset avatar, preferences | Sign-in, verification, recovery, account sync |
| Progress | XP, levels, daily/win/correct-answer streaks, 10 achievements | Elo/ranked seasons, coins/cosmetics economy |
| Records | Personal local records and separate fictional demo leaderboard | Real public/country/category rankings |
| Data | Bundled JSON, versioned browser storage | PostgreSQL/Supabase, cloud services, admin |
| UI | Dark default, light theme, responsive, onboarding | Native app packaging |
| AI | Local seeded/probabilistic bot | Remote LLM, live question generation |
| Business | Free, no external services required for gameplay | Monetization after validation |

## Essential user journeys
1. First visit → welcome → choose nickname/avatar → optional interests → brief tutorial → Home. Returning player goes straight to Home.
2. Home → Practice → category → difficulty, length and timer → questions and feedback → completion → answer review → play again.
3. Home → Vs Bot → category and current tier → countdown → seven timed rounds → victory/defeat/draw → review/rematch.
4. Home → leaderboard → personal records or labeled demo table → filters → play. Never imply fictional competitors are online.
5. Profile → edit local profile, inspect statistics, achievements and history → settings → switch theme/replay tutorial/reset with confirmation.

## Must-have requirements (all in scope)
| ID | Requirement | Minimum acceptance |
|---|---|---|
| M01 | Local onboarding/profile | Valid nickname 2–20 trimmed characters; avatar; storage notice; optional interests/tutorial; persists |
| M02 | Responsive shell | 320–1440px; mobile bottom nav, desktop sidebar; focused game layout; both themes |
| M03 | Content repository | Validate schema, stable IDs and keys; no question repeat within a session; preserve source and version |
| M04 | Practice | 5/10/15/20, mixed or difficulty, optional 15s timer, immediate feedback and explanations |
| M05 | Bot battle | 7 unique questions; 15s deadline; 3s countdown and reveal; bot cannot react to player answer |
| M06 | Scoring | 100 points correct, battle speed bonus 0–20; correct count first then score; exact tie draw |
| M07 | Adaptive bot | Five tiers; category-specific progression only between completed matches |
| M08 | Rewards | XP and achievements once per completed session; no abandon rewards |
| M09 | Streaks | Local calendar daily streak, battle wins, session correct streak; current and best where relevant |
| M10 | Results/review | Accurate scores, XP, outcomes, question references and selected/correct choices |
| M11 | Personal records | Comparability filters and accurate local history; no fake public rank |
| M12 | Demo records | Clearly separate deterministic fictional examples |
| M13 | Persistence | Versioned storage; reload, corrupt/quota failures, duplicate commits, reset |
| M14 | Accessibility | Keyboard/focus, non-color cues, screen reader support, reduced motion |
| M15 | Approval gate | Visible draft label in internal preview; public builds reject unapproved questions |
| M16 | Engineering handoff | Automated tests, run guide, known issues, screenshots, human approval before each phase |

## Release criteria
Internal alpha: all must-have requirements functional, tested on mobile/desktop; draft bank can be used only in clearly labeled preview. Public release: all applicable internal gates passed; independently reviewed content published with recorded evidence, enough approved questions for supported session lengths, no open critical/high defects, honest demo/offline messaging. The target is 200 approved questions; do not represent the existing draft bank as approved. If approval remains incomplete, label delivery internal-only and document blocked public launch.

## Success measures for pilot (proposed, not forecasts)
Recruit 10–20 volunteer testers; observe onboarding completion, successful practice/battle completion, rematch behavior, bot difficulty perception, readability, content disputes and data loss. Target onboarding under one minute in typical tests; >95% completed test flows without technical errors; zero duplicate rewards in automated cases. Collect feedback with consent; no hidden analytics or tracking SDK in prototype. Adjust balancing only after approval.

See gameplay requirements for algorithms and PRD for current and future technical scope. No future feature is permission to implement it now.
