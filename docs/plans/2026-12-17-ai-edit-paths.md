# Keeping card formatting on the four AI edit paths (plan, 2026-12-17)

Status: RULED 2026-12-17 (oversight): Option A, with the two conditions in section 6. Building.

Related: the Deck editor fix (`src/utils/editorSave.js` `planFieldWrite`, landed 1.107.14 at 16fd27927; reviews
`docs/reviews/2026-12-17-deck-editor-review-1.md`, `-2.md`). STATUS item 3.

## 1. The problem (same root cause as the editor)

Four paths write a card field from PLAIN text by rebuilding the whole field: `escapePlainHtml` (+ `cardBackToHtml`
when the old field had bold labels), then `keepFieldImages` to put pictures and audio back. So on every write:
- bold or italic inside a line, colours, centring and `<div>` lines are flattened (only `hasUnkeepableMarkup`,
  i.e. furigana, tables, links, is refused);
- pictures and the recording move to the end of the field;
- lines the AI did not change are rewritten too.

| Path | Where | Writes |
|---|---|---|
| Bulk edit Accept | `App.jsx` `commitAcceptedRecsNow` (around line 6320) | each changed field of each accepted rec |
| Duplicate merge | `App.jsx` merge (around line 6990) | the surviving note's fields, from the merged text of 2+ notes |
| Feedback chat `update_card` | `App.jsx` `onAction` (around line 14821) | front and/or back from the model's reply |
| Leech Doctor fix | `features/leech-doctor/LeechScreen.jsx` via `ctx.cards.rewriteField` (App line 16607) | front and/or back |

## 2. The fix: one rule, the editor's

Three paths change ONE note's field from a new text, which is exactly `planFieldWrite({ html, before, after })`:
`html` = the field as re-read from Anki now (all three re-read already), `before` = `fieldHtmlToPlain(html)`,
`after` = the AI's text. A line the AI left alone keeps its HTML byte for byte; a changed line keeps its own
wrapper, picture and bold label when the match is certain; anything that would lose formatting is refused.

`rewriteField` becomes a thin wrapper over `planFieldWrite` (it is the feature-side door), and bulk Accept and
`update_card` call the same wrapper, so there is ONE implementation.

**The audio step (found while planning; must come first).** The AI paths do not see the recording: `noteText`
(Leech Doctor, Ebi Call...) and the study snapshot strip `[sound:...]` and the credit line before the model reads the
card. Fed to `planFieldWrite`, the missing lines read as "the learner deleted the recording and its credit", and the
audio would be deleted. So, before planning: every `[sound:]` line and credit line of the current field that the AI's
text does not contain is put back into `after` at its original place (an AI path never removes audio; only a person
in the editor can). A test pins it: an AI rewrite of a back with a recording keeps the recording and credit byte for
byte.

**Merges are different** (they combine several notes): the survivor's field is the base (`html` and `before` from the
survivor), the merged text is `after`; lines that come from the deleted note are insertions (plain, labelled like the
field), and the deleted note's pictures and recording keep coming over by the existing `keepFieldImages(...,
{ oneSound: true })` step on the planned result. A formatted line of the DELETED note is not carried as formatting
(it was never in the survivor): the merge keeps its refusal for that case (`deck_mergeOtherType`-style message,
a new key naming formatting).

## 3. What the learner sees on a refusal

Each path already has a "not applied" outcome to reuse:
- Bulk Accept: the per-note failure row (`failures.push({ noteId, error })`), with the editor's texts
  (`deck_keepsFormatting`, `deck_keepsLayout`).
- `update_card`: the verified receipt (`fbr_*`), new key `fbr_cardKeepsFormatting`; the model is never told it
  changed the card.
- Leech Doctor: its `setDone(... 'markup')` state, extended with `'formatting'` and its text.
- Merge: the merge failure row.

## 4. The decision for oversight: flat refusal, or "Apply anyway"

**Option A, flat refusal** (as the editor). A note whose change would lose formatting is not written; the learner is
told which card and what to do (edit that line in Anki, or remove its formatting first).
- Gain: one rule everywhere; no new UI; nothing is ever lost without the learner seeing it first; cheap (reuses the
  engine, the four outcome slots, the texts).
- Cost: AI rewrites change many lines at once, so on cards with formatting they will be refused more often than
  editor saves (the editor's sweep: 0 refusals on Ebiki-made and plain Anki cards, refusals only where a styled line
  changes with its neighbour). A learner with heavily formatted cards may find bulk edit mostly refused. To measure in
  the build: the refusal rate of real AI rewrites (the bulk-edit fixtures and invented formatted decks).
- Size: about a day with tests and the real-app check.

**Option B, show and choose.** The note is not written yet; the learner sees which lines would lose what ("line 2:
bold on 'perro'", "line 4: centred") with **Apply anyway** (writes the old flattening, knowingly) and **Keep my card**.
- Gain: the learner decides; heavily formatted decks stay usable with bulk edit.
- Cost: four new review surfaces (bulk review panel per rec, a confirm dialog for `update_card` raised from a chat
  action, the Leech Doctor card, the merge panel), each needing the CLAUDE.md "angles, build whole, judge" process
  (it is new UI); `planFieldWrite` must report WHAT each refused line would lose (a new, tested output); "Apply anyway"
  brings back the exact destructive write this work removed, so it needs its own tests. About 3 to 4 days.

**Recommendation: A now, B later only if measured refusals show it is needed.** A ships the safety for every path
at once with the reviewed engine; B can be added on top without changing A (B is A's refusal plus a button). If B is
chosen now, I would build it for bulk Accept first (the only path writing many cards at once) and keep A for the other
three.

## 5. Done when

- Each of the four paths writes through `planFieldWrite` (merges as in section 2); `rewriteField` is its wrapper.
- Tests (fail on today's code): per path, a field with a bold label, an italic word on an unchanged line, a `<div>`
  line layout, a picture mid-field and a recording with credit: unchanged lines byte for byte, the recording and
  credit kept when the AI text omits them, a formatted changed line refused with that path's message.
- The real-app check extended (`dev/fake-anki/`) for bulk Accept and Leech Doctor with write counting; screenshots
  of each refusal looked at, desktop and phone.
- Two independent reviewers given the code (data safety), then oversight, before the merge.

## 6. Ruling (oversight, 2026-12-17): Option A, with two conditions

1. **A refused suggestion is never thrown away.** Beside the refusal message, the learner sees the AI's suggested text
   with a Copy button, so they can apply it in Anki themselves. Every path: bulk Accept (in the rec's row), the
   feedback chat receipt, the Leech Doctor card, the merge failure row.
2. **Measured, locally, counts only.** Per path (`bulk`, `merge`, `chat`, `leech`): how many suggestions were applied
   and how many refused (by kind: markup, formatting, layout, credit). Kept on this computer only
   (`platform.kv('ebiki-ai-edit-counts')`), never card text, never sent anywhere. Shown nowhere in the UI for now;
   readable for a report.
   **Trigger for Option B:** when, on real use, more than 20% of bulk Accept suggestions are refused (over at least 50
   suggestions), Option B for bulk Accept goes back to oversight. The same rule for any other path that reaches 50.

Order of work: the recording step and its test land FIRST, before any path is switched over. Then the paths, each
with its tests, the copy button and the count. Then two independent reviewers given the code (it rewrites card data),
then oversight, before the merge.
