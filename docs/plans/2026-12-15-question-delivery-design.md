# Question delivery for regular decks: the judged design (2026-12-15)

Verdict on [the brief](2026-12-15-question-delivery-context.md), the raw ideas and two critiques, checked against
`utils/questionTier.js`, `choicePool.js`, `prefixHint.js`, `questionGoal.js`, `questionBank.js` and Study's prompt.

## 1. The #1 goal
The learner actually learns and wants Ebiki as their main tool; efficiency serves that, speed and low fatigue close second.

## 2. The design in short
- **One question per review, typed first at every tier.** "Show choices" is always one tap away; choices never open by themselves.
- **Tier 0 is built from the card's fields** (meaning plus the card's example, then "type it"): no AI call, instant. A
  card meets tier 0 once, so freshness adds nothing. No example or meaning line: generated, as today.
- **Tiers 1 to 5 are fresh every review**, generated 3 to 5 cards ahead in one batched call with a batched review. A
  late question is replaced by a field-built one.
- **Difficulty has three levers inside the one question:** kind (the ladder, built), direction (recognise early,
  produce later) and option closeness (far at tiers 1 to 2, close at 4 to 5).
- **From tier 3 a fresh context gap plus the sense cue pins one answer**, so ambiguity is fixed in the question.
- **A valid unlisted answer is not a miss.** The existing "Ebi will check" grader says "fits the cue equally" (Good)
  or "nearly" (Hard). Feedback shows the card's word and all accepted answers; the variant is saved, and later
  questions rule it out or accept it.
- **Option sources, in order:** (1) the learner's own past wrong answers; (2) studied cards ranked by closeness; (3)
  forms of the answer, only in a sentence that forces one form; (4) the meaning form or the flip (definition to term);
  (5) model-written TERMS, only with 100+ studied cards.
- **Grading:** choices at most Good (today); at tier 4+, choices picked before a correct typed answer rate Hard.
- **The deck's mode sets the style** (one new `style` field), and each card's goal (built) picks the question within it.
- **Token-optimised path:** one call per card, once, writes 2 variants for each of tiers 1 to 5; they rotate. Options
  are planned fresh at show time from the live pool; learned variants join the accepted answers.

## 3. The three problems by deck size and path
**1. Difficulty by stage.** Small: kind and direction carry it; closeness is limited, so tiers 3+ lean on context
gaps. Big: all three levers, close studied neighbours at tiers 4 to 5. Rotation: the set holds a pair per tier, so the
question still climbs; closeness is planned live.

**2. Several valid answers.** Small: cue plus context gap; a valid synonym is accepted and saved. With the hint on
screen, options are past errors or forced forms (both share the prefix by nature), else the meaning form or flip. Big:
same, and prefix-sharing studied cards are usually there (today's rule). Rotation: accepted answers grow with each
variant, so later matches are free; the hint rule is code, identical in both paths.

**3. Unseen-card options.** Small: never a model-written term; past errors, studied cards, forced forms, then the
meaning form. Under 4 studied cards any choice is guessable by elimination, so choices rate at most Hard there. Big:
studied pool first; model terms from 100 studied, behind the guard and option check. Rotation: options are never
stored, so a growing deck gets better options with no new calls.

## 4. Style per deck type
`style` is `language`, `certification`, `fact`, `concept` or `other`. Language modes are always `language`; a general
mode's style is guessed inside the call that already creates it (no-AI seeding gives `other`), editable in "How this
deck teaches". It adds one style line to the tier instruction.
- **Language:** prefix hint (built), context gaps from tier 3, form options in forcing sentences, register or collocation at tier 5.
- **Certification:** no prefix hint (general modes never get one today), scenarios from tier 2 (in the tier text),
  sibling numbers as options (`sameFamily`, `numbersDiffer` exist), troubleshooting at tier 5.
- **Medical or fact-heavy:** class cues ("a beta-blocker"), differentials as options; statements only as an open
  question's choice view.
- **Concepts or soft skills:** "best fit for this situation" with situational options; short AI-judged answers from tier 4.
- **Other:** today's general ladder.

## 5. Cost and speed
- Tier 0: no calls, no wait.
- Fresh: one batched call per 3 to 5 cards plus a batched review, fewer calls than today's call per card. The option
  check runs only when model options are used. Local answer matches stay free.
- Rotation: one generation (plus review) per card, once; afterwards only the grader call for unmatched answers.
- Learner time: typed recall takes a few seconds and builds the strongest recall; choices are faster but weaker, so
  they are the scaffold, not the default; statement quizzes are slow and weak.

## 6. Rejected alternatives and settled disagreements
- **B12, Hard for choices on mature cards: kept at tier 4+.** Good stretches a mature card's interval by the full
  ease; recognising among options is weak evidence of recall. Tiers 0 to 3 keep the Good cap, so the scaffold is not
  punished (critic 2's worry). It matches "Hard = right with a hint". Changes Anki scheduling: owner question 1.
- **F4, true/fake/misconception statements: rejected as a default.** False statements can be learned as true
  (negative suggestion), and three sentences is slow recognition. The safe form exists: an open question's choice view
  lists statements, one true, with feedback on why the pick was wrong.
- **Model-written term options: only from 100 studied cards, and last.** In a small deck an unknown word is a
  giveaway; in a big one the learner can't track what the deck holds.
- **Tier 0 from fields vs fresh every review: tier 0 from fields, tier 1 fresh.** Freshness stops memorising a
  question; tier 0 is asked once. Tier 1 repeats through learning and relearning steps, so it stays fresh (critic 2's
  field-built tier 1 rejected). Fields remain the fallback.
- **Opening on choices at tiers 0 to 1: rejected.** New cards in new decks have the fewest studied options, so
  opening on choices drives small decks into problem 3. Tier 0 shows the answer anyway; tier 1 typed is well supported.
- **A forced typed try before choices (A3): rejected.** An extra step on every card and against "choices always
  available"; the tier 4+ Hard rule gives the honesty without it.
- **Also rejected:** letter counts (D3, banned); one answer grading two cards (F9, B3); partial matches (C10); "which
  is NOT" (D6); ghost cards and spot-the-typo (C4, B8, F7: they teach falsehoods); core-vocabulary lists (C6: problem
  3 again); confidence slider (F8: extra step); hover masks (B1: no hover on phones).

## 7. The boldest idea
**Kept:** the learner's own past wrong answer returns as the trap to beat (D4 + F3), and, for a card missed before,
an occasional tier 3+ "Last time you wrote X. Fix it." It is the most diagnostic option and cannot leak even in a
five-card deck, because the learner wrote it. The data exists: Mistake Gym saves each Study miss with the typed answer.
**Rejected:** merging two mature cards into one scenario (F9): it breaks one question per card.

## 8. Exists vs new
**Exists, do not rebuild:** the ladder and tier texts, goals and the review pass, the prefix hint and its rule beside
choices, the choice pool (studied, same kind, shared prefix, meaning form, model last), overlap/lemma/number guards,
the option check, the Good cap on choices, retry hints, the grader call, background generation, per-tier question
reuse (`sig`), the Mistake Gym miss log.

**New, in small steps:**
1. Field-built tier 0 and field fallback (pure, tested).
2. A `tier` input to `rankDistractors` for closeness.
3. Past wrong answers (Mistake Gym, by front) as the first option source, through the guard.
4. Form options allowed only on a context gap that forces one form.
5. `planChoices`: no model term options under 100 studied; meaning form or flip instead.
6. The flip fallback when no fair set exists.
7. Grader verdict "fits equally / nearly"; save the variant to accepted answers; feedback lists all.
8. Choices rate Hard at tier 4+, and at most Hard under 4 studied cards.
9. The `style` field, guessed at creation, editable, feeding the tier instruction.
10. Batched Study generation and review, 3 to 5 cards ahead.
11. Rotation: one call per card, 2 variants per tier 1 to 5, via `questionBank`, options never saved.
12. The "fix your old answer" kind.
13. Keep the typed attempt visible, greyed, after switching to choices.

## 9. Owner questions
1. Choices on a mature card (21+ days) would record Hard instead of Good, shortening its next interval. OK?
2. A different word that fits the question just as well: count it Good with the card's word shown, or ask for the card's word?
3. Token-optimised path: are 2 variants per tier (10 per card) the right cost against variety?
