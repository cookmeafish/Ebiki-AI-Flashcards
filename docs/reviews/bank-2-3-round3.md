# Bank 2.3, round 3: blind solve plus passes 1, 3 and 4 on the round 2 A fixes

Reviewer: an agent that did not write, review or fix these questions. Date: 2026-11-29. File `dev/careers/sources/security-plus-sy0-701/bank/2-3.json`, the 10 ids in the round 3 blind file (all rev 3). No question, stamp or bank file was edited; bank-stamp.mjs was not run. Course text: `dev/careers/out/next/security-plus-sy0-701.json` and `dev/careers/out/next/knowledge/d2a.md` section 2.3.
Related: [round 2 A](bank-2-3-round2-a.md), [fixes round 2 A](bank-2-3-fixes-round2-a.md), [review A](bank-2-3-review-a.md), [1.3 pass 4](bank-1-3-pass4.md), [review brief](../../dev/careers/briefs/bank-review-brief.md), [calibration](2026-11-26-giveaway-calibration.md).

## Method
- Step 1, blind solve first: only the blind file was read before answering (no web search). 10 of 10 matched the key, all "confident".
- Hash check: `questionHash(shapeExamQuestion(q).q)` on the 10 ids at start and end: 0 changed. `git status` clean at the end.
- `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json`: "no problems". The C10 warnings on these ids (5604c2bf.2, 5aa8abf4.8, 61f4ddd4.2, 61f4ddd4.7) all point at wrong options.
- Each question compared with the round 2 A fix text: every fix landed word for word; key positions kept as the fixes log says (61f4ddd4.2 key in B, 820fe2b5.5 key in C).
- Reuse: keyword sweep over bank/1-1.json to 2-3.json (PDU, sensor firmware, long input and edge filter, end of sale and last date of support, CSRF and transfers, parameterized queries, privilege escalation, access/rename traces, ASR and injection controls, firmware listed under hardware) and every 2.3 sibling of each card read.
- `bank/short.json`: i2-3-820fe2b5 cites .3, .6, .7 and 2.2 52b7c44c.2, .3, .7; i2-3-0a880ba1 cites 820fe2b5.7, 0a880ba1.1 and 820fe2b5.3. All exist; 820fe2b5.4 is gone and no longer named outside the stamps.

## Sources read this session
- OWASP CSRF Prevention Cheat Sheet: CSRF "tricks an authenticated user's web browser into performing an unwanted action on a trusted site". (5aa8abf4.8)
- OWASP XSS Prevention Cheat Sheet: output encoding with framework protections are the main defenses; input validation "does not replace these protections"; CSP "should not be your primary defense mechanism". (ffadd305.8)
- OWASP SQL Injection Prevention Cheat Sheet: parameterized queries are a primary defense; "Input validation complements parameter binding; it does not replace it." (ffadd305.8, 5604c2bf.2)
- Microsoft Learn, ASR rules reference: "Block Office applications from injecting code into other processes ... so the code can masquerade as a clean process". (61f00942.8)
- MITRE ATT&CK T1055 Process Injection: mitigations M1040 Behavior Prevention on Endpoint (ASR named) and M1026 Privileged Account Management (ptrace limited to privileged users). (61f00942.8)
- MITRE CWE-367 TOCTOU: a privileged program calls access(file, W_OK) then fopen; "If an attacker replaces file after the call to access() ..." (5fd5cff8.5)
- MITRE ATT&CK TA0004 Privilege Escalation: adversaries "can often enter and explore a network with unprivileged access" and seek SYSTEM/root. (1e85c350.5)
- NIST CSRC glossary, firmware: programs and data stored in hardware (ROM/PROM), software on a device's flash ROM. (61f4ddd4.4, .7, .2)
- Cisco EoS/EoL policy: End of Sale = no longer offered for sale; Last Date of Support = last date to receive support; the announcement does not end support. (820fe2b5.5)
- Resting on card and chapter only (no contradicting source found): firmware "listed under hardware because it ships in and controls the device" (61f4ddd4.7, a course framing, asked as "the course gives"); hardware "often hard or impossible to patch" (61f4ddd4.2).

## Totals
- Pass 1: 10 PASS. Pass 4: 10 PASS. Pass 3: 9 PASS, 1 FAIL (ffadd305.8, convergence tell).
- Weak or inherent tells passed under the calibration line: 1e85c350.5 (weak, narrows to two), 61f4ddd4.4 (inherent, key is the plain meaning of firmware), 5604c2bf.2 (weak).

## Questions

| id | p1 | p3 | p4 | problem / note | exact fix |
|---|---|---|---|---|---|
| i2-3-5604c2bf.2 | PASS | PASS | PASS | Fix landed. Restart and logging are real in-program practices, so a non-knower is not handed the key; weak only (common sense says neither fixes a cause). Overlaps 703cc06a.2 in theme (long input, length check) but asks a different decision (fix in the program vs an edge filter). | none |
| i2-3-61f00942.8 | PASS | PASS | PASS | Fix landed; "processes" no longer in the stem. Facts match the chapter (line 729), Microsoft ASR and ATT&CK T1055. Distinct from .2 (EDR) and .9 (debug interface). | none |
| i2-3-5fd5cff8.5 | PASS | PASS | PASS | Fix landed; all five lines marked; two outside pids, so the pid no longer prints the verdict. Matches CWE-367 example 2. Minor realism only: an import job opening its input with O_WRONLY is odd, not wrong. Distinct from 5fd5cff8.4 (asks the flaw, not the line). | none |
| i2-3-1e85c350.5 | PASS | PASS | PASS | Fix landed ("kernel privilege escalation flaw"). Weak tell: "correction" hints the rating changes and C contradicts the stem, but B and D are not ruled out by the stem; narrows, does not settle. Optional only: ask "Which assessment is accurate?" | none |
| i2-3-ffadd305.8 | PASS | FAIL | PASS | Fix landed (neutral stem, no "instead"), but the options are the 2x2 convergence shape: A is the only option whose SQLi half appears twice (A, D) and whose XSS half appears twice (A, C); B is the swap. A non-knower picking "the parts most options share" lands on A alone (blind solver flag). | Replace option B "SQLi: output encoding; XSS: parameterized queries" with "SQLi: input validation; XSS: input validation" (item null), why "Validation helps against both, but it is the primary fix for neither: parameterized queries fix SQLi and output encoding fixes XSS." Keep A, C, D, stem, ask, detail and explain. Each half value then appears in exactly two options. |
| i2-3-5aa8abf4.8 | PASS | PASS | PASS | D why fixed and now true (OWASP CSRF; bank pages served normal content). "cross-site" in three options, so no word tell. Key item is the XSS card (CSRF has no 2.3 card; the chapter places it under XSS confusions): accepted as before. | none |
| i2-3-61f4ddd4.2 | PASS | PASS | PASS | Fix landed; key no longer restates the stem. A and D fall to stem logic, leaving B vs C: narrows to two, which the calibration leaves. | none |
| i2-3-61f4ddd4.4 | PASS | PASS | PASS | Fix landed; PDU scene no longer repeats 8784cc77.3. Inherent: "low-level code built into each unit" is the plain meaning of firmware. Different decision from 8784cc77.9 (most precise term vs hardware provider risk). | none |
| i2-3-61f4ddd4.7 | PASS | PASS | PASS | Fix landed. "Its flaws are defects in the chips" and "cannot be changed once made" are believable to a non-knower. B's why ("can be changed through the maker's updates") is not an absolute; CSRC "cannot be changed while they run" is about runtime. | none |
| i2-3-820fe2b5.5 | PASS | PASS | PASS | Fix landed. A and D treat both labels alike; B vs C remains and needs the end of sale vs end of support distinction (Cisco policy). Narrows to two only. | none |

## Blind solve summary
- 10 of 10 correct, all confident.
- Tells flagged: ffadd305.8 (convergence shape, failed above); 1e85c350.5 (weak, passed); 61f4ddd4.4 (inherent plain meaning, passed).

## Round 4 (ffadd305.8)

Reviewer: an agent that did not write, review or fix this question. Date: 2026-11-29. Read only, no bank or stamp edited, bank-stamp.mjs not run.

- Blind solve first (blind file only, no web search): A, "confident", no tell flagged.
- Option B now reads "SQLi: input validation; XSS: input validation" (item null) with the round 3 why, word for word. A, C, D, stem, ask, detail and explain unchanged.
- Sources read this session: OWASP SQL Injection Prevention Cheat Sheet (preferred pattern: parameterized queries; "Input validation complements parameter binding; it does not replace it."; allow-list validation is listed under Primary Defenses but scoped to parts that cannot be bound, such as table or sort names); OWASP XSS Prevention Cheat Sheet (framework protections, output encoding and sanitization are the main defenses; input validation "does not replace these protections"; CSP "should not be your primary defense mechanism"). Course: card i2-3-974dbcd5 (fix: parameterized queries, input validation, least privilege), i2-3-5aa8abf4 (main fixes: framework protections and output encoding; validation helps), d2a.md "Comparing web vulnerabilities" table and "Input validation helps both but is the primary fix for neither."
- Reuse: other questions naming both fixes (703cc06a.3, 1e85c350.1, 974dbcd5.6, 974dbcd5.7) ask different decisions.

| id | p1 | p3 | p4 | problem / note | exact fix |
|---|---|---|---|---|---|
| i2-3-ffadd305.8 | PASS | PASS | PASS | Options now form the full 2x2 grid: SQLi parameterized queries in A and D, SQLi input validation in B and C, XSS output encoding in A and C, XSS input validation in B and D, so the convergence tell is gone. Residual shape: A is the only option without "input validation", but that pulls a non-knower either way (validation also reads as the safe generic fix, as in B), so it does not settle the key under the calibration line. One defensible answer: the ask anchors to the course, which names parameterized queries and output encoding as primary and validation primary for neither. Note on p1: OWASP lists allow-list validation under SQLi "Primary Defenses" only for parts that cannot be parameterized and says it does not replace binding, so B's and C's whys stand. | none |
