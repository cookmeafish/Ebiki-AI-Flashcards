# Runbook: every deck gets its question style

The owner (2026-12-15): "MAKE RUNBOOKS AND CHECKS TO MAKE SURE THAT IT GETS PROPERLY IMPLEMENTED IN EACH NEW DECK."
Design: [deck styles](plans/2026-12-15-deck-styles-design.md), within the
[question delivery design](plans/2026-12-15-question-delivery-design.md).

**Use when:**
- you add or change any way a deck record is created: createMode, Studio, a course, `selectDeck`/`newDeckRecord`, a
  migration, or a Help action;
- you add a question style, or change how a style is picked;
- you add a prompt that writes questions.

## Steps
1. **One resolver:**
   - Read a deck's style only through `deckTeachStyle(record)` in `src/utils/teachStyle.js`.
   - Never read `.teachStyle` anywhere else. A scan test enforces this.
2. **A new creation path:**
   - List it in `DECK_CREATION_PATHS`. The scan fails on any `mintModeId(` call site that isn't listed.
   - Prove in its test that the new record resolves to a valid style.
   - Decide where its pick comes from, in this order:
     1. the creation call's own JSON;
     2. the course's `course.json`;
     3. the parent deck;
     4. the one-time `deck.style` job;
     5. the keyword guess;
     6. `general`.
3. **A topic no style fits** gets a `custom` style:
   - designed ONCE at creation, with the catalogue as examples;
   - shaped and capped;
   - never redone per review.
   - A failed call or no key falls back to the guess, then to `general`.
4. **A prompt that writes questions** carries the style line ONCE per question: it calls `styleLine(` wherever it
   calls `goalLine(`, or passes `style` to `tierInstruction` (which adds it), never both. It passes `style` to
   `buildQuestionReviewPrompt`. Scans enforce both. The goal comes from `cardGoal` with the style's `fallback`
   (`styleGoalFallback`), options prompts take `styleOptionsLine`, fight graders and the Legends/raid review read
   `subject.deckStyle` (`subjectGradingRule`, `subjectReviewLine`, `subjectOptionsLine`). Language decks get no style
   line: the ladder and the goal frame them.
5. **A new style** has all of these:
   - its early, middle and mature question;
   - its hint (never a letter count);
   - its option source;
   - its grading rule;
   - the trap the review pass rejects;
   - its choice-only form, for the most token-saving mode, which is multiple choice only with no AI grading;
   - rows in the guess table, in all four locales.
6. **Prove it in the real app:**
   - create a deck by each touched path, with the AI stubbed;
   - read the stored record and the first question prompt;
   - have an independent judge read real generated questions for each touched style, both typed and choice only.

## Done when
- Each path resolves through `deckTeachStyle` and is listed in `DECK_CREATION_PATHS`.
- The scan, path and custom-style tests are green, and `npx vitest run` and `npx vite build` pass.
- "How this deck teaches" shows the style, its choice-only form, and who picked it (Ebi or the user).
- A judge passed real questions of each touched style, typed and choice only.
