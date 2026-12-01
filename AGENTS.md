# QuizArena repository instructions

Read the MVP, PRD, gameplay rules, UI specification, question verification report and master prompt before modifying the repository. `docs/04_GAMEPLAY_REQUIREMENTS.md` is normative for gameplay; `docs/01_MVP.md` and `docs/02_PRD.md` define scope. The approved design PNG is visual reference, not authoritative numerical requirements. Report conflicts; do not invent decisions.

- Web-first local prototype only: two categories, practice, adaptive bot, local progress, personal records + separate labeled demo, both themes. Do not add authentication, database, multiplayer sockets, cloud services, Android packaging or monetization until a separate approved phase.
- Planning before implementation; explicit owner approval after every phase. Maintain `docs/planning/PROJECT_STATUS.md` with actual evidence, open blockers and decisions. Review code independently where available; otherwise disclose self-review.
- Use canonical `data/questions.json`; category files are derived. Preserve stable option IDs. Draft content is for labeled internal preview only; public builds use approved entries. Never invent content approvals or change statuses without authorized review. Keep question version/source metadata.
- Keep domain/game, bot, scoring, progress and repository contracts independent of UI and persistence. Inject clock/RNG; use idempotent submission and completion; clean up timers. Local data is not secure competitive data.
- Implement real UI, responsive dark/light design, accessibility, clear error/empty states, no fake online activity. No image screenshots as backgrounds for actual screens.
- Run relevant lint, typecheck, unit, e2e and build commands; report actual results and unresolved tests. Fix root causes and re-run. Do not bypass tests or claim perfection.
- Protect existing repository and user files. No secrets in code, destructive Git actions, remote pushes, paid provisioning, public deployment or account actions without explicit approval. Document human tasks in `docs/guides/` with beginner-friendly instructions.
