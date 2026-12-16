# Bank 3.3b review, round 7 (independent reviewer, no edits to the bank)

Scope: i3-3-6e60aacd.4 (rev 3, action frame), at HEAD 694c2925e. Judged by `dev/careers/briefs/bank-review-brief.md`
(first check, passes 1 and 3) and `dev/careers/briefs/bank-clarity-rubric.md` (T1 to T10, including the T5 SHOULD of
2026-12-16). Related: [round 6](bank-3-3b-review-r6.md), [round 5](bank-3-3b-review-r5.md),
[round 4](bank-3-3b-review-r4.md).

## Blind solve (before reading anything else)
File: `/tmp/claude-1000/s/787807346055/scratchpad/b33/solve-r7-a.json`. Answer D, confident (matches key). I decided
by the course point (compliance is a minimum). Looking back after reading the rubric: D is also the only option that
keeps any security work going, which is the problem below.

## Totals
- MUST fails: 1 (T5, odd-one-out by meaning). SHOULD fails: 0. Pass 1 fails: 0.
- PASS both passes: none.

## Row
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i3-3-6e60aacd.4 | PASS | FAIL T5 (MUST) | The action frame fixed round 6 (the key is no longer the narrowest claim; all four are same-size plans, verb first, similar length). But the three decoys share one pattern the key alone lacks: each stops or replaces security work (A pauses it, B buys insurance "in place of" it, C assesses "instead"), while D alone keeps funding controls. The stem sets up owners who want to cut spending and ask for advice, so a reader who knows no security picks the one option that pushes back, without knowing that compliance is a minimum. Rubric T5 MUST: "When every decoy shares an ... pattern the key alone lacks ... a reader picks the odd one without knowing why ... Fix: make at least one decoy break the pattern too." No word-level hit: C10 "spending" sits only in A, a decoy, which pulls away from the key. | Keep stem, ask, key D, A, B and explain. Replace C with a decoy that keeps spending but holds the real misconception (compliance is enough): `"t": "Fund only the controls the card standard checks"`, `"item": "i3-3-6e60aacd"`, `"why": "The card standard sets minimum controls for card data; risks it does not cover, such as the shop's other systems and customer details, still need controls of their own."` Then two options keep funding and only the course point (minimum, not the whole job) separates them. Re-run a blind solve and record how the solver decided. Update the t2 note's decoy list to match. |

## Pass 1 (accuracy): PASS
- Key D and its why: card key points "compliance requirements set minimum controls"; chapter
  `d3-knowledge.r12.md` 3.3, Regulated data: "The rules set minimum controls".
- A's why ("the required minimum was met on the day; threats and gaps keep changing"): fair, no absolute.
- B's why ("Insurance pays for some losses after a breach; it does not stop one"): matches the chapter 3.1 Risk
  transference section, Common confusions: "Buying insurance is transference, not mitigation, because the attack is
  just as likely."
- C's why and the explain: course wording ("does not make the data secure" restates "does not guarantee security").

## T10 (MUST): PASS
- Deciding fact taught: chapter 3.3, Regulated data, Common confusions: "Compliance sets a minimum; it does not
  guarantee security." Card back: "compliance requirements set minimum controls".
- The insurance decoy: the risk response vocabulary is 5.2 material, but insurance itself is taught before 3.3, in
  chapter 3.1 ("Buying insurance is transference, not mitigation, because the attack is just as likely") with its own
  card i3-1-c846fcfa "Risk transference (architecture consideration)". A level 1 learner at 3.3 needs no 5.2 knowledge:
  the card's "minimum controls" already tells them controls must stay, and insurance in place of controls drops them.
  Fair decoy.

## Other types
- First check / T5 word level: no distinctive stem word in the key alone ("controls", "funding", "rules", "risks" are
  not in the stem); verb-first plans, same size. The meaning-level odd-one-out is the fail above.
- T1: applies the chapter's common confusion to a new scene (the only Scenario is a clinic breach): pass.
- T2: t2 note names i1-4-27320b93.7 (tokenizing shrinks scope) with a real difference. Searched 1-*, 2-*, 3-4 stems
  for passed assessments and compliance-is-minimum decisions; i2-2 refrigeration vendor "passed a security
  assessment" decides vendor monitoring. Insurance options in 2-2 and 2-3 decide other things. Pass.
- T3: ask, options, whys and explain fit the florist scene. Pass.
- T4 (SHOULD): every option carries the card id. B is an instance of risk transference, not a paraphrase of that
  card's front, so its id is not required; setting `item` to i3-1-c846fcfa would be more accurate and C16 allows it
  (3.1 is taught before 3.3). Optional, not a fail.
- T6: no negation sentence. Pass.
- T7: decoys are real moves a business could weigh (pause, insure, reassess); none absurd or ruled out by the stem;
  no hedge mismatch. The new T5 SHOULD (action frame) is met. Pass.
- T8: siblings .0 (industry standard makes data regulated), .1 (spot PII), .2 (definition), .3 (HIPAA), .5 (first
  step), .6 (breach costs) each decide something else. Pass.
- T9: no second defensible option (B and C both drop the controls the risks need). Pass.

## Rubric gaps (not counted)
- T5's odd-one-out line is written for words ("an opening word or pattern"). I read "pattern" to include meaning
  (every decoy stops or replaces the work, the key alone keeps it). Oversight should confirm that reading; if it is
  word-only, this item passes and the fix above becomes a recommendation.
