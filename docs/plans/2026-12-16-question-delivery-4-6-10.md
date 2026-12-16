# Question delivery: steps 4, 6 and 10

Parent design: [2026-12-15-question-delivery-design.md](2026-12-15-question-delivery-design.md), section 8. Angles and
the owner's decisions are there (section 9); this plan only cuts the three remaining non-fight steps into work.
Fights are out of scope (the small-deck fight rule waits on the owner).

## Step 4: form options only in a sentence that forces one form
- **What:** in a language mode, other forms of the answer ("comí", "comer" for "comió") become wrong options ONLY
  when the question's sentence allows one form. Option source 3: after the learner's past wrong answers and the deck's
  own words, before the meaning form. Never an accepted answer, always the answer's number of words and the shown
  hint's letters. A small deck may use them (they are not invented terms).
- **Bug found while writing the tests:** without a forcing sentence, today's code still offered the card's own
  dictionary form ("comer" for "comió") as a wrong option, though it can be right. The card's headword is never a
  wrong option for an inflected answer.
- **Signal:** the Study question writer marks `forcesForm: true` on a fill-in question whose sentence allows one form
  of the word, and then writes its choices as other forms. Code trusts it only on a question with a blank and tier 3+
  (the context gap tiers); the option check still judges every option.
- **Where:** `planChoices({ forcedForm })` (pure, `src/utils/choicePool.js`, local AI ticket); prompt line and wiring
  in `App.jsx` (direct, small).

## Step 6: the flip
- **What:** a general card whose answer is not its term (an expansion, an explanation) and that has no fair option
  set shows its MEANING and asks which TERM it is, among the deck's own terms (`kind: 'flip'`). Today it fell back to
  the model's raw set or to typed only. Never when the meaning names the term, never with fewer than 3 other terms,
  never in a language mode (the meaning form covers those). A small deck may flip (its own terms).
- **Where:** `planChoices` (same ticket); Study renders it like the meaning form (`choiceMode: 'flip'`, a
  `qt_flipPick` prompt in four locales), plain comparison, at most Good like every choice.

## Step 10: questions written ahead in one call
- Study already writes `cardsAtOnce` (default 3) cards ahead in the background, one call per card. Batching them saves
  only the repeated system prompt and adds a failure mode (one bad reply costs several cards).
- **Measure first:** the share of each question call that is shared prompt (system text, knowledge, learner context)
  versus per-card text, from real captured prompts. Build it only if the shared part is at least half the call;
  otherwise record the number and drop the step. Owner rule: the look-ahead stays paced (never a whole deck at once).

- **Measured (2026-12-16):** real captured Study question prompts (agent harness, no knowledge base or learner
  history, which would only add shared text) share 85% to 90% of their text line for line across cards (identify
  deck 85%, worked deck 87% to 90%; about 9,000 characters a call, about 1,000 to 1,400 of them card-specific). Three
  cards in one call would send about 12,000 characters instead of about 27,000: about 55% to 60% fewer input tokens
  for question writing. Decision: BUILD, keeping every per-card guard:
  - the look-ahead cards that need an AI call (not word-for-word, not field-built, not "fix it", not a saved set) are
    written in one call that returns one question list per card, keyed by card;
  - each card's list then goes through the SAME checks as today (leak, cue, goal, review pass); a card whose part is
    missing, cut off or rejected falls back to its own call as today, so a bad batch costs nothing but time;
  - the first card of a session is never batched (it must show at once); batches stay at `cardsAtOnce` (3) or less;
  - judged on real replies by an independent judge before it is called done (one batched vs single per style).

## Done when
- [ ] `src/utils/choicePoolFormsFlip.test.js` passes (written first, failed on the old code, a reference version passed
      it in a scratch copy).
- [ ] Full `npx vitest run src` green, `npx vite build` ok.
- [ ] Real app (agent server 3001, stubs): a forced-form question shows form options; a general card with no fair set
      shows the flip; desktop and phone, light and dark; screenshots looked at.
- [ ] One quick independent review of the diff; findings fixed.
- [ ] Step 10: the measured share written here, and the decision.
