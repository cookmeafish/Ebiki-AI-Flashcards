# Legends "overwhelming and hard to use": fixes from the 2026-12-13 walk

Source: the owner's note (2026-11-15) that Legends is overwhelming and hard to use. Walk: two fresh testers (first-time,
returning) and an independent judge, `docs/reviews/2026-12-13-legends-walk/` (judge's ranking and top 5 in
`judge/verdict.md`). Angles: first-time user, returning user (the testers), judge for "least change, most relief".

## Fixes, in the judge's order
- [x] 1. Island page: "Up next here" right under the island title; locked lessons after the first one in each objective
  fold behind "Show N more lessons" (`lg_lockedFold`). CareerMap.jsx. Checked desktop + phone, light.
- [ ] 2. Lesson screen: judge proposes taking Learn it and Memory hook off closed cards (shown once inside the opened
  card). CONFLICTS with the owner's own ask (owner-fixes item 9: both on every lesson card, before the quiz), so it
  waits on the owner's choice.
- [x] 3. Boss result: "Region N cleared!" + "<boss> is beaten." (`lg_regionCleared`, `lg_bossBeatenNamed`); the boss
  card list is folded (`ItemAddList folded`: the Add-all button, then "Or pick cards one by one (N)"); a result holds
  celebrations `RESULT_HOLD_MS` (5 s) so the streak popup comes after it. Phone: the result column no longer runs past
  the screen (title was cut), Ebi shrinks beside the boss. Checked desktop light + phone dark.
- [x] 4. No key / AI failure:
  - [x] lessons and rule steps (`readyMade`) open without a key; the quiz button says "The questions need an AI key"
    with an "Add an AI key" button (`NeedKey.jsx`, Settings > AI & cost); every no-key notice has that button;
    `lg_needKey` now names only the own map ("course lessons work without one"), `lg_stepNeedsKey` the rest.
    Checked desktop light + phone dark with no key (harness `--nokey`).
  - [x] an AI call's error toast closes itself after `AI_ERROR_TOAST_MS` (12 s); save, merge and config errors stay.
  - [x] toasts stay clear of a low main button (`data-toast-avoid` on the lesson's Start questions and the result's
    buttons; `toastClearance` option `avoid`, written by the local AI, ticket T1213-132932-94af, two reviews MERGE,
    tests in `src/utils/toastClearanceAvoid.test.js`). Checked on phone: the toast sits above the result's Next button.
    Lesson learned: the worker's copy has no packages, so its test command must not need vitest (attempts 1-2 failed).
- [x] 5. Course map: the "N of M bosses beaten" line is gone (it disagreed with "0 of 5 islands cleared"); each island
  card keeps its badge ("In progress, region 2 of 4") and one steps line. A region line was tried and dropped: it
  repeated the badge. Checked desktop + phone with progress.
- [ ] Re-walk the changed screens and an independent judge verdict per fix (pass/fail table below).

Later (judge's B list, smaller): choice screen wording and phone layout, own-adventure questions auto-advance, codex
legend, More menu, Weak spots row, acronyms one main button, briefing rows.

## Judge table
Independent re-walk, 2026-12-13 (`docs/reviews/2026-12-13-legends-walk/rewalk/verdict.md`): all 12 checks PASS
(fixes 1, 3, 4, 5 and keyboard), desktop + phone, light + dark, with and without a key.

New problems it found, and what happened:
- [x] The "Show more lessons" toggle opened the whole region, vanished on open (focus fell to the page top, no way
  back) and had a lock icon: now one toggle per objective, kept both ways ("Show fewer lessons"), no lock icon.
- [x] "Pick cards one by one" pushed Add-all under 30 rows with no way back: Add-all stays on top, "Hide the cards".
- [ ] The AI error toast can cover the streak popup's text, and on desktop the score lines; it closes itself after 12 s.
  Open: stacking toasts under modals is an app-wide choice.
- [ ] Phone map: the final raid row cuts its name to "T..."; a stray "·" before "Show on Domain". Not from these fixes.
Not checked by anyone: real quiz and fight screens with a working AI.

## Screen-reader pass (accessibility tree via `walk.mjs` op `aria`), 2026-12-13
- [x] Lesson cards: Learn it and Memory hook were INSIDE the card's toggle (read as one long button): now siblings,
  same look, each named with its card ("Learn it: <term>").
- [x] The no-key note was announced as an alert on every lesson: an alert only when it answers a click (`alert`).
- [x] Arrows in the new toggles were read out: hidden from screen readers.
- [x] Region headers read a stray "0" (their progress bar's value): the bar is hidden there, the status says it.
- [ ] Not fixed: real screen reader software (NVDA, VoiceOver) not run; only the accessibility tree was read.
