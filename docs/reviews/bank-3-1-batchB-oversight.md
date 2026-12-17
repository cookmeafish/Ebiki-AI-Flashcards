# Bank 3.1 batch B: oversight check (last gate before the stamps)

Reviewer: oversight; wrote none of these questions and did none of rounds 1 to 3. Scope: all 54 questions of batch B
(11 cards: i3-1-db898bcf, c06713e4, ef2db9e6, 80f0f7b9, d26e9140, dc07a854, e8980629, d1864274, d111e6ae, e1913e3f,
199c531a) in `b31/wB/src/bank/3-1.json` (scratch copy), their t2 notes, `b31/wB/short31.json`, and the two blind
solves. Judged by `bank-review-brief.md` (FIRST CHECK), `bank-clarity-rubric.md` (both tiers),
`bank-writer-brief-3-1.md`, `decisions-for-3-1.md` and the 2026-11-26 giveaway calibration line (rewrite when a
non-knower lands on the key alone; leave it when a tell only narrows to two or the key is the plain meaning of the
term). Nothing was edited but this file. The bank build was not re-run after the round 3 fixes (the scratch
`build.log` predates them); run it after the fixes below.

Related: [round 1](bank-3-1-batchB-review.md), [round 2](bank-3-1-batchB-r2-review.md),
[round 3](bank-3-1-batchB-r3-review.md).

## Verdict summary
- **MUST fails (pass 3): 10 of 54 (19%, above the ~10% target).** Four are T2 against the 2.5 bank, which shipped
  after the 3.1 lookup list was made, so no earlier round could see them: i3-1-c06713e4.1, i3-1-ef2db9e6.1,
  i3-1-80f0f7b9.1, i3-1-d1864274.2 (this one also fails T7). The other six: i3-1-db898bcf.2 (T7), i3-1-d26e9140.2
  (T5), i3-1-d111e6ae.4 (T7), i3-1-e8980629.4 (T7), i3-1-e1913e3f.4 (T7), i3-1-199c531a.3 (T7).
- **Pass 1 fails: 2.** i3-1-ef2db9e6.2 (explain calls a network with a data diode "still physically isolated") and
  i3-1-c06713e4.2 (explain states the isolation without saying from what).
- **SHOULD (fix before the stamp, not counted): 6.** i3-1-80f0f7b9.3, i3-1-e1913e3f.2, i3-1-e8980629.1,
  i3-1-199c531a.4 (T7); i3-1-dc07a854.1, i3-1-e8980629.5 (T4).
- **PASS with no fix: 36.**
- **The round 3 fixes, checked first:** db898bcf.1 option C PASS (odd-one-out gone: two options open "SDN is a way
  to"); d26e9140.4 ask PASS (neutral, option A is now a real trap); ef2db9e6.3 D's why PASS (accurate: any link ends
  an air gap, SP 800-82r3 E.1.2); 80f0f7b9.1 option D PASS as an option, but the whole question fails T2 (below);
  d111e6ae.2 key PASS (see the convergence note in Rubric gaps).
- **Solver flags:** dc07a854.4, ef2db9e6.3 PASS (dc07a854.4 has comparable qualifiers on two decoys, "Most" and
  "Nearly all"; ef2db9e6.3 has no hedges at all); d111e6ae.4 FAIL (option D is absurd, not merely absolute);
  db898bcf.2 FAIL; d26e9140.2 FAIL (the form, more than the length).

## Sources read this session
- Course: cards i3-1-* in `public/careers/security-plus-sy0-701.json`; chapter `knowledge/d3.md` 3.1 (scratch copy
  `b31/ch31.md`), sections Physical isolation, Logical segmentation, SDN, the comparison, IoT, ICS/SCADA, RTOS,
  Embedded, Specialized systems compared, Patch availability vs inability, and every **Scenario:** paragraph.
- **NIST SP 800-82 Rev. 3** (`b31/wB/srcs/82.txt`): E.1.2 "Unidirectional gateways, also referred to as data diodes,
  are designed to only allow data transmission in a single direction ... A common use case is ... allow network
  traffic to leave the operational network but not enter"; 5.x "Rules for both inbound and outbound communication
  should be defined so that only authorized communication passes between adjacent levels" and "Implement a DMZ ...
  Any communications between the enterprise level and the operations management level are required to go through
  services within the DMZ"; "Using separate authentication mechanisms and credentials for users of the OT network
  and the corporate network"; table "Human safety is paramount, followed by protection of the process"; "Many OT
  system monitoring capabilities leverage passive monitoring"; "Many OT systems utilize real-time OSs (RTOS), where
  real-time refers to timeliness requirements".
- **NIST SP 800-40 Rev. 4** (`b31/wB/srcs/40.txt`) 3.5.5: "All exceptions to maintenance plans should be reviewed
  regularly to determine if the maintenance plan can be implemented now"; fixes "will never be released because the
  software is at end-of-life".
- **NIST IR 8259** (`b31/wB/srcs/8259.txt`): the file carries the withdrawal note "NIST IR 8259 is superseded and
  replaced in its entirety by NIST IR 8259r1" (2026-04-20). IR 8259r1 itself was not read this session; no key in
  this batch rests on 8259 alone (the IoT keys rest on the card and chapter).
- RFC 7426, the OpenFlow 1.3.0 table-miss rule and the NIST glossary were not re-read; round 3 quotes them and nothing
  in the round 3 fixes changes a claim that rests on them.
- **Not verified against a primary source:** VLAN hopping (80f0f7b9.2, key rests on the chapter, as round 3 said).
- Earlier banks grepped for T2: `bank/1-*.json`, `2-1` to `2-4`, `3-3`, `3-4` in the worktree, and the shipped
  `bank/2-5.json` in the main folder (read only; it is not in this worktree's branch).

## FAIL table
Columns: id | type, tier | exact fix.

| id | type, tier | exact fix |
|---|---|---|
| i3-1-c06713e4.1 | T2 (MUST). Same deciding fact as shipped i2-5-a7bcfccc.5: a shared switch where one wrong setting could join two networks, outbound data still needed ("Production reports must still reach the office" / "must still send results to the regulator"), key separate switches. | Drop the question. Short reasons: see below (c06713e4, 80f0f7b9, db898bcf). |
| i3-1-ef2db9e6.1 | T2 (MUST). Same scene and key as shipped i2-5-14e52b8f.2: a network with no connection, updates carried in on USB, key "Checking every piece of media on a scanning station first". | Drop the question. Short reasons: see below (ef2db9e6, c06713e4). |
| i3-1-80f0f7b9.1 | T2 (MUST). Same deciding fact as shipped i2-5-a7bcfccc.2: devices put in separate VLANs can still reach each other, key "Block all but the needed flows between VLANs". | Drop the question. Short reason: see below (80f0f7b9). |
| i3-1-d1864274.2 | T2 (MUST): test an update on a lab copy before production is the deciding fact of shipped i2-5-c983ca0e.1 ("Install it on a test copy of a database server"); a learner needs no RTOS knowledge. Also T7 (MUST): the ask "before installing it on the ward's ventilators" rules out A (install on half the ward) and C (automatic updates), which both install on the ward's ventilators. | Drop the question. Short reason: see below (d1864274). |
| i3-1-db898bcf.2 | T7 (MUST). D "A mix, since SDN then makes every zone equally strong" defeats itself (a mix chosen so every zone ends up equal) and is an absolute; with the "A mix" pair it leaves a non-knower on A, as solver 1 noted. | D text: "A mix, since SDN suits the most critical zones best". D why: "The most critical zones need the strongest option, separate hardware, where a rule mistake cannot expose them; SDN's strength depends on the policy it pushes." Item unchanged (i3-1-d26e9140). t2 decoy note: "a learner who takes the newest, most central option for the strongest picks this". |
| i3-1-d26e9140.2 | T5 (MUST). The key alone is a two-claim compound joined by a semicolon, and it is A's exact opposite (same vs different from SD-WAN), so a non-knower narrows to the pair and takes the one that says two names are two things. D "removes the need for any switch" is an absolute beside an unhedged key. | B (key): "It programs the switches inside a site or data center". B why: "SDN moves forwarding decisions to a controller that programs the switches of a site or data center; SD-WAN is a separate idea for the links between sites." D: "It moves packet forwarding from the switches to the controller". D why: "The switches still forward packets in the data plane; only the decisions move to the controller." A, C and the explain unchanged. |
| i3-1-d111e6ae.4 | T7 (MUST). D "They are swapped out each time a newer model appears" is absurd to any reader (nobody replaces a smart meter or traffic light at each new model). | D: "They usually cannot be segmented from other systems", item i3-1-d111e6ae. D why: "Segmenting them so they reach only what they need is one of the main protections for embedded devices." t2 decoy note: "a learner who thinks limited devices cannot be placed on their own segment picks this". (This also breaks the pattern where every decoy is a hopeful claim.) |
| i3-1-e8980629.4 | T7 (MUST). B and C put safety last for an industrial control system, which any reader rejects; A omits safety. A non-knower lands on D. | B: "Safety first, then confidentiality, availability last"; B why: "Safety leads, but availability comes next in OT, and confidentiality usually comes last." C: "Integrity first, then safety, confidentiality last"; C why: "Integrity matters, but safety comes first in OT, then availability." A and D unchanged. |
| i3-1-e1913e3f.4 | T7 (MUST). The stem says support ended, and B, C and D each presume a coming patch (a window, certifying "the next patch", memory "so that patches can install"); a non-knower rules all three out and lands on A. | C: "Placing the historian on its own monitored segment", item i2-5-a7bcfccc; C why: "A segment and monitoring lower the risk while the flaws stay open; they bring no fixes for this version." D: "Blocking the flawed service's port at the plant firewall", item null; D why: "Blocking a port lowers exposure to this flaw, but the version gets no fixes, so the next flaw stays open too." A and B unchanged. t2 decoy notes: C "a learner who takes a compensating control for the root fix picks this"; D "a learner who treats closing one exposure as fixing an unsupported product picks this". |
| i3-1-199c531a.3 | T7 (MUST). "An auditor asks how the hospital knows the arrangement is still needed today" can be answered only by D; A, B and C are protective steps (the rubric's "ask only the key can answer" case). | Stem: "Two years ago a hospital moved a lab instrument it could not patch onto an isolated segment, as a short-term measure until the maker certified an update. An auditor finds that the maker certified the update fourteen months ago, yet the instrument still runs unpatched on the segment." B: "Monitoring the instrument's traffic on its segment", item i2-5-62e91e64; B why: "Monitoring lowers the risk while the gap stays open; it does not prompt anyone to check whether the update is now certified." C: "Recording the move in the change log when it was made", item null; C why: "A change record shows what was done, but with no review date nobody returns to check whether the exception should end." A, D and the explain unchanged; detail: "the maker certified the update fourteen months ago, yet the instrument still runs unpatched". |
| i3-1-ef2db9e6.2 | Pass 1. The explain's last sentence "With such a link in place the network is still physically isolated, but no longer air-gapped" contradicts the chapter's definition of physical isolation ("so traffic simply has no path between them"); a diode is a one-way path, and no source read calls such a network physically isolated. | Explain last sentence: "With such a link in place the network is no longer air-gapped, though nothing can reach it from the business network." |
| i3-1-c06713e4.2 | Pass 1 (minor). The explain says a network "cabled to another isolated network is physically isolated" as a general rule; it holds only toward the networks it shares nothing with (here the office). | Explain second sentence: "A network on its own hardware that is cabled to another isolated network is still physically isolated from the office, but it is not air-gapped." |
| i3-1-80f0f7b9.3 | T7 (SHOULD). The stem defines scope as "every system that can reach the payment servers"; only the key touches reach, so a non-knower lands on it. | D: "Requiring a second sign-in before staff open the payment app", item i1-2-f3ff4328; D why: "Extra sign-in limits who uses the app, but the office computers can still reach the servers over the network, so they stay in scope." |
| i3-1-e1913e3f.2 | T7 (SHOULD). B (reference customers) and D (sizing guide) are off the stem's need (how long fixes ship); only A and C touch it. | B: "Each vendor's release notes from last year"; B why: "Past release notes show how fixes came before, not how long the vendor will keep shipping them." D: "Each vendor's hardware warranty terms"; D why: "A warranty covers repair or replacement of failed hardware, not security fixes for the software." Both items null. |
| i3-1-e8980629.1 | T7 (SHOULD). The key alone carries a place ("at a field site") that matches the stem's "at each compressor station"; the other three are bare part names. | A: "A remote terminal unit" (why unchanged). |
| i3-1-199c531a.4 | T7 (SHOULD). The key alone states its effect on the ask's goal ("so each can be patched in turn"). | C: "A standby controller that can take over the machine" (why unchanged). |
| i3-1-dc07a854.1 | T4 (SHOULD). A "Encrypting the video the cameras send" is a plain paraphrase of the transport encryption card, item null; other questions of this batch set that id. | A item: i1-4-bc32a6d5. |
| i3-1-e8980629.5 | T4 (SHOULD). A "Multifactor sign-in for the office accounts" paraphrases the MFA card, item null (level 2, so C16 does not apply). | A item: i4-6-c8d6072b. |

## PASS (no fix): 36
i3-1-db898bcf.0, i3-1-db898bcf.1, i3-1-c06713e4.0, i3-1-c06713e4.3, i3-1-ef2db9e6.0, i3-1-ef2db9e6.3,
i3-1-ef2db9e6.4, i3-1-80f0f7b9.0, i3-1-80f0f7b9.2 (WEAK: no primary source on VLAN hopping), i3-1-80f0f7b9.4,
i3-1-d26e9140.0, i3-1-d26e9140.1, i3-1-d26e9140.3, i3-1-d26e9140.4, i3-1-dc07a854.0, i3-1-dc07a854.2,
i3-1-dc07a854.3, i3-1-dc07a854.4, i3-1-e8980629.0, i3-1-e8980629.2, i3-1-e8980629.3, i3-1-e8980629.6,
i3-1-d1864274.0, i3-1-d1864274.1, i3-1-d1864274.3, i3-1-d1864274.5, i3-1-d1864274.4, i3-1-d111e6ae.0,
i3-1-d111e6ae.1, i3-1-d111e6ae.2, i3-1-e1913e3f.0, i3-1-e1913e3f.1, i3-1-e1913e3f.5, i3-1-199c531a.0,
i3-1-199c531a.1, i3-1-199c531a.2.

Notes on passes: T1 holds throughout; the closest are c06713e4.1 (dropped anyway), d1864274.4 (the chapter's robotic
arm "time guarantee" common confusion read from a new mixed spec sheet) and e8980629.2 (the chapter's inline IPS
confusion in a new scene); each is a common confusion or decision-table row applied to a new scene, which the T1
ruling passes. e8980629.2 sits near shipped i2-5-3f5b5320.4 (detect-only first), but there the decision is tuning
before blocking; here it is that OT keeps blocking out of the control path for safety and availability: passes T2.
Keys and whys checked against the sources above: e8980629.3 (adjacent levels, DMZ), .4 (safety first), .5 (separate
OT credentials), .2 (passive monitoring), 199c531a.3 (exceptions reviewed), ef2db9e6.2 and .3 (one direction; any
link ends an air gap), d1864274 (timeliness, resource limits).

## Short reasons (short31.json)
| card | verdict | fix |
|---|---|---|
| i3-1-db898bcf | True today; after c06713e4.1 is dropped it names a missing id. | Replace "i3-1-c06713e4.1 (physical isolation against a switch error)" with "i3-1-c06713e4.0 (physical isolation)". |
| i3-1-c06713e4 | True today; after the drops it names ef2db9e6.1 and its own .1. | "Its decisions are asked by its own i3-1-c06713e4.0, i3-1-c06713e4.2 and i3-1-c06713e4.3 (definition, the line with the air gap, cost), by i2-5-a7bcfccc.5 (separate switches when one wrong setting on a shared switch could join two networks), i3-1-ef2db9e6.0 (the air gap definition, with an isolated network that keeps an internet link as its trap), i2-5-14e52b8f.2 (media still cross an unconnected network) and i3-1-db898bcf.2 (choosing it per zone); a further question would repeat one of these." |
| i3-1-ef2db9e6 | True today; after the drop it names ef2db9e6.1. | "Its decisions are asked by i3-1-c06713e4.2 (a cabled isolated network is not air-gapped), i2-5-14e52b8f.2 (checking media at the crossing point) and its own i3-1-ef2db9e6.0 (definition), i3-1-ef2db9e6.2 (one-way transfer), i3-1-ef2db9e6.3 (manual fixes) and i3-1-ef2db9e6.4 (which system suits a gap); a further question repeats the crossing-point or manual-transfer decision." |
| i3-1-80f0f7b9 | True today; after the drops it names c06713e4.1 and its own .1. | "Its decisions are asked by i2-5-a7bcfccc.5 (shared switches fail on one wrong setting), i2-5-a7bcfccc.2 (VLANs need filtering between them) and i3-1-db898bcf.2 (the cheapest option per zone); its own ask the definition (i3-1-80f0f7b9.0), tag hopping (i3-1-80f0f7b9.2), audit scope (i3-1-80f0f7b9.3) and rule order (i3-1-80f0f7b9.4), and a second level 1 definition would restate i3-1-80f0f7b9.2." |
| i3-1-d26e9140 | True (ids exist and ask what is named; i3-1-59565207.1 keys the central console). | none |
| i3-1-dc07a854 | True (i2-2-d05d1d80.8 and i2-4-51bdc35c.3 checked). | none |
| i3-1-e8980629 | True (i2-2-52b7c44c.9 checked). | none |
| i3-1-d1864274 | True today; after the drop it names d1864274.2. | "Five own decisions: definition (i3-1-d1864274.0), predictable rather than fast (i3-1-d1864274.1), minimal built-in security (i3-1-d1864274.3), the spec line that shows timing (i3-1-d1864274.4) and verified command senders (i3-1-d1864274.5); testing an update on a lab copy before it reaches devices in use is asked by i2-5-c983ca0e.1, and isolation and outside monitoring of a device that cannot host an agent by i2-2-52b7c44c.9 and i2-3-e7fa81f3.3, so no further distinct decision exists." |
| i3-1-d111e6ae | True (i2-2-0ea4ef17.2, i2-3-ad6a05c1.3, i2-3-e7fa81f3.3, i2-3-8784cc77.0 checked). | none |
| i3-1-e1913e3f | True; "i2-3-0a880ba1.0 (a flaw known before its fix)" is the zero-day definition, a loose but not false label. | none |
| i3-1-199c531a | True (i2-2-52b7c44c.4, i1-1-e28fd41b.9 checked). | none |

After the drops, rebuild and confirm C22 accepts the shorter level 1 mixes of ef2db9e6, 80f0f7b9 and d1864274 under
these reasons.

## Rubric gaps (not counted)
- **The lookup list missed 2.5.** `decisions-for-3-1.md` was made before 2.5 shipped, so three review rounds could
  not see four T2 repeats. Regenerate the lookup list with every shipped bank before a batch's oversight, and have the
  writer grep the shipped banks of the main folder, not only the worktree's.
- **The card's own name in the key or artifact.** C25 says "the tested card's own name never counts as an echo", while
  the review brief's FIRST CHECK names "the key says 'OS' ... and the ask's term does too" as a tell. Cases here,
  passed as inherent: 80f0f7b9.0 ("segments" for logical segmentation), e8980629.0 ("Controllers" for industrial
  control systems), d1864274.4 (the artifact label "Timing:" on the key line beside "real-time" in the ask). Optional
  polish: "Separate groups carved out of the same shared switches"; drop the four "Label:" prefixes in d1864274.4's
  artifact.
- **Hopeful decoys around a downside key.** In "Which statement about X is accurate" items whose card teaches X's
  weaknesses (dc07a854.4, ef2db9e6.3, d1864274.3), every decoy is a hopeful claim and the key the only downside. The
  rubric's hedge rule passes them; a test-wise reader may still lean on the pattern. A named line (at least one decoy
  a false downside) would settle it; d111e6ae.4's fix above does this.
- **Convergence.** d111e6ae.2's key is the union of A and B ("embedded and IoT" from "IoT and not embedded" and
  "embedded and not IoT"). Inherent to an "it can be both" decision; passed.
- **Artifact patterns and plain arithmetic.** e8980629.3: the key rule is the only allow rule that names no DMZ host;
  e1913e3f.5: date arithmetic alone picks line 2. Both test the taught decision by reading; passed.
