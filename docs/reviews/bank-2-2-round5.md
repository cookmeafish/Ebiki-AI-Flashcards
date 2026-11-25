# Question bank 2.2, round 5: passes 1, 3 and 4 on six fixed or replaced questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-25. No question, stamp or bank
file was edited; bank-stamp.mjs was not run.
Related: [round 4](bank-2-2-round4.md), [round 3](bank-2-2-round3.md), [pass 4](bank-2-2-pass4.md),
[1.3 pass 4 method](bank-1-3-pass4.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Scope
i2-2-d05d1d80.3 (replaced), i2-2-de32c64f.2 (Supplier option replaced), i2-2-de32c64f.5 (judged for the
supplier/vendor/MSP boundary), i2-2-65e2fa17.6 (replaced), i2-2-95ceb31a.5 (Day 2 bullet), i2-2-27f7e27b.9 ("can
keep"). The CURRENT bank text was read. Every one was compared for same decision and near scene against all 330
questions in `bank/2-2.json` (stem, bullets, artifact, ask, options), plus a grep of 1-1 to 2-1 for the scene words
used.

## Hashes
`questionHash(shapeExamQuestion(q).q)` (first 16 hex), at start and at end: identical, nothing changed during review.

| id | rev | hash |
|---|---|---|
| d05d1d80.3 | 4 | d2fa0002c1804d71 |
| de32c64f.2 | 4 | b23c323d9e44c567 |
| de32c64f.5 | 2 | 169aea1877bc4ed4 |
| 65e2fa17.6 | 4 | 9f489fb8f89336f8 |
| 95ceb31a.5 | 3 | 571c6a5c2d374615 |
| 27f7e27b.9 | 3 | 4e8d2cb782e14d8b |

## Sources read this session
- Microsoft Learn, "Local accounts" (learn.microsoft.com/en-us/windows/security/identity-protection/access-control/local-accounts):
  Guest "By default ... is disabled and has a blank password", "can provide anonymous access, it's considered a
  security risk"; Administrator can be renamed but keeps its SID, cannot have a blank password.
- Microsoft Learn, "Accounts: Limit local account use of blank passwords to console logon only": enabled by default
  (remote logons of blank-password local accounts refused); also "Anyone who knows the name of one of these
  unprotected accounts could then use it to sign in."
- CISA Product Security Bad Practices: default passwords = "universally-shared passwords that are present by default
  across a product" "with no requirement to be changed upon initialization"; fixes include instance-unique passwords
  and forced creation at install.
- CSRC glossary "supplier": SP 800-160v1r1, SP 800-53r5 (covers vendors, resellers, integrators), SP 800-161r1-upd1,
  NISTIR 7622, CSF 1.1 ("Product and service providers ... (e.g., IT infrastructure)").
- MITRE ATT&CK T1189: M1021 "Adblockers can help prevent malicious code served through ads from executing in the first
  place", "Script blocking extensions can also help".
- Cards i2-2-d05d1d80, de32c64f, 65e2fa17, 95ceb31a, 27f7e27b (shipped package); d2a.md 2.2 sections Drive-by,
  Default credentials, Supply chain, Misinformation.
- Not re-read this session (round 4 read them): CISA AA22-131A, CISA CSAC MDM definitions, T1200. No question here
  rests on them beyond what d2a.md states.

## Totals
| Pass | Judged | PASS | FAIL |
|---|---|---|---|
| p1 | 6 | 6 | 0 |
| p3 | 6 | 3 | 3 (de32c64f.2, 65e2fa17.6, 27f7e27b.9) |
| p4 | 6 | 6 | 0 |

CONTESTED: 0. Pattern: two asks name a set ("supply chain path", "from the drive-by card") that only the key belongs
to, so the ask answers the question (style guide 3, "Same family"; the wrong options are not ones a half-prepared
learner would pick); and one replacement reuses a near scene (soil sensors being installed in farming) from
d05d1d80.6.

## Per question
| id | p1 | p3 | p4 | problem | fix |
|---|---|---|---|---|---|
| d05d1d80.3 | PASS | PASS | PASS | Microsoft: Guest ships with a blank password; CISA: a universally shared default with no forced change is a default password, so the key holds. Key why "anyone can sign in with it": Windows by default limits blank-password local accounts to console logon, but Microsoft's own page says anyone who knows the name could use it, and the stem is not Windows-specific, so not a contradicted absolute. Account 4: rename plus MFA, true. Decision (which built-in account is the default vector) not tested elsewhere; .2 and .5 identify the vector from a scene, .6/.8/.9 the fix. | none. Optional: key why "...so anyone who reaches its sign-in can try it." |
| de32c64f.2 | PASS | FAIL | PASS | Supplier gone; no option now turns on the supplier/vendor/MSP line. But the ask "Which supply chain path" has only one supply chain path among the options (Removable device, Default credentials, Open service ports are other vectors), so the ask alone gives the key. Compare 7ed0784b.2, same ask with MSP and Vendor both offered. | ask: "Which threat vector did the attack use?" Nothing else changes. |
| de32c64f.5 | PASS | PASS | PASS | No Supplier or Vendor option. Explain "Of the course's three supply chain paths, the supplier path is physical goods, such as the routers here" is scoped to the course (d2a.md: "a supplier provides physical goods") and does not claim the MSP is not a supplier, so NIST's wider "supplier" does not contradict it. Insider threat why holds (no harm in the stem). Distinct from .2 (naming the provider from a contract vs naming an attack path). | none |
| 65e2fa17.6 | PASS | FAIL | PASS | Facts true (card: tampered part weak before arrival, buy from authorized sources). Decision is new (known-tampered batch: quarantine and replace). Near scene with d05d1d80.6: soil sensors at a farming business about to be installed, with "change the factory passwords" in the options of both. | stem: "A risk officer at a paper mill learns that a delivered batch of conveyor controllers carries altered chips. The controllers are still boxed, and the maintenance team wants them installed this week."; option "Change the sensors' factory passwords first" becomes "Change the controllers' factory passwords first"; detail: "a delivered batch of conveyor controllers carries altered chips". Rest unchanged. (Grep found no "conveyor" in any bank; "paper mill" appears in 1-2, 1-4, 2-1 in unrelated scenes.) |
| 95ceb31a.5 | PASS | PASS | PASS | Bullet 2 now "the campaign's bot accounts", so days 1 and 2 are the campaign and day 3 is the first unaware sharing. Matches the card's typical campaign and d2a.md step 4. Distinct from .3 (term for believing sharers). | none |
| 27f7e27b.9 | PASS | FAIL | PASS | "can keep" matches T1189 M1021 "can help prevent"; explain hedged. But "Which control from the drive-by card" with only one drive-by card control among the options (USB removal, macro scanning, proxy block are not on it) lets the ask answer. The proxy option is a good runner on its own. | ask: "Which control fits this need?" Nothing else changes. |

## Note for oversight (not judged here)
The "from the X card" ask with every wrong option taken from other cards is used across the bank (for example
65e2fa17.2, 65e2fa17.3, 7ed0784b.3, 95ceb31a.7) and earlier rounds passed it. It is the same tell as the two FAILs
above; a bank-wide decision is better than fixing it question by question.

## Not verified
- The three fixes were not run through `checkQuestion`/`checkSet`, the build preview or a blind solve; the writer
  runs them before stamping.
