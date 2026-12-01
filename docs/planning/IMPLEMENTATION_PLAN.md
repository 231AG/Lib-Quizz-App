# QuizArena v0.1 implementation plan

Build a responsive local-first trivia web app for Liberian History and General Knowledge. A new player can create a local profile, play practice or battle an adaptive bot, learn from answer review, and see their personal progress. The first playable delivery is an internal preview until independent content approval and the release gate both pass.

## Phase sequence

| Phase | Deliverables and main paths | Dependency and exit evidence | Estimate |
|---|---|---|---|
| 0 · Planning | Import the handoff; audit repository, tools, visual reference and bank; six planning documents under `docs/planning/` | Verify inputs, record decisions and blockers, independent plan review, explicit owner approval | 0.5–1 workday |
| 1 · Foundation | Root Next.js app and npm lockfile, `src/app`, `src/components`, `src/features/onboarding`, baseline `src/ports`, `src/adapters/local`, canonical compiler and validation via `src/domain/content` | Approved Phase 0. Both themes and shells, onboarding including reload/back/skip/temporary mode, storage migration/error handling, distinct content modes and approved-only artifact checks. Lint, typecheck, unit, browser and build evidence plus screenshots | 2–4 workdays |
| 2 · Practice | Pure `src/domain/game` engine, seeded sampling, setup, timed/untimed play, feedback, result/review and rematch | Approved Phase 1. Verify length/difficulty shortages, locked answers, exact deadline, background, abandon, review provenance and keyboard flow. Capture setup/play/feedback/results/review | 2–4 workdays |
| 3 · Bot battle | `src/domain/bot` plus battle routes, seven-round controller, scoring, adaptive state, result/review | Approved Phase 2. Seeded probabilities and timing, equal question pack, hidden bot choice, late callbacks, category-specific tiers, all outcomes and accuracy-first 700–702 case. Capture countdown/active/reveal/result | 3–5 workdays |
| 4 · Progress and records | `src/domain/progress`, stats, settings/history, personal records, labeled demo, transaction integration and reset | Approved Phase 3. Verify concurrent writes/reset, calendar boundaries, exactly-once XP and achievements, filters and persistence. Capture records/profile/settings and first-use states | 2–4 workdays |
| 5 · QA and content review | Full browser/viewport/theme matrix, responsive and accessibility fixes, content review queue, `docs/qa/FINAL_QA_REPORT.md` | Approved Phase 4. Record actual checks, measurements, failures and retests. Internal delivery requires working MVP with critical/high defects resolved. Public release also requires approved evidence and eligible pools; owner approval remains separate | 3–5 workdays for app QA plus reviewer-dependent content work |
| 6 · Handover | README with original handoff link, `docs/guides/LOCAL_SETUP.md`, `DEMO_GUIDE.md`, `CONTENT_REVIEW.md`, `DEPLOYMENT.md`, lockfile, final QA and screenshot index | Approved Phase 5. Verify fresh setup and handover. Deployment guidance only; publishing and remote Git writes require explicit authorization | 1–2 workdays |

Estimates are focused workday ranges for one implementation stream with review access, excluding approval waits, content reviewer availability, hardware access, and major rework. Phases 1–6 total roughly 13–24 workdays before independent content-review turnaround. Content review may advance in parallel only with authorized reviewers. [MVP](../01_MVP.md) · [PRD](../02_PRD.md)

## Repository and review workflow

The product name is QuizArena. The selected checkout is `/workspace/Lib-Quizz-App`, on `main` tracking `origin/main`. The supplied handoff is now in the checkout. The original push-test README stays at the root through planning and the supplied README is retained verbatim at [HANDOFF_README.md](../HANDOFF_README.md). App code starts in Phase 1 only. Application code remains in one repository and uses `src/domain`, `src/ports`, `src/adapters/local`, screen modules and tests in `tests/unit`, `tests/integration` and `tests/e2e`.

Each phase implements only the approved deliverables with tests alongside the behavior. The reviewer inspects the diff against requirements and reruns relevant checks. Fix and retest findings, log available independent review or disclose self-review, then present the evidence and pause for explicit owner approval. Keep existing Git history. Use a local working diff by default. Keep any authorized commits phase-sized. Request separate approval for a push or deployment.

Share actual application screenshots in the conversation after each implementation phase and for any changed visual flows. Capture before/after for visual revisions where a baseline exists, with route, state, width and theme in filenames and evidence index. For nonvisual code, capture the affected behavior when visible and pair it with actual test output. If the mobile chat cannot open a directory, link individual evidence files. A signed-in cloud preview is optional if supported and explicitly needed. No screenshot represents Phase 0 application changes.

## Approval gate

Request owner approval for the Phase 0 decisions in [Decisions and risks](DECISIONS_AND_RISKS.md). Then start Phase 1 only. Record each future approval, open issue, command, result and artifact in [Project status](PROJECT_STATUS.md).
