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
  (5) model-written TERMS, only when the deck holds 20+ cards (owner: counted IN THE DECK, not studied).
- **Grading:** choices at most Good (today), at every tier. No Hard downgrade for choices (owner 2026-12-15).
- **The deck's mode sets the style** (one new `style` field), and each card's goal (built) picks the question within it.
- **Token-optimised path:** 2 variants per tier, generated GRADUALLY as cards come up (owner: never all at deck
  creation); they rotate. Options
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
meaning form. Big: studied pool first; model terms once the deck holds 20+ cards, behind the guard and option check. Rotation: options are never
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
- **B12, Hard for choices on mature cards: OVERRULED by the owner (section 9); the judge had kept it at tier 4+.** Good stretches a mature card's interval by the full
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
5. `planChoices`: no model term options while the deck holds under 20 cards; meaning form or flip instead.
6. The flip fallback when no fair set exists.
7. Grader verdict "fits equally / nearly"; save the variant to accepted answers; feedback lists all.
8. (Dropped by the owner: choices keep the Good cap, never Hard.)
9. The `style` field, guessed at creation, editable, feeding the tier instruction.
10. Batched Study generation and review, 3 to 5 cards ahead.
11. Rotation: 2 variants per tier via `questionBank`, written gradually as the card reaches each tier, options never
    saved.
12. The "fix your old answer" kind.
13. Keep the typed attempt visible, greyed, after switching to choices.

## 9. Owner decisions (2026-12-15)
- **Tier 0 ("instant question")** is the card's FIRST normal review in Study, built from its own fields with no AI
  call; nothing is asked when a card is added.
- **Choices never downgrade a rating:** no Hard for choices on mature cards (an ambiguous generated question must not
  punish the learner). The Good cap stays. B12 is rejected.
- **A different, equally correct word counts as right**, then the card's own word is shown.
- **How typed answers are graded (today and kept):** an answer matching an accepted answer is right at once, free.
  Any other typed answer goes to the AI grader (`evaluateCardAnswers`), the MAIN judge, which must accept a correct
  answer nobody listed (a synonym that fits the cue, a spelling or accent slip). Choices are a plain comparison.
- **"I think my answer is right"** is the APPEAL for when the grader gets it wrong: an obvious control on every miss,
  a second, stricter-prompted check against the card's meaning. If it accepts, the answer counts as correct.
- **Accepted answers are remembered** per card (from the grader or the appeal), so the same answer later matches at
  once with no AI call. A correct answer is never marked wrong without a way to contest it.
- **Small-deck rule counts cards IN THE DECK**, not studied cards. Invented wrong options are allowed from 20 cards in
  the deck ("some people may never get there" at 100).
- **2 variants per stage** in the token-optimised mode, written gradually as cards come up for review, never all at
  once. The dynamic mode's look-ahead is paced the same way.
- **Deck styles: wanted** ("YESSSS, I NEED THISSS"). A second deliberation covers every kind of study subject; the
  deck's mode picks the style from what the deck is about at creation, editable in "How this deck teaches", with a
  runbook and checks so every new deck gets it.
- **A topic no style fits** (owner): at deck creation the AI gets the style catalogue (docs/plans/2026-12-15-deck-styles-design.md)
  as examples and designs a best-fit style for that topic, ONCE, saved with the deck and editable in "How this deck
  teaches". Never per review. A test covers an unknown topic.
- **The most token-saving mode is multiple choice only** (owner): no typed answers and no AI grading, only a plain
  comparison, over the 2 pre-made variations per stage written gradually. The small-deck and hint rules still apply to
  its choices.
