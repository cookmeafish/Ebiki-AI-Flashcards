# Question bank 2.2, round 3: passes 1 and 3 on the six rewritten or replaced questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-25. No question, stamp or bank
file was edited; bank-stamp.mjs was not run.
Related: [round 2](bank-2-2-round2.md), [review A](bank-2-2-review-a.md), [review B](bank-2-2-review-b.md),
[pass 4](bank-2-2-pass4.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## What was judged
- In the bank file at commit 4cd4366: i2-2-691ab9ea.3 (rev 2, replaced) and i2-2-7ed0784b.2 (rev 3).
- Not yet in the bank file (it still holds the rev 2 text): i2-2-691ab9ea.4, i2-2-7ed0784b.4, i2-2-7ed0784b.9 and
  i2-2-95ceb31a.8. These were judged on the "Exact field text" in round 2. The writer still has to apply them.

## Sources read
- Cards in `public/careers/security-plus-sy0-701.json`: i2-2-691ab9ea (image-based), i2-2-05a2b6bb (file-based),
  i2-2-5e6ce1db (removable), i2-2-0ea4ef17 (open service ports), i2-2-7ed0784b (vendors), i2-2-de32c64f (MSPs),
  i2-2-95ceb31a (misinformation/disinformation).
- Chapter `public/careers/security-plus-sy0-701/knowledge/d2a.md`: image-based section (lines 287 to 299, incl. "assembles
  and downloads a payload" and "An image is not dangerous just because it was emailed"), supply chain section (lines
  470 to 482), misinformation section (lines 555 to 568, incl. "Monitoring for false claims, a prepared communications
  plan and a trusted public channel for corrections").
- Every question in `bank/2-2.json` (stem, ask, key) for same-decision and near-scene pairs, with a closer look at all
  of 691ab9ea, 7ed0784b, 95ceb31a, 5e68d194, de32c64f and 05a2b6bb.
- No outside page was opened this session. The Stegosploit point under 691ab9ea.4 is from memory and only used to test
  whether the key's "must" could be contested; it does not change the verdict.

## Totals
| Result | Count |
|---|---|
| Judged | 6 |
| PASS both passes | 5 |
| FAIL | 1: i2-2-7ed0784b.4 (pass 1, the key does not cover the vendor login the stem names) |

## Per question
| id | p1 | p3 | problem | fix |
|---|---|---|---|---|
| i2-2-691ab9ea.3 | PASS | PASS | None. Each wrong option fails a stated fact (opened nothing else; no drive; gateway blocks archives and logged only the SVG). The key matches chapter line 291 ("assembles and downloads a payload"). No other 691ab9ea question asks how the payload got past the gateway; .6 and .7 are a log sign and a filter change. Key is not the longest option. | none |
| i2-2-691ab9ea.4 (round 2 text) | PASS | PASS | None. Only one defensible answer: pixel data is inert until a program extracts it (chapter line 292, common confusions line 297). Option 2 contrasts the SVG form correctly. Different decision from .5 (why the upload drew no attention) and .3 (how an SVG builds a file). Note: the key is 3 to 6 characters longer than the others; not a tell across the card (.3 and .5 keys are not the longest). Optional: ask "Which of the following is accurate?" to use the fixed exam phrase (5e68d194.4 already uses "Which reply is accurate?", so not required). | none required |
| i2-2-7ed0784b.2 | PASS | PASS | None. With "Supplier" gone, MSP is the only same-family rival and the stem rules it out ("does not manage its IT"). Near 5e68d194.6 (stolen payroll company login reaches clinics), but that one decides supply chain vs insider, this one vendor vs MSP. | none |
| i2-2-7ed0784b.4 (round 2 text) | FAIL | PASS | The stem says two things share the flat network: the controllers AND "The vendor's remote login lands on that network." The key moves only the controllers, but its why claims "a stolen vendor login reaches the controllers, not the payment terminals", which is true only if the login moves too. A careful solver can say the key leaves the login beside the terminals. Decision itself is fine and new (no other question keys on segmentation; de32c64f.4 scopes MSP accounts, 7ed0784b.7 removes a port rule). | Key t: "Segment the vendor's controllers and login". Key why: "The card says vendor access must be segmented; with the controllers and the vendor's login on their own segment, a stolen vendor login reaches the controllers, not the payment terminals." Explain: "The vendor card says vendor access must follow least privilege and be segmented. On a flat network a stolen vendor login reaches everything; putting the vendor's equipment and its login on a separate segment keeps it to what the vendor services." Rest as round 2. (Key 42 characters; others 39 to 48, so no length tell.) |
| i2-2-7ed0784b.9 (round 2 text) | PASS | PASS | None. Exactly one rule breaks the card (shared staff account); the other three are the card's own assess, segment and monitor points. Scene now differs from .5 (port authority, cranes). Note: a cinema chain is also the organization in c4741f77.8 and 57f77aca.2 (email lure, smishing); different scenes and decisions, so not a fail. Optional: another organization type for variety. | none required |
| i2-2-95ceb31a.8 (round 2 text) | PASS | PASS | None. The chapter's three practices are the options, and only monitoring finds a claim; the plan and the correction act after it is known. Distinct from .7 (which response for a rumor already spreading) and .2 (which sign shows a campaign). Note: the artifact no longer carries the deciding detail (the stem's "Nobody ... noticed ... for three days" does); it still shows the campaign the key's why points at ("matching reviews on the first morning"), so the kind stays honest. | none required |

## Exact fix
#### i2-2-7ed0784b.4 (rev 3; only these fields change from the round 2 text)
- options[0]: t "Segment the vendor's controllers and login", ok true, item "i2-2-7ed0784b", why "The card says vendor access must be segmented; with the controllers and the vendor's login on their own segment, a stolen vendor login reaches the controllers, not the payment terminals."
- explain: "The vendor card says vendor access must follow least privilege and be segmented. On a flat network a stolen vendor login reaches everything; putting the vendor's equipment and its login on a separate segment keeps it to what the vendor services."

## Not verified
- None of the six has been blind solved in its current form (691ab9ea.3 and 7ed0784b.2 had one blind solve per the
  4cd4366 commit subject; that log was not read here).
- The proposed fix was not run through `checkQuestion`/`checkSet`; the writer should run the build preview after
  applying it.
- No outside source was opened; every fact rests on the cards and the chapter.

## Coordinator note: round 2 text applied late (2026-11-25)
The round 2 rewrites of 691ab9ea.4, 7ed0784b.4, 7ed0784b.9, 95ceb31a.5, 95ceb31a.8 and 27f7e27b.9 did not reach the
bank when round 2 was logged: the command that copied them in was refused by a pre-commit check, and the retried
command left the copy step out. The blind solve and pass 4 round 2 that followed read the old text of those six.
They are now applied from the reviewer-checked copy, with round 3's fix to 7ed0784b.4 and pass 4 round 2's notes and
fixes. No stamp was given to text that was not reviewed in its current form; all six go through every pass again.
Lesson: after any refused command, re-run the WHOLE chain and confirm the file changed (diff the ids) before stamping.
