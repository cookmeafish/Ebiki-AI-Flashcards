# Giveaway rewrites, remaining 17: review of passes 1, 3 and 4 (2026-11-29)

Reviewer: an agent that neither wrote nor earlier reviewed these 17 questions. Inputs:
[the re-judge](2026-11-27-giveaway-rejudge-remaining.md), [the writer's fixes and doubts](2026-11-27-giveaway-fixes-remaining.md),
`git show fdd1a58` (old vs new for every id), [the calibration](2026-11-26-giveaway-calibration.md), the brief
`dev/careers/briefs/bank-review-brief.md` and [1.3 pass 4](bank-1-3-pass4.md) for the pass 4 method. Banks:
`dev/careers/sources/security-plus-sy0-701/bank/1-2.json`, `1-3.json`, `1-4.json`. No bank file or stamp was edited.

## Integrity
- Hash `questionHash(shapeExamQuestion(q).q)` for all 17 at start and end: identical (nothing changed while reviewing).
- The rewrite was interrupted once: every one of the 17 is whole (stem, ask, artifact, 4 options with why lines,
  detail, explain all present and match each other). The preview build (`--preview --allow-short`) reports no
  findings on these ids except C10 warnings on wrong-option lures. C16 passes on i1-4-6b4f11cb.0 (database encryption
  is taught in the same lesson as volume encryption).
- Clauses that earlier fact checks added (grep of every id in `bank-<obj>-*.md` and the 2026-11-26/27 giveaway
  records): all still present. CIA leg per control (dddf60a9.3); risk assessment as the neighboring key (ffabbe55.7);
  two requests differing in signals (b7e50561.8); account and device together (b241c9e1.5); time rules logged
  (7daeebda.7); key "usually depends on good backups" with explain "always required" (f9c862ac.1); docs revised before
  close (49f9d06c.7); explain "Data in transit needs transport encryption" (415b3a42.3); fixed data drives and AES
  (959d0133.3); full nodes, not every participant, hold the copy (6739a71b.0, see the pass 4 FAIL, which keeps it);
  walk signatures to a trusted root (4b849629.1); fresh, unpredictable CBC IV (87d6f423.8).
- The two 6b4f11cb questions agree: .0 "a logical unit on one disk or across several", .4 "a logical unit that a
  single partition can form". The old .0 option B (one section of one disk = not volume encryption) would have
  contradicted .4; the database-encryption decoy removes that.

## Sources read this session
- NIST SP 800-38A (PDF, text extracted): 5.3 (IV need not be secret; CBC IV must be unpredictable), 6.2 CBC equations
  `C1 = CIPHK(P1 xor IV)`, `P1 = CIPH-1K(C1) xor IV`, glossary (forward and inverse cipher functions), Appendix C.
- Microsoft Learn, BitLocker FAQ: "Any number of internal, fixed data drives can be protected with BitLocker";
  auto-unlock of a fixed data drive needs the OS drive protected ("If a computer is being used that doesn't have a
  BitLocker-protected operating system drive, then the fixed drive can't be automatically unlocked"), so a data
  drive can be protected without the OS drive; AES 128 or 256; the system partition itself cannot be encrypted.
- Microsoft Learn, Basic and Dynamic Disks: a volume is a formatted partition, "one-to-one correlation of
  volume-to-partition" on basic disks; spanned and striped volumes span disks on dynamic disks.
- bitcoin.org Running a full node: "A full node is a program that fully validates transactions and blocks"; pruned
  mode cuts storage "from over 750GB to around 7GB".
- RFC 6960 2.2: "All definitive response messages SHALL be digitally signed"; "good" status.
- CSRC glossary: certification path (SP 800-152, SP 800-57 Pt 2: chain of certificates each signed by the previous,
  starting at a trust anchor); HSM (SP 800-57 Pt 2: physical device that safeguards keys); risk (CNSSI 4009 / OMB
  A-130: function of adverse impact and likelihood); risk assessment (CNSSI 4009).
- Resting on the card, d1.md and the earlier pass 4 sources (NIST SP 800-207, SP 800-128), not re-read this
  session: b241c9e1.5, b7e50561.8, 7daeebda.7, f9c862ac.1, 49f9d06c.7, dddf60a9.3, 415b3a42.3, f0f88c9f.8. None of
  their changed text adds a new factual claim beyond those earlier checks except as noted in the rows.

## Verified facts the writer took from memory
- **87d6f423.8**: with the same key and IV in CBC, `C1 = CIPHK(P1 xor IV)` and CIPHK has an inverse (SP 800-38A
  6.2), so different first ciphertext blocks mean different first plaintext blocks. The artifact's ciphertexts begin
  `9e11b0` and `51d7a8`, so option D's why ("Their ciphertexts differ from the first block, so their data differ") is
  true. The key (records starting with the same data give the same first ciphertext) follows from the same equation.
- **959d0133.3**: BitLocker protects fixed data drives on their own (BitLocker FAQ, quoted above). True.

## Totals
- p1: 17 PASS, 0 FAIL. p3: 15 PASS, 2 FAIL. p4: 16 PASS, 1 FAIL. CONTESTED: 0.

## Per question

| id | p1 | p3 | p4 | notes / problem | exact fix |
|---|---|---|---|---|---|
| i1-2-dddf60a9.3 | PASS | PASS | PASS | Writer doubt (narrows to two): INHERENT. All four options are about the web servers now; "a load-balanced pair" keeping the site up is the plain meaning of availability, the term tested. | none |
| i1-2-ffabbe55.7 | PASS | PASS | PASS | "risk" echo gone. Rating by likelihood and harm matches the CSRC risk definition (impact and likelihood). | none |
| i1-2-ffabbe55.8 | PASS | FAIL | PASS | Coordinator flag upheld: the rating column holds one Red, one Yellow, two Green, so a reader who knows no security picks the Red row. Marking the Yellow row too changes nothing. The colour rule is the card's point, but here it is the only thing tested. | Replace the artifact and whys so the knower must measure each gap against its target (d1.md step 3: compare current against target; the lowest score is not the biggest gap). Stem: "A risk manager at a grain cooperative receives the gap analysis summary below (maturity scores from 1, lowest, to 5)." Artifact lines: `G-01  Laptop encryption     current 2   target 3`, `G-02  Phishing drills       current 2   target 5`, `G-03  Visitor log review    current 1   target 1`, `G-04  Offsite backups       current 4   target 4`; mark [0,1,2,3]. Options unchanged (G-01..G-04, key G-02). Whys: A "Laptop encryption is one level short of its target; a real gap, but smaller than G-02's." B "Phishing drills sit three levels below their target, the biggest gap, so they come first." C "Visitor log review has the lowest score but already meets its target of 1: no gap." D "Offsite backups meet their target: no gap." Detail: "current 2   target 5". Explain: "A gap is the distance between the current state and the target, not the lowest score. G-02 is three levels short; G-03 scores lowest but meets its target." |
| i1-2-b7e50561.8 | PASS | PASS | PASS | Writer doubt: WEAK. Laptop and password fall by reading (same in both records); network vs hour still needs knowing that a hosting-provider range is a risk signal and 13:40 is not. Mark covers both lines of 5518 (evidence, not one answer line). | none |
| i1-2-b241c9e1.5 | PASS | PASS | PASS | Writer doubt: WEAK, close to INHERENT. "Both from inside the office network" rules out the network options; account vs app version still needs mapping a stolen password to an account check. Any fair scene for "evaluate both" names both failures. | none |
| i1-2-7daeebda.7 | PASS | PASS | PASS | Log question: WEAK. Revoked and reader-failed fall by reading the 07:10 and 23:52 lines; "a copy was used" needs knowing that a copy carries the same rights and would not be refused only at night. The key is the card's point (badge systems check times and log tries). One defensible answer. | none |
| i1-3-f9c862ac.1 | PASS | PASS | PASS | Hedges now uniform ("mostly", "can usually", "usually"). C and D are opposites about backups (a mild pair), but A and B stay tempting. Option A why "Every change needs a backout plan" matches the card ("always required"). | none |
| i1-3-49f9d06c.7 | PASS | FAIL | PASS | Log question: STRONG. Every decoy is refuted by its own line (scope matches the work log, outage inside the window, backout rehearsed), so a reader with no security picks the one claim not refuted. Nothing tests knowing that documentation must be revised before close. | Make each decoy a TRUE fact of the record that is not a problem, so ruling it out needs change management knowledge. Artifact lines: `CHG-6120 core router replacement, closed 2026-03-14`, `Approved scope: replace core router R1 with model R7`, `Work log: R7 tested in the lab 2026-03-09, installed in R1's place, then checked live`, `Outage: 01:00 to 01:18 (approved window 01:00 to 01:30)`, `Backout: reinstall R1, rehearsed 2026-03-10, not used`, `Network map: version 14, last edited 2025-09-02`, `Router admin runbook: last edited 2025-11-20`; mark [2,3,4,5,6]. Options: A "Its backout plan was never carried out" (why: "A backout runs only when a change fails; the tests passed, so leaving it unused was right."), B "Its outage took the network down for 18 minutes" (why: "Downtime inside the approved window is planned, so it is not a problem by itself."), C* "Its documentation was left out of date" (why unchanged), D "Its new router was checked on the live network" (why: "It was tested in the lab first; checking again in production after the change is a normal last step."). Detail and explain unchanged. Sources: d1.md 1.3 Test results step 6 and Maintenance window step 2 (testing in production), Downtime (planned outage). |
| i1-4-415b3a42.3 | PASS | PASS | PASS | Parallel set. Key "only while it is on the disk" is the plain meaning of disk encryption (INHERENT); B is the closest lure and its why names what it misses. | none |
| i1-4-959d0133.3 | PASS | PASS | PASS | Fact verified (BitLocker FAQ). The key still echoes the stem's need ("data partition ... by itself"), but A (whole disks only) and C (Windows partition only) are common real beliefs and the manager no longer leans either way: WEAK. D why: AES is right; "no key pair is needed" holds for encryption (smart-card protectors are optional). | none |
| i1-4-6b4f11cb.0 | PASS | PASS | PASS | Key true (basic volume = one partition; spanned volumes cross disks). The key is now the only storage-scoped option, but "volume" as a storage unit is the term's plain meaning (INHERENT), and the disk-scoped decoy could not stay without contradicting .4. | none |
| i1-4-6b4f11cb.4 | PASS | PASS | PASS | Agrees with .0. Key echoes "one partition" from the stem, but B to D are real misreadings of "volume" and D: is only said to be encrypted, so the reader must know what a volume can be: WEAK. Microsoft disk docs confirm every why. | none |
| i1-4-f0f88c9f.8 | PASS | PASS | PASS | Mark now covers lines 1 to 3 (evidence). "Key pair" for asymmetric is the plain meaning of the term tested. | none |
| i1-4-9c84aaa9.8 | PASS | PASS | PASS | Ask names HSM; lines 1, 2 and 4 are all hardware, so the knower must know HSM = shared appliance (CSRC: physical device that safeguards keys). Mark covers lines 2 and 3. Whys name TPM, KMS, enclave correctly. | none |
| i1-4-6739a71b.0 | PASS | PASS | FAIL | The new ask says the record is "kept in full by each full node". bitcoin.org: a full node "fully validates transactions and blocks" and may run pruned at about 7 GB, so not every full node keeps the record in full: a contradicted absolute. Card and d1.md support the key, so p1 passes. Pass 3: "record ... of transactions" leading to "ledger" is the plain meaning of the term (INHERENT). | Ask: "Which of the following is the record of every transaction in a cryptocurrency such as Bitcoin, downloaded and checked by every full node?" (keeps the pass 4 point that full nodes, not every participant, take the copy; pruned nodes also download and check every block). No other change. |
| i1-4-4b849629.1 | PASS | PASS | PASS | "chain" and "trusted root" echoes gone; the trust-store decoy now shares "trust", which tempts a non-knower. Key matches the CSRC certification path definition; D matches RFC 6960 2.2 (signed responses). | none |
| i1-4-87d6f423.8 | PASS | PASS | PASS | Fact verified (SP 800-38A 6.2). Mark covers the two records and the cipher line. A non-knower can fear any of the four risks; D falls only by knowing CBC is deterministic for a fixed key and IV. | none |

## Result lines
- p1 PASS: i1-2-dddf60a9.3 i1-2-ffabbe55.7 i1-2-ffabbe55.8 i1-2-b7e50561.8 i1-2-b241c9e1.5 i1-2-7daeebda.7 i1-3-f9c862ac.1 i1-3-49f9d06c.7 i1-4-415b3a42.3 i1-4-959d0133.3 i1-4-6b4f11cb.0 i1-4-6b4f11cb.4 i1-4-f0f88c9f.8 i1-4-9c84aaa9.8 i1-4-6739a71b.0 i1-4-4b849629.1 i1-4-87d6f423.8
- p3 PASS: i1-2-dddf60a9.3 i1-2-ffabbe55.7 i1-2-b7e50561.8 i1-2-b241c9e1.5 i1-2-7daeebda.7 i1-3-f9c862ac.1 i1-4-415b3a42.3 i1-4-959d0133.3 i1-4-6b4f11cb.0 i1-4-6b4f11cb.4 i1-4-f0f88c9f.8 i1-4-9c84aaa9.8 i1-4-6739a71b.0 i1-4-4b849629.1 i1-4-87d6f423.8
- p3 FAIL: i1-2-ffabbe55.8, i1-3-49f9d06c.7 (fixes in the table).
- p4 PASS: all except i1-4-6739a71b.0 (fix in the table).

Still weak, honestly: the WEAK passes (b7e50561.8, b241c9e1.5, 7daeebda.7, 959d0133.3, 6b4f11cb.4) narrow to two for
a test-wise reader; each still needs one piece of knowledge to settle. Pass 4 for the ids listed as resting on earlier
sources was not re-read against a primary source this session.
