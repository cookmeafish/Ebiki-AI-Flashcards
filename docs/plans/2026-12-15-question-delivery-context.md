# Question delivery for regular decks: deliberation context (2026-12-15)

The brief every deliberating agent gets. Scope: regular decks and regular Study sessions in Ebiki (any subject; language
decks are the main case). NOT the Security+ career campaign.

## The #1 goal (owner, above everything else)
"The #1 goal is for the user to learn things and have it as their main learning tool." The judge decides by: which
design makes the learner actually learn AND want Ebiki as their main learning tool. Efficiency serves learning, not the
other way round; speed and low fatigue are a close second.

## The owner's three problems
1. **Difficulty should grow with the card's stage.** New cards get easier questions; as a card matures, questions get a
   little harder, but never confusing and never obvious.
2. **Multiple valid answers.** A typed question sometimes has several valid answers (synonyms, forms). Today's escape
   is a "Show choices" button that turns it into multiple choice. But if the learner already saw a first-letters hint,
   they can pick the choice that starts with those letters.
3. **Unseen-card distractors.** Choices sometimes come from cards the learner has never studied, so they can deduce the
   answer is the one card they know. Fine in a big deck, a giveaway in a small one.

## How it works today (so ideas build on it, not around it)
- **The question ladder:** one question per review, its kind set by the card's Anki maturity tier: 0 Meet (new), 1
  Recognize (learning, or due within 2 days), 2 Recall (3 to 6 days), 3 Use (7 to 20), 4 Produce (21 to 89), 5 Master
  (90+). Tier 0 teaches (answerable from what it shows). Lapsed cards drop tiers on their own because Anki shrinks the
  interval.
- **Every typed language question shows a prefix hint**, the first ~20% of letters (one letter for short words, each
  word's first letter for phrases). It is drawn into the blank ("fu___").
- **A per-question "Show choices" / "Type it instead" toggle.** Choices rate at most Good.
- **The choice pool rule:**
  1. Distractors are other cards of the same deck the learner has already studied, the same kind (part of speech,
     number of words), sharing the shown prefix. These are used when 3 exist.
  2. Otherwise, the "meaning form": show the word and pick its meaning, with other studied cards' meanings.
  3. Otherwise, a last resort: the AI model's own options. These are words the learner may never have studied, and
     they may not share the prefix. This is where problems 2 and 3 leak in small decks.
- **Guards already in place:**
  - a wrong option that is also right is blocked (by meaning overlap, same lemma, and a cheap AI option check);
  - a hint is never shown beside choices that give it away (choices planned without a hint, or the hint dropped);
  - an independent AI review pass judges each question against its "goal" (word, phrase, rule, concept, fact,
    procedure, formula).
- Open "write a sentence" questions at high tiers are hinted too. A missed answer always shows what was wanted.
- **Grading:** Again (wrong), Hard (right with a hint, a retry or a near miss), Good (clean), Easy (clean, typed, no
  hint, mature card).

## The owner's later additions (same day)
- **Style per deck type:** language decks may need a fundamentally different question structure than technical or
  certification decks, medical or fact-heavy decks, and soft skills or concept decks. Decide whether the deck's
  teaching settings (its mode) choose the style, and how the 3 problems play out per type.
- **Think out of the box:** each brainstorm gives some wild ideas. Critics judge on merit, not familiarity. The summary
  names the boldest idea considered, even if rejected.
- **ONE question per card per review** (it used to be 3, cut to 1 like Anki, so the learner gets through more cards
  without getting exhausted). Variety and difficulty come from WHICH single question is asked, never from adding
  questions. Speed and low fatigue are goals.
- **"Efficient yet effective"** is the judge's top criterion. Every option is scored on the learner's time and effort
  per card, and on how well it builds recall. The winner is the best balance, not either extreme.

- **A fresh question every review** (owner): "the questions get generated every time so that the user gets asked
  slightly differently every time so that the user learns it instead of memorizing question and answer." Weigh how
  this meets multi-answer ambiguity, hints and small-deck distractors, and the cost and speed of generating each time
  (cache or pre-generate where needed). Today an opt-in "question reuse" setting (default OFF) can save and rotate
  sets to cut cost.

- **Two paths** (owner): the DEFAULT is a fresh, dynamic question every review. The exception is the app's most
  token-optimised mode, which generates a small fixed set of variations per card ONCE and rotates through them with no
  new generation. The 3 problems must be solved in BOTH paths.

## What a good answer covers
For each of the 3 problems, how it behaves in a SMALL deck (under ~30 studied cards, or a brand new deck) and a BIG
deck (hundreds), and what it costs (AI calls, latency, complexity). It must work for any subject, not only languages,
and must never make a question confusing or obvious.
