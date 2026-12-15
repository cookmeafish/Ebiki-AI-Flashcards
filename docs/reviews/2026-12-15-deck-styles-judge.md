# Deck question styles: judged on real generated questions (2026-12-15)

Method: the real app (agent server, every data route stubbed) studied invented decks of each style; the exact prompts
it sent were captured, answered by a stand-in model, and an independent judge (who never saw the code) rated every
question typed AND with choices against the owner's standards (one defensible answer, fits the style, harder per tier,
fair options, no leaks, no letter hints on non-language decks, facts only from the card, no dashes).

| Round | Scenario (IT help desk) | Worked (math) | Identify (rivers) | Exact (poem) |
|---|---|---|---|---|
| 1 | FAIL: cases reworded the back; right option the only long one | FAIL: asked to type a setup; implausible slips | FAIL: restated the back, untaught facts | FAIL: open question, no accepted answer |
| 2 | FAIL: 1 choice set (right one longest) | PASS | FAIL: asked back to front, not harder per tier | FAIL: tiers 4-5 no harder |
| 3 | FAIL: 1 wrong option arguably right | (unchanged) | FAIL: hint outside the card; one restated back | FAIL: hints repeat shown words; whole line not accepted |
| 4 | | | FAIL: hints repeat the question; ruled-out option | FAIL: invented neighbouring lines; one-word-swap options |
| 5 | | | FAIL: 2 ruled-out options, an open answer type | now built in code (no AI call) |
| 6 | | | PASS (5 of 5, typed and choices) | |

What changed because of it:
- Style specs rewritten (teachStyle.js `STYLE_SPEC`), one shared options rule (same form and length, real mistakes,
  the answer in no other option), identify asks for the NAME at every tier with `type "recall"`.
- Word-for-word decks: `utils/exactQuestion.js` builds every tier from the card's fields; a model-written open
  question on such a deck is rejected and never shipped (App.jsx `wordingDeck`).
- Name-it decks: a wrong option the question itself names is dropped (`dropOptionsNamedInQuestion`).

Still weak: the scenario round-3 choice set with a wrong option that is arguably right in rare setups; the app's
option check (`utils/distractorCheck.js`) is the guard for that and was not part of this stand-in run. Real-provider
output was not judged (stand-in model only).
