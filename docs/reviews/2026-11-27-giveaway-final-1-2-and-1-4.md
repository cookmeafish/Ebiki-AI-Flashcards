# Giveaway fixes 1.2 and 1.4, final review (passes 1, 3 and 4)

Date: 2026-11-27. Scope: ten questions after the round 2 fixes.
- `dev/careers/sources/security-plus-sy0-701/bank/1-2.json`: i1-2-b7e50561.7, i1-2-16c4c6d2.7, i1-2-f7da1d02.5,
  i1-2-2b388cf0.6, i1-2-1d176e79.8 (fixes from [1.2 round 2](2026-11-27-giveaway-review-1-2-round2.md)).
- `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`: i1-4-17771215.6, i1-4-0efce9eb.7, i1-4-b7ab40d7.3,
  i1-4-6739a71b.6, i1-4-0efce9eb.8 (fixes from [1.4 round 2](2026-11-27-giveaway-review-1-4-round2.md)).

Reviewer: an agent that did not write or earlier review these questions. Brief: `dev/careers/briefs/bank-review-brief.md`;
pass 4 as in [bank-1-3-pass4](bank-1-3-pass4.md). Related: [calibration](2026-11-26-giveaway-calibration.md),
[mark tells](2026-11-27-mark-tells.md).

No question and no stamp was edited; bank-stamp.mjs was not run.

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js)
  for all ten at the start and at the end: identical, every shape ok.
- Every round 2 fix was compared with the stored text: all ten are applied word for word, and no clause an earlier fact
  check added is dropped (16c4c6d2.7 hedged key, b7e50561.7 explain, 1d176e79.8 logs sentence, 17771215.6 backups in
  the stem, 0efce9eb.7 single-level explain, b7ab40d7.3 unencrypted files and backups, 0efce9eb.8 SAN wildcard option).
- Standing line (several rounds already): an INHERENT lean (the key is the plain meaning of the concept tested, or the
  tell only narrows to two) passes, and so does a WEAK one; a fail needs a second defensible answer, a fact a source
  contradicts, a dropped clause, or a STRONG tell where a non-knower lands on the key alone.

## Sources read this session
- NIST SP 800-207 (https://doi.org/10.6028/NIST.SP.800-207), extracted text, tenet 4: client identity includes "any
  associated attributes assigned by the enterprise to that account"; requesting asset state includes network location,
  time/date of request, previously observed behavior.
- NIST SP 800-53 Rev. 5, SC-26 Decoys (OSCAL catalog, usnistgov/oscal-content): decoys attract adversaries and deflect
  attacks; "supporting isolation measures"; "consultation with the Office of the General Counsel before deployment may
  be needed".
- RFC 9525 (https://www.rfc-editor.org/rfc/rfc9525.html): 2 (Common Name "MUST NOT be used to identify a service"),
  6.2 (IP-ID exactly matches an iPAddress entry), 6.3 (case-insensitive label comparison; wildcard only as the whole
  left-most label; "can only match one label"), 7.1 (wildcards vouch for single-label host names).
- NIST SP 800-57 Part 1 Rev. 5, Table 2: 112 bits = 3TDEA, RSA k = 2048.
- CSRC glossary, honeypot (CNSSI 4009-2022 from RFC 4949).
- Microsoft Learn, Always Encrypted: encryption "for specific database columns", column encryption keys.
- Course: the cards i1-2-b7e50561, i1-2-f7da1d02, i1-4-17771215, i1-4-0efce9eb, i1-4-b7ab40d7, i1-4-6739a71b
  (`public/careers/security-plus-sy0-701.json`) and `d1.md` 1.2 (Honeypot, Honeyfile, Honeytoken) and 1.4.
- Resting on the card, the chapter and earlier logs only (no primary source read this session, none contradicting
  found): honeyfile callback content, honeytoken placement, permissioned blockchains still signing transactions
  (NIST IR 8202 read in the 1.4 round 2 log).

## Totals
- Checked 10. Hashes unchanged.
- Pass 1: 10 PASS. Pass 3: 10 PASS. Pass 4: 10 PASS. CONTESTED: 0. No FAIL.
- Blind solver tells: f7da1d02.5 INHERENT, 2b388cf0.6 WEAK, 1d176e79.8 WEAK, 6739a71b.6 INHERENT. None STRONG.

## Rows

| id | p1 | p3 | p4 | lean | note | fix |
|---|---|---|---|---|---|---|
| i1-2-b7e50561.7 | PASS | PASS | PASS | INHERENT | A "which signal" question must hold the other signals equal or contrary; the contractor tie is the concept. Explain now matches the scene (both managed, five minutes apart, location pointing the other way). SP 800-207 tenet 4 backs enterprise-assigned attributes; card names "relationship to the organization". | none |
| i1-2-16c4c6d2.7 | PASS | PASS | PASS | none | Key now hedged ("has a reason"), why says "strong sign", matching d1 Honeyfile ("intruder or a curious insider") and the card's "suspicious by definition". Decoys B and D stay tempting to a non-knower; C is ruled out by the artifact, which is fair evidence reading. Mark empty. | none |
| i1-2-f7da1d02.5 | PASS | PASS | PASS | INHERENT | Personal data leading to legal review IS the concept (SC-26: General Counsel before deployment may be needed). The timing word is gone from the key. Decoy A (realism by joining the domain) and C (block what it records) tempt a non-knower; only B reads as plainly bad, so the tell narrows at most to two. Key why "should review" fits the stem's personal data; explain keeps "may need". | none |
| i1-2-2b388cf0.6 | PASS | PASS | PASS | WEAK | D is the only option that fires on opening and reaches someone else, but C also notifies, and A and B need the reader to see that a read is not an edit. "Calls back on access" echoes "when it is opened" only loosely. d1 Honeyfile step 3 names callback content; ask says "could". | none |
| i1-2-1d176e79.8 | PASS | PASS | PASS | WEAK | The stem excludes B (it was tried) and D (it is in the logs) in plain words, but C needs knowing that a deployment script is where planted credentials belong (d1 Honeytoken step 2: configuration files, code repositories), so a non-knower is left with two; and alerting is the core of a honeytoken (step 4), so the "unnoticed" lean is the concept. The logs clause round 2 added is present and keeps D from being a second answer. Minor wording only, not a fail: C's why "is where real passwords are kept" could read "is a place real passwords are often found". | none |
| i1-4-17771215.6 | PASS | PASS | PASS | none | Stem now says the backups were copied too, so C's why holds. D's why matches SP 800-57 Table 2 (RSA 2048 = 112 bits). Explain true. Key is the plain lesson of the card. | none |
| i1-4-0efce9eb.7 | PASS | PASS | PASS | none | Explain now says single-level, matching D's why and RFC 9525 6.3. A's why (bare domain not covered unless listed) matches 6.3 and the card. C (only the first site) is the one weak decoy; A and D need knowledge, so no non-knower path to B. | none |
| i1-4-b7ab40d7.3 | PASS | PASS | PASS | WEAK | The added clause settles the record vs database split. A non-knower can drop Database encryption from "files and backups stay unencrypted", but "Record" does not plainly mean "column" to one, and mapping "field-level" to Record is the knowledge tested (card: "also called column or field-level encryption"; Microsoft Always Encrypted encrypts specific columns). | none |
| i1-4-6739a71b.6 | PASS | PASS | PASS | INHERENT | All three permissioned options now share the "so ..." form. B's ending restates that admission limits readers, which is the plain meaning of "open public ledger" (card: publicly viewable, anyone can verify); the other options need knowing hash links and signatures survive permissioning. | none |
| i1-4-0efce9eb.8 | PASS | PASS | PASS | none | Two options (C and D) are now absent from the printout and both fit a wildcard, so "the name not printed" no longer picks D. Mark [0, 2, 3] covers every option's evidence. Facts per RFC 9525 2 (no CN), 6.2 (IP), 6.3 (case, one label); with a DNS SAN present even older matchers ignore the CN. | none |

## Still weak (passing)
- 1d176e79.8 C why wording (optional softening above).
- 2b388cf0.6 and b7ab40d7.3 rest partly on elimination; both leave the non-knower with at least two options.
