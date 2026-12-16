# Bank 3.3b review, round 5 (independent reviewer, no edits to the bank)

Scope: i3-3-6e60aacd.4 (fresh) and i3-3-c159a912.4, at HEAD 4736d7b0a. Judged by
`dev/careers/briefs/bank-review-brief.md` (first check, passes 1 and 3) and `bank-clarity-rubric.md` (T1 to T10).

## Blind solve (before reading anything else)
File: `/tmp/claude-1000/s/787807346055/scratchpad/b33/solve-r5-a.json`.
- 6e60aacd.4: B, confident (matches key). Picked partly by logic from the stem, see T7 below.
- c159a912.4: A, confident (matches key).

## Totals
- MUST fails: 1 (6e60aacd.4, T7). SHOULD fails: 0. Pass 1 fails: 0.
- PASS both passes: i3-3-c159a912.4.

## Primary sources read this run
- PCI SSC, PCI DSS page (pcisecuritystandards.org/standards/pci-dss/): "PCI DSS provides a baseline of technical and
  operational requirements designed to protect payment account data."
- Sarbanes-Oxley Act, Public Law 107-204 (govinfo, PLAW-107publ204), Sec. 302(a): "The Commission shall, by rule,
  require, for each company filing periodic reports under section 13(a) or 15(d) ..." that the principal executive
  and principal financial officers "certify in each annual or quarterly report filed or submitted under either such
  section of such Act that--" (reviewed, no material misstatement, fairly presents financial condition and results).
- HIPAA rule, 45 CFR 160.103 (govinfo, CFR 2023 title 45 vol 2), definition of protected health information,
  paragraph (2): "Protected health information excludes individually identifiable health information: ... (iii) In
  employment records held by a covered entity in its role as employer".

## Rows
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i3-3-6e60aacd.4 | PASS | FAIL T7 (MUST) | C and D are ruled out by the stem's own words, without security knowledge. The stem says the assessment was "against the card industry standard"; a pass against a standard cannot show controls "beyond what the standard requires" (C), and an assessment against a card standard plainly is not one against "the privacy laws" (D). That leaves A ("safe from current attacks", which a lay reader also doubts) against B, the plain meaning of passing. The writer's flag on "minimum" appearing only in the key is not a T5 fail on its own (no stem word echoed; B and C share "the standard requires"), but with C and D dead the key is reachable by logic. | Make both decoys live misconceptions the stem does not decide. Stem: "An IT manager at an online florist learns that the florist passed its yearly assessment against the card industry standard for its customer records, which hold names, home addresses and card numbers. The owners say the security work is now done." Ask: "Which statement about the result is accurate?" Options: A "The florist's card data is safe from current attacks" (why as now); B key "The florist has the minimum controls the standard requires" (why as now); C "Security work past the standard's rules is no longer needed" (why: "Compliance sets a minimum; risks the required controls leave open still need work."); D "The customer records also meet the privacy laws that apply to them" (why as now: one record can fall under several sets of rules, and the card standard assessment checks only its own controls). Keep explain. Re-run a blind solve after the rewrite. |
| i3-3-c159a912.4 | PASS | PASS | Form: four options "<acronym> requirements", no odd one out (all acronyms; PCI DSS is listed whole in card-acronyms/acr). Scope: every option has a hook in the stem (card payments, EU customers, medical records, US listing), and the deciding detail (reporting quarterly results of a listed firm) maps only to SOX for a reader who knows the regimes. No negation sentence. T10: chapter d3 3.3 "public companies' financial reporting falls under laws such as the US Sarbanes-Oxley Act (SOX)" and card back "public company reporting falls under laws like SOX". T2: closest i3-3-6e60aacd.3 (HIPAA to health data) decides a different pairing; i1-4 rows do not ask SOX. Facts: SOX Sec. 302 covers each annual or quarterly report; the HIPAA decoy is even more wrong than its why says (45 CFR 160.103 excludes employer-held employment records from PHI), so no second answer. | None to the question. Record fix: the `t2` note in `bank/t2/3-3.json` still says "each law or standard by its full name" and lists full-name decoys; update it to the acronym form now in the bank. Optional p1 polish on the HIPAA why: "HIPAA protects health information held by health care organizations; it does not govern how company results are reported." |

## T1 check
6e60aacd.4 applies the chapter's common confusion ("Compliance sets a minimum; it does not guarantee security") to a
new scene: passes by the ruling. c159a912.4 uses the regimes list row (generic), not a concrete chapter scenario: passes.

## Rubric gaps (not counted)
- Sibling hand-over: i3-3-c159a912.1's ask ("laws on public company reporting, such as SOX") and i3-3-6e60aacd.3's
  decoy why ("Public company financial reporting falls under laws such as SOX") state c159a912.4's deciding pairing
  word for word. Neither is the same decision (T8, T2), but a learner who met either first gets .4 by recall of the
  wording. The rubric has no rule on one question's ask or why giving away another question's key.
