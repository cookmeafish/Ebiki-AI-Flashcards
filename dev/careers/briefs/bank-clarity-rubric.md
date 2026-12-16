# Clarity rubric for bank questions (pass 3): one rule, one fail, one pass per type

Oversight, 2026-12-14: two reviewers of the 3.3 pilot judged the same text differently between rounds. This rubric
fixes the bar. Every writer reads it before writing, and every pass 3 reviewer judges by it: a question FAILS only
for a type below, and the reviewer names the type. Examples are from the 3.3 pilot (`bank/3-3.json`, round 2
judgments in `docs/reviews/bank-3-3-pilot-round2-review-a.md`), described in words. The tell rules at the top of
`bank-review-brief.md` still apply; this rubric is their worked form.

The first question for every item: could a reader who knows NO security pick the key from wording or option shapes?

## Two tiers (oversight, 2026-12-14)
- **MUST**: the question is wrong, ambiguous (two options fit), gives the key away, or repeats a deciding fact
  already asked. That is T2, T3, T5, T6, T8, T10, and the T7 lines marked MUST. Shipped banks are re-checked on MUST only.
- **SHOULD**: exam-realism polish. That is T1, T4, and the T7 lines marked SHOULD (an off-scene decoy, for example).
- New writing passes both tiers. The fail rate a batch is judged on counts only MUST (target about 10% or below);
  SHOULD fails are fixed before the stamp but not counted. Report the tier beside each type: `T7 (SHOULD)`.

## T1. Retells a chapter scenario
Rule: list the chapter section's **Scenario:** paragraphs, examples, listed uses and common confusions first. The
rows of a decision table in the chapter ("choosing a method by goal") count as listed uses (oversight, 2026-12-14),
and so do "why it matters" examples. A
question that keeps one's situation AND decision, changing only names, places or numbers, fails.
Ruling (oversight, 2026-12-14): T1 fails only when a CONCRETE chapter situation (a Scenario paragraph, a worked
example, an example inside a listed use or table cell) is kept together with its decision. A generic decision-table
row ("protect data at rest: encryption") or a common confusion applied to a NEW scene passes; a chapter situation
kept with a DIFFERENT decision passes.
- FAIL: a field app opens records only inside a named depot area. The chapter's own geofencing example is a device
  that opens data only inside a hospital campus; renaming the area keeps the retelling.
- PASS: two banks train one fraud model in a cloud enclave and neither may see the other's records. The chapter's
  enclave scenario is one hospital hiding data from its cloud provider; two parties that distrust EACH OTHER is a
  different situation, so the same knowledge decides a new case.

## T2. Reuses a decision another objective's bank already asks
Inside one objective too (oversight, 2026-12-14): two cards of the same objective asking the same deciding fact fail
T2. Every question carries a `t2` note (the closest lookup-list row, or "none close", and one sentence on how its
deciding fact differs). Pass 3 judges that sentence. A question whose note names no real difference is dropped.
Lookup list: `dev/careers/briefs/decisions-<earlier obj>-for-<this obj>.md` (made by `node dev/careers/bank-decisions.mjs`)
lists the key and deciding detail of every earlier question on the overlapping cards. Check every question against
it; a row with the same DECIDING FACT is a T2 fail, whether the earlier question asked the cause and this one the fix
or the other way round (oversight, 2026-12-14: "same key" is not required).
Rule: grep `bank/1-*.json`, `bank/2-*.json` and the rest of the objective for the card's key words before writing. The
same deciding property (not merely the same topic) already asked elsewhere fails. Ask a different decision, or leave
the card short with a reason (a card whose decisions other questions ask, in any bank or a sibling card, may go to 4
or 5 with the reason "its decisions are asked by <ids>", naming each such question by full id, e.g. i1-3-abc0c1a4.5;
oversight 2026-12-16: a bank name alone no longer counts, and the build fails a named id that is not in the bank).
An overview card may go to 3, with no level 1 mix, only with the reason "an overview whose decisions its child cards
ask: its decisions are asked by <ids>", where EVERY named id is on a card under it in the outline (child or
grandchild; the build reads the source cards' paths and fails any other id). Never write a 4th question that repeats
a child card.
- Definition questions on a card that shares its concept with an earlier objective's card: allowed only when the ask
  differs from the earlier bank's definition ask (oversight, 2026-12-14).
- Shared from 1.4 (oversight, 2026-12-14): an overlap card's own slots carry ONLY decisions the earlier bank does not
  ask; the earlier bank's questions on the same concept count toward the card (the build and exam read them as
  shared). So never pad an overlap card to reach a count: a short own list plus the shared questions is the design.
- FAIL: two digests of very different files have the same length, so the method is hashing. Fixed length output is
  already the deciding property of a 1.4 question.
- PASS: phone numbers are hashed before going to an ad partner, and the partner matches them anyway. Hashes of a small
  set of possible inputs can be found by guessing: no earlier bank asks that decision.

## T3. A rewrite not read whole
Also T3 (oversight, 2026-12-14): a why that refers to "the stem" or "the question". Also T3: an ask or stem that points at the course material itself ("Which channels does the
card name") instead of the scene.
Rule: after any rewrite, read the ask, every option, every why and the explain against the NEW stem and artifact. A
noun, person or place the new scene no longer has fails, and so does an option or why written for the old scene.
- FAIL: the stem moved contracts from USB sticks into personal cloud folders, but the ask still says "the contracts on
  the sticks". Also FAIL: the ask names "the security lead" whom the new stem never introduces.
- PASS: an enclave question rewritten from one hospital to two banks replaced both wrong options that still said
  "partner" with options about the new scene.

## T4. An option names a course card without its id
Rule: an option that describes or names a course concept that has a card ("Rules on which country's laws govern the
data", "Segmentation of the folder") carries that card's id in `item`. Never null it to get past the lesson-order rule
(C16); pick a decoy the lesson has taught instead.
Ruling (oversight, 2026-12-14): decoys on a LEVEL 1 DEFINITION may come from any card taught earlier, in ANY
objective, each with its id. If fewer than 3 such decoys fit, the question moves to level 2. C16 is never relaxed:
lesson order keeps unseen terms away from learners.
- FAIL: an option describing data sovereignty has `item: null` while the card exists.
- PASS: the same option with `item` set to the sovereignty card, used only where that card is taught at or before
  the question's level.
- Scope (oversight, 2026-12-14): an id is required only when the option IS a course card's own front (or a plain
  paraphrase of it). A concept from inside a card ("expired certificate", a step of a procedure) may stay null. The
  build's C26 warning finds the card-name-plus-qualifier form.
- Ruling (oversight, 2026-12-14): an option that is a plain paraphrase of ANOTHER card's front is that card, even when
  the tested card also lists it inside: set its id. If C16 does not allow that card at this level, pick another decoy.
- A wrong option may carry the tested card's own id (a wrong claim about the tested term) (oversight, 2026-12-14).

## T5. The key echoes the stem, or alone differs in form
(The build's C27 warning finds a near form of a stem word in the key alone; C10 and C25 find the rest.)
Rule: no distinctive stem or ask word, or a near form of it (usual/unusual, add/adding, approve/approving), may appear
in the key alone. The key must be built like the decoys (same opening, grammar and kind of thing).
"Distinctive" (oversight, 2026-12-14) = a word of 5+ letters, not a common stop word (the build's STOP_WORDS and
C25_GENERIC lists), and not a word of the tested card's own name.
- FAIL: the stem says payments run "outside the usual pay run days" and the key alone says "alerting on unusual use".
  Also FAIL: three decoys start "Its own keys ..." and the key alone starts "A key taken from ...".
- PASS: a stem about a national rule on where records are stored, key "Encrypting data leaves the location duty in
  place": it shares no distinctive word with the stem, and the decoys are statements of the same shape.

- FAIL, MUST (2026-12-14, agreement test): an odd-one-out shape. When every decoy shares an opening word or
  pattern the key alone lacks ("Static RSA ...", "Static DH ...", "Static RSA ..." beside "ECDHE ..."), a reader picks
  the odd one without knowing why, even when that word is the decision itself. Fix: make at least one decoy break the
  pattern too ("DH with a fixed server key").
- SHOULD (oversight, 2026-12-16): avoid "what does X show/prove" frames where the true answer is the narrowest
  claim. Every decoy then claims more than the stem and the key is the one modest option. Use an action frame
  instead (what should someone do next), with every option a plan of the same form and size.

## T6. Negation: a sentence whose only job is to rule out an option
Rule: no stem, bullet or artifact sentence that states what did NOT happen, or what is NOT there, when its only use is
to exclude a decoy. Describe what happens; to fix a second defensible answer, replace the option.
- FAIL: "and the studio runs no lookup service the bureau could query" exists only to rule out Tokenization.
- PASS: an at-rest question about desktops that dropped "The machines are not running" and let the scene (stolen
  drives) carry the meaning.
- SHOULD (oversight, 2026-12-14): the same exclusion written as a positive statement ("The chief executive stays
  in charge" only to rule out a succession option). Not a MUST fail; prefer a scene detail that does other work too.

## T7. Decoys a reader rules out without knowing security
Rule: every wrong option is a real neighboring course term or control, in the same form and hedging as the key, that
a knowing reader would weigh. Off-topic outcomes, absurd claims, invented non-terms or sweeping absolutes beside a
hedged key fail. So does an ask that only the key can answer ("Which practice would have caught this?" beside three
preventive controls).
- FAIL: "What does segmentation limit?" with decoys about how quickly staff find a file and how long a restore takes:
  not security outcomes, so the key is the only one left.
- PASS: single-use tokens for pay station references that must not link one driver's visits, with decoys a hash and
  a masked number: both real methods, and both repeat for the same card, which only a knowing reader sees.

- MUST (oversight, 2026-12-14): a decoy that means the same as another option ("data in storage" beside "data at
  rest"): a reader removes both or neither, whatever they know.
- MUST: a decoy the stem itself contradicts or rules out, an absurd claim, an invented non-term, or an ask only the
  key can answer. SHOULD: an off-scene or unrealistic decoy that is still not ruled out by the text.
- FAIL, SHOULD (oversight, 2026-12-14): one decoy is off scene (it answers a situation the stem never shows) while the
  others stay plausible; that decoy is dead weight, so the choice is really among three.
- Ruling (oversight, 2026-12-14): "off scene" means the scene makes the decoy impossible or plainly irrelevant. A decoy
  that is possible in this scene but unlikely passes.
- FAIL, MUST: absolute decoys ("always", "every", "never needs") fail beside a hedged key under the next line, and
  also beside an unhedged key when the absolute alone makes them false to a non-expert (oversight, 2026-12-14).
- FAIL, MUST (oversight, 2026-12-14): the key is hedged ("can", "may", "mainly") and every decoy is a definite claim; the
  qualified option is usually right. It passes only when at least one decoy carries a comparable qualifier, or the
  decoys are wrong on substance in a way no hedge would rescue.
- SHOULD (oversight, 2026-12-16): every option answers the ask literally. If the ask names a category ("Which UPS
  design"), all four options belong to it; a decoy outside it (a surge protector) is ruled out by the ask alone.
- SHOULD (oversight, 2026-12-16): all four options come from the key's own area and share its form, level of detail and
  rough length; the key is never the only vague, general or "make sure" option beside concrete actions.
- SHOULD (oversight, 2026-12-16): a fact the stem stresses (an entry point not yet found, a time limit) is about at
  least two options, so only knowing the topic decides; a stem fact only the key touches points at the key.

## T8. The same decision twice inside one card
Rule: each question of a card tests a different decision (identify, choose a control, read an artifact, compare with
a neighbor, spot the sign, order steps).
- FAIL: two tokenization questions that both ask which token kind lets a merchant recognize a returning card.
- PASS: one asks for multi-use tokens to recognize a returning card, another for single-use tokens so visits cannot be
  linked: opposite requirements, so different decisions.
- FAIL (oversight, 2026-12-14): the same key and the same deciding fact in a different format (a scene, then an
  artifact showing the same thing) is still the same decision.
- Allowed (oversight, 2026-12-14): one question's decoy may be another question's deciding point inside the same card,
  as long as it is clearly wrong in this question's scene.
- SHOULD (oversight, 2026-12-16): no more than 2 questions per card turn on the same deciding fact or trade-off, even
  when each passes by opposite requirements; a third moves to another key point of the card.
- Ruling (oversight, 2026-12-14): a repeat needs the same DECIDING FACT. The same key with a different deciding fact
  (a definition, then correcting a misconception about the term) passes. A select-two whose keys are the deciding
  facts of two sibling questions repeats them.
- FAIL (oversight, 2026-12-14): a definition restaged as a scene that only restates the term's traits, with the same
  sibling decoys, repeats the definition. PASS: a scene whose decoys test a different confusion than the definition's.

## T9. Two options fit (MUST)
A knowing reader can defend a second option as fully right in this scene, or the classification is one reputable
sources split on (carried or shipped media as "at rest" or "in transit"). Fix: change the scene so one fits, or drop
it. The blind solver's twoFit flags go here (oversight, 2026-12-14).

## NOT a fail (do not fail these)
- Describing a mechanism and asking for its name: that is the skill under test.
- A requirement only a knowing reader maps to the key ("must not depend on anything outside the device").
- A definition question whose options are sibling definitions, each in its own domain words.
- "SY0-701 lists" as exam framing in a stem or ask (never in a why or explain).
- A key that is the plain meaning of the term or everyday object being tested.

## T10. Tests what the course never teaches (MUST, oversight 2026-12-16)
Rule: the key and the deciding fact must be taught by the card or its chapter. A true fact found only in a source
(a NIST sentence, a vendor document) is not enough: a learner who studied the course cannot know it. Sources confirm
what the course teaches; they never stand in for it. Rewrite the question to card or chapter content.

## How to report
One row per question: id | PASS or FAIL | type (T1 to T10) | exact fix text. A FAIL with no type is not a fail; a
judgment the rubric does not cover goes in a separate "Rubric gaps" list for oversight, never silently into the count.
