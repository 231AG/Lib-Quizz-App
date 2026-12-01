# QuizArena v0.1 decisions and risks

## Decisions for owner approval

| Decision | Options | Recommendation |
|---|---|---|
| D01 · Prototype architecture | Next.js static export or a lighter Vite SPA. IndexedDB or a single localStorage envelope | Approve Next.js, TypeScript, CSS tokens and IndexedDB. The routing fits the handoff and transactions protect cross-tab writes. Vite remains a fallback if actual Phase 1 validation shows a static export blocker. localStorage would need a locking strategy and tighter history limits |
| D02 · Content release and hard practice | Preserve the current bank and disable lengths above the selected pool, or rebalance/review the hard pools to make 20 available at every difficulty. For internal testing, use a labeled draft preview or wait for approved content | Approve explicit internal preview and the documented disabled-length treatment. Both hard pools support up to 15 today. Public gate still requires 200 evidenced approvals and at least 20 approved per category for Mixed, 7 per category for battle, and 5 per advertised category/difficulty filter. Treat 20-hard as conditional until editorial review supports a stronger pool |
| D03 · Battle and rotation defaults where the rules leave room | Map the five tiers to 2/1/2 or 1/3/1 difficulty bands. Prefer unseen items over the last two sessions or a longer history. On tab return, resolve the current round and wait before starting unseen rounds or let the next round progress in the background | Map Beginner/Casual to low, Skilled to middle and Expert/Master to upper. Relax deficits toward the nearest difficulty; prefer questions not seen in the previous two completed sessions of that category within the eligible buckets. Resolve overdue current round once and defer unseen rounds until return. This makes tier progression legible, variety predictable and the available play window fair |

Owner approval covers Phase 1 only. The rest of the sequence remains subject to its own gates. Record accepted adjustments in [Project status](PROJECT_STATUS.md).

## Resolved assumptions and discrepancies

- The selected GitHub target is `231AG/Lib-Quizz-App`, and QuizArena is the product name. Keep repository naming and history through v0.1 unless the owner requests a change.
- The approved image supplies visual direction. Written scope and gameplay set the rules, and the written UI specification fills in states, desktop, light theme, six avatars and navigation. See the comparison in [Design handoff](DESIGN_HANDOFF.md).
- The master prompt says public builds must refuse unapproved content, while the gameplay spec also calls for blocking gameplay when the approved pool is insufficient. Enforce both with approved-only input selection before bundling, a public artifact release check and runtime defense for invalid/short pools. Public artifact output is isolated from preview output and cannot reuse stale generated data or draft storage. The internal bank stays pending unless an authorized reviewer records an evidence-backed decision.
- Use dark as the initial theme with Light/System available, and the written onboarding sequence directly into Home. Capture actual screenshots once code or visual work begins. Keep photos and other art optional where licensing is unknown.
- Local clock anomalies cannot rewind a daily streak/bonus anchor. If another tab changes the category tier after a battle starts, preserve the played tier in history and exclude its result from the new rolling sample, even after a return to the same tier name. Battles from the same tier revision use committed result order.

## Risks and controls

| Risk | Impact | Control or release condition |
|---|---|---|
| Zero approved questions and mixed evidence | Public release blocked; incorrect or ambiguous trivia could harm trust | Keep visible preview disclosure and internal review, verify every source item by item, independently recompute math, seek Liberian history expertise, record review provenance and hold unsupported items |
| Question distribution and related facts | Unavailable 20-hard sessions, repetition or cueing | Current E/M/H counts are LH 31/53/16, GK 32/50/18. Enforce honest selection limits and sample without replacement. Flag related clusters such as the 2003 peace agreement, national flag, and iron questions for the reviewer |
| Browser sleep and timing races | Late/duplicate choices, incorrect speed score or skipped rounds | Monotonic deadline, fixed bot response time, stale round guards, derived UI timers and seeded event/race tests |
| Multiple tabs, corruption, storage quota and private browsing | Lost/duplicate progress or data restored after reset | IndexedDB transaction, UUID + epoch, recovery UX, isolated preview storage and explicit temporary mode. Retain review snapshots without silently pruning histories |
| Mobile density and access | Overflow, unreadable results and nav conflicts at 320px | Shared flexible layouts, 44px controls, real device checks when available and screenshot/keyboard/reflow gates |
| Dependency or browser tooling incompatibility | Unreproducible setup or coverage gaps | Exact dependencies and lockfile in Phase 1, verify static export, checking tools and advisory status. Record unavailable browsers rather than implying coverage |
| Draft assets or local data accidentally published | Misleading content readiness, unexpected data or license issues | Source review, explicit artifact filter, no credential data or telemetry, visually labeled preview. Confirm repository visibility and owner permission before any content push or external deployment |
| Future feature creep | Less reliable v0.1, unnecessary infrastructure and ongoing cost | Limit to responsive web, local profile/progress, two categories/modes, and two record views. Keep identity, Supabase/database, live humans/global ranks, admin, cloud hosting, Android packaging, monetization and offline reload/PWA deferred |

[Gameplay requirements](../04_GAMEPLAY_REQUIREMENTS.md) · [Question verification report](../05_QUESTION_VERIFICATION_REPORT.md)
