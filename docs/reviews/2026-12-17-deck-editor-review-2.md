# Deck editor save rule: independent review 2 (2026-12-17)

Commit reviewed: 8b95f42a5 (1.107.8). The reviewer was given the code and the requirement, not the author's
conclusions. It could not write its report file, so its report is recorded here from its hand-back, finding by
finding. Its scratch scripts were outside the repo.

**Verdict: safe to merge: NO** (one high finding). The move into src/utils/fieldHtml.js was confirmed exact, the tests
and build passed, and the real-app check passed 15/15.

## Findings

1. **HIGH: a new line at the top of a `<br>` field is fused with the old first line.** `perro<br>dog` saved as
   `nuevo\nperro\ndog` wrote `nuevoperro<br>dog`; a labelled back with `Nota: x` added on top wrote
   `<b>Nota:</b> x<b>Traducción:</b> window...`; `a<br>b<br>c` saved as `c\na\nb` wrote `ca<br>b`; a blank line added
   at the top wrote nothing while the editor said saved. Cause: the first original piece has an empty separator and a
   new line before it lost its own. Suggested: set separators after the diff, and assert that every write reads back
   as the edited text.
2. **MEDIUM: deleting the audio line (sound and credit) is refused with a misleading message.** The delete branch
   stripped the `<div>` and the bare credit link counted as formatting. The old code deleted it on purpose.
3. **MEDIUM: a short bold word starting a line loses its bold, with no warning, when that word is edited**
   (`<b>perro</b><br>dog` to `gato` wrote `gato<br>dog`). Any leading bold of up to 30 characters was read as a label.
   Suggested: a label only with a colon.
4. **LOW to MEDIUM: an extra blank line when a line is added after a `<div>` in a mixed field**
   (`a<br>b<div>c</div>` plus a line wrote `...</div><br>new`).
5. **LOW: list cards refuse edits to plain lines, and the message blames formatting** (bold or italic words) instead of
   the layout. Refusing is the safe side; the wording misleads.
6. **LOW: the "changed in Anki since you opened it" check covered only fields the list copy would write**; a changed
   field whose list-copy plan wrote nothing skipped it, and the plan on the fresh copy could then write it.
7. **LOW: the real-app check's case C did not prove "not written"** (a write of the same bytes would pass).

Small UI note, not caused by this change: on a phone the error message covers the Save row until it is dismissed.

Checked and fine (from the report): the move is byte-exact; lines whose text did not change keep their HTML byte for
byte across Anki's div lines, blank divs, `<p>`, spans and fonts on untouched lines, `<strong>` and full-width-colon
labels, entities, duplicate and swapped labelled lines, trailing pictures, sound and credit, escaped text; refusals
for italic, underline, span, font, lists; 50 ordinary single-line edits on 11 field shapes: no refusal on Ebiki-made
backs, plain Anki div cards, picture backs; both refusal points write nothing and show "Not saved", never "Is Anki
open?"; four locales have the keys; the real-app check ran 15/15 and its screenshots were looked at.
Not verified by the reviewer: named entities decoded by the browser's DOMParser (it ran the node fallback).

## Verdicts (fixed in the follow-up commit; each fix has a test that fails on 8b95f42a5)

| Finding | Verdict | Fix and proof |
|---|---|---|
| 1 (high) lines fused at the top; blank line at the top not written | Confirmed, fixed | Separators worked out at the join (see review 1, finding 1). Tests "a line added above the first line stays its own line" (incl. the blank top line, now written as `<br>perro<br>dog`) and the round-trip suite. Real-app check case D. |
| 2 (medium) removing the recording and its credit refused | Confirmed, fixed | A removed piece that is exactly the credit goes with its recording. Test "removing the recording and its credit line removes both". |
| 3 (medium) a leading bold word lost on edit | Confirmed, fixed | A label needs a colon; any other bold is formatting and its changed line is refused. Test "a bold run that is not a label is formatting". |
| 4 (low/medium) extra blank line after a block | Confirmed, fixed | Separator rule. Test "a line added after a block in a mixed field". |
| 5 (low) list refusal blames formatting | Confirmed, fixed | New refusal kind `layout` with its own message (`deck_keepsLayout`, four locales): "This card is laid out in a way (a list, or lines inside other lines) that Ebiki can only edit as plain text, so it was not changed. Edit it in Anki itself." Test in "lines that cannot be matched". |
| 6 (low) changed-since check covered only the list copy's writes | Confirmed, fixed | `already` and `moved` are computed over every field the learner changed (App.jsx `saveEditNoteNow`). Not unit tested (App wiring); covered by reading and the real-app check. |
| 7 (low) case C did not prove "not written" | Confirmed, fixed | The check counts `updateNoteFields` per note in the fake Anki; case C asserts the back was never written, case D that the untouched front was not. 18/18. |
| UI note: the message covers Save on a phone | Accepted (not this change) | The app's shared message placement; unchanged here. |


## Confirm pass on 77ee7ea55 (2026-12-17)

The reviewer reran its scripts and confirmed all seven fixes (1 to 7; for 7 it noted no positive control that the
counter saw D's own write, live by reading the code). **Verdict: not safe to merge yet**, one regression from the fix
for finding 3:

| Finding | Verdict | Fix and proof (each test fails on 77ee7ea55) |
|---|---|---|
| N1 (medium, regression) Anki's blank line `<div><br></div>` could not be deleted or typed into ("bold or italic words") | Confirmed, fixed | The `<br>` of a blank line is not formatting, in the removal and the change checks; and equal counts of removed and added lines are rewrites in place. Test "Anki's blank line can be deleted or typed into" (all four of its rows). |
| N2 (low) an edited line that shares nothing with its original put its picture on a line of its own | Confirmed, fixed | The in-place pairing. Test case `<img src="x.png">uno<br>dos`. |
| N3 emptying a field with an italic line is refused | Accepted | The rule: removing a formatted line is refused. |
| Angle B again: 20 of 50 ordinary edits refused (18 before): the 2 extra are a whole-line bold heading with no colon, now refused instead of silently un-bolded; the 6 list refusals now name the layout. Anki-made blank lines were refused (N1, now fixed). | Accepted | Ebiki-made backs: 0 refusals apart from editing the credit text. |

## Third pass on a12e599c0 (2026-12-17)

N1 and N2 confirmed fixed; `deck_keepsCredit` read in all four locales (clear, no em dash). **Verdict: not safe to merge yet**:

| Finding | Verdict | Fix and proof (each test fails on a12e599c0) |
|---|---|---|
| M1 (medium, regression) deleting a blank `<br>` line refused with the credit message | Confirmed, fixed | An empty piece is a blank line, never a credit. Test "deleting a blank line is never read as removing a credit" (its three rows). |
| M2 (low) a label typed onto the unlabelled line of two rewritten ones lost the field's bold label | Confirmed, fixed | Labelled lines pair by label across moves (the design change in review 1's third pass). Test "a label typed onto the other line". |
| (low) the recording removed, its credit left pointing at nothing | Accepted | Nothing lost; the learner removed the recording on purpose and the credit line is still visible to remove. |
| Angle B with blank-line cards: 22 of 74 refused, 2 of them M1 (now fixed); Anki-made cards never refused | Accepted | No write failed to read back as typed. |

## Fourth pass on 56db14e61 (2026-12-17)

**Verdict: safe to merge: yes.** M1, M2, N1, N2 confirmed. Single-line sweep: 74 edits, 20 intended refusals, 0 wrong,
all read back. Multi-line sweep (81 edits, 2 or 3 lines): Ebiki-made and plain Anki cards 0 refusals and HTML equal
to 8b95; 6 extra refusals, all a centred line edited with its neighbour (the documented trade-off, honest message).

| Finding | Verdict | Fix and proof |
|---|---|---|
| P1 (medium) two lines edited at once moved a captioned picture onto a line of its own (an extra blank line on reopening) | Confirmed, fixed | The picture joins the new line that took its line's place (review 1, fourth pass, finding 2). Test "a picture stays with the line that took its line's place" (both of its rows; fails on 56db14e61). |

## Fifth pass on 666afcd93 (2026-12-17)

**Verdict: safe to merge: yes.** P1 confirmed fixed (reads back as typed). Multi-line sweep: 0 read-back failures;
the stricter label rule refuses no Ebiki-made back (two `Ejemplo:` lines edited, swapped, deleted, added: same output as
8b95); removing a credit while keeping its recording inside a line is now correctly refused.

| Finding | Verdict | Note |
|---|---|---|
| Q1 (low) a picture whose own line is deleted, or whose caption is fully rewritten or moved, keeps a line of its own (shown as an empty line in the editor) | Accepted | The safe choice: a picture is never given to a line it may not belong to (review 1 showed every such guess can be wrong); nothing is lost. After review 1's fifth pass a caption rewritten with no word in common also keeps the picture on its own line (test updated). |
