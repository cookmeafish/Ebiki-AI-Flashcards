# Bank 3.3 batch 2, round 3 review (fresh reviewer)

Fresh, independent reviewer; did not write or fix these questions. HEAD 1b7111334, `dev/careers/sources/security-plus-sy0-701/bank/3-3.json` (unchanged against HEAD in the working tree), 9 ids from `r3-ids.json`. Step 1 was a blind solve of `blind-r3.json` before anything else was opened (`/tmp/claude-1000/s/787807346055/scratchpad/b33/solve-r3-a.json`). Then read: `bank-3-3b-review-r2.md`, `bank-review-brief.md` (first check, passes 1 and 3), `bank-clarity-rubric.md` in full, the 3.3 cards in `public/careers/security-plus-sy0-701.json`, section 3.3 of `knowledge/d3-knowledge.r12.md`, all of `bank/3-3.json`, `bank/t2/3-3.json`, `bank/short.json` at HEAD, and `1-*.json`, `2-*.json`, `3-4.json` (T2 greps). No question file was edited.

Heads-up: while this review ran, another session had uncommitted edits in this worktree (`short.json`, the rubric, build and check code). Short reasons are judged at HEAD; the three working-tree rewrites are noted at the end.

## Summary
- **Blind solve: 9 of 9 match the key, all confident.** Several keys were reachable from plain reading (below).
- **MUST fails: 4 of 9** (44%, over the 10% target):
  - i3-3-6e60aacd.4 T7
  - i3-3-6e60aacd.6 T7
  - i3-3-c159a912.4 T5
  - i3-3-261a4576.2 T7
- SHOULD (fix before the stamp, not counted):
  - i3-3-261a4576.2 T4: the keys carry the overview id, not the sovereignty and geolocation card ids.
  - i3-3-f1bfd4b1.2 p1 WEAK: the key's "any data".
- **Fact FAIL: 0.** WEAK: i3-3-d41dd4fe.5 T10. The course teaches that lawyer advice is privileged, but not that privileged material is held back; FRCP 26(b)(5)(A) confirms the key. GDPR text could not be read this run (see below).
- **Short reasons (17 at HEAD with "its decisions are asked by"):**
  - 9 TRUE.
  - 7 WEAK.
  - **1 FALSE: i3-3-91773ec7.** i1-3-abc0c1a4.5 keys change-management "Impact analysis"; business impact analysis is only its decoy.

## Primary texts read this run
- Sarbanes-Oxley Act, Pub. L. 107-204 (govinfo PLAW-107publ204):
  - Long title: "To protect investors by improving the accuracy and reliability of corporate disclosures made pursuant to the securities laws, and for other purposes."
  - Sec. 1(a): "This Act may be cited as the 'Sarbanes-Oxley Act of 2002'."
- Federal Rules of Civil Procedure, Rule 26 (LII copy of the rule text):
  - 26(b)(1): "Parties may obtain discovery regarding any nonprivileged matter that is relevant to any party's claim or defense ..."
  - 26(b)(5)(A) "Information Withheld": "When a party withholds information otherwise discoverable by claiming that the information is privileged ..., the party must: (i) expressly make the claim; and (ii) describe the nature of the documents, communications, or tangible things not produced or disclosed ..."
- NOT read (refused): the GDPR. Two eur-lex URLs returned empty pages, and the fetch tool's quotes from memory were discarded. The GDPR whys in i3-3-6e60aacd.6 and i3-3-c159a912.4 are hedged ("can bring fines", "can require telling") or generic, and are judged against the card and chapter only.

## Verdicts

| id | blind | p1 | p3 | p4 + T10 | fix (exact wording) |
|---|---|---|---|---|---|
| i3-3-82b44cee.0 | C = key | PASS | PASS (round 2 ask fix taken; decoys are neighbor cards with ids; T8: .2 asks who sets a type, a different fact) | T10 PASS: chapter table "What it drives: Which laws and standards apply"; card "The type drives which laws and protections apply" | none |
| i3-3-6e60aacd.4 | A = key | PASS | **FAIL T7 (MUST)**: "The chain's patient data is no longer regulated data" is an absurd claim. No misconception says an audit changes what the law covers, so any reader drops it, leaving the key against B. (The key itself is the plain meaning of passing a compliance check, which the rubric allows.) T1 PASS: a common confusion on a new scene. | T10 PASS: card "compliance requirements set minimum controls"; chapter "Compliance sets a minimum; it does not guarantee security" | Replace option C: "The chain's controls go beyond what the rules require" {i3-3-6e60aacd}, why "An audit checks the required minimum; a pass does not show controls beyond it." |
| i3-3-6e60aacd.6 | B,D = key | PASS | **FAIL T7 (MUST)**: the ask asks what the SECOND breach adds; "Loss of value from plans rivals can now read" is, by its own why, a cost of the FIRST breach, so the stem rules it out for any reader. Part of round 2's fix, but the fix kept the ask that kills it. A ("Restoring") is shared by both breaches and is weak too, but holds as SHOULD. | T10 PASS: chapter Why it matters "penalties, notification and audits add to the incident cost". GDPR not read (hedged whys). | Replace E: "Loss of legal protection for the exposed data" {i3-3-3c9301a3}, why "Trade secret protection can be lost on disclosure, which fits the planning notes; customer details are regulated personal data, whose added costs are fines and notices." |
| i3-3-d41dd4fe.5 | B = key | PASS (FRCP 26(b)(5)(A) quoted above supports withholding) | PASS (round 2 odd-one-out fixed: "Deleted" breaks the release pattern; T8: .1 to .3 ask the hold, .4 public filings) | T10 WEAK: card "Often privileged and confidential" and chapter "Legal information is often privileged (attorney-client communications)" teach the deciding fact; holding back is the plain meaning of privileged | none required |
| i3-3-c159a912.4 | A = key | PASS (SOX long title above) | **FAIL T5 (MUST)**, differs in form. Spelled out, each decoy's name states its scope ("Payment Card Industry Data Security", "General Data Protection", "Health Insurance"), and the stem pairs each with card payments, EU customers and medical records. "Sarbanes-Oxley" alone says nothing, so a reader with no security picks it by elimination. Round 2's fix (acronyms) was not taken. | T10 PASS: card "public company reporting falls under laws like SOX" | Options as acronyms, all taught on the regulated and financial cards: K "SOX"; "PCI DSS"; "GDPR"; "HIPAA". Whys unchanged. |
| i3-3-45097d84.6 | A = key | PASS | PASS (all four are "verb it, since/to ..." actions; C, the security team, is the knowing reader's trap; the review-over-time fact differs from d363f9b9.5's no-harm fact) | T10 PASS: chapter "Labels are reviewed, since sensitivity changes over time"; card "the data owner assigns it" | none |
| i3-3-f1bfd4b1.2 | A = key | WEAK: "fits any data harmful if leaked" overstates. Confidential and restricted also cover harmful data, and the card says "exact meaning set by each organization". | PASS MUST (round 2 odd-one-out fixed; B is the office manager's own logic carried through, a real misconception; T8: .4's artifact tests a public item wrongly labelled, a different fact) | T10 PASS: card "such as PII, PHI and intellectual property"; "Broad label" | Optional key: "The label fits data harmful if leaked, not only personal data, so it stays" |
| i3-3-261a4576.2 | A,C = key | PASS | **FAIL T7 (MUST)**: two of three decoys are ruled out by plain reading. A copy abroad leaves the content ("Data type") and whether people can read it ("Human-readable form") unchanged for any reader. No knowing reader weighs them. **T4 (SHOULD)**: the keys "Data sovereignty" and "Geolocation" are the fronts of i3-3-d95f8fa0 and i3-3-20391df6 but carry i3-3-261a4576. | T10 PASS: card "sovereignty is legal, geolocation is physical location" | Replace "Human-readable form" with "Data state" {i3-3-ce081e9d}, why "The data is at rest on a server before and after the move; only the copy on its way is in transit." Set the key ids to i3-3-d95f8fa0 and i3-3-20391df6 if C16 allows them at level 2. |
| i3-3-2670b1ac.1 | D = key | PASS (round 2 ask fix taken; matches card wording "read directly") | PASS (four concrete objects; T8: .0 definition, .2 barcode scanner, .3 unpack archives) | T10 PASS: card "text documents, spreadsheets" | none |

## Short-reason audit (HEAD, every reason with "its decisions are asked by")

| card | verdict | notes |
|---|---|---|
| i3-4-09c1e446 | TRUE | cd363a96.2 keys a hot site for a minutes target; 33c884d9.5 keys line 3, the warm site at mid cost |
| i3-4-f4565630 | WEAK | 381665e2.4, cd363a96.4 and 8f93d34f.4 TRUE. i3-4-95d90355.5 is FTP upload of nightly BACKUPS, encrypted before they leave: transit protection for backups, not replication. |
| i3-4-627a7b0d | TRUE | 0dbb5d2d.2 generator for a multi-day outage; 0dbb5d2d.1 UPS bridges generator start |
| i3-3-82b44cee | TRUE | 45097d84.0 (type as decoy for label), 45097d84.4 (type, label, controls), six type definitions |
| i3-3-d6b47324 | TRUE | i2-1-7441fae3.3/.6 espionage and IP theft; 3c9301a3.0, 3c9301a3.4 trade secret against patent |
| i3-3-c159a912 | WEAK | 6e60aacd.0 TRUE (card standard); i2-1-fe8ab197.3 TRUE (card data stolen for money). i3-3-82b44cee.1 asks one record of two types, but its types are regulated and trade secret, not financial. |
| i3-3-2670b1ac | TRUE | i1-4-e6e8fe7f.7 Base64 read by any decoder |
| i3-3-45097d84 | WEAK | 82b44cee.2 and 2d14d5c2.3 TRUE, but it closes "its decisions are asked by the 3.3 bank" (bank name only, against the 2026-12-16 rule) and uses ".0" shorthand |
| i3-3-0f30e211 | WEAK | f1bfd4b1.5 TRUE (confidential decoy, job-role access). "i3-3-91773ec7" is a card, not a question id; it closes on "the 3.3 bank". Name 91773ec7.2 and 91773ec7.3 (both have a confidential decoy). |
| i3-3-d363f9b9 | TRUE | i1-2-dddf60a9.4 integrity harm from altered records, named by id |
| i3-3-2d14d5c2 | TRUE | each named question has restricted as a decoy: 0f30e211.0, e51fa856.0, e51fa856.1 (merger papers), 91773ec7.2, 91773ec7.3, f1bfd4b1.5 |
| i3-3-e51fa856 | WEAK | named decisions TRUE (2d14d5c2.0/.2/.3 NDA and schemes, f1bfd4b1.1 confidentiality, f1bfd4b1.3 need to know), but ".2 and .3" shorthand and closes on "the 3.3 bank" |
| i3-3-91773ec7 | **FALSE** | i3-4-0c39a8dc.4 TRUE (restore order by the BIA), i1-2-dddf60a9.4 TRUE (integrity). **i1-3-abc0c1a4.5 is wrong**: it keys change-management "Impact analysis" (a firmware update), and "Business impact analysis" is only its decoy. Fix: drop it; 0c39a8dc.4 alone carries the BIA link. |
| i3-3-261a4576 | WEAK | ce081e9d.0, ce081e9d.7, d95f8fa0.2, 20391df6.0, i1-4-e6e8fe7f.3 TRUE. i3-3-08b20131.2 asks which state memory copying hits (in use), not "the gap a transit-only protection leaves". |
| i3-3-d95f8fa0 | TRUE | i3-4-381665e2.3 (recovery site abroad, sovereignty) and i3-3-e4630a19.3 (encryption leaves the location duty); the closing "3.4 bank and the rest of the 3.3 bank" phrase is redundant |
| i3-3-20391df6 | TRUE | i2-4-fb7f69a2.2, .8 impossible travel; i2-4-fb7f69a2.1, 413e22f2.1 VPNs; 413e22f2.0, .8 location-based access; d95f8fa0.5 storage region |
| i3-3-f3a5ad5d | WEAK | i1-4-415b3a42.3 and i1-4-79e80afb.3 TRUE (disk or database encryption leaves moving data), but "and by each method card" names no ids |

Uncommitted working-tree rewrites (another session, not at HEAD), read for information:
- **82b44cee**: drops 45097d84.0/.4. Every named id is a type definition: TRUE.
- **261a4576**: moves 08b20131.2 to "(the in-use gap)": TRUE now.
- **f3a5ad5d**: names one question per method card (413e22f2.0, e4630a19.3, a017f61f.7, 5cffdf3b.1, 4e539371.1, 441adeab.1, a3ea2955.0, 00111565.0). Each is that card's own question: TRUE as "asked by each method card".

## Rubric gaps (not counted)
- A select-N whose keys are the plain meanings of the terms tested (261a4576.2: "another country" with sovereignty and geolocation) passes the "plain meaning" exemption. It still leaves the decoys alone to carry the difficulty; the rubric does not say how many live decoys a select-two needs.
- Short reasons with ids that end in "its decisions are asked by the 3.3 bank": the rubric says a bank name alone no longer counts, but not whether a bank-name tail beside named ids is a fail.
