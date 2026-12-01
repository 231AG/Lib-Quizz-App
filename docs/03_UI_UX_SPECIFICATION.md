# QuizArena — UI/UX & Onboarding Specification
**Version 0.1 · Web-first prototype · Design handoff for Codex**

## 1. Scope and design intent
A competitive trivia game, not a school portal. Deliver a responsive web experience for solo practice and adaptive bot battles, with Liberian History and General Knowledge, local progression, personal records and a clearly labeled fictional demo leaderboard. Dark theme defaults; light theme supported. No account, database, network multiplayer, coins, ranked Elo, payment or admin portal in v0.1. The HD mockups are visual references, not a substitute for these behavioral specifications. The Stage 1 gameplay requirements govern game rules; the question bank is draft material for internal testing until independently approved.

## 2. Visual system
- Typeface: Inter or a locally bundled equivalent; use system fallback. Tabular numerals for scores/timers. Desktop headings 28–32px, mobile 24–28px, body 15–16px, supporting 12–14px, question 22–28px. Avoid tiny labels.
- Dark: canvas #10121B, surface #191D29, raised #222737, border #353B4C, primary action #6154D9 (white label), accent text #B9B0FF, main text #F5F6FA, muted #A9B0C2.
- Light: canvas #F5F6FA, surface #FFFFFF, raised #EEF0F6, border #D9DEEA, primary #5146CE, main text #171B28, muted #50586B.
- Semantic: dark success #82D5A9, error #FF9A9A, reward #E4BA65; light success #166A46, error #A42832, reward #795718. Use labels/icons as well as color. Test contrast of actual combinations to WCAG 2.2 AA.
- Spacing: 4/8/12/16/24/32/48px. Cards 12px radius, buttons 10px, one-pixel borders, subtle shadows only when useful. No neon, heavy gradients, excessive badges or glassmorphism.
- Layout: mobile-first, 16px side gutters at small widths, 24px tablet, 32px desktop. Desktop max content width 1120px; focused gameplay max 680–760px; onboarding max 440px. Mobile nav height about 64px plus safe area; desktop sidebar about 216–240px. Adapt below 768px, never horizontally scroll at 320px. Touch targets at least 44px. Support keyboard, visible focus, reduced motion and browser zoom.
- UI components: primary/secondary/quiet/destructive buttons; radio cards; chips; progress bar; stat row; question panel; answer row; status message; modal; toast; record table; empty state; avatar presets; theme switch. Maintain token parity between both themes.

## 3. Onboarding — no authentication
First visit routes to Welcome. Returning users with valid completed local profile skip to Home. No email, password, phone, or account creation. No unnecessary personal details. Allow skipping optional preferences/tutorial; do not hide the local-only limitation.

| Screen | Content and actions | Completion/validation |
|---|---|---|
| 01 Welcome | QuizArena wordmark, short value proposition: “Play. Learn. Beat your best.”, two modes briefly explained, Get started, light/dark toggle. | No login or register CTA; next opens setup. |
| 02 Player setup | Nickname, six preset avatars, Continue, Back. Notice: “Your progress is saved on this browser. No account needed.” | Trim nickname, 2–20 characters, reject empty/control characters; default avatar; do not request uniqueness across devices. Store plain text safely. |
| 03 Interests | Two category cards: Liberian History and General Knowledge; both enabled by default. Continue or Skip. | Preference affects suggested category only; both remain available. |
| 04 How to play | Three compact steps: pick a category; answer questions; challenge the bot. Explain adaptive opponents, practice timer optional, battle 7 × 15s, correct answers first then speed. | Start playing or Skip tutorial. Complete onboarding after successful local save; open Home. |

Onboarding state: preserve nickname/avatar during back navigation; allow replay of tutorial from settings; if local storage is blocked, explain that progress cannot persist and allow explicitly acknowledged temporary session. No fake sign-in screen. Future account migration is described in section 8.

## 4. Screen inventory and acceptance notes
| Screen / route (illustrative) | Layout and interactions |
|---|---|
| Home `/` | Greeting, compact level/XP and daily streak; primary “Play vs Bot” card, secondary “Solo Practice”; two category cards; personal best/recent session or empty state. Avoid fabricated real stats. |
| Play `/play` | Select mode and one category; show concise rules and one clear start/configure action. Display draft-content notice in internal testing. |
| Practice setup `/practice/setup` | Category, difficulty Easy/Medium/Hard/Mixed, 5/10/15/20 questions (10 default), timer toggle (off default); disable unavailable lengths and explain. |
| Bot setup `/battle/setup` | Category, current adaptive tier, 7 questions, 15s each, Start battle. No manual difficulty selection; explain how tiers change between matches. |
| Pre-battle `/battle/intro` | Local avatar vs computer avatar clearly labeled “Bot”, tier, category, 3-second countdown. |
| Solo gameplay `/practice/play` | Question count, optional timer, question, four answer buttons, Quit. On submission: lock answers, highlight correct and wrong with text/icons, explanation, source reference, Next. |
| Battle gameplay `/battle/play` | Two compact score panels (correct counts + points), round progress, synchronized local timer, question, four answers, bot thinking/answered status without revealing choice. After both answer/deadline, show 3s reveal, both outcomes, explanation and score changes. |
| Results `/results` | Victory/Defeat/Draw or Practice complete; correct count, accuracy, score, XP earned, streak change, bot tier change if any; Review answers, Rematch/Play again, Home. Never present XP for an abandoned game. |
| Review `/review` | All questions, selected and correct answers, result, explanation, readable source link/citation; filter incorrect; Back to results. |
| Leaderboard `/leaderboard` | Two tabs: Personal records / Demo leaderboard. Label the latter “Fictional sample players — not online rankings.” Separate comparable results by mode/category/length/difficulty/timer/bot tier as applicable. Do not blend personal and fictional ranking. Empty state links to play. |
| Profile `/profile` | Edit nickname/avatar, level + progress, completed sessions, win rate, accuracy, daily/best/winning streaks, achievements and match history. No fabricated account metrics. |
| Settings `/settings` | Dark/light/system preference (dark initial), optional sound and motion, replay tutorial, local storage status, reset data confirmation, about prototype. No cloud sync/account UI in v0.1. |

Desktop navigation: Home, Play, Leaderboard, Profile, Settings; mobile bottom navigation Home, Play, Leaderboard, Profile with Settings accessible from profile/header. Focused games use dedicated layout rather than persistent navigation; confirm exit during active session. All route names are suggestions, not implementation constraints.

## 5. Critical states
- First visit, no records, no achievements: helpful empty states, not demo metrics masquerading as live.
- Selected answer: clear selected state; submit immediately once; disabled choices after lock. Correct feedback uses text + icon; wrong feedback shows chosen wrong and correct answer. Timeout explicitly labeled. Bot response hidden until reveal.
- Loading/invalid JSON or insufficient question pool: explanatory blocking state, no duplicates or silent fallback. Draft question preview clearly identified; production only approved items.
- Timer: monotonic deadline, no reset after switching tabs; no distracting per-second screen reader announcement. Announce meaningful answer/reveal updates through a polite live region. Practice untimed has no countdown display.
- Storage unavailable/corrupt: banner, safe defaults, explicit temporary play choice; no guarantee of persistence. Reset local data only after confirmation. Session refresh abandons unfinished match and does not reward it.
- Reduced motion: suppress countdown scale effects, confetti, shake; keep essential feedback. Optional sound muted by default or user-controlled; no dependency on audio.

## 6. Design handoff and testing
Use mockups as visual targets, not flattened backgrounds or hardcoded screenshots. Implement reusable components and real interactions; preserve source question IDs and actual gameplay rules. Demonstrate both themes and 320/390/768/1024/1440px widths. Test keyboard-only onboarding, quiz selection, all answer states, timers, rematch, local progress, theme switch, empty leaderboard, review links, reset and storage failure. Use real seeded fixtures only in test/demo contexts and clearly label them. No mockup score or sample player should be displayed as live data. Confirm the mockups' text and controls against this spec before coding; generated reference images can contain visual inconsistencies.

## 7. Prototype architecture seams
Separate UI from pure game-engine/state-machine, adaptive bot, scoring, question repository, progress/record repository, storage adapter, and clock/RNG. Use versioned JSON fixtures and browser storage for v0.1; no remote client SDK, credentials or live services. Define replaceable contracts for loading approved questions, retrieving/saving profile and settings, persisting session result atomically and reading records. Use stable IDs and idempotent result commits. Local-only results are not trusted for future competitive ranking. Do not promise offline reload unless PWA caching is implemented and tested.

## 8. Future versions — explicitly included in full PRD/architecture, excluded from v0.1
| Capability | Planned direction | Boundary |
|---|---|---|
| Authentication | Supabase Auth (candidate); email/OAuth or other agreed sign-in; session management, recovery, account deletion, access controls. | No signup/login or token management now. |
| Database | PostgreSQL/Supabase (candidate): users, profiles, content versions, match events, progression ledger, streaks, ratings, friendships, reports, admin audit logs. RLS/server authorization and migrations. | No DB or migration deployment now; repository interface only. |
| Local-to-account migration | Opt-in import of nickname/settings and eligible practice history; explicit conflict resolution; never trust imported XP or bot scores for ranked standings. | No automatic upload; keep device-only notice. |
| Real multiplayer | Authoritative server (Node/TypeScript and Socket.IO candidates), matchmaking, question deadlines, reconnection, server validation, anti-cheat. Mixed/category ranked games, human friend challenges. | Bot only now; no sockets or false online presence. |
| Real leaderboards | Server-validated human ranked results; overall/category Elo, regional/friends filters and placement matches. | Personal + demo only now; no global ranking. |
| Administration | Role-based content review, bulk import, publish gate, moderation, reports and audit. | Local draft bank + validation for now. |
| Android | Responsive prototype first; evaluate React Native/Expo with shared pure logic or PWA packaging after web acceptance. | No Android packaging required in v0.1. |
| Hosting and operations | Oracle Cloud + managed Supabase candidate; HTTPS, backups, observability, secrets, CI/CD; review costs and security before rollout. | No cloud dependency for gameplay. |
| Future progression | XP sync, account-level achievements, optional virtual coins/cosmetics, daily challenges, seasons; no real-money reward. | Local balanced progression only. |
| Monetization | Free initially; evaluate after audience validation. | No ads, purchases or payments. |

All future stack choices are proposals, not committed dependencies. The full development package must distinguish current implementation requirements, future requirements and explicit non-goals; Codex should not build future features until a separately approved phase.
