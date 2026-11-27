# Mark tells by code (C25 m), Security+ bank 1.1 to 2.2

Date: 2026-11-27. Run: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` on the working
tree at 34ed986 (1,671 questions, build result "no problems"; C25 only warns). Rule: `markTells` in
`src/features/legends/exam/examChecks.js`, called from `formTells` (C25). Related: [C25 code sweep](2026-11-26-giveaway-sweep-code.md),
[hand sweep 1.4 and 2.1](2026-11-26-giveaway-sweep-1-4-and-2-1.md).

No question and no stamp was edited (other agents are rewriting 1.2 and 1.4).

**Result: 18 hits on 18 questions. Judged 17 REAL, 1 FALSE ALARM.**

## The rule

A tell where the artifact's highlighted lines (`mark`) point at the answer and nothing else, so a reader who knows no
security picks it without reading the artifact. A mark over evidence that includes the answer's line beside other
lines never fires.

| shape | fires when |
|---|---|
| which line | every option names one artifact line ("Line 2", "The second line", the line's own number, a whole option printed in a line, or words only one line holds) and the mark is exactly the answer's line(s) |
| which line, inverse | every wrong option is printed in a marked line, the marked lines are exactly theirs, and the answer is printed nowhere |
| restated (pick 1) | every marked line holds a word only the answer has, and no marked line backs a wrong option with a word only that option and marked lines hold (a word every row prints, like a column label, backs nothing) |
| repeated value (pick 1) | 2+ marked lines share a value (it holds a digit) no other line prints, and only the answer speaks of reuse ("reused", "same", "duplicate", "identical", ...) |
| verdict (pick 1) | a marked line prints "invalid"/"mismatch", "failed", "revoked" or "expired", the answer names that verdict (for invalid also "changed", "altered", "tampered"), no wrong option does, and the answer does not deny it ("not revoked") |

## Hits per objective

| objective | hits | REAL | FALSE ALARM |
|---|---|---|---|
| 1.1 | 0 | 0 | 0 |
| 1.2 | 3 | 3 | 0 |
| 1.3 | 0 | 0 | 0 |
| 1.4 | 4 | 3 | 1 |
| 2.1 | 5 | 5 | 0 |
| 2.2 | 6 | 6 | 0 |

| id | shape | verdict | reason |
|---|---|---|---|
| i1-2-ffabbe55.8 | which line | REAL | options are the gap ids; only G-02, the answer, is marked (and it is the only Red row) |
| i1-2-b7e50561.8 | restated "risk" | REAL | the one marked line reads "risk=medium, require_mfa"; the answer says the network raised the risk score; the wrong options are ruled out by "compliant" and "password=ok" in plain words |
| i1-2-7daeebda.7 | restated "rule" | REAL | marked lines "DENIED rule=hours" late at night; the answer "Late tries were blocked by the time rule" restates them |
| i1-4-f0f88c9f.8 | which line | REAL | "Line 1" to "Line 4"; only line 2, the answer, is marked |
| i1-4-9c84aaa9.8 | which line | REAL | "Line 1" to "Line 4"; only line 2, the answer, is marked |
| i1-4-2c8a9b3f.8 | restated "disk" | FALSE ALARM | the shared word is the subject the ask is about (the drive's disk key); the decoy "The drive opens with the usual startup code" is about the same marked line, and choosing needs knowing what "sealed to boot measurements" means |
| i1-4-87d6f423.8 | repeated value | REAL | the two marked rows print the same IV; only the answer says an IV was reused (the same shape as the shipped salt case) |
| i2-1-5d300acf.8 | which line | REAL | "Entry 1" to "Entry 4"; only entry 3, the answer, is marked |
| i2-1-2cf358a6.8 | which line | REAL | only line 2 ("status=not_on_list"), the answer, is marked |
| i2-1-f924dd16.8 | which line | REAL | only line 3, the answer, is marked |
| i2-1-8023de74.8 | which line | REAL | only line 3, the answer, is marked |
| i2-1-67047160.4 | restated "goal" | REAL | options name the lines by label; only the Goal line, the answer, is marked |
| i2-2-691ab9ea.6 | which line | REAL | options describe log entries; only the script entry, the answer, is marked |
| i2-2-14b90d03.7 | restated "open" | REAL | only the open "Harbor-Staff" row seen in the parking lot is marked; the answer is "The open copy seen outside" |
| i2-2-5e68d194.5 | restated "admin" | REAL | only "Member of: ..., Domain Admins" is marked; the answer "Keep provider accounts out of admin groups" restates it |
| i2-2-7ed0784b.7 | which line | REAL | only the port 1433 rule, the answer, is marked |
| i2-2-04f1fe75.8 | restated "check" | REAL | only "identity check: none" is marked; the answer "No one checked who he really was" restates it |
| i2-2-56057007.7 | which line | REAL | only line 2, the pipe story, is marked; the answer is "The story about harm to the cars" |

## Shipped forms used as fixtures (eecaa66)

`dev/careers/fixtures/giveaway-tells.json` (`marks`, `markMissed`), tested in `dev/careers/bank-giveaway.test.js`.
Several have since been rewritten, so they are not among the hits above.

| id | shape | caught |
|---|---|---|
| i1-4-e6e8fe7f.8 | which line ("Line 2") | yes |
| i1-4-17771215.8 | which line (entries named by algorithm) | yes |
| i1-4-1cd176a8.8 | restated ("md5") | yes |
| i1-4-4aba3000.8 | verdict ("invalid") | yes |
| i1-4-0efce9eb.8 | which line, inverse (every wrong host printed in the marked lines) | yes |
| i1-4-78ec4275.8 | repeated value (one salt) | yes |
| i1-2-16c4c6d2.7 | restated ("user") | yes |
| i1-4-6739a71b.8 | paraphrase ("included in block" vs "recorded in the shared record") | no, a known limit |

## Tuning

- First run: a repeated-value hit on i1-4-75941be9.8 where two marked lines shared the label word "key" and the answer
  said "shared secret". Now the shared value must hold a digit, and "shared" and "matching" no longer count as reuse.
- The verdict shape runs before the restated shape so a verdict line gets the plainer message.

## Known limits

- A paraphrase between the marked line and the answer (no shared word) is not seen.
- The restated shape cannot tell a word naming the answer's claim from a word naming the line's subject (the one false
  alarm). It warns only; pass 3 judges.
