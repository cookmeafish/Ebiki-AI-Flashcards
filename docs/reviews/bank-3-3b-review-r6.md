# Bank 3.3b review, round 6 (independent reviewer, no edits to the bank)

Scope: i3-3-6e60aacd.4 (rev 2, the round 5 reviewer's rewrite), at HEAD 381be4b3a. Judged by
`dev/careers/briefs/bank-review-brief.md` (first check, passes 1 and 3) and `bank-clarity-rubric.md` (T1 to T10).
Related: [round 5](bank-3-3b-review-r5.md).

## Blind solve (before reading anything else)
File: `/tmp/claude-1000/s/787807346055/scratchpad/b33/solve-r6-a.json`. Answer B, confident (matches key). Note on how
I got there: B was the only statement the stem itself supports; A, C and D each claim more than "passed its
assessment" gives. That is the problem below.

## Totals
- MUST fails: 1 (T5, key restates the stem). SHOULD fails: 0. Pass 1 fails: 0.
- PASS both passes: none.

## Primary source read this run
- PCI SSC, PCI DSS page (pcisecuritystandards.org/standards/pci-dss/): "PCI DSS provides a baseline of technical and
  operational requirements designed to protect payment account data." Supports the key ("minimum controls") and D's
  why (the assessment covers payment account data controls, not privacy law duties). The page says nothing on
  compliance versus security; that point rests on the course (T10 below), not on this source.

## Row
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i3-3-6e60aacd.4 | PASS | FAIL T5 (MUST) | The round 5 fix worked for C: the owners' claim makes it a live misconception, and the C10 echoes ("security" in C, "records" in D) sit only in decoys and pull a reader toward wrong options, so they are not a tell. But the key restates the stem in other words (brief: "restates the key in other words"; rubric T5 "the key echoes the stem"). "Passed its yearly assessment against the card industry standard" already says "has the controls the standard requires"; only the word "minimum" in B needs knowledge. Ask is "Which statement about the result is accurate?", so a reader who knows no security picks the one option the stem entails, while A ("safe from current attacks"), C ("no longer needed") and D ("also meet the privacy laws") all reach past the stem. No word-level T5 hit ("standard" is also in C). | Keep stem, ask, key B, C and explain. Give at least one decoy the same stem-entailed look so the key is not the only safe reading. Replace D with: "The customer records meet every rule that applies to them" (item i3-3-6e60aacd; why: "One record can fall under several sets of rules: names and home addresses are personal data under privacy laws, and the card standard assessment checks only the card data controls."). Optionally replace A with: "The pass shows the card data is protected from attack" (same why as A now). Re-run a blind solve and record how the solver decided, not only the letter. |

## Other checks (all pass)
- p1: key, every why and the explain are accurate. A's and C's whys match the chapter; D's why (several regimes, the
  card assessment checks card data controls) matches the PCI SSC baseline sentence above. The explain's "does not
  prove the data is secure" is course wording, not an absolute a source contradicts.
- T10: chapter d3-knowledge.r12.md 3.3, Regulated data, Common confusions: "One record can be regulated under several
  regimes at once. Compliance sets a minimum; it does not guarantee security." Card back key points: "compliance
  requirements set minimum controls".
- T1: applies a common confusion to a new scene (the chapter's only Scenario is a clinic breach): pass.
- T2: t2 note names i1-4-27320b93.7 (tokenizing shrinks scope) and a real difference. Searched 1-*, 2-* and 3-4 stems
  for passed assessments: i2-2 refrigeration vendor "passed a security assessment" decides vendor monitoring, not what
  a compliance pass proves. Pass.
- T3: ask, options, whys and explain all fit the florist scene. T4: every option carries the card id (wrong claims
  about the tested term). T6: no negation sentence; "the owners say the security work is now done" does work (makes
  C live). T7: decoys now live; the issue is the key's shape, filed under T5. T8: siblings .0 (industry standard
  makes data regulated), .1 (spot PII), .2 (definition), .3 (HIPAA), .5 (first step), .6 (breach costs) each decide
  something else. T9: no second defensible option.

## Rubric gaps (not counted)
- T5's rule text is word-level; a key that restates the stem in different words is named only in the brief's NEGATION
  paragraph. Suggest a T5 line: "a key the stem entails, beside decoys that all go past the stem, is a MUST fail."
