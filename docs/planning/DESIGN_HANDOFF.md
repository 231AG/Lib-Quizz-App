# QuizArena v0.1 design handoff

## Visual direction and layout

Use the reference’s deep indigo arena, violet emphasis, high-contrast wordmark, avatar-led setup and distinct category imagery. Use one primary action per screen, with a clear next step, readable labels and real data. Keep imagery concentrated on welcome and category cards. Use original or licensed local art, and a correct Liberian flag if depicted (11 stripes and one white star in a blue canton). Keep the supplied PNG as review material. Implement the interface with interactive components and local assets. Use the written hierarchy for behavior and numeric rules. [Approved visual reference](../../design/QuizArena_Approved_Visual_Reference.png) · [UI specification](../03_UI_UX_SPECIFICATION.md)

| Token group | Dark (default) | Light |
|---|---|---|
| Canvas / surface / raised | `#10121B` / `#191D29` / `#222737` | `#F5F6FA` / `#FFFFFF` / `#EEF0F6` |
| Decorative border | `#353B4C` | `#D9DEEA` |
| Primary action / accent text | `#6154D9` / `#B9B0FF` | `#5146CE` / `#5146CE` |
| Main / muted text | `#F5F6FA` / `#A9B0C2` | `#171B28` / `#50586B` |
| Success / error / reward | `#82D5A9` / `#FF9A9A` / `#E4BA65` | `#166A46` / `#A42832` / `#795718` |

Use local Inter if licensing/assets are available or the system sans stack, with tabular timer/score numerals. Headings 24–28px mobile and 28–32px desktop, questions 22–28px, body 15–16px, supporting 12–14px. Spacing scale 4/8/12/16/24/32/48px. Radius 12px cards, 10px buttons. Screen gutters 16px mobile, 24px tablet, 32px desktop. Desktop content max 1120px, question play max 680–760px and onboarding form max 440px. Switch shell layout around 768px as screen capacity permits. Give mobile tabs roughly 64px plus safe area, and desktop sidebar about 216–240px. Maintain parity in light mode including theme-aware art overlays, all states and focus/semantic colors. White action labels measure about 5.56:1 on dark primary and 6.74:1 on light primary. Decorative borders are too subtle as the sole control boundary, so tune visible focus and functional borders to at least 3:1 where required. Verify every semantic foreground/background combination after implementation. [UI specification](../03_UI_UX_SPECIFICATION.md)

Shared components include buttons, radio cards, preference switches, avatar picker, navigation, stat and progress rows, answer choices, messages, modal, empty state, filter controls and table/list. Use labels and icon/text cues for selection, success, error and timeout. Maintain visible focus, logical tab order, labeled form fields and a focus-restoring dialog. Use a polite live region for meaningful outcome changes, with timer legible on screen and restrained announcements. Target 44px touch controls and support zoom and wrapping, including long question/option/source strings in the real bank. Respect system and configured motion reduction. Keep feedback available without sound or motion.

## Screen and state handoff

| Screen | Mobile | Desktop and shared behavior |
|---|---|---|
| Welcome | Single-column brand, short value proposition, compact art, Get started, theme switch | Centered intro/form with optional art alongside on wide screens. First visit loads local data before routing; returning players with a valid completed profile go to Home without a welcome flash |
| Player setup | Friendly nickname field, six avatar presets, Back and Continue, browser-only storage notice | Narrow centered form; retain edits through Back. Trim input, validate 2–20 characters and flag control characters. Link error to field, focus invalid value and display retry/temporary play on storage failure |
| Interests | Two labeled selectable cards, Continue or Skip | Both suggested by default, preferences affect suggestions only; both categories remain available |
| Tutorial | Short steps and skippable action | Explain bot, optional practice timer, seven timed battle questions and accuracy-first outcome. Save profile then enter Home; settings can replay tutorial. Report unsaved state with explicit temporary option |
| Home | Greeting, actual level/XP/daily streak, Play vs Bot, Solo Practice, category shortcuts, recent/personal best | Mode cards side-by-side with category/recent content beneath. Empty history prompts play. Before gameplay ships, show unavailable mode text and disable its launch |
| Play | Stacked mode then category cards; one configure action | Two-column selection plus concise rules; show actual eligible counts, unavailable category and reason on a small pool. Internal preview notice stays visible |
| Practice setup | Difficulty including Mixed, 5/10/15/20 radio options, optional timer off, Start | Focused form with summary. Default 10 if eligible, otherwise recommend an eligible count and require confirmation. Disable unavailable lengths with explanation; block if below five |
| Bot setup / intro | Category, tier, adaptive rules, Start, then 3-second pre-battle view | Focused play shell with clearly labeled Bot and preset avatars. Disable start on fewer than seven; explain adjusted mix if needed; countdown can be canceled |
| Practice play | Question progression, optional timer, four full-width answers, Quit | Centered play panel. Immediately lock accepted choice. Show correct/incorrect/timeout text, correct option, explanation, citation and deliberate Next. Untimed has no timer. Confirm active exit |
| Battle play | Score and correct-count row for each side, round/timer, prompt, answers, Bot status | Same order and consistent answer control widths. Player lock and Bot answered show independently. Three-second reveal displays both outcomes, correct option, scores and explanation. Review retains the explanation beyond reveal. No bot choice while active |
| Results | Outcome, correct counts, accuracy, score, credited XP and streak/tier changes; Review, Rematch/Play again, Home | Strong outcome heading with restrained reward treatment; show winner criterion and both totals. Pending save and storage failure get retry with an accurate noncredited state; direct URL without a result routes safely |
| Review | Accordion or list with all questions and incorrect-only toggle | Readable stacked items on both layouts, correct and chosen/timeout labels, explanation and source link or computation citation. Back restores result; route guard handles missing session |
| Records | Tabs for Personal records and Demo leaderboard, stacked mobile rows with controls | Comparable-mode filters with desktop table on wide screens. Empty real records prompt play; fixture entries are separate and labeled fictional. No live rank or presence |
| Profile | Avatar/nickname edit, XP/stats, achievements and local history | Overview plus history panels; concise locked badge criteria and meaningful empty stats. Edits validate like setup; apply changes only after save confirmation |
| Settings | Theme, sound/motion, replay tutorial, local data status, reset | Group controls. Dark default plus Light/System; system and reduced-motion changes apply immediately. Sound defaults off; if enabled, only a local optional cue. Reset dialog clearly describes current-mode data loss and returns to setup on success |
| Shared loading/error | Inline progress or message, visible preview label, recoverable action | Distinguish initial hydration/content load, invalid data, insufficient pool, storage blocked/corrupt/errors, secondary tab reset, invalid routes and active-session exit. Keep readable in both themes and return focus to a logical location |

Mobile tabs follow the written spec: Home, Play, Leaderboard and Profile, with Settings from Profile or header. Desktop uses the same destinations plus Settings in a sidebar. Countdown, play and feedback use a dedicated layout, with a confirmation on intentional mid-session exit. Use the written screen inventory for rest of routes. [UI specification](../03_UI_UX_SPECIFICATION.md)

## Reference differences resolved in planning

| Reference board | Planned behavior |
|---|---|
| Four visible avatars, step indicators, welcome carousel dots and separate ready screen | Six presets, setup/interests/tutorial, skip optional steps. Finish directly into Home per written flow. No nonfunctional pagination or duplicate confirmation |
| Mobile Progress tab and notification bell | Leaderboard in nav; progress/achievements in Profile. Omit bell because notifications are outside scope |
| Difficulty only Easy/Medium/Hard and timer pictured on | Include Mixed and default timer off. Disable 20 when filtered pool is short |
| Sample question 3 of 10 with timer and answer highlight | Render the mode’s real count, current deadline, correct/incorrect/timeout feedback and eventual review. Battle has two score panels and seven rounds |
| Victory 760 vs 620, +60 XP and example XP bar | Display actual score, correct counts and computed XP. A winning 760 requires seven correct and awards 100 XP before any first-day bonus. Show actual level from lifetime XP and progress modulo 100 |
| Depicted flag stripes/details inconsistent across panels | Use source-accurate artwork. Use restrained highlights and avoid baked-in text or UI on images |
| Dark mobile examples only, with static partial secondary flow | Design and test light mode, keyboard, desktop, focused play, error/empty states, records/profile/settings and the other result states using the inventory above |

[Approved visual reference](../../design/QuizArena_Approved_Visual_Reference.png) · [Gameplay requirements](../04_GAMEPLAY_REQUIREMENTS.md)
