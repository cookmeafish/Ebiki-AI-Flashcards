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

## Round 6: passes 1, 3 and 4 on the three round 5 fixes

Reviewer: an agent that did not write these questions or the round 5 fixes. Date: 2026-11-25. No question, stamp or
bank file was edited; bank-stamp.mjs was not run.

### Scope and method
i2-2-de32c64f.2, i2-2-65e2fa17.6, i2-2-27f7e27b.9, CURRENT text, whole question (stem, ask, options, why lines,
detail, explain). Each was compared for same decision and near scene against every question of cards 5e68d194,
de32c64f, 7ed0784b, 65e2fa17, 27f7e27b and every 2.2 question naming an MSP, tampered hardware or ad blocking, plus a
grep of `bank/2-2.json` for the scene words (accounting office, remote access tool, IT support firm, backups,
conveyor, paper mill, altered chip, ads, banner) and of all bank files for "conveyor" and "accounting offices".

### Hashes
`questionHash(shapeExamQuestion(q).q)` (first 16 hex), at start and at end: identical.

| id | rev | hash |
|---|---|---|
| de32c64f.2 | 5 | 74c896d7225d10b2 |
| 65e2fa17.6 | 5 | 39bd5c9efe1125af |
| 27f7e27b.9 | 4 | 644ce10253c301c2 |

The round 5 fixes are in exactly as written (ask "Which threat vector did the attack use?"; paper mill conveyor
controllers stem, option and detail; ask "Which control fits this need?").

### Sources read this session
- MITRE ATT&CK T1189: M1021 "Adblockers can help prevent malicious code served through ads from executing in the
  first place", "Script blocking extensions can also help to prevent the execution of JavaScript"; malvertising
  ("Malicious ads are paid for and served through legitimate ad providers") and compromised legitimate sites as
  delivery routes.
- CISA AA22-131A: "threat actors can use a vulnerable MSP as an initial access vector to multiple victim networks";
  MSP services "usually require both trusted network connectivity and privileged access".
- CSRC glossary "supplier" (SP 800-160v1r1, SP 800-53r5, SP 800-161r1-upd1, NISTIR 7622, CSF 1.1).
- Shipped cards i2-2-de32c64f, i2-2-65e2fa17, i2-2-27f7e27b (`public/careers/security-plus-sy0-701.json`); d2a.md 2.2
  Drive-by (line 371) and Supply chain (lines 474 to 484).

### Totals
| Pass | Judged | PASS | FAIL |
|---|---|---|---|
| p1 | 3 | 3 | 0 |
| p3 | 3 | 3 | 0 |
| p4 | 3 | 3 | 0 |

CONTESTED: 0.

### Per question
| id | p1 | p3 | p4 | notes | fix |
|---|---|---|---|---|---|
| de32c64f.2 | PASS | PASS | PASS | Ask now names no set; the four options are four separate vectors, so the ask no longer picks the key. One defensible answer: the stem names a firm that manages every office remotely through the tool that ran the script (card definition, AA22-131A "initial access vector to multiple victim networks"). Default credentials and open ports have nothing in the stem; removable device is ruled out by the why. With no Supplier, Vendor or Supply chain option, NIST's wider "supplier" contests nothing. Explain matches the card and d2a.md 474. Near scenes: 5e68d194.2 (vendor update, "category" ask, key Supply chain), 5e68d194.6 (payroll login), 7ed0784b.2 (vending vendor), de32c64f.7 (why one breach hits many, select two) are other decisions. The scene mirrors the chapter's own example (d2a.md 484, forty businesses, one IT support company); that is the chapter, not another bank question. "accounting office" appears once more in 2.2 (a rogue router), an unrelated scene. | none |
| 65e2fa17.6 | PASS | PASS | PASS | Conveyor controllers at a paper mill: no "conveyor" in any bank, no "paper mill" in 2.2, and no other 2.2 question puts factory passwords beside a tampered batch about to be installed, so the near scene with d05d1d80.6 is gone. Decision (a batch known to be tampered: keep it out of use and replace it) differs from .2 (verify on arrival, before anything is known), .4 (why passing switches are still a risk), .9 (reply that patching does not fix a tampered part). No "verify integrity" option, so no second fair answer. Facts: card "tampered ... part can introduce a hidden weakness before the product even arrives", "buy from trusted, authorized sources"; d2a.md 476. Options are alike in length and form. | none |
| 27f7e27b.9 | PASS | PASS | PASS | Ask names no card. One defensible answer: the proxy block fails the stated need (site must stay readable); USB removal and macro scanning address other vectors. No sandboxing or isolation option, so no second fair control. Key why "can keep" and explain "can keep" match M1021 "can help prevent"; "often arrives through malicious ads" is hedged and T1189 names malvertising as a route. Distinct from 27f7e27b.6 (no patch yet; key sandboxing, ad blocking not offered) and .3 (update browsers). | none. Optional, not required: the two other-vector options are weak at level 1; a stronger runner must not be browser isolation or sandboxing, which would also fit. |

### Not verified
- Not run through `checkQuestion`/`checkSet`, the build preview or a blind solve in this round.
