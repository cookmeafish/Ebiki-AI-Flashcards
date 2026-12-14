# Exam format, step 1b piece: acronym typed recall (pure)

Parent plan: [2026-11-16-exam-format-questions.md](2026-11-16-exam-format-questions.md), D4.2 form 1. Next piece after
`exam/courseQuiz.js` (merged 6538447798) and `exam/pickStore.js` (4514946a74).

Why this piece: the next 1b step not blocked by the owner's open questions and not a screen. Form 2 (choice) needs
the authored `bank/acr.json`, which does not exist yet: writing work, later. Raid-boss work is paused; the PC deck
repair waits on the owner.

## Task (local AI, two-way, 1 file)
- [ ] `src/features/legends/exam/acronymQuiz.js` (pure, no browser APIs, imports only `fold` from `./examChecks.js`):
  `matchExpansion(answer, expansions)`, `acronymRecall(entry)`, `acronymJudge(q, answer)`, `acronymRecallSet(items,
  entries)`. Entry shape = the course package's acronyms (`{ id, acronym, expansions[], listed? }`, career.js).
- Done when: `src/features/legends/exam/acronymQuiz.test.js` passes (written first, fails today), the other exam tests
  still pass, Claude re-runs real vitest, two Opus reviews, merge.

## Later (not in this piece)
- Wiring into NodeRun for acronym lessons and drills (with the rest of 1b's screens).
- Form 2 choice questions once `bank/acr.json` is authored and stamped.

Confidence: high (small pure module, behaviour fully pinned by the tests).
