# Mock exam screen: independent judge (2026-12-14)

Question asked: "Is this what a learner preparing for a certification exam would want?"
Judged on the real app (agent server on 3001, `dev/legends-walk/walk.mjs`, Playwright's bundled Chromium, no key,
AI blocked) for the Security+ career course, desktop 1400x900 and phone 390x844, light and dark. 5 walk runs, every
screenshot looked at (scratch: `/tmp/claude-1000/s/787807346055/scratchpad/judge/r1` to `r5`). Code read:
`src/features/legends/exam/ExamScreen.jsx`, `examRun.js`, `examScore.js`, `examClock.js`, `composeExam.js`,
`examQuestion.js` (`gradeExamAnswer`, `balancedOrder`), strings `lgx_exam*` / `lgx_res*` in en, es, zh, ja.

State of the bank today: the full exam is not offered. The screen offers an 18-question practice set (Domain 1: 11,
Domain 2: 7 of 20, Domains 3 to 5: 0).

## Verdict table

| # | Item | Verdict | Reason |
|---|------|---------|--------|
| 1 | Clear what this set is and why it is not a full exam | PASS | Title "Practice set", intro says the full 90-question exam is not offered and why, every domain listed before Start with "Ready: 11" / "Not ready yet: 7 of 20" / "0 of 16" as text, the start button names the count. |
| 2 | Time budget fair and clearly stated | PASS | "18 questions, 18:00 on the clock", 1 minute per question (the real exam's 90 in 90), 1.5x / 2x / no timer choices, the pause rule stated. Note: the set has no task items, so 1 min each is slightly generous; not said, not harmful. |
| 3 | Answering feels like an exam tool | PASS | Radios, letters, keys 1 to 7 / A to G pick, Shift + digit strikes (both worked), picking never moves on, Clear answer, Previous / Skip / Next, Next on the last question opens the grid. |
| 4 | Striking | PASS | Separate ✕ toggle with divider; struck text gets a line and "struck out", stays choosable (struck B chosen and graded right), ↺ to undo. |
| 5 | Flagging | PASS | Flag toggle turns amber, "flagged" shown on the card, ⚑ in the grid, counted in Submit confirm and result. |
| 6 | Moving / the grid | PASS (minor note) | Grid counts and filters correct ("5 answered, 13 not answered, 1 flagged"), scrolls on phone, Submit lives there away from Next. The CURRENT cell is marked only by a blue edge visually (colour only; the plan asks for shape or text). |
| 7 | More menu: Pause, Hide the timer, Submit, Leave | PASS on desktop, FAIL on phone for Hide | Pause hides the question and stops the clock; Leave asks, then the start screen offers "1 of 18 answered, 17:49 left" with Resume / Discard. On phone "Timer hidden" overprints "1/18" (unreadable "Timer hi1/18er"). |
| 8 | Score is honest | PASS | "4 of 18, 22%", the honesty line every time, no pass line, no scaled score, labelled "Practice set result". |
| 9 | Score is useful (says what to study next) | FAIL | Only a domain table and one band sentence ("study the weakest domains below"). No list of which questions were wrong, no right answers, no explanations, no objectives, no link to a lesson, no "add these cards". The flagged count is shown but there is no way to see which ones. The plan's D7.6 next steps and D7.7 review are not built. |
| 10 | Result numbers correct | PASS | Answered on purpose (run r2b): Q1 right, Q2 wrong, Q3 struck-then-right, Q4 flagged unanswered, Q5 right, Q6 by key "1" (happened right). Expected 4 right, 1 wrong, 13 unanswered, 1 flagged, Domain 1 2 of 11, Domain 2 2 of 7. Screen showed exactly that. Time-up run: 0 of 18, 1 wrong, 17 not answered, time 18:00. |
| 11 | Right answer counted right under shuffle | PASS | UI stores DISPLAY index k with `opts = order.map(k => q.options[k])`; `scoreRun` maps each pick back through `order[k]` and grades with `gradeExamAnswer` (exact set match). Verified live with orders `[0,2,1,3]`, `[1,3,2,0]`, `[2,3,0,1]`. |
| 12 | Wording: no padding, nothing confusing, no unkept promise | FAIL (2 items) | (a) Result says "only the domains that were ready were asked", but Domain 2 was shown as "Not ready yet: 7 of 20" and was asked. (b) Time-up: the only "Time is up" text is an aria-live line in the runner, which unmounts at once; the result never says time ran out. Smaller: "Another exam", "Submit exam", "Leave the exam" on a practice set. |
| 13 | Desktop layout | PASS | Clean in light and dark; exhibit readable; bar, options and strike column aligned. |
| 14 | Phone layout | FAIL | (a) Each question opens at the previous scroll position: start is at the bottom of the start screen, so Q1 opens showing only option D and Next, and every Next keeps the page scrolled down (question text off screen; seen on Q1, Q2, Q3). (b) The sticky bar sits 24 px below the scroll top, so question text shows through above it. (c) Timer-hidden overlap (row 7). (d) The keyboard hint is shown on a touch phone. |
| 15 | Light and dark | PASS | Dark: tokens hold, flagged amber, struck line, grid and result readable. |
| 16 | Locales | PASS (minor notes) | 115 keys each in es, zh, ja; no em or en dashes. es reads naturally ("{letters} tachada" does not agree for two letters; "Vas atrasado" is masculine). ja uses 消去 ("erase") for strike out, which reads like deleting the option; 取り消し線 would be clearer. |
| 17 | Data safety on Start | FAIL | With an unfinished run waiting, "Start the practice set" is still offered and `begin` calls `clearSaved` with no question: the unfinished run is deleted silently (read from code, ExamScreen.jsx `begin`). |

## Fails ranked by severity

1. **Phone: every question opens scrolled to the bottom** (row 14a). A learner on a phone sees options without
   the question, on every Next. Scroll the question card to the top (under the bar) on each `current` change and on
   start.
2. **Result is not actionable** (row 9). No review of misses, right answers or explanations, no objective breakdown,
   no next-step links, no add-cards. For exam prep this is the main reason to take a mock exam. (Known open: D7.6
   next steps, D7.7 review.)
3. **Start silently discards an unfinished run** (row 17). Ask first, or hide Start behind Resume / Discard.
4. **Time-up is never stated** (row 12b). The result should say "Time ran out" and that unanswered questions count
   as wrong; the announcement is lost with the unmount.
5. **Result note contradicts the start screen** (row 12a): "only the domains that were ready" while a not-ready
   domain was asked. Say "only the domains that have questions" or name them.
6. **Phone: "Timer hidden" overlaps the counter** (row 7) and **the sticky bar shows text above it** (row 14b).
7. Minor: grid current cell colour only; keyboard hint on phone; "exam" wording on a practice set; es agreement; ja
   消去; red "OK" for Submit reads like a destructive action; "Paused N times" also counts tab switches (the clock
   counts every hide as a pause), so the number can surprise.

## Not verified
- Screen reader output (only the aria text in the DOM was read), forced colors, 200% zoom, the full 90-question
  exam (not offered with today's bank), a resume after a real page reload, half-time and 30/10/5-minute warnings in
  real time (only the 1-minute warning was seen, after a shortened clock).
