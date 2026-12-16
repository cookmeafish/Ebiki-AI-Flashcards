# 3.4 bank, batch 2, round 2 review (independent, passes 1, 3 and 4)

Scope: the 61 ids in `bank/3-4.json` listed in the blind file (cards ce262a1d, 00a5e857, 2c74369a, 37be8c67, 8d6ad6a0, 596a4f90, d282abd1, a631748a, c30cae00, plus cd363a96.4). Judged by `dev/careers/briefs/bank-clarity-rubric.md` and the FIRST CHECK in `bank-review-brief.md`. The question file was not edited. Earlier round: [bank-3-4-batch2-review.md](bank-3-4-batch2-review.md).

## Summary
- MUST fails: **12 of 61 (19.7%)**, down from 25 (41%), still above the about 10% target.
  - T7 (MUST) 7: 8d6ad6a0.3, 8d6ad6a0.4, 596a4f90.3, 596a4f90.4, d282abd1.5, d282abd1.6, a631748a.2. Main pattern now: the stem names one need and three decoys never try to meet it, so only the key answers the ask.
  - T5 (MUST) 3: ce262a1d.3 (key restates the ask's "if one server fails"), 2c74369a.4 (key restates the stem's "no upper limit"), c30cae00.5 (key alone has two clauses).
  - T2 (MUST) 1: 8d6ad6a0.2 (same deciding fact as ce262a1d.6: a major change means act now, not at the scheduled date).
  - T3 (MUST) 1: c30cae00.2 (whys say "recovery site"; the rewritten stem has a standby billing system).
- Fact (p4): **1 FAIL**, d282abd1.6 option A's why ("which the log shows as normal": the log sets no target, as option D's own why says). **4 WEAK**: c30cae00.5 (failure isolation is not the general meaning), 8d6ad6a0.5 (risk order by convention only), ce262a1d.5 (D's why leaves out the database server), 37be8c67.3 (no primary source read for circuit lead times).
- Blind: both solvers match the key on 60 of 61. d282abd1.4: solver B picked B ("RTO missed, RPO met") with note "ok"; the key A is right (3 h within a 4 h RTO; 40 min lost exceeds a 15 min RPO). Solver slip, not a question fault; SHOULD: spell out "recovery time objective (RTO)" and "recovery point objective (RPO)" once in the stem.

### Flag verdicts
| flag | verdict |
|---|---|
| 8d6ad6a0.5 simulation vs parallel order (A) | KEEP. One answer for a knowing reader (simulation stays on test systems; parallel runs recovery systems on real work). Fact WEAK: SP 800-34 Rev. 1 Appendix E CP-4 lists "checklist, walk-through/tabletop, simulation; parallel, full interrupt" in the key's order but does not rank risk; the ranking is the chapter's and common convention. No change required. |
| c30cae00.3 option A, production at fault (A) | Not a MUST (a mismatch alone does not prove production wrong, so A is not fully right), but A is arguable. SHOULD: A -> "The recovery system needs more processing capacity" (why: too little capacity makes work slow, not different). |
| c30cae00.5 isolation in the general definition (A) | FAIL: T5 (MUST) and fact WEAK. Fix in its row. |
| 00a5e857.0 answer-giving (A) | PASS. Every decoy is now a people measure; the key is the plain meaning of "capacity" for people, which the rubric's NOT-a-fail list allows. |
| a631748a.2 answer-giving (A) | FAIL T7 (MUST): only the key sends anything, and the ask is "learn how many open a fake email". Fix in its row. |
| 00a5e857.4, .5, .6 (B) | PASS each. B's notes are generic. .4: order of succession names who acts in a disruption, not who is trained to replace a retiring lead. .5 and .6 match SP 800-34 Rev. 1 section 3.4.6 (quotes below). |
| 8d6ad6a0.6 (B) | PASS: only parallel and failover put real transactions on the recovery center. |
| a631748a.5 (B) | PASS: E now reads "output on live work", which a simulation cannot show. |
| c30cae00.6 (B) | PASS: a cold site has no equipment (SP 800-34 Rev. 1 section 5.1.5). |
| 37be8c67.3 (B) | PASS on clarity; fact not verified against a primary source this run (card and chapter only, nothing read contradicts). |
| d282abd1.4 key A, solver B picked B | Key correct; solver slip. |

### Chapter lines (d3-knowledge.r12.md)
Source read this run: NIST SP 800-34 Rev. 1, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf (text extracted from the PDF).
- Line 1490, warm site "several hours to several days": **PASS.** Section 5.1.5 (Identification of Alternate Storage and Processing Facilities), Warm Sites: "Recovery to a warm site can take several hours to several days, depending on system complexity and the amount of data to be restored."
- Line 1490, cold site "several days to weeks": **PASS.** Section 5.1.5, Cold Sites: "Depending on the size and complexity of a system, recovery could take several days to weeks to complete."
- Line 1613, "the NIST guide's control text lists all five": **PASS.** Appendix E, CP-4 Contingency Plan Testing and Exercises, Supplemental Guidance: "There are several methods for testing and/or exercising contingency plans to identify potential weaknesses (e.g., checklist, walk-through/tabletop, simulation; parallel, full interrupt)." (Five methods, given as examples.)
- Line 1613, "its own exercise section describes tabletop and functional exercises, up to full-scale ones": **PASS.** Section 3.5.3 Exercises: "NIST SP 800-84 identifies the following types of exercises ... Tabletop Exercises ... Functional Exercises ... Functional exercises vary in complexity and scope, from validating specific aspects of a plan to full-scale exercises that address all plan elements." Section 3.5.4: "For high-impact systems, a full-scale functional exercise at an organization-defined frequency should be conducted."
- So the earlier round's side finding (the chapter's parallel test line) is resolved: Rev. 1 names parallel testing in its control text, not in 3.5.3.

### Other sources read this run (quoted where used)
- SP 800-34 Rev. 1 section 3.4.6 Roles and Responsibilities: "executing the plan may be possible only by using personnel from another geographic area of the organization or by hiring contractors or vendors. Such personnel may be coordinated and trained as an alternate team." and "Team leaders should have a designated alternate to act as the leader if the primary leader is unavailable."
- SP 800-34 Rev. 1 section 3.5.3: "A facilitator presents a scenario and asks the exercise participants questions related to the scenario" ; "A tabletop exercise is discussion-based only and does not involve deploying equipment or other resources." ; "Functional exercises allow personnel to validate their operational readiness for emergencies by performing their duties in a simulated operational environment."
- SP 800-34 Rev. 1 section 3.5.4: "The depth and rigor of ISCP TT&E activities increases with the FIPS 199 availability security objective." ; "For low-impact systems, a tabletop exercise ... The tabletop should simulate a disruption, include all main ISCP points of contact" ; "The full-scale functional exercise should include a system failover to the alternate location." ; "The test should also include a full recovery and reconstitution of the information system to a known state."
- SP 800-34 Rev. 1 section 3.4.3 Alternate Sites: "Cold Sites are typically facilities with adequate space and infrastructure (electric power, telecommunications connections, and environmental controls)". Section 5.1.5 says cold sites have "no equipment or telecommunications established or in place"; NIST is inconsistent on telecommunications, so c30cae00.6's explain ("space, power, cooling and communications") stands on 3.4.3.
- SP 800-34 Rev. 1 section 5.1.5 Hot Sites: "In many cases, hot site data and databases are updated concurrently with or soon after the primary data and databases are updated."
- NIST SP 800-84, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf, section 5.1: "the TT&E program coordinator should consider first conducting a training event and a tabletop exercise before the functional exercise" ; "Organizations should conduct functional exercises periodically; following organizational changes, updates to an IT plan, or the issuance of new TT&E guidance".
- AWS, Amazon EC2 instance type quotas (docs.aws.amazon.com/ec2/latest/instancetypes/ec2-instance-quotas.html): "Your AWS account has quotas that affect the number of instances that you can run in each Region." ; "You can also request a quota increase."
- AWS, Auto Scaling group capacity limits (docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html): "When scaling policies are set, they cannot increase the group's desired capacity higher than the maximum capacity."

### Rubric gaps (not counted)
- d282abd1.4 decoys carry i5-2 ids (later objective); confirm the build's C16 lesson-order check.
- T4 (SHOULD), not checked against the course file this run (the tool refused the read): null `item` on options that look like course cards: 2c74369a.0 D and c30cae00.0 A (replication; cd363a96.4 uses i3-4-f4565630 for it), 37be8c67.0 B (UPS), 596a4f90.0 A (change approval), 8d6ad6a0.0 A (vulnerability scanning). Set the ids where C16 allows.

## Rows
Columns: id | blind | p1 | p3 (type) | p4 | fix. "card" in p4 = settled by card and chapter, no primary source read contradicts it.

| id | blind | p1 | p3 (type) | p4 | fix |
|---|---|---|---|---|---|
| i3-4-cd363a96.4 | D, both | PASS | PASS | PASS: SP 800-34 5.1.5 hot site "updated concurrently with or soon after the primary" | - |
| i3-4-ce262a1d.0 | C, both | PASS | PASS | card | - |
| i3-4-ce262a1d.1 | D, both | PASS | PASS | card | - |
| i3-4-ce262a1d.2 | B, both | PASS | PASS | card | - |
| i3-4-ce262a1d.3 | A, both | PASS | FAIL T5 (MUST): the ask's condition "if one server fails" is restated by the key alone ("cover the loss of any one machine"); no decoy speaks of a failure. | PASS (arithmetic: 4 x 90% on 3 = 120%) | Key -> "Adding headroom so three servers can carry the peak". C -> "Moving two of the servers to a second region in case one site fails" (why unchanged in substance: distance covers a regional event; three servers at the peak would still be over their limit). |
| i3-4-ce262a1d.4 | D, both | PASS | PASS | card | - |
| i3-4-ce262a1d.5 | C, both | WEAK: D's why counts only the 20 application servers; the database server also runs. | PASS | card | D why -> "Power and cooling for 22 servers covers the 20 application servers and the database server." |
| i3-4-ce262a1d.6 | B, both | PASS | PASS | card | - |
| i3-4-00a5e857.0 | B, both (A: guessable) | PASS | PASS (plain meaning of the term) | card | SHOULD: set ids on A and C if those cards are taught by this level. |
| i3-4-00a5e857.1 | D, both | PASS | PASS | card | - |
| i3-4-00a5e857.3 | A, both | PASS | PASS | card | - |
| i3-4-00a5e857.4 | C, both (B unsure) | PASS | PASS | card | - |
| i3-4-00a5e857.5 | A, both (B unsure) | PASS | PASS | PASS: SP 800-34 3.4.6 "personnel from another geographic area ... trained as an alternate team" | - |
| i3-4-00a5e857.6 | D, both (B unsure) | PASS | PASS | PASS: SP 800-34 3.4.6 "Team leaders should have a designated alternate" | - |
| i3-4-2c74369a.0 | B, both | PASS | PASS (T4 SHOULD: D replication, item null) | card | D item -> i3-4-f4565630 if C16 allows. |
| i3-4-2c74369a.1 | C, both | PASS | PASS | card | - |
| i3-4-2c74369a.2 | D, both | PASS | PASS | card | - |
| i3-4-2c74369a.3 | D, both | PASS | PASS | card | - |
| i3-4-2c74369a.4 | A, both | PASS | FAIL T5 (MUST): stem says "with no upper limit" and the key alone supplies "a maximum size". T7 (SHOULD): C and D still do not touch the bill. | PASS: AWS "cannot increase the group's desired capacity higher than the maximum capacity" | Stem -> "A startup's web app autoscales on processor use. A flood of bot traffic one night grew it to 400 servers and a very large cloud bill." C -> "Scaling on request count instead of processor use" (why: a different trigger still grows without a cap). D -> "A longer cooldown between scaling steps" (why: slower steps still reach 400 servers, only later). |
| i3-4-2c74369a.5 | D, both | PASS | PASS | card | - |
| i3-4-2c74369a.6 | B, both | PASS | PASS | PASS: AWS max capacity quote | - |
| i3-4-2c74369a.7 | C, both | PASS | PASS | card | - |
| i3-4-37be8c67.0 | A, both | PASS | PASS (T4 SHOULD: B UPS, item null) | card | B item -> the UPS card if C16 allows. |
| i3-4-37be8c67.1 | C, both | PASS | PASS | card | - |
| i3-4-37be8c67.2 | A, both | PASS | PASS | PASS: AWS "quotas that affect the number of instances that you can run in each Region"; "request a quota increase" | - |
| i3-4-37be8c67.3 | B, both (B unsure) | PASS | PASS | WEAK: no primary source read this run for circuit lead times | Optional: add a source note for carrier install intervals; no text change. |
| i3-4-37be8c67.4 | B, both | PASS | PASS | PASS in part: AWS quotas are per account (quote above); provider facilities not read | - |
| i3-4-37be8c67.5 | C, both | PASS | PASS | card | - |
| i3-4-8d6ad6a0.0 | B, both | PASS | PASS | card | - |
| i3-4-8d6ad6a0.1 | A, both | PASS | PASS | PASS: SP 800-34 3.5.4 "depth and rigor ... increases" (D's why) | - |
| i3-4-8d6ad6a0.2 | B, both | PASS | FAIL T2 (MUST, same objective): same deciding fact as ce262a1d.6 (a major change means redo it now, not at the scheduled date), with the same "wait for next year" decoy. | PASS: SP 800-84 5.1 "following organizational changes" | Drop .2 (the card keeps 6: .0, .1, .3, .4, .5, .6). |
| i3-4-8d6ad6a0.3 | C, both | PASS | FAIL T7 (MUST): the stem's need is "the problems came back"; A, B and D never touch it, so only the key answers. | PASS: SP 800-34 3.5.4 "a mechanism to update and improve the plan" | A -> "Running the failover test again the next week" (why: testing again without fixing finds the same problems). D -> "Adding both problems to the next test's checklist" (why: checking for them again still leaves them unfixed). Keep B. |
| i3-4-8d6ad6a0.4 | C, both | PASS | FAIL T7 (MUST): D "since tabletops prove nothing" is an absolute a non-expert rejects beside an unhedged key. | PASS: SP 800-84 5.1 "first conducting a training event and a tabletop exercise before the functional exercise" | D -> "Start with simulations, since acting finds more than talking" (why: tabletops cost less and find most planning gaps, so programs start there). |
| i3-4-8d6ad6a0.5 | D, both (A unsure) | PASS | PASS | WEAK: CP-4 lists the methods in this order but ranks no risk; ranking is the chapter's | None required. |
| i3-4-8d6ad6a0.6 | BD, both (B unsure) | PASS | PASS | card | - |
| i3-4-596a4f90.0 | D, both | PASS | PASS (T4 SHOULD: A change approval, item null) | PASS: 3.5.3 "discussion-based only" | A item -> the 1.3 approval card if it exists. |
| i3-4-596a4f90.1 | A, both | PASS | PASS | PASS: 3.5.3 "A facilitator presents a scenario" | - |
| i3-4-596a4f90.2 | B, both | PASS | PASS | PASS: 3.5.3 "roles, responsibilities, coordination, and decision making" | - |
| i3-4-596a4f90.3 | C, both | PASS | FAIL T7 (MUST): the stem's gap is the missing groups; A and D ignore them, so only B and C are live and B is plainly weaker. | PASS: 3.5.4 "include all main ISCP points of contact" | A -> "Running a separate tabletop for each group" (why: separate sessions never test the hand-offs between groups). D -> "Having each group review its own part of the plan" (why: a paper review never tests how the groups coordinate). Keep B. |
| i3-4-596a4f90.4 | D, both | PASS | FAIL T7 (MUST): every decoy is more discussion or paper; "not enough" leaves only the key. | PASS: 3.5.4 "full-scale functional exercise should include a system failover to the alternate location" | Ask -> "What does contingency guidance expect the bank to add for a system of this impact?" A -> "A simulation that restores the payment system in a test network" (why: it proves restores, but high impact guidance expects a failover to the alternate location). B -> "A parallel processing test at the alternate site" (why: it proves correct results but not that the switch works). Keep C, D. |
| i3-4-596a4f90.5 | B, both | PASS | PASS | card | - |
| i3-4-596a4f90.6 | C, both | PASS | PASS | PASS: 3.5.3 tabletop "does not involve deploying equipment" | - |
| i3-4-d282abd1.0 | C, both | PASS | PASS | card | - |
| i3-4-d282abd1.1 | A, both | PASS | PASS | card | - |
| i3-4-d282abd1.2 | D, both | PASS | PASS | card | - |
| i3-4-d282abd1.3 | B, both | PASS | PASS | PASS in part: 3.5.4 "full recovery and reconstitution ... to a known state" | - |
| i3-4-d282abd1.4 | A; solver B picked B | PASS | PASS (solver slip) | PASS (arithmetic) | SHOULD: stem -> "a recovery time objective (RTO) of 4 hours and a recovery point objective (RPO) of 15 minutes". |
| i3-4-d282abd1.5 | B, both | PASS | FAIL T7 (MUST): A, C, D are all discussion or paper; only the key does anything. Near T8 with .2 (same key). | PASS in part: chapter step 3 (time against the RTO) | Stem end -> "...can bring the live payroll service up within the recovery time objective." A keep. C -> "A simulation that restores payroll in the provider's test network" (why: it times the restore steps, not the provider taking over the live service). D -> "A parallel processing test at the provider" (why: it proves correct results but never times a takeover). |
| i3-4-d282abd1.6 | B, both | FAIL: A's why "which the log shows as normal" is false; the log sets no target (D's why says so). | FAIL T7 (MUST): C is contradicted by line 2, and line 5 prints the verdict the key restates. T6 (SHOULD): line 2's "matches the primary's" exists to rule out C. | card | Lines -> "01:00 primary booking system taken offline, bookings 12,402", "01:14 standby serving users, bookings 12,402", "03:00 fail back to primary started, standby bookings 12,521", "03:25 primary serving users", "03:40 primary bookings 12,480". A why -> "The standby served users 14 minutes after the cut; nothing in the log marks that as too slow, while the booking counts drop after the return." C why -> "Line 2 shows the standby started with all 12,402 bookings; the drop came after fail back." |
| i3-4-a631748a.0 | B, both | PASS | PASS (SHOULD: key "for real" reads oddly) | card | SHOULD: key -> "Acting out a response as if real, away from production". |
| i3-4-a631748a.1 | B, both | PASS | PASS | card | - |
| i3-4-a631748a.2 | D, both (A: guessable) | PASS | FAIL T7 (MUST): to learn how many open a fake email, only the key sends one. | card | Stem -> "A security manager at an engineering firm sends staff a fake invoice email to learn how many open it and whether the mail filter flags it." Ask -> "Which kind of recovery test is this?" Options: "A tabletop exercise" (i3-4-596a4f90), "A simulation" (key, i3-4-a631748a), "A parallel processing test" (i3-4-c30cae00), "A failover test" (i3-4-d282abd1), with whys on what each touches. |
| i3-4-a631748a.3 | A, both | PASS | PASS (close to 8d6ad6a0.3; passes because its deciding detail is a result read against a goal) | card | - |
| i3-4-a631748a.4 | C, both | PASS | PASS | PASS: 3.5.3 functional exercises "performing their duties in a simulated operational environment"; tabletop "discussion-based only" | - |
| i3-4-a631748a.5 | AD, both (B unsure) | PASS | PASS | card | - |
| i3-4-c30cae00.0 | B, both | PASS | PASS (T4 SHOULD: A replication, item null) | card | A item -> i3-4-f4565630 if C16 allows. |
| i3-4-c30cae00.1 | A, both | PASS | PASS (SHOULD: C is a weak twin of B) | card | SHOULD: C -> "Neither; both run copies of the work". |
| i3-4-c30cae00.2 | C, both | PASS | FAIL T3 (MUST): the whys of A and C say "the recovery site"; the stem has a new standby billing system. T1 (SHOULD): still the chapter's parallel scenario with names changed. | card | A why -> "A tabletop touches no systems; here the standby runs real billing work." C why -> "The standby runs the same real work beside the current system and the results are compared." |
| i3-4-c30cae00.3 | D, both (A unsure) | PASS | PASS (SHOULD: A arguable) | card | SHOULD: A -> "The recovery system needs more processing capacity" (why: too little capacity makes work slow, not different). |
| i3-4-c30cae00.5 | B, both (A unsure) | WEAK: the option and explain make failure isolation part of the general meaning; it belongs only to fault tolerant designs (no primary source read defines the general sense; the overreach is in the option itself). | FAIL T5 (MUST): the key alone has two clauses ("; a failed one is isolated"), so it differs in form. | WEAK | Key -> "Several processors work on parts of a task at once". Explain -> "In its general computing sense, parallel processing means several processors or systems share the work at once; in fault tolerant designs a failed one can be removed while the rest go on. Both meanings are taught for this item." D why -> "Waiting in a queue for a free processor is serial work, not processing in parallel." |
| i3-4-c30cae00.6 | A, both (B unsure) | PASS | PASS | PASS: 5.1.5 cold sites have "no equipment"; 3.4.3 lists telecommunications connections (explain stands) | - |
