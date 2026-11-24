# Question bank 2.1, round 2 review: pass 1 and pass 3 on the 35 rewritten questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, the 35 ids rewritten after
[review A](bank-2-1-review-a.md), [review B](bank-2-1-review-b.md) (applied as logged in
[fixes A](bank-2-1-fixes-a.md), four adaptations included) and [pass 4](bank-2-1-pass4.md) Set A. Each was read whole,
then compared against all 187 questions of 2.1 for a second question on the same decision in the same scene. No
question, stamp or bank file was edited; bank-stamp.mjs was not run.
Related: [pass 4 round 2](bank-2-1-pass4-round2.md) (written in parallel; where it agrees with a FAIL below it is
named), [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

## Sources read
- The 2.1 cards in `cards/d2-cards.r7.json` and every option item outside 2.1 in `public/careers/security-plus-sy0-701.json`
  (i2-5-7397fe38 least privilege, i2-3-0a880ba1 zero-day): all exist and match.
- `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1 in full.
- The four review logs above and the source quotes they record (CISA insider threat page, CISA AA25-343A, MITRE G0016,
  Verizon 2025 DBIR summary, NCSC/NCA ransomware paper). No primary page was re-opened this session; every FAIL below
  rests on the chapter, the card, or a quote those logs record.

## Totals
| Result | Count |
|---|---|
| Reviewed | 35 |
| PASS both passes | 27 |
| FAIL | 8 |
| of which pass 1 (absolute the corrected sources dropped) | 6 (28f3af6b.8, b0dd9537.8, 2cf358a6.4, f924dd16.9, 765d31b4.3, 34d297c4.4 also p3) |
| of which pass 3 (same decision, same or near scene, made by the rewrite) | 2 (8023de74.3, 7bd60b6b.2) |

## Review points answered
Every review A, review B and pass 4 Set A fix is in the file as logged; the four adaptations keep the reviewers'
intent (595d0ac6.8 field labels, 765d31b4.0 item null, 2cf358a6.4 and cc44e0ba.3 detail). Review A's 8023de74.3 note
was rightly dropped (question replaced).

## Patterns
1. **"A state would not" survived in old why lines** that the rewrites did not touch: 28f3af6b.8 (new text from
   review A), b0dd9537.8 and 765d31b4.3. Pass 4 Set A failed the same claim on 75573ecf.2, .7, .8 (state-linked fronts
   deface, leak and run cheap attacks, AA25-343A; one state raises revenue, d2a.md nation-state section).
2. **"Well funded" as a trait of organized crime** is still in f924dd16.9 (review A fixed it in b0dd9537.0 and .4;
   chapter and card keyPoints say "often").
3. **Two independent rewrites converged**: review A rewrote 595d0ac6.7 and review B rewrote 8023de74.3 to fix their
   duplication, and both landed on "the ranking is typical, single groups vary" in a board-ranking scene. Review B's
   fix to 7bd60b6b.2 (testing inside a published program) made it a twin of 7bd60b6b.6 (researcher follows a published
   disclosure policy).

## Per question
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i2-1-595d0ac6.7 | PASS | PASS | Twin of the new 8023de74.3; fixed on that side. | none |
| i2-1-595d0ac6.8 | PASS | PASS | Actor vs vulnerability, distinct from 595d0ac6.2 (actor vs vector) and 67047160.6. | none |
| i2-1-765d31b4.0 | PASS | PASS | | none |
| i2-1-765d31b4.1 | PASS | PASS | | none |
| i2-1-765d31b4.3 | FAIL | PASS | Option 2 why "fits a hacktivist, not a funded state unit": state-created fronts post protest defacements (AA25-343A, as quoted in pass 4 Set A); same pattern Set A failed in 75573ecf.7. | options[2].why: "A protest message costs nothing, so a lone attacker could post one too." |
| i2-1-765d31b4.5 | PASS | PASS | | none |
| i2-1-765d31b4.8 | PASS | PASS | | none |
| i2-1-765d31b4.9 | PASS | PASS | Soft: option 4 why "mark an unskilled attacker" could read as a rule. Optional: "Default settings with no stealth usually mark a low-skill attacker; APTs that use public tools tend to tune them, add custom ones and hide." | none |
| i2-1-75573ecf.2 | PASS | PASS | | none |
| i2-1-75573ecf.6 | PASS | PASS | | none |
| i2-1-75573ecf.7 | PASS | PASS | | none |
| i2-1-75573ecf.8 | PASS | PASS | Note: same decision as 75573ecf.5 (flood with a copied tool: unskilled), different scene and form; not made by this rewrite. | none |
| i2-1-28f3af6b.6 | PASS | PASS | | none |
| i2-1-28f3af6b.8 | FAIL | PASS | Nation-state why "A state collecting secrets would keep them hidden, not post them" is the dropped absolute: d2a.md says some hacktivist-style groups are believed to be state fronts, and AA25-343A (pass 4 Set A) lists hack and leak among state-linked groups' methods. Pass 4 round 2 called it soft. | options[1].why: "Nothing ties the post to a government, and a complaint about being walked out is personal, not a state goal." |
| i2-1-5d300acf.5 | PASS | PASS | | none |
| i2-1-b0dd9537.0 | PASS | PASS | | none |
| i2-1-b0dd9537.3 | PASS | PASS | | none |
| i2-1-b0dd9537.4 | PASS | PASS | | none |
| i2-1-b0dd9537.5 | PASS | PASS | | none |
| i2-1-b0dd9537.8 | FAIL | PASS | Nation-state why "A state actor serving national goals would not run a support desk to collect ransom" (untouched old line): d2a.md "some states also steal money, so who is behind the attack decides"; DBIR 2025 about 28% of state-sponsored incidents financial. Pass 4 round 2 agrees. | options[2].why: "Nothing in the note points to a state; a price, a payment desk and a free test decryption mark a criminal business." |
| i2-1-2cf358a6.4 | FAIL | PASS | Key why "shadow IT, whatever the intent": d2a.md says shadow IT's intent "is convenience, not harm" and classes a personal drive used for deliberate misuse as an insider threat. Pass 4 round 2 agrees. | options[2].why: "Unapproved technology adopted to get work done, with no intent to harm, is shadow IT." |
| i2-1-34d297c4.2 | PASS | PASS | Different decision from 34d297c4.3 (which attribute explains success). | none |
| i2-1-34d297c4.4 | FAIL | FAIL | The stem says only "an actor that already holds valid staff accounts", which also fits an outsider with stolen credentials (external, d2a.md and d01a9792.7), yet the key why says "An internal actor" and the explain says "Position comes first". Option 2 why "does not use zero-days" is a soft absolute (pass 4 round 2). | stem: "A CISO at a national rail operator has budget for one program. Her threat profile names a low-skill, poorly funded insider who already holds valid staff accounts." detail: "insider who already holds valid staff accounts". options[2].why: "A low-skill, poorly funded actor rarely uses zero-days, and this one needs no exploit at all." |
| i2-1-34d297c4.7 | PASS | PASS | | none |
| i2-1-d01a9792.3 | PASS | PASS | Note: same ask as d01a9792.7, but a different trap (physical presence vs a stolen login) and scene. | none |
| i2-1-f924dd16.6 | PASS | PASS | | none |
| i2-1-f924dd16.9 | FAIL | PASS | Organized crime why "Organized crime groups are well funded" restates the absolute review A removed from b0dd9537.0 and .4 (chapter and card keyPoints: "often well funded"). | options[3].why: "Organized crime groups are often well funded and run like businesses." |
| i2-1-8023de74.3 | PASS | FAIL | Same decision and near scene as 595d0ac6.7: a leader before a board, a capability ranking, key "typical; single groups vary", explains nearly identical. | Replace (slot kept). stem: "A threat analyst at a crop science company reviews a draft profile of a database administrator who misused her own account. She wrote a custom script that erased audit records and disguised her exports as routine backups. The draft rates her sophistication as low, because insiders usually just misuse access." ask: "Which correction should the analyst make?" options: 0 key "Rate her skill high from what she built" (i2-1-8023de74) why "Sophistication is read from what the actor did; a custom script that hides its own traces shows high skill, whatever her position."; 1 "Keep it low, since she is an internal actor" (i2-1-d01a9792) why "Position and skill are separate attributes; an insider's skill ranges from none to expert."; 2 "Rate it high, since a state must back her" (i2-1-765d31b4) why "Skill alone does not point to a state, and nothing ties her to a government."; 3 "Raise her funding instead of her skill" (i2-1-f924dd16) why "Nothing shows money spent; the evidence is what she built, which shows skill." detail: "wrote a custom script that erased audit records". explain: "Each attribute is rated from the evidence, not from the actor type. Insider skill varies widely: access lets an unskilled insider do harm, and a skilled one can also hide her tracks with custom tools." word "", runner null, edge null. |
| i2-1-8023de74.6 | PASS | PASS | Soft: key why opens "The cards note that funding usually drives capability" (meta, and "usually" vs the key's "often"). Optional: "Funding often drives capability, so a large budget makes high skill likely, though not certain." | none |
| i2-1-8023de74.7 | PASS | PASS | Contains the 8023de74.5 contrast (A vs C), but the deciding point is B's place. | none |
| i2-1-7441fae3.4 | PASS | PASS | Note: shares "quiet, no demand: espionage" with 7441fae3.2; its own trap (exfiltration already logged) differs. | none |
| i2-1-7441fae3.5 | PASS | PASS | | none |
| i2-1-33ce6508.2 | PASS | PASS | Note: with the demand removed it sits close to 33ce6508.3 (outage, nothing read: service disruption); scene and benign distractor differ. | none |
| i2-1-7bd60b6b.2 | PASS | FAIL | Review B's fix made it a twin of 7bd60b6b.6: an independent researcher testing a consumer web app under the vendor's published program, ask "which motivation", key Ethical hacking, Revenge and Disruption and chaos as distractors. | Replace (slot kept). stem: "A security researcher testing a travel booking app under the vendor's published bug bounty program finds a login flaw and reports it through the program. The vendor asks for 60 days to fix it before anything is published." ask: "Which next step keeps the researcher's work ethical?" options: 0 key "Wait for the fix before publishing" (i2-1-7bd60b6b) why "Ethical hacking gives the owner time to fix a reported flaw before any public disclosure."; 1 "Publish the flaw now to warn users" (null) why "Publishing before the fix hands attackers the flaw while users are still exposed."; 2 "Sell the details to a broker" (i2-1-fe8ab197) why "Selling the flaw aims at money, not at getting it fixed."; 3 "Ask the vendor for money to stay quiet" (i2-1-aacde5b1) why "Demanding money for silence turns the finding into a threat, which is blackmail." detail: "The vendor asks for 60 days to fix it before anything is published". explain: "Ethical hacking reports a flaw to the owner and allows time for a fix before any public disclosure. Selling the flaw or asking money for silence aims at profit, not at getting it fixed." word "", runner null, edge null. |
| i2-1-cc44e0ba.3 | PASS | PASS | | none |

## Not verified
- No primary source page was opened this session; facts were judged on the chapter, the cards and the quotes in the
  earlier logs.
- The two replacement questions have not been built (`build-bank.mjs` C6, C9, C10, C16) or blind solved; option
  lengths were checked by hand (largest ratio about 1.15).
