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
