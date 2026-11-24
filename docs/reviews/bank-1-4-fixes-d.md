# Question bank 1.4, fixes for round 2 and round 3 reviews

Date: 2026-11-24. Applies every FAIL row of [round 2](bank-1-4-round2.md) and [round 3](bank-1-4-round3.md) to
`dev/careers/sources/security-plus-sy0-701/bank/1-4.json`, with the reviewers' exact text except where noted. 15
questions changed (`rev` up by one each) and 1 dropped. A whole-file diff against the copy taken before the edit shows
only these ids. Related: [fixes A](bank-1-4-fixes-a.md), [fixes B](bank-1-4-fixes-b.md), [fixes C](bank-1-4-fixes-c.md).

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The C10
warnings left on these ids name stem words found only in WRONG options; none is a key tell. No dashes.

## Changed from the reviewers' text (round 3 text had not been build-tested)
- 959d0133.1: key "Its scope is narrower than full-disk" (C10: "encryption" from the ask sat only in the key with
  "... full-disk encryption").
- a5317701.7: key "No key turns its substitutes back into the real values" (C10: "numbers" from the stem sat only in
  the key with "... into numbers").

## Per id
| id | rev | change |
|---|---|---|
| 959d0133.8 | 3 | Line 4 is now a whole database with logs and backups (database encryption); D why, explain. |
| 75d0df84.6 | 3 | Stem says "startup code"; option C why matches. |
| 9c84aaa9.1 | 3 | Ask names the four tools. |
| 2c8a9b3f.3 | 3 | Stem: someone set out to try thousands of guesses, but the chip stopped them after a few. |
| 08dbfa2e.3 | 3 | Exposed private key backup on a file share: revoke the certificate, replace the key. |
| f0f88c9f.6 | dropped | Reason added to `bank/short.json` for i1-4-f0f88c9f (card at 9). |
| 78a01b95.4 | 3 | Level 2; HMAC-MD5 is not practically forgeable but avoided in new designs. |
| 78a01b95.5 | 3 | Runner why: signatures add non-repudiation, which is not a requirement here. |
| 27320b93.2 | 3 | Key "Substitutes with no mathematical link to the numbers". |
| 6739a71b.5 | 3 | Ask "What can anyone reading the ledger see for each payment she receives?"; options B, C, D reworded. |
| 959d0133.1 | 4 | Key: scope narrower than full-disk; why, explain. |
| 6b4f11cb.9 | 4 | Keys "Payroll and archive drives unlocked separately" and "A data drive pooled across two server disks"; wrong options lengthened; explain. |
| b7ab40d7.3 | 4 | Key "Record encryption (selected values)"; ask "Which encryption level does this design use?". |
| a5317701.7 | 4 | Key reworded (above); A and D whys no longer claim plan one uses no key. |
| a5317701.9 | 4 | Masking need is now phone numbers showing only the area code; detail, why, explain. |
| 84899d00.5 | 4 | Runner "A root CA certificate in updatable firmware"; its why, the edge and C why no longer absolute. |

## Scene scan
- 959d0133.8 line 4 (a database with logs and backups) is a wrong line in a mixed-scope list. 79e80afb.2 keys
  database encryption from the same description (data, logs, backups), but there it is the answer to "which level";
  here the ask is partition, so the decision differs. 415b3a42.8 is also a mixed-scope plan, asking for the narrowest
  line. Both judged acceptable; noted for the next pass.
- 959d0133.8 and 79e80afb.8 both sit on a "claims server" (different organizations and decisions).
- No other new overlap found by the word scan against bank/1-1 to 1-4.

## Not verified
- Not stamped and not re-solved; all 15 go back through the blind solve and reviews.
