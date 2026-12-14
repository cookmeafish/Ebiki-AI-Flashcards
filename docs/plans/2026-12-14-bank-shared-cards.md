# Bank: cards shared with an earlier objective ("shared from 1.4")

Decided by oversight, 2026-12-14, after the fresh full review of the 3.3 bank failed 44 of 85 on clarity. Most of
the fails came from padding the cards 3.3 shares with 1.4 (encryption, hashing, tokenization, masking, obfuscation)
with decisions 1.4 already asks. Lowering the floor was rejected: a card with 2 own questions and nothing shared runs
dry over repeated exams.

## The rule
- A card that shares its concept with an earlier objective's card lists those cards in `bank/shared.json`:
  `{ "i3-3-a017f61f": ["i1-4-6f84eadd"] }`. Its own slots carry ONLY decisions the earlier bank does not ask
  (rubric T2). The earlier cards' questions count toward it in the build and are drawn for it in the exam.
- Build (C22) for a listed card:
  - own questions ≥ `SHARED_OWN_MIN` (2);
  - own plus shared ≥ 10 (shared counted up to what is missing);
  - the level 1 mix (2 definitions, 2 scenarios) is counted over own plus shared.
- A listed target must be a card with questions in an EARLIER objective. Anything else fails: an unknown card, a card of
  the same or a later objective, or the card listing itself.
- A card in `shared.json` needs no `short.json` reason. A card in both fails (one gate per card).
- The manifest records the list on the card's entry (`shared: [...]`), and `validateShipped` reads it from there, the
  same way it reads `short`.
- Exam: `composeExam({ ..., shared })`, where `shared` is `{ cardId: [cardId...] }` from the manifest.
  - A listed card's candidates are its own questions plus the listed cards' questions.
  - The same question never appears twice in one exam. The existing stem-key check already refuses a repeat, and a test
    pins it.
  - A shared question counts toward the domain of the SLOT it filled, so the domain weights hold. Its `obj` is
    unchanged, so the score breakdown still files it under its own objective.
- Out of scope for now: `courseQuiz.js` (lesson quizzes). A lesson quiz draws only a card's own questions, which is
  fine with 2 or more.

## Tickets (two-way, local AI; each test proven against a reference copy before submitting)
1. `src/features/legends/exam/examChecks.js` + `dev/careers/bankBuild.mjs`: `checkSet(..., { shared })` and the
   build/shipped wiring. Tests, in `examChecksShared.test.js` and `dev/careers/bankShared.test.js`:
   - 2 own + 8 shared passes C22;
   - 1 own + 9 shared fails (own floor);
   - 2 own + 3 shared fails (total);
   - mix met only by counting shared passes;
   - a target in the same or a later objective fails;
   - an unknown target fails;
   - a card in both `shared.json` and `short.json` fails;
   - a card NOT listed with 2 questions still fails;
   - the manifest entry carries `shared`, and `validateShipped` accepts it;
   - a hand-edited manifest dropping `shared` fails.
2. `src/features/legends/exam/composeExam.js`: the `shared` option. Tests in `composeExamShared.test.js`:
   - a 3.3 card with 2 own questions and a 1.4 card of 8 can fill 4 slots for 3.3;
   - no question id appears twice across the exam;
   - `domains[].got` counts by slot;
   - without `shared`, the result is identical to today's (the same `rand` gives the same output).
   Then a one-line wiring in `ExamScreen.jsx`, done by Claude: pass the manifest's `shared` map.

## After the code
- Rewrite the 10 3.3 short reasons as `shared.json` entries where a card overlaps 1.4.
- Drop the 3.3 questions that the fresh review failed under T2, and rewrite the rest to the rubric.
- Rubric test (oversight's C): two fresh reviewers each judge the same 20 questions, 10 from 3.3 and 10 random shipped
  questions from 1.4 and 2.x. Report the agreement (target 90%+) and the fail rate on the shipped 10 (the baseline)
  before writing resumes.

## Angles (CLAUDE.md "angles")
N/A: this is an internal build and exam-draw change. The learner sees only which questions appear; the exam's own
plan (docs/plans/2026-11-16-exam-format-questions.md) covers the screens.
