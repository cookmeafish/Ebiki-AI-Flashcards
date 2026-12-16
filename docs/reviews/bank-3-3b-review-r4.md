# Bank 3.3 batch 2, round 4 review (fresh reviewer)

Fresh, independent reviewer; did not write or fix these questions. HEAD a3c2fcb7b, `dev/careers/sources/security-plus-sy0-701/bank/3-3.json`, the 4 ids in `r4-ids.json`. Step 1 was a blind solve of `blind-r4.json` before anything else was opened (`/tmp/claude-1000/s/787807346055/scratchpad/b33/solve-r4-a.json`). Then read: `bank-3-3b-review-r3.md`, `bank-review-brief.md` (first check, passes 1 and 3), `bank-clarity-rubric.md` in full, the 3.3 cards named by these questions in `public/careers/security-plus-sy0-701.json`, section 3.3 of `knowledge/d3-knowledge.r12.md`, every question on cards 6e60aacd, c159a912, 261a4576, d95f8fa0 and 20391df6 in `bank/3-3.json`, their notes in `bank/t2/3-3.json`, and greps of `1-*.json`, `2-*.json`, `3-4.json`. The C14 check (`src/features/legends/exam/examChecks.js`) and the course acronym list were read for the c159a912.4 fix. No question file was edited.

## Summary
- **Blind solve: 4 of 4 match the key, all confident.**
- **MUST fails: 2 of 4.**
  - i3-3-6e60aacd.4 T7: decoy D is an absurd claim (an audit result cancels a legal duty).
  - i3-3-c159a912.4 T5: odd-one-out form. The key alone is a spelled name; the decoys are acronyms.
- **SHOULD (fix before the stamp, not counted):**
  - i3-3-6e60aacd.6 T7: A ("Restoring the affected systems") is a cost of both breaches, so the ask leaves no knowing reader weighing it. Round 3 already graded it SHOULD.
- **Passes:** i3-3-6e60aacd.6 and i3-3-261a4576.2 (round 3 fixes taken; the T4 ids are now set).
- **Fact FAIL: 0.** Every legal fact checked below against text read this run.

## Primary texts read this run
- **45 CFR 164.404** (eCFR renderer, current):
  - (a)(1): "A covered entity shall, following the discovery of a breach of unsecured protected health information, notify each individual whose unsecured protected health information has been ... accessed, acquired, used, or disclosed as a result of such breach."
  - (b): "without unreasonable delay and in no case later than 60 calendar days after discovery of a breach."
  - Only exception named in (b): § 164.412. That section was not read; no audit-based exception appears in (a) to (c).
- **Sarbanes-Oxley Act, Pub. L. 107-204** (govinfo PLAW-107publ204):
  - Long title: "To protect investors by improving the accuracy and reliability of corporate disclosures made pursuant to the securities laws".
  - Sec. 302(a): the Commission shall "require, for each company filing periodic reports under section 13(a) or 15(d) of the Securities Exchange Act of 1934 ..., that the principal executive officer ... and the principal financial officer ... certify in each annual or quarterly report filed ... that ... (1) the signing officer has reviewed the report".
- **GDPR (Regulation (EU) 2016/679)**, read from the gdpr-info.eu reproduction of the text (eur-lex returned empty pages again; this copy is not the official journal):
  - Art. 4(1): "'personal data' means any information relating to an identified or identifiable natural person ... in particular by reference to an identifier such as a name, an identification number ...".
  - Art. 34(1): "When the personal data breach is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall communicate the personal data breach to the data subject without undue delay."
  - Art. 83(1): "Each supervisory authority shall ensure that the imposition of administrative fines pursuant to this Article ... shall in each individual case be effective, proportionate and dissuasive."
- NOT read: 45 CFR 160.103 (the PHI definition and its employment-records exclusion), US state breach laws, PCI DSS. The c159a912.4 PHI why makes no coverage claim, so none was needed.

## Verdicts

| id | blind | p1 | p3 | p4 + T10 | fix (exact wording) |
|---|---|---|---|---|---|
| i3-3-6e60aacd.4 | A = key | PASS | **FAIL T7 (MUST)**. D, "The chain has no more breach notice duties for the year", is an absurd claim: no reader thinks a passed audit cancels a legal duty, so anyone drops it. Round 3 failed "no longer regulated data" for the same reason (an audit changing what the law requires) and did not flag D. The new C (round 3's fix) holds: "beyond what the rules require" is a real overreading of a pass. B is the chapter's common confusion on a new scene (T1 PASS). T5 PASS: "required" and "controls" are not stem words, and all four start "The chain ...". T8 PASS: no other 6e60aacd question asks what compliance proves. T2 PASS: no hit in 1-*, 2-*, 3-4. | p4 PASS: D's why ("Breach notification duties stay in force whatever an audit found") agrees with 164.404(a)(1) and (b) quoted above. T10 PASS: card "compliance requirements set minimum controls"; chapter "Compliance sets a minimum; it does not guarantee security". | Replace D: "The chain's patient data is labelled at the highest sensitivity" {i3-3-45097d84}, why "Each organization sets its own labels; a privacy audit checks the required controls, not the label." (card 45097d84: "each organization defines its own scheme and the controls for each label"; chapter: regulated is a type, not a label, "though regulated data usually gets a high label") |
| i3-3-6e60aacd.6 | B,D = key | PASS | PASS MUST. Round 3's E fix taken. E is wrong for a knowing reader: trade secret loss belongs to the planning notes, and a customer list (named on card 3c9301a3) is not "added" by the second breach either. C is a knowing-reader trap: policy numbers are not cardholder data. **T7 (SHOULD)**: A is shared by both breaches, so the ask rules it out on its own (round 3: SHOULD, kept). T8 PASS against .1 (which line is regulated). | p4 PASS: names, birth dates and policy numbers are personal data under GDPR Art. 4(1) ("a name, an identification number"); fines under Art. 83; telling the people affected under Art. 34(1). The whys are hedged ("can bring", "can require"), which fits Art. 34's high-risk condition. T10 PASS: card "Mishandling it can bring fines and legal penalties"; chapter "mishandling brings fines, lawsuits and mandatory breach notifications" and Why it matters "penalties, notification and audits add to the incident cost". | Optional (SHOULD): replace A with "Relabelling the exposed data as public" {i3-3-45097d84}, why "A leak changes who holds the data, not the label the organization gives it." |
| i3-3-261a4576.2 | A,C = key | PASS | PASS MUST. Round 3 fix taken: "Data state" {ce081e9d} replaces "Human-readable form", and a knowing reader weighs it (the copy is in transit during the move). Classification and type are real neighbor terms with ids. The keys are the plain meanings of the terms tested ("NOT a fail"). T4 fixed: keys now carry d95f8fa0 and 20391df6. T8 PASS: .3 asks what to check first when picking a region (the laws); the d95f8fa0 and 20391df6 questions ask single-term decisions, none "what a move abroad changes". | No legal fact beyond the card. T10 PASS: card 261a4576 "sovereignty is legal, geolocation is physical location; both affect cloud region choices". | none. Note: the t2 note still says the first key was reworded to "Whose laws govern the data"; update the note to the current option text. |
| i3-3-c159a912.4 | A = key | PASS (SOX long title and Sec. 302(a) quoted above: officers certify each quarterly report) | **FAIL T5 (MUST), odd-one-out form.** The key alone is a spelled name ("Sarbanes-Oxley"); the three decoys are acronyms ("PCI DSS", "GDPR", "PHI"). A reader picks the odd one without knowing why. A second break in kind: "PHI" names a kind of data, while the other three name a law or standard. The scope tell of round 3 is gone: no option now states its scope in words the stem matches. | p4 PASS: the key why matches Sec. 302(a); the GDPR why matches Art. 4(1) (personal data); the PHI why makes no claim about coverage of drivers' records. T10 PASS: card c159a912 "public company reporting falls under laws like SOX"; the spelled name is taught by the chapter, "public companies' financial reporting falls under laws such as the US Sarbanes-Oxley Act (SOX)". | See "c159a912.4: one form" below. |

## c159a912.4: one form (the coordinator's question)
- Verdict: the form difference IS a T5 odd-one-out (MUST).
- A set of four in one form, each taught by a card back, none stating its own scope to a reader who does not know it:

| option | ok | item | card back line |
|---|---|---|---|
| SOX requirements | key | i3-3-c159a912 | "public company reporting falls under laws like SOX" |
| PCI DSS requirements | no | i3-3-6e60aacd | "cardholder data (PCI DSS)" (also c159a912: "card data falls under PCI DSS") |
| GDPR requirements | no | i3-3-6e60aacd | "PII (GDPR, state laws)" |
| HIPAA requirements | no | i3-3-6e60aacd | "PHI (HIPAA)"; example "under HIPAA" |

- Whys: keep the current key, PCI DSS and GDPR whys. HIPAA: "HIPAA protects patients' health information; it does not govern how company results are reported."
- Blocker: C14 refuses "SOX" and "HIPAA" in an option. Neither is on the course acronym list, and neither is a card front token. Yet both are taught:
  - each is named on a card back (above);
  - the chapter spells both out (d3-knowledge.r12.md: "US Health Insurance Portability and Accountability Act (HIPAA)"; "US Sarbanes-Oxley Act (SOX)").
- C14's level 1 STEM rule already accepts a token the card names. The option rule does not. Two ways out, the coordinator's call:
  - (a) Let C14 accept an option token that the option's own `item` card back names.
  - (b) Add SOX and HIPAA to the course acronym list, with the chapter's expansions.
- No compliant one-form set exists under C14 as it stands:
  - the only acronyms of laws on the list are GDPR and PCI DSS;
  - spelled names state their scope (round 3's fail).

## Rubric gaps (not counted)
- i3-3-c159a912.1's ask names SOX as the law on public company reporting. In a quiz that also deals c159a912.4, it gives .4's key away. The rubric's T8 covers the same decision twice, not one question's text answering a sibling.
- A select-N decoy that the ask's frame ("adds that the first does not") rules out for any reader (6e60aacd.6 A). It is read as T7 SHOULD by precedent, but the T7 MUST line "a decoy the stem itself ... rules out" could cover it. The rubric should say which.
