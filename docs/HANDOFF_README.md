# QuizArena — development handoff
Version 0.1 • 29 November 2026 • Web-first local prototype

This package is the planning input for Codex, not a built application. Start with an empty cloned GitHub repository. Extract the **contents** of this folder into its root (including docs, data, design, tools and AGENTS.md). Keep the existing .git folder. Open the repository in Codex and paste the contents of `CODEX_MASTER_PROMPT.md`. Ask Codex to begin Phase 0, not immediately implement the entire product.

## Read order
1. `docs/01_MVP.md` — scope and release gates.
2. `docs/02_PRD.md` — detailed functional requirements and future architecture.
3. `docs/04_GAMEPLAY_REQUIREMENTS.md` — normative numerical rules and algorithms.
4. `docs/03_UI_UX_SPECIFICATION.md` and `design/QuizArena_Approved_Visual_Reference.png` — design handoff.
5. `docs/05_QUESTION_VERIFICATION_REPORT.md` and `data/question-review.csv` — content provenance and approval status.
6. `CODEX_MASTER_PROMPT.md` and `AGENTS.md` — execution policy and workflow.

## Important boundaries
- The latest user-approved image is included unchanged; it is a static reference board, not a functional UI, editable Figma file or pixel-exact specification. It contains illustrative data and visual differences from the written requirements. Implement the written rules, preserve the overall visual identity, and do not copy inconsistent sample scores, flag artwork, XP thresholds or layouts blindly. Missing desktop, light-theme and secondary states must be designed before implementation.
- `data/questions.json` is the canonical seed bank. The two category files are derived convenience copies. All 200 records require independent approval; the existing evidence report is not a guarantee of factual accuracy. Internal draft mode is permitted with a visible label; public production gameplay must use only approved content.
- No authentication, real database, real multiplayer, external AI API, real ranking or Android build in v0.1. These are planned explicitly in the PRD.
- Proposed implementation choices and acceptance targets require Phase 0 approval. The recommended web stack is Next.js, TypeScript and a pure local engine; Codex must verify compatibility and choose versions, rather than assuming a particular version is current.

## Quick content check
Run `python3 tools/check_question_bank.py` (or `python tools/check_question_bank.py` on Windows). It validates structure and category counts; it cannot verify factual accuracy. No external services are needed for this check.
