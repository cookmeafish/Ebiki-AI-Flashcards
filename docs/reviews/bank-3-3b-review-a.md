# Bank 3.3 batch 2, review A (data types, Private, Critical)

Reviewer A, fresh and independent. Bank: `dev/careers/sources/security-plus-sy0-701/bank/3-3.json` at commit be4b123de.
Scope: 45 ids (cards 82b44cee, 6e60aacd .2 to .6, 3c9301a3, d6b47324, d41dd4fe, c159a912, e51fa856, 91773ec7), plus a
T8 check of the pilot ids 6e60aacd.0 and .1. Judged by `dev/careers/briefs/bank-review-brief.md` (first check, passes 1
and 3) and `dev/careers/briefs/bank-clarity-rubric.md` (all lines, 2026-12-16 included). Facts against the cards, the
3.3 part of `knowledge/d3-knowledge.r12.md` and primary texts read this run (list below). No question file was edited.

## Summary
- **MUST fails: 12 of 45 (26.7%)**, well over the 10% target: 82b44cee.0, .1, .2, .3; 6e60aacd.4; 3c9301a3.6;
  d6b47324.5; c159a912.2, .3, .4; e51fa856.4; 91773ec7.4.
- SHOULD fails (fix before stamp, not counted): 91773ec7.2 (T1), d6b47324.2 (T8 SHOULD, third question on matching an
  IP form to its asset), 6e60aacd.6 (scene reuse of names plus passport numbers), d41dd4fe.5 (T7 SHOULD, off-scene
  auditors decoy), d41dd4fe.4 (T6 SHOULD, "sealed by agreement"), c159a912.2 (also T7 SHOULD, card-data decoy).
- Pilot ids: 6e60aacd.0 and 6e60aacd.1 PASS T8 against the new siblings (deciding facts below).
- **Fact FAIL: 0. Fact WEAK: 2**: 6e60aacd.3 GDPR why (overbroad, and the official text could not be read this run:
  eur-lex returned an empty page to four attempts, so it is unverified, not confirmed); d41dd4fe.5 (privilege review
  practice rests on the chapter only, no primary text read).
- Writer flags: 82b44cee.1 "both" IS a union tell (FAIL). 82b44cee.2 DOES overlap the classification card
  (45097d84.5, same deciding fact: FAIL T2). SOX in c159a912.1 and .4: taught by the chapter (T10 pass) and confirmed by
  the Act's long title. GDPR why on 6e60aacd.3: WEAK, soften.
- **Short reasons (bank/short.json)**: 6e60aacd, d41dd4fe, e51fa856 true. 82b44cee true today but must be rewritten
  after the drops below. 3c9301a3, d6b47324, c159a912 are true as descriptions but each admits a fact asked twice
  (".3 and .6", ".2 and .5", ".1 and .2"), which is the T8 fail; rewrite after the fixes. 91773ec7 is true as far as it
  goes (i3-4-0c39a8dc.4 restore order, i1-2-dddf60a9.4 integrity harm both checked) but misses the 1.3 overlap
  (i1-3-abc0c1a4.5, BIA against change impact analysis).

### Primary texts read this run
- 45 CFR 160.103 (govinfo): "Protected health information means individually identifiable health information".
- Public Law 107-204 (SOX), long title (govinfo): "To protect investors by improving the accuracy and reliability of
  corporate disclosures made pursuant to the securities laws". Section 404 text was not reached (page truncated).
- 18 U.S.C. 1839(3)(A): "the owner thereof has taken reasonable measures to keep such information secret"; (3)(B):
  "derives independent economic value ... from not being generally known"; (6)(B): improper means "does not include
  reverse engineering, independent derivation, or any other lawful means of acquisition".
- 17 U.S.C. 102(a): protection "in original works of authorship fixed in any tangible medium of expression"; 102(b): "In
  no case does copyright protection ... extend to any idea, procedure, process, system, method of operation".
- 35 U.S.C. 122(b)(1)(A): "each application for a patent shall be published" (after 18 months); 35 U.S.C. 154(a)(1):
  "the right to exclude others from making, using, offering for sale, or selling the invention"; (a)(2) term "ending 20
  years from the date" of filing.
- 15 U.S.C. 1114(1)(a): use "likely to cause confusion, or to cause mistake, or to deceive".
- Federal Rule of Civil Procedure 37(e) (govinfo, 28 U.S.C. appendix): "information that should have been preserved in
  the anticipation or conduct of litigation".
- PCI SSC About Us (pcisecuritystandards.org): "a global forum for the ongoing development ... of security standards",
  founded by the card brands; "We do not monitor the implementation of standards"; compliance is "at the discretion of
  organizations that manage compliance programs".
- Not read (blocked): GDPR on eur-lex (empty response), hhs.gov breach page (403), ecfr.gov (redirect wall).

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 | fix with exact wording.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| 82b44cee.0 | PASS | FAIL T7 (MUST): no decoy is a neighboring course term (three `item: null`: history, retention, location); the obvious neighbor, classification ("How carefully must we handle it?", chapter comparison table), is missing, and "kind" in the key is the plain synonym of "type", so the ask is answerable from English alone. | T10 PASS: chapter table "Answers the question: What kind of data is this?" | Key: "Which laws and standards cover this data?" {82b44cee}. Decoys: "How carefully must this data be handled?" {i3-3-45097d84}, why "That is what a classification label answers: how sensitive the data is and how to handle it."; "Which state is this data in right now?" {i3-3-ce081e9d}, why "At rest, in transit or in use is the data state, not its type."; "Who may read or change this data?" {i3-3-00111565}, why "Who may reach data is set by permission restrictions, not by its type." |
| 82b44cee.1 | PASS | FAIL T5 (MUST), odd-one-out/union: the key "both" is the union of two decoys whose whys each admit they are right, and the colleague's "one data type only" claim marks the key as its opposite. Flag upheld. | T10 PASS: card "one record can belong to several types"; chapter lists test data as a trade secret. | Drop the colleague sentence. New stem: "A data steward at a drug maker inventories a trial dataset of patients' health results. The company keeps the dataset secret because the approval of its new medicine rests on it." Ask: "Which TWO data types does the dataset belong to? (Select TWO)". Options: "Regulated data" {6e60aacd} ok, why "Patients' health results are health data that health privacy law governs."; "Trade secret" {3c9301a3} ok, why "Test data kept secret because its value depends on that is a trade secret."; "Legal information" {d41dd4fe}, why "Legal information is about legal matters such as contracts and lawyer communications; trial results are not."; "Financial information" {c159a912}, why "Financial information is data about money; trial results are not." Do not offer intellectual property (a trade secret is a form of IP: two would fit, T9). |
| 82b44cee.2 | PASS | FAIL T2 (MUST): same deciding fact as i3-3-45097d84.5 (sort type words from label words). Also a shape tell: the key's three words are the most repeated across options (regulated 2, financial 3, IP 2), so convergence picks it. Flag upheld. | T10 PASS (chapter comparison table). | Drop on this card (the classification card keeps the sort question). If instead the other reviewer drops 45097d84.5, balance the options so every word appears twice: key "Regulated, financial, intellectual property"; "Legal, trade secret, confidential"; "Financial, legal, critical"; "Regulated, trade secret, public". |
| 82b44cee.3 | PASS | FAIL T2 (MUST) with i3-3-45097d84.4 (type first, then label, then controls: same deciding fact), and T8 (MUST) with .0 (the stem "which laws apply" restages .0's key "which rules apply", decoys again the sibling properties). | T10 PASS. | Drop. Card 82b44cee then holds .0 and the rewritten .1; short reason: "Type against label and type before label are asked on the classification card (i3-3-45097d84.4, .5); each type's facts are asked on its own card." |
| 6e60aacd.0 (pilot) | PASS | PASS T8: its deciding fact (an industry standard, not only a law, makes data regulated) is asked by no sibling; .2's key mentions "industry rules" but decides against sibling types, .3 maps health data to its law. | PCI SSC page: a standards body, compliance run by payment brands and acquirers, so "an industry standard rather than a law" holds. T10 PASS (chapter "industry contract standard rather than a law"). | none |
| 6e60aacd.1 (pilot) | PASS | PASS T8: identifies PII as regulated from an inventory; .2 is the bare definition, .6 asks the costs a regulated breach adds. | T10 PASS (card: PII examples). | none (but see .6 on the repeated passport detail) |
| 6e60aacd.2 | PASS | PASS | T10 PASS (card definition). | none |
| 6e60aacd.3 | WEAK: the GDPR why says all "Personal data of people in the EU falls under the GDPR" as an absolute; scope depends on the handler (EU establishment, or offering to or monitoring people in the EU). Official text not readable this run, so unverified. | PASS | HIPAA why confirmed by 45 CFR 160.103 (PHI = individually identifiable health information). T10 PASS (chapter regimes list). | GDPR decoy why: "Personal data of people in the EU is governed by privacy laws such as the GDPR." SOX decoy why: keep (Act's long title read). |
| 6e60aacd.4 | PASS | FAIL T7 (MUST): two decoys ("breach reports are no longer needed", "the auditor now carries breach liability") do not answer the chief executive's claim at all and are absurd to a lay reader; the key is the only modest option among overclaims. | T10 PASS (card "compliance requirements set minimum controls"). | Ask unchanged. Options, one form: key "The rules set a minimum; the data can still be at risk" {6e60aacd}; "The rules set the full control set; meeting them makes the data secure" {6e60aacd}, why "Compliance sets minimum controls, not every control the data needs."; "The rules cover breach reporting only; protecting the data is a separate duty" {None}, why "Privacy rules also require controls such as access limits and encryption, not only reporting."; "The rules bind the auditor; the chain must prove security itself" {None}, why "The rules bind the organization that holds the data; the auditor checks against them." |
| 6e60aacd.5 | PASS | PASS (generic procedure row applied to a new scene, T1 ruling). | T10 PASS (chapter "How to handle it" step 1). | none |
| 6e60aacd.6 | PASS (hedged "can require") | PASS MUST. SHOULD: names plus passport numbers repeat .1's deciding line and the travel agency passport scenes of i3-3-2670b1ac.3 and i1-4-a5317701.2. | GDPR Art. 34/83 not read; claim hedged and taught by the chapter ("fines, lawsuits and mandatory breach notifications"). T10 PASS. | Stem: "... the other exposed customers' names and dates of birth together with their health insurance numbers." Key why for notices: "Rules on regulated data can require telling the people affected." |
| 3c9301a3.0 | PASS | PASS | T10 PASS (card definition). 18 U.S.C. 1839(3)(B) agrees. | none |
| 3c9301a3.1 | PASS | PASS | 1839(3)(B) "not generally known". T10 PASS (card). | none |
| 3c9301a3.2 | PASS | PASS | 1839(6)(B) "independent derivation" is not improper means. T10 PASS (chapter "Why it matters"). | none |
| 3c9301a3.3 | PASS | PASS | 1839(3)(A) "reasonable measures". T10 PASS (chapter steps). | none |
| 3c9301a3.4 | PASS | PASS | 35 U.S.C. 122(b)(1)(A) publication. T10 PASS (chapter "Patents are published"). | none |
| 3c9301a3.5 | PASS | PASS | T10 PASS (chapter common confusion "A combination of public pieces"). | none |
| 3c9301a3.6 | PASS | FAIL T8 (MUST): key and nearest decoy differ only in need-to-know share against open share, the same deciding fact as .3 (reasonable secrecy steps); short.json itself says "secrecy steps by .3 and .6". | 1839(3). T10 PASS. | Make value-from-secrecy decide, same steps on every option: key "A list built over years of calls, kept on a need-to-know share" {3c9301a3}; "A list copied from a public trade directory, kept on a need-to-know share" {None}, why "Anyone can get the same list, so it has no value from being secret."; "A list bought from a broker who sells it to anyone, kept on a need-to-know share" {None}, why "A list anyone can buy is not secret, however it is stored."; "A list printed in the supplier's yearly report, kept on a need-to-know share" {None}, why "Information the supplier has published is no longer secret." |
| d6b47324.0 | PASS | PASS | T10 PASS. | none |
| d6b47324.1 | PASS | PASS | 15 U.S.C. 1114(1)(a) likelihood of confusion. T10 PASS. | none |
| d6b47324.2 | PASS | PASS MUST. FAIL T8 (SHOULD) once .5 goes: .1, .2, .3 are three questions on the same trade-off (which IP form protects what). | 17 U.S.C. 102(b). T10 PASS (chapter "not the idea"). | Drop if the card can stand at 4 (.0, .1, .3, .4), short reason "matching each IP form to what it protects is asked by .1 and .3; trade secrets have their own card"; else keep and accept the SHOULD. |
| d6b47324.3 | PASS | PASS | 35 U.S.C. 154(a)(1), (a)(2). T10 PASS. | none |
| d6b47324.4 | PASS | PASS | Decoy why "copyright covers a written work without waiting for its release": 102(a) fixation, true. T10 PASS (card "Protected by law ... and by security controls"). | none |
| d6b47324.5 | PASS | FAIL T8 (MUST): line 4's fault (copyright on a method) is .2's deciding fact (copyright protects expression, not method); short.json admits "copyright by .2 and .5". Any other mismatch line repeats .1 or .3. | 102(b). T10 PASS. | Drop. |
| d41dd4fe.0 | PASS | PASS | T10 PASS. | none |
| d41dd4fe.1 | PASS | PASS | FRCP 37(e). T10 PASS (chapter legal hold). | none |
| d41dd4fe.2 | PASS | PASS | FRCP 37(e) "anticipation or conduct of litigation". T10 PASS (chapter "while litigation is expected"). | none |
| d41dd4fe.3 | PASS | PASS (different confusion from .1: edits count as altering). | T10 PASS (chapter "deleting or altering"). | none |
| d41dd4fe.4 | PASS | PASS MUST. T6 (SHOULD): "sealed by agreement" mainly rules line 2 out. | T10 PASS (chapter "many court filings are public"). | Line 2: "settlement_signed.pdf  settlement terms agreed between the parties". |
| d41dd4fe.5 | WEAK: "held back and reviewed before release" is practice the chapter implies (privilege) but no primary text was read. | PASS MUST. T7 (SHOULD): "Sent to the auditors, since they concern the dispute's costs" answers a scene the stem never shows. | T10 PASS on privilege (chapter "often privileged (attorney-client communications)"). | Replace that decoy: "Released after the lawyers' names are masked" {i3-3-5cffdf3b}, why "Masking names does not remove privilege; the advice itself is what is protected." |
| c159a912.0 | PASS | PASS | T10 PASS. | none |
| c159a912.1 | PASS | PASS | SOX long title "accuracy and reliability of corporate disclosures" supports integrity. T10 PASS (chapter "which stress the integrity of financial records"). | none |
| c159a912.2 | PASS | FAIL T8 (MUST): same deciding fact as .1 (integrity leads for financial records; same explain sentence); short.json admits it. Also T7 (SHOULD): the card-number decoy is off scene for a results ledger. | T10 PASS. | Drop (card 5); short reason: "integrity of financial records is asked by .1". |
| c159a912.3 | PASS | FAIL T8 (MUST): .0's key already lists payroll as financial information, so this restages the definition; T7 (MUST): the two "only" decoys are false to a lay reader beside the plain key. | T10 PASS (card "Includes internal company finances"). | Drop; .5 already asks internal finances (the forecast line). |
| c159a912.4 | PASS | FAIL T7 (MUST): three decoys (card standard, health law, data location) are off scene for a firm's published results, so only the key answers; the key also restates the stem ("shares trade on a stock exchange", "published quarterly results"). | SOX long title. T10 PASS (chapter). | Stem: "A new finance chief at a logistics firm listed on a US stock exchange asks which rules shape the controls over its published quarterly results. The firm also takes card payments from customers and serves customers in the EU." Ask unchanged. Options: "The Sarbanes-Oxley Act (SOX)" {c159a912} ok; "The card industry's data security standard (PCI DSS)" {6e60aacd}, why "PCI DSS governs the card payments, not how results are reported."; "The EU's GDPR" {6e60aacd}, why "The GDPR governs customers' personal data, not company results."; "The firm's own classification policy" {i3-3-45097d84}, why "The firm's labels set handling inside it; reporting duties come from law." |
| c159a912.5 | PASS | PASS (identification needs applying "data about money" to items the definition does not list; see Rubric gaps). | T10 PASS. | none |
| e51fa856.0 | PASS | PASS | T10 PASS (card definition). | none |
| e51fa856.1 | PASS | PASS | T10 PASS (card "often covers personal information"). | none |
| e51fa856.2 | PASS | PASS (closest i3-3-f1bfd4b1.3; different label, different trait). | T10 PASS (card "needs extra rights or permissions to view"). | none |
| e51fa856.3 | PASS | PASS | T10 PASS (card "not for public release"). | none |
| e51fa856.4 | PASS | FAIL T8 (MUST): line 2's fault (private may be posted outside) is .3's deciding fact (not for public release). | T10 PASS. | Drop (card 4: .0 to .3); short reason unchanged in substance: "NDA, meaning per organization, need to know and the confidentiality goal are asked on the restricted and sensitive cards." |
| 91773ec7.0 | PASS | PASS | T10 PASS. | none |
| 91773ec7.1 | PASS | PASS (a goal question, different confusion from .0's label definitions). | T10 PASS (card "Focus on availability and integrity"). | none |
| 91773ec7.2 | PASS | PASS MUST. FAIL T1 (SHOULD): keeps the chapter's critical Scenario (data that must be up and correct or work stops, Confidential the closest wrong) with only names changed. | T10 PASS. | Stem: "A warehouse operations lead at a parts distributor reviews the bin location table, which tells pickers where every item sits. Last month a six hour outage of the table halted every shipment." Restricted decoy why: drop "pickers across the warehouse rely on this table" and use "Restricted fits data kept to named people, with severe harm if leaked; the table's risk is an outage." |
| 91773ec7.3 | PASS | PASS (see Rubric gaps: mirror of i3-3-0f30e211.1). | T10 PASS (card "drives backups, redundancy and recovery priority"). | none |
| 91773ec7.4 | PASS (BIA claim not checked in a primary text; question fails on p3) | FAIL T2 (MUST): i1-3-abc0c1a4.5 decides BIA against change impact analysis (a continuity manager measuring how long a function can be down), the same deciding fact the other way round, with the same decoy; t2 note missed it. Also near i3-4-0c39a8dc.4. | T10 PASS (card "links to business impact analysis"). | Drop (card 5); short reason add: "the business impact link is asked by the 1.3 bank (i1-3-abc0c1a4.5) and the 3.4 bank (i3-4-0c39a8dc.4)". |
| 91773ec7.5 | PASS | PASS | T10 PASS (card "recovery priority"). | none |

## Rubric gaps (not counted)
- Mirror pairs across sibling label cards: 91773ec7.3 (critical: backups, encryption decoy) against i3-3-0f30e211.1
  (confidential: encryption, backups decoy). Read literally, "the other way round" in T2 fails one; read as each label's
  own trait, both pass. I passed it; oversight should rule.
- Artifact identification after a definition with overlapping sibling decoys (c159a912.5 against .0; 6e60aacd.1
  against .2): the T8 "definition restaged" ruling could fail these. I passed them because the lines require applying
  the definition to items it does not list. A ruling would make reviewers agree.
- Convergence shape in "which list names only X" questions (82b44cee.2): the key holding the most-repeated words is an
  option-shape tell the rubric does not name. Suggest a T5 line: balance word counts across list options.
