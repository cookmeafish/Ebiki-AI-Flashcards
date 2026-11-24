# Question bank 1.4, fixes round 3 (blind solver: "two could fit")

Date: 2026-11-24. Six questions in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json` rewritten so exactly one
option (two for select TWO) is defensible; each now `rev` 3. No other question changed (whole-file diff against the
copy taken before the edit). Build preview: "no problems"; the C10 warnings left name stem words found only in wrong
options. Related: [fixes A](bank-1-4-fixes-a.md), [fixes B](bank-1-4-fixes-b.md).

| id | solver's problem | change |
|---|---|---|
| 959d0133.1 | B (storage over several disks) read as arguable beside D. | B is now "It encrypts every partition on the disk at once" (plainly false: only the chosen partition). |
| 6b4f11cb.9 | The password-locked USB key could read as device encryption, and it repeated .3. | That key is now "Payroll and archive drives that must unlock separately" (each volume its own key: a decision no other question tests); explain updated. |
| b7ab40d7.3 | "Record encryption" read as a row, not a column. | Options carry the card's scope in brackets: key "Record encryption (chosen fields)", why names column and field-level encryption; ask "Which encryption level from the course is this?". |
| a5317701.7 | A ("authorized staff can recover the number") true of both plans. | A is now "A stolen key exposes every number", true only of plan two. |
| a5317701.9 | Masking cannot link back, so D met the stem only partly. | Stem split into two needs: names show only initials on screen (masking) and account numbers become substitutes only the broadcaster can turn back (tokenization); detail, whys, explain. |
| 84899d00.5 | Options C and D said "lock" in a garage door opener stem. | Both say "opener". |

## Not verified
- Not stamped and not re-solved; these six go back through the blind solve and reviews.
- 6b4f11cb.9's new key rests on the chapter's "other partitions stay as they were" and volume-by-volume encryption;
  no source was read this round saying each volume has its own key in every product.
