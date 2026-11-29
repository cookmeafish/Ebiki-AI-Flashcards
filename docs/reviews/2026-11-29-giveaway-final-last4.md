# Giveaway rewrites, last 4: final review of passes 1, 3 and 4 (2026-11-29)

Reviewer: an agent that did not write these questions or their fixes. Inputs: the brief
`dev/careers/briefs/bank-review-brief.md` (applied to each id's objective), [1.3 pass 4](bank-1-3-pass4.md) for the
pass 4 method, the fixes asked in [remaining review](2026-11-29-giveaway-review-remaining.md) and
[SMS card review](2026-11-29-sms-card-review.md), commit 13a28af. Banks: `dev/careers/sources/security-plus-sy0-701/bank/`
1-2.json, 1-3.json, 1-4.json, 2-2.json. Facts: d1.md (Gap analysis, Updating diagrams, Open public ledger), d2a.md (SMS),
the course cards, and `cards/d2-cards.r13.json` for i2-2-1c5ae044. No bank file or stamp was edited.

## Method
1. Blind solve first from the answer-hidden file only (no web, no repo): all 4 confident, all match the key
   (ffabbe55.8 B, 49f9d06c.7 C, 6739a71b.0 C, 1c5ae044.3 B).
2. Hash `questionHash(shapeExamQuestion(q).q)` at start and end: identical (31759a7c..., 4d840cbe..., 267f0321...,
   ae442878...).
3. Each asked fix compared word for word with the bank; earlier fact-check clauses grepped in the review records.

## Fixes landed
- i1-2-ffabbe55.8: stem, the four artifact lines, mark [0,1,2,3], all four whys, detail and explain exactly as asked.
- i1-3-49f9d06c.7: the seven artifact lines, mark [2,3,4,5,6], options A, B, D and their whys exactly as asked; key
  why, detail and explain unchanged as asked.
- i1-4-6739a71b.0: ask exactly as asked; key why keeps "every full node among them" (the earlier pass 4 clause:
  full nodes, not every participant, hold the copy).
- i2-2-1c5ae044.3: option C why exactly as asked; no "never verified" claim anywhere; key why and explain hedged
  "In most places", matching the r13 card's key point word for word.

## Totals
- p1: 4 PASS. p3: 3 PASS, 1 FAIL. p4: 4 PASS. CONTESTED: 0.

## Per question

| id | p1 | p3 | p4 | notes / problem | exact fix |
|---|---|---|---|---|---|
| i1-2-ffabbe55.8 | PASS | PASS | PASS | Colour tell gone. A non-knower might subtract, but "a gap is the distance from the target" is the plain meaning of the term (INHERENT), and G-03 (lowest score) is a real lure. Mark covers all rows (evidence, not the answer line). d1.md steps 3 and 4: compare current with target, rate so the worst gaps come first; CSRC gap analysis (compare current with desired). Wrong options name the gap analysis card, as the other ffabbe55 questions do (row choices within the one concept). | none |
| i1-3-49f9d06c.7 | PASS | PASS | PASS | Every decoy is now a true fact that is not a problem, so ruling it out needs change management knowledge (backout runs only on failure, planned downtime inside the window, production check after the lab). Old dates on the map and runbook are evidence a knower maps to the key. Mark covers lines 2 to 6, not only the key's. Decoys are plain statements, item null. d1.md Updating diagrams; SP 800-128 3.3.2 step vii (implementation includes updating documentation), per the 1.3 pass 4. | none |
| i1-4-6739a71b.0 | PASS | FAIL | PASS | Pass 4 fix in place: "downloaded and checked by every full node" holds for pruned nodes too (bitcoin.org: a full node fully validates blocks; pruned mode still downloads them). "Record of every transaction" to "ledger" is the plain meaning of the term (INHERENT). FAIL: option D "Certificate revocation list" (new in fdd1a58) has `item: null`, but it is a real term with its own card, i1-4-82dc7dfc ("Certificates: Certificate revocation list"). | options[3].item: "i1-4-82dc7dfc". No text change. |
| i2-2-1c5ae044.3 | PASS | PASS | PASS | One defensible answer: the sender sets the name even where a register checks it, so B holds everywhere; A, C, D false. Option C why now names only what the text shows. No tell: C ("proves") and D ("only") are absolutes but A is not, so a non-knower is left with A or B. Mark: line 0 is the sender line asked about, line 2 is the link option A invokes (evidence). Wrong options are plain statements, item null. | none |

## Result lines
- p1 PASS: i1-2-ffabbe55.8 i1-3-49f9d06c.7 i1-4-6739a71b.0 i2-2-1c5ae044.3
- p3 PASS: i1-2-ffabbe55.8 i1-3-49f9d06c.7 i2-2-1c5ae044.3
- p3 FAIL: i1-4-6739a71b.0 (options[3].item null, should be "i1-4-82dc7dfc").
- p4 PASS: i1-2-ffabbe55.8 i1-3-49f9d06c.7 i1-4-6739a71b.0 i2-2-1c5ae044.3

## Not verified
- No primary source was re-read this session; pass 4 rests on d1.md, d2a.md, the r13 card and the sources quoted in
  the two input reviews and the 1.3 pass 4 (SP 800-128, CSRC gap analysis, bitcoin.org, NISTIR 8202, FCC 23-21,
  business.gov.au). None of the fixed text adds a claim beyond those.
- i1-2-ffabbe55.8: "biggest gap first" is read from d1.md "the worst gaps come first"; a risk-weighted ranking could
  differ in real life, but the artifact gives only maturity scores, so the biggest gap is the one defensible answer.

## Round 2 (6739a71b.0)

Reviewer: an agent that did not write the question or the fix. Change checked: option D "Certificate revocation list"
(item null) replaced by "Key management system" (item i1-4-bcc5302a), why "A key management system creates, stores and
rotates keys; it keeps no record of transactions." No bank file or stamp was edited.

- Blind solve first (answer-hidden file only, no web, no repo): C, confident. Matches the key.
- C16: i1-4-bcc5302a is taught in 1.4 lesson 31 (areas[0].lessons[30]); the key card i1-4-6739a71b in lesson 38
  (lessons[37]). An earlier lesson of the same objective, so the decoy is allowed at level 1. The CRL card it replaced
  was taught later, which is why it failed.
- Earlier settled points kept: the ask is unchanged ("downloaded and checked by every full node", the pass 4 pruned
  node clause); the key why keeps "every full node among them"; options A to C, their items and whys unchanged.

| id | p1 | p3 | p4 | notes / problem | exact fix |
|---|---|---|---|---|---|
| i1-4-6739a71b.0 | PASS | PASS | PASS | One defensible answer: a KMS manages the key lifecycle (card i1-4-bcc5302a: creation, storage, distribution, rotation), it is not a transaction ledger. The why's three verbs are on the card. "Keeps no record of transactions" reads, in a question about cryptocurrency transactions, as no ledger, the same wording as key escrow's passed why; a KMS does log key use (the card says "often with logging"), which is not a record of transactions in this sense, so no contradicted absolute. No tell: options are 2, 2, 3 and 3 words, two start with "Key" (that groups a decoy with a decoy, not with the key); "record of every transaction" to "ledger" stays INHERENT as settled. Item points at the KMS card, the term the option names. Card has 2 definition questions (.0 and one other), within the limit. | none. Optional, not blocking: if a later reviewer reads "no record" against the card's logging, use "A key management system creates, stores and rotates keys; it is not a transaction ledger." |

Not verified: no primary source re-read this session (pass 1 and 4 rest on the KMS and ledger cards and d1.md 1.4).
