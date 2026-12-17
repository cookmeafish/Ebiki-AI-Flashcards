# AI edit paths: independent review, round 1 (2026-12-17)

Two reviewers, each given the code (`git diff 16fd27927...ai-edit-paths` at 3bfd4abd8) and the plan
(`docs/plans/2026-12-17-ai-edit-paths.md`), not the author's conclusion. Both: **safe to merge: no**.

## Findings and what was done (fixed in 1.108.2)

| # | Finding (who) | Severity | Fix |
|---|---|---|---|
| 1 | A recording on the same line as text (`perro[sound:x]`) was put back as the WHOLE line: the text appeared twice. Worst in the feedback chat, whose reply echoes the front (both) | data | `restoreAudioLines` aligns lines by position (longest common subsequence on the text without tags); a kept text line takes its original form back (tag in place); a rewritten one gets only its tag back. Tests: the four reported inputs |
| 2 | A credit Anki wraps as `<div>🔊&nbsp;<a>…</a><br></div>` read with a trailing newline, never matched, and an UNCHANGED suggestion rebuilt the field (link lost, divs flattened) (2) | data | all trailing newlines trimmed; tests with and without the div layout |
| 3 | The recording was anchored only on an earlier kept line, by `indexOf`: wrong place, a false refusal when the lines before it changed (2) | wrong refusal | anchored on the nearest kept line before, else after, by position |
| 4 | The bulk "field wiped" guard stopped firing once the recording was put back into the review text (1) | data (after a confirm) | judged on the text without recording and credit lines (`copyableText`) |
| 5 | A blank line the Leech/chat AI saw in place of the stripped recording was doubled (2) | cosmetic | reused |
| 6 | Recording placed after its credit when the AI kept the credit line; a reworded credit kept twice (1) | cosmetic | credit lines are alignment anchors; a reworded credit line is dropped when the field has its own |
| 7 | Merge: a duplicate's credit text written as a stray line; a duplicate's tag displaced the survivor's recording (2) | cosmetic | `planMergeField` drops a duplicate's tags and credit text before planning; `keepFieldImages` still brings a duplicate's recording over when the survivor has none |
| 8 | Feedback chat: an echoed side was planned as an edit (a fused two-line front refused the whole action); no receipt when nothing was written (both) | wrong refusal / honesty | a side equal to what the model was shown is skipped; `fbr_cardUnchanged` receipt |
| 9 | Review text after the verify pass or Refine lacked the recording; a Refine kept a stale refusal; a merge retry kept a stale refusal (both) | cosmetic | `withCardRecordings` on both; Refine and retried groups clear `refused` |
| 10 | Copy box copied `[sound:]` and plain credit lines (2) | cosmetic | `copyableText` |
| 11 | Leech Doctor: "is Anki open?" shown when the card already read like the fix; the `audio` refusal had no Copy box; markup/audio wording did not point at the Copy box (1) | cosmetic | `doc_status_unchanged`; `audio` in `REFUSED`; wording |
| 12 | "applied" counted when nothing was written; an unused import (1) | minor | counted only after a write; import removed |

Verified fine by both: no partial writes (a refusal in one field writes nothing, tags included); a refused merge deletes
nothing; the chat path keeps its re-read and session guards; the counts hold no card text; CopySuggestion renders text
only.

Checks after the fixes: vitest 5687 passed; build ok; `dev/fake-anki/ai-edit-check.mjs` 27/27 (adds an inline-recording
leech card).

## Round 2 (on e7791d8d5)

Reviewer 1: every round 1 finding fixed; `restoreAudioLines` gives the same result run twice (21 inputs); **safe to
merge: yes**, with four minor items. Reviewer 2: **safe to merge: no**: one regression from the rewrite and one data
case only half fixed. Fixed in 1.108.3:

| # | Finding (who) | Severity | Fix |
|---|---|---|---|
| R2-1 | A credit was split from its recording when the lines around it were all rewritten (each fell back on its own index) (2, also 1) | wrong write (regression) | a credit follows the recording just placed before it, wherever that went |
| R2-2 | A CHANGED suggestion still lost the link of a credit Anki wrote as `<div>🔊&nbsp;<a>…</a><br></div>` (the round 1 fix covered only an unchanged one; the record overstated it) (2) | data | that trailing `<br>`, which shows nothing, is dropped from credit pieces before planning, so the field matches line by line |
| R2-3 | A rewritten line that held a recording got its tag on a line of its own (a one-line front became two) (both) | cosmetic | when exactly one new line took its place, the tag goes onto it, at the same end |
| R2-4 | Refine set `refused: null` on a value the state update never read (2) | cosmetic | cleared in the state update |
| R2-5 | Any 🔊 line counted as a credit, so a pronunciation line could not be edited; the AI's own 🔊 line was dropped beside a credit; a duplicate's 🔊 line was dropped in a merge; Copy left a double space; a real blank after a recording was removed (both) | low | a credit is the linked piece or a 🔊 line right after a recording; only a 🔊 line naming a credit's speaker counts as a reworded credit; Copy collapses spaces; the blank stays, after the recording |

Still open, not in this change: the Deck editor itself has the same trailing-`<br>` credit case (R2-2): an edit there
takes the rebuild and loses the credit link. Pre-existing; a small follow-up (same normalization in the editor's save).

## Round 3 (on 839fe2737)

Both reviewers: **safe to merge: yes**. Every round 2 finding confirmed fixed by both, re-running all earlier inputs;
the restore step gives the same result run once, twice or three times (30 inputs).

Fixed anyway in 1.108.4 (reviewer 2, low-medium): a line holding two recordings where the AI kept one tag got BOTH
back, so the kept one played twice (bulk edit only: the one path whose AI sees tags). Now only the tags the AI's text
lacks are put back. Test added.

Accepted as is (cosmetic, nothing lost, recorded for later):
- Two adjacent lines that each hold text and a recording, both rewritten: each tag goes back on a line of its own
  (a two-line field becomes four).
- A 🔊 pronunciation line right after a recording line counts as a credit: an AI edit to it writes the old and the
  new line.
- A reworded credit whose speaker name is one letter is kept as a second plain line.
- The Copy box leaves out a 🔊 text line right after a line holding a recording.

## Oversight (on db9d7ec25)

Conditions of the ruling met; one gap before merging: the duplicate merges (which DELETE a note) and the feedback
chat were not checked in the real app. Added to `dev/fake-anki/ai-edit-check.mjs`, read back from the fake Anki:
- Merge applied: survivor with a bold label, an italic word and a recording with its linked credit, the picture only
  on the duplicate: the duplicate is deleted, the survivor keeps every piece (the new line takes the survivor's bold
  label style; the duplicate's picture goes at the end), the recording once with its credit right after it, one write.
- Merge refused (formatting on the duplicate): both notes kept, nothing written, the group stays with the reason and
  the merged text to copy.
- Chat applied: picture, bold label, recording and credit kept, only the edited line changed.
- Chat refused (italic line): no write, the receipt says why, the suggestion with Copy in the chat.
Result: 48/48; screenshots looked at (merge refusal, chat applied, chat refusal).
