# Bank 3.1 batch B: round 4 review (18 changed or new questions)

Reviewer: independent; wrote none of these questions and none of the earlier rounds. Scope: the 18 ids in
`b31/b18.json` in the scratch copy `b31/wB/src/bank/3-1.json`, their t2 notes (`wB/src/bank/t2/3-1.json`) and the 11
short reasons in `wB/short31.json`. Judged by `bank-review-brief.md` (FIRST CHECK, passes 1 and 3),
`bank-clarity-rubric.md` (T1 to T10, both tiers) and `decisions-for-3-1.md`. Nothing was edited but this file.

Related: [oversight check](bank-3-1-batchB-oversight.md), [round 3](bank-3-1-batchB-r3-review.md).

## Totals
- 18 questions: **14 PASS**, **4 FAIL**.
- MUST fails: 3 (i3-1-199c531a.4, i3-1-ef2db9e6.5, i3-1-80f0f7b9.5). SHOULD fails: 1 (i3-1-199c531a.3).
- The 14 changed questions: every oversight fix landed (wording differences noted below are harmless). One of them,
  199c531a.4, fails on a point the oversight did not raise; 199c531a.3 keeps a residual SHOULD.
- The 4 new questions: c06713e4.4 and 80f0f7b9.6 PASS; ef2db9e6.5 and 80f0f7b9.5 FAIL (drop both).
- Pass 1: no fails. Short reasons: all 11 true today; two need new text if the two drops go through.

## Sources read this session
- Course: cards i3-1-c06713e4, ef2db9e6, 80f0f7b9, 199c531a and every decoy card named below in
  `public/careers/security-plus-sy0-701.json`; chapter `knowledge/d3.md` 3.1 sections Physical isolation and
  air-gapped networks, Logical segmentation, SDN, the comparison, IoT, ICS/SCADA, Embedded systems, Patch availability
  vs inability to patch (every Scenario, Why it matters and Common confusions paragraph).
- **NIST SP 800-82 Rev. 3** (`b31/wB/srcs/82.txt`): E.1.2 "Unidirectional gateways, also referred to as data diodes,
  are designed to only allow data transmission in a single direction ... allow network traffic to leave the
  operational network but not enter"; the IT/OT table "Human safety is paramount, followed by protection of the
  process"; 6.2.x maintenance devices "may allow simultaneous connections between networks (i.e., dual-homed)" and
  "Any device connected to the OT system should be disconnected after the maintenance activities"; 3.2 "relying on
  traditional measures (e.g., air gaps) is not enough"; "separate authentication mechanisms and credentials for users
  of the OT network"; "passive monitoring".
- **NIST SP 800-40 Rev. 4** (`b31/wB/srcs/40.txt`) 3.5.5: "All exceptions to maintenance plans should be reviewed
  regularly to determine if the maintenance plan can be implemented now"; fixes "will never be released because the
  software is at end-of-life".
- Not read this session: RFC 7426 and the OpenFlow spec (d26e9140.2 rests on the chapter's SDN section, which the key
  matches word for word; WEAK on a primary source), NIST IR 8259r1.
- T2 greps: every shipped bank in the main folder `dev/careers/sources/security-plus-sy0-701/bank/*.json` (1-1 to
  2-5, 3-3, 3-4) and the drafts `wA`, `wB`, `wC` `3-1.json`, on lateral movement, spread, guest networks, insiders,
  air gaps, two-network devices and grouping by trust. Full 2.5 rows for i2-5-a7bcfccc and i2-5-14e52b8f read.

## Per question
Columns: id | verdict | type, tier | notes and exact fix.

### The 14 changed questions
| id | verdict | type, tier | notes and exact fix |
|---|---|---|---|
| i3-1-db898bcf.2 | PASS | | Fix landed (D text, why, item i3-1-d26e9140, t2 note). Two "A mix" options now, so no odd one out; D is wrong on substance (chapter: SDN "depends on the policy it pushes", separate hardware strongest). See Rubric gaps on the key being the general option. |
| i3-1-d26e9140.2 | PASS | | Fix landed; D reads "It moves forwarding from the switches to the controller" (drops "packet", fine). Key matches the chapter ("inside a site or data center"); D is false per the chapter ("Switches keep only forwarding"). No hedge or absolute imbalance. |
| i3-1-d111e6ae.4 | PASS | | Fix landed (D, item, why, t2 note). Key = chapter limit 3; D false per chapter protection 2 (segment them). Three decoys carry "usually"/"as often as", so the hedged key is not alone. |
| i3-1-e8980629.4 | PASS | | Fix landed (B, C and whys). Two options open "Safety first", two end "confidentiality last": no odd one out; a tell only narrows to B or D. Key: chapter priority 1; SP 800-82r3 table (safety paramount). |
| i3-1-e1913e3f.4 | PASS | | Fix landed (C item i2-5-a7bcfccc, D item null, whys, t2 notes). All four are gerund actions of similar length; C and D are real compensating steps a non-knower would weigh. Key fits SP 800-40r4 (end-of-life: no fixes will come) and the chapter's root fix. |
| i3-1-199c531a.3 | FAIL | T7 (SHOULD) | Fix landed (stem, ask reworded to "Which step was missing from the hospital's handling?", B, C, detail). Residual: the stem stresses time passing, and only the key (and weakly C) deals with following up; A and B are protective steps whose absence did not cause this lapse. Fix: A text "Reviewing the segment's firewall rules every quarter", item null; A why "A rule review keeps the segment tight, but it checks the control, not whether the exception should end now that the update is certified."; t2 decoy note "a learner who takes any scheduled review for the review of the exception picks this". Key fits SP 800-40r4 3.5.5. |
| i3-1-ef2db9e6.2 | PASS | | Explain fix landed. "Nothing can reach it from the business network" matches SP 800-82r3 E.1.2 ("leave ... but not enter"). The outbound-only firewall is a strong decoy for a non-knower. |
| i3-1-c06713e4.2 | PASS | | Explain fix landed ("still physically isolated from the office"). |
| i3-1-80f0f7b9.3 | PASS | | Fix landed (D, item i1-2-f3ff4328, why). D is about access too, so "reach" no longer points at the key alone. |
| i3-1-e1913e3f.2 | PASS | | Fix landed (B, D, whys, items null). Release notes and warranty terms both carry a time span a non-knower could take for support life. |
| i3-1-e8980629.1 | PASS | | Fix landed: "A remote terminal unit". Options are four bare part names. |
| i3-1-199c531a.4 | FAIL | T7 (MUST) | Fix landed ("A standby controller that can take over the work"; "work" for "machine", harmless). New finding: the stem says the plant manager "has the released fix", so A (a vendor that ships fixes faster) and B (paid extended support) are ruled out by the stem for any reader (their own whys say "this fix is already released"), and the ask names the stem's stated reason, so only C and D remain and only C touches restarting. Fix: A text "A second network link to the controller", item null; A why "A spare link keeps the controller reachable if one link fails; the controller itself still cannot be restarted while the machine runs."; B text "A saved copy of the controller's settings", item null; B why "A settings backup speeds recovery if the update goes wrong; the controller still has to stop to take the fix."; t2 decoy notes: A "a learner who adds redundancy to the wrong part picks this", B "a learner who takes recovery readiness for a way to take the system down picks this". C, D, explain unchanged (the explain's vendor sentence stays true as a general contrast). |
| i3-1-dc07a854.1 | PASS | | Fix landed (A item i1-4-bc32a6d5). The reboot point is a chapter common confusion applied to a new scene (T1 ruling: pass). |
| i3-1-e8980629.5 | PASS | | Fix landed (A item i4-6-c8d6072b). Key fits SP 800-82r3 (separate OT credentials); D is a real trap (separate but shared). |

### The 4 new questions
| id | verdict | type, tier | notes and exact fix |
|---|---|---|---|
| i3-1-c06713e4.4 | PASS | | Key at D, but A ("not air-gapped, but its own hardware keeps it isolated") is the knowing reader's trap, carried over from c06713e4.2's logic, and B and C cite stem facts too, so the key is not the only option resting on the laptop. Not T6: the stem states only what is there. Key fits the chapter ("no shared switches, cables or wireless links, so traffic simply has no path") and SP 800-82r3 on dual-homed maintenance devices. T8 with .2: opposite outcomes (link to another isolated network vs link to the office); allowed. T2: no earlier bank asks a device on two networks (2.5's a7bcfccc.5 is a shared switch). |
| i3-1-ef2db9e6.5 | FAIL | T6 (MUST), T7 (MUST), T5 (SHOULD) | The key "a trusted person who misuses access" restates the stem's "an engineer allowed into the room photographs ... and sells", so a non-knower matches them (key restates the stem). A ("cannot stop attacks sent in over the internet") is false to any reader of "air-gapped" and C (a wrong rule on a shared switch) is off scene: no shared switch exists; B is ruled out by "nothing was carried in", which the scene makes plain. "Which limit ... does this incident show" is the narrowest-claim frame. The insider limit is common sense once a scene shows it, so a rewrite keeps the same tell. Fix: drop the question and replace the ef2db9e6 short reason (below). |
| i3-1-80f0f7b9.5 | FAIL | T6 (MUST), T7 (MUST), T1 (SHOULD) | "None of the servers were touched" states what did not happen and restates the key ("limited how far the infection could spread"); with "lets guest devices reach only the internet" the scene prints the verdict. A (encryption) and B (device checks before connecting) answer nothing the scene shows. T1: the chapter's own "Why it matters" example is "a malware infection on a guest laptop stays in the guest segment instead of reaching the payroll servers", and the card's example is guest Wi-Fi blocked from finance: kept here with the same decision. T2 near i2-4-2b3c7b1d.3 (segmentation limits how far a worm spreads). Fix: drop the question and replace the 80f0f7b9 short reason (below). |
| i3-1-80f0f7b9.6 | PASS | | All four options share the form "Group by X, since Y". The key's "trust" and "sensitivity" are the taught basis (chapter How it works, step 1), not stem words; B (patching) is a security reason too, so a tell only narrows to two. A restates the colleague's plan, a real choice. T2: i3-3-a3ea2955.0 defines data segmentation by sensitivity; this asks the basis for VLAN groups, a different decision. |

## Short reasons (short31.json)
Every id named was checked to exist and to ask what its label says (i3-1-59565207.1 is in the batch A draft
`wA/src/bank/3-1.json`: a central console that sets and audits rules everywhere).

| card | verdict | fix |
|---|---|---|
| i3-1-db898bcf | True | none |
| i3-1-c06713e4 | True (.1 no longer named; .4 added) | none |
| i3-1-ef2db9e6 | True today; false after ef2db9e6.5 is dropped | "Its decisions are asked by i3-1-c06713e4.2 (a cabled isolated network is not air-gapped), i2-5-14e52b8f.2 (checking media at the crossing point) and its own i3-1-ef2db9e6.0 (definition), i3-1-ef2db9e6.2 (one-way transfer), i3-1-ef2db9e6.3 (manual fixes) and i3-1-ef2db9e6.4 (which system suits a gap); the insider limit is plain once a scene shows a person carrying data out, so a question on it would give its key away, and any other question repeats the crossing-point or manual-transfer decision." |
| i3-1-80f0f7b9 | True today; false after 80f0f7b9.5 is dropped | "Its decisions are asked by i2-5-a7bcfccc.5 (shared switches fail on one wrong setting), i2-5-a7bcfccc.2 (VLANs need filtering between them), i2-5-683f8625.2 (a broader earlier rule shadowing a deny), i2-4-2b3c7b1d.3 (segmentation limits how far a worm spreads) and i3-1-db898bcf.2 (the cheapest option per zone); its own ask the definition (i3-1-80f0f7b9.0), tag hopping (i3-1-80f0f7b9.2), audit scope (i3-1-80f0f7b9.3) and grouping systems by trust (i3-1-80f0f7b9.6), and a second level 1 definition would restate i3-1-80f0f7b9.2." |
| i3-1-d26e9140 | True | none |
| i3-1-dc07a854 | True | none |
| i3-1-e8980629 | True (seven own ids exist) | none |
| i3-1-d1864274 | True (.2 no longer named) | none |
| i3-1-d111e6ae | True | none |
| i3-1-e1913e3f | True | none |
| i3-1-199c531a | True (labels still hold after the 199c531a.3 and .4 fixes) | none |

The five dropped ids (c06713e4.1, ef2db9e6.1, 80f0f7b9.1, 80f0f7b9.4, d1864274.2) are absent from the bank and named
in no short reason. After the two further drops, rebuild and confirm C22 accepts the shorter level 1 mixes of
ef2db9e6 and 80f0f7b9.

## Rubric gaps (not counted)
- **The general key beside concrete decoys.** db898bcf.2's key "A mix, since each zone carries a different risk" is
  the one principle-shaped reply; D, the other "A mix", is concrete. The T7 SHOULD line on "vague or general" options
  is written for actions, not replies with reasons; passed here.
- **Common-sense limits.** Some taught points (an air gap does not stop insiders) are plain to a non-knower once any
  scene shows them; the rubric has no line saying such a point should be left to a short reason rather than asked.
- **The new questions all put the key at D.** Stored order does not matter (the app deals positions), but a writer
  habit of appending the key last is worth a note to the writer.
