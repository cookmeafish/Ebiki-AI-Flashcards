# Question delivery 4, 6, 10: verify (2026-12-16)

Reviewed commit 2c31ec1d6 against [the plan](../plans/2026-12-16-question-delivery-4-6-10.md) and
[the design, section 8](../plans/2026-12-15-question-delivery-design.md), on app-expansion (1.105.1).

## Findings
1. **FIXED: a fight could take a flip set as its options** (`src/features/kit/fightChoices.js:39`). `withPoolChoices`
   calls `planChoices` without `noFlip`, so a general fight question whose answer is not the card's term ("What does
   X stand for?") with no fair model set got the flip's terms as options, with the card's TERM marked right. Fights
   have no flip prompt. Fix: fights pass `noFlip: true`. Test: `fightChoices.test.js` "never takes a flip set"
   (failed before, passes after).
2. **FIXED (older defect, seen in this check's screenshots): option tiles broke words at phone width.** Two columns
   held about 6 characters, but the switch to one column came only past 8, so "escribió" showed as "escrib / ió". The
   rule moved to `src/utils/choiceLayout.js` (one column on a phone past 5 characters), test
   `choiceLayout.test.js`; used at `src/App.jsx` `renderChoiceButtons`.
3. OK: the headword is never a wrong option for an inflected answer when the sentence does not force a form
   (`choicePool.js` `fairAi`). With `forcedForm` the dictionary form IS allowed (the plan lists "comer" for
   "comió" as a form option); intended.
4. OK: form options only when `isLanguage && forcesForm === true && a blank && tier >= 3` (`App.jsx`
   `planStudyChoices` base).
5. OK: the flip sits only in the general branch, needs `need` (3) other terms, and refuses a meaning that names the
   term (word-bounded, case-insensitive).
6. OK: the batch. First card never batched (`lookAhead` only on `cards.slice(1, cardsAtOnce)`); `max: 3`; a missing
   part rejects `batch-miss` and that card makes its own call; a cut-off reply parses to no parts, so every card
   falls back (probed with truncated replies). Each part goes through the same attempt loop (parse, leak, cue,
   review). Note: with the default `cardsAtOnce` 3 only 2 cards are look-ahead; the batch flag is still OFF.

## Tests
- `npx vitest run src`: 5043 passed, 3 skipped (before the fixes: 5039 passed).
- `npx vite build`: ok.

## Real app (own server on 3005, `EBIKI_DATA_DIR` = a scratch copy, every /api route, Anki and the AI host stubbed)
Script: `/tmp/claude-1000/s/787807346055/scratchpad/qd-verify/qd-walk.mjs` (adapted from `dev/study-walk/walk.mjs`).
- Forced form (Spanish deck, tier 3 blank): the four forms show after "Show choices"; desktop and phone, light and
  dark. PASS.
- Flip (general deck, no fair model set): "Which term is this? <meaning>" with the card's term among 4 deck terms;
  none of the model's look-alikes. PASS.
- Batch (flag switched on locally for the run only, `cardsAtOnce` 4): first card alone, the 3 look-ahead cards in ONE
  request, no other question call. A reply missing card 2's part: exactly one own call for that card; every card got
  its question. PASS.
- Screenshots (scratch, not committed): `/tmp/claude-1000/s/787807346055/scratchpad/qd-verify/shots/`
  (forms-*, flip-*, batch-*, batchmiss-*), all looked at.

## Not checked
- Real model replies (all AI stubbed): whether models set `forcesForm` correctly, and the plan's independent judge of
  batched vs single replies (the reason the flag stays off).
- The flip's grading and recording after a pick; zooms other than the default.
