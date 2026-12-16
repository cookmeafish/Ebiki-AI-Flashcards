# Phase 3 answer queue: at-most-once review of the fixes (2026-12-16)

Asked by oversight before the merge. The server-half reviewer (review A) read `git diff 53ecac771..15e9aef4e`, the code
only (the fixes after the two reviews, the journey walk and the quality judge), read only, and answered one question:
do the fixes close the "card asked again offline, so answered twice" path, and do they open any new way to lose or
duplicate an answer? Its report is below, unchanged. The verdicts at the end say what was done (plan decision 19).

## The report

Verdict: no, not yet safe to merge for at-most-once. Finding 1 lets a single "Add mine too" be recorded twice after one lost reply or crash. Findings 2 and 3 are smaller gaps.

Scope: read-only review of `git diff 53ecac771..15e9aef4e`, code only; I edited nothing. Tests: `npx vitest run src/cards` passes, 204 tests, but I ran it on the worktree HEAD (9e83eebd4), which is past 15e9aef4e.

**Question 1: is the "card asked again offline" path closed?** Mostly yes. A done or dropped answer stays in `heldCardIds` until a copy read ends 10 minutes after it, and `/offline-cards` now filters by that held set. Two gaps remain:
- Reviews that never went through the outbox are not held: Study's direct path (a refusal or an uncertain card), raids and Ebi Call. An offline session built from an older copy asks those cards again.
- Such a card then comes back as `refused notDue`, not as a conflict (see finding 3). If the learner picks "Keep for later", it gets a second answer.

**Findings, most important first**

1. **HIGH: "Add mine too" can be recorded twice after a crash or a lost reply.** outboxDrain.js, sendReady's `followUp` branch, and outbox.js `settleFromRevlog`.
   - The schedule is read fresh from `cardsInfo` on every attempt.
   - The review-log row id comes from `revlogIdFor(key, answeredAt)`, the offline answer time, which is often hours before `sentAt`. `settleFromRevlog` only counts rows with `id >= sentAt - 1000`, so it never finds our own row.
   - Scenario A: the reply to `setDueDate` is lost but Anki applied it. The item goes `threw` → `uncertain`, then settles as not recorded → `pending` → resent. The second attempt reads the already moved interval and moves it again.
   - Scenario B: the server crashes after `insertReviews` but before `recorded` is saved. Same result: the second `insertReviews` fails on the duplicate id (the error is swallowed), the second `setDueDate` lands, and the item is marked `done`.
   - So the answer goes `uncertain` as intended, but it is then settled wrongly.
   - Fix, part 1: on the first attempt, save the `cardsInfo` reading into the item (for example `followUpPre`) before calling `setDueDate`. Every resend reuses it, so the call is idempotent like a correction.
   - Fix, part 2: make `settleFromRevlog` also count a row whose id equals `revlogIdFor(item.key, item.answeredAt)`. This existing gap also hits the engine's new-card fallback: an offline Again sets `days 0`, so after a crash the card is still due and gets answered again.

2. **MEDIUM: an answer can be recorded twice through the `notSaved` path.** App.jsx `sendRatingsToOutbox` and `doSyncRatingsInner`.
   - Scenario: the append is written but the reply is lost (server killed, timeout), so the page shows `notSaved`. Before the next try, the switch is turned off, or the next append gets a 409 (`noDeviceId` for that session, or `noCollection`).
   - The page falls through to the direct path and records the answer. The drain later sends the queued copy, `isConflict` sees our own direct review, and "Add mine too" makes a second review.
   - Fix: after a non-409 failure, mark those cards "maybe queued". Retry them only through the outbox, where the same key returns `existed`; never send them by the direct path while `heldCards` lists them.

3. **MEDIUM: an offline answer's `basedOnAt` is the session start, not the copy's `readAt`.** App.jsx, `basedOnAt: studyRunIdRef`.
   - Reviews made between the copy read and the session start (phone, raid, direct path) are not counted as conflicts.
   - Those cards come back as `refused notDue`, which offers "Keep for later". That sends a second answer for one study once the card is due again.
   - Fix: for a session built from the copy, set `basedOnAt = copyReadAt`.

4. **MEDIUM: a dropped answer holds its correction forever.** outbox.js `correctionHeld` and `mayRemove`.
   - `correctionHeld` waits for the answer to be `done`. A dropped answer is not done, so the pending correction waits forever.
   - `mayRemove` refuses to delete the dropped answer while that correction is still pending. Neither ever leaves, the card is held out of offline sessions for good, and the counter never clears.
   - It is safe for at-most-once, but stuck. Before this change, removing the dropped answer at once let the correction go for an answer Anki never got.
   - Fix: when an answer is dropped, drop its corrections in the same `resolve` step.

5. **MEDIUM: a correction queued behind "Add mine too" rewrites the other device's review.** outboxDrain.js, the `correctRating` branch.
   - After the follow-up is `done`, the correction steps from the pre-session `preSchedule`. That replaces the schedule set by the phone's review plus our follow-up.
   - Fix: for an answer that was a conflict, either step the correction from a live `cardsInfo` reading (saved into the item as in finding 1), or fold the corrected ease into the answer while it is still pending.

6. **LOW: `deleted` is decided differently on the follow-up path.**
   - Batch path: AnkiConnect returns `{}` for a missing card, so `!c.cardId` → `deleted` is correct. An existing card always has `cardId`, so a live card is never refused as deleted in a normal reply. One exception: if Anki's profile switches between step 3 and the send, every card reads as `deleted`. `deleted` only offers Drop, so the answers can be lost; re-check the collection key right before this read.
   - Follow-up path: `{}` is truthy, so a deleted card goes to `threw` → `uncertain` → `pending` and is retried every run without end. Use the same `!c.cardId` test there.

**Checked and fine**
- `mayRemove` deletes a done or dropped item only after a copy read ends 10 minutes later, and only when no unsettled item remains for that card. `oursFor` still sees done items, so a pending correction no longer reads our own answer as a review elsewhere.
- Status reads no longer move files (`setAside: false`).
- The damaged count from `damaged/` only reads names: no state change and no effect on sending.
- When saving a state fails inside the engine's hooks, the error is caught. The item stays `sending` and is settled from the log, so the fallback no longer answers the card again.
- Runs now merge instead of piling up. The reviewer lease keeps the drain from driving Anki's review window at the same time as the page.
- `correctionHeld` stops corrections for answers in conflict, refused or in doubt.
- `notSaved` itself never marks a card as synced, and a retry finds the same key already queued.

## Verdicts

| # | Finding | Verdict | What was done | Proof |
|---|---|---|---|---|
| Q1 gap | Reviews made outside the queue (direct path, raids, Ebi Call) are not held; such a card comes back as notDue | Confirmed only together with #3, which is already fixed | With `basedOnAt` = the copy's read time, a review made after the copy was read is a CONFLICT, never notDue, so "Keep it for later" is never offered for it. A review made before the read is in the copy, so the card is not offered. | outbox-check C (the phone-reviewed card is a conflict, nothing added) |
| 1 | "Add mine too" recorded twice after a lost reply or a crash | Confirmed, fixed | `followUpPre` saved before the first send and reused; `settleFromRevlog` also counts the row under `revlogIdFor(key, answeredAt)`. | outboxDrain "a lost reply after Add mine too moved the card..." and "a crash after Add mine too wrote its review row..." (both fail on 15e9aef4e) |
| 2 | A hand-off whose reply was lost, then the direct path records it too | Confirmed, fixed | `outboxMaybeRef` (snapshot field `outboxMaybe`): marked before the append, cleared by the queue's answer; such cards go to the queue again (same key, `existed`), even with the switch off, never the direct path; on a 409 an earlier mark is cleared only when `heldCards` does not list the card. | outbox-check D (a lost hand-off, the switch turned off, Anki opened: one review each, nothing needing the learner) |
| 3 | Offline `basedOnAt` is the session start | Not confirmed: already fixed in 53ecac771 (review B, P1) | `beginStudy` sets `studyBasedOnAtRef` to the copy's `readAt` for an offline session (App.jsx, the `/offline-cards` branch), saved in the snapshot and restored. The reviewer read only the later diff. | outbox-check C |
| 4 | A dropped answer holds its correction forever | Partly confirmed | Resolve "drop" already drops the answer's pending corrections (`dropWith`, since 53ecac771). The gap: a correction queued AFTER the drop; the drain now drops it too. | outboxDrain "a correction waits while its answer is a conflict, and is dropped with it"; "a correction queued after its answer was dropped goes with it" (new, fails on 15e9aef4e) |
| 5 | A correction after "Add mine too" rewrites the other device's review | Confirmed, fixed | The correction steps from the answer's `followUpPre`. Writing the test found a second bug: such a correction was always a conflict (the accepted review elsewhere, and the answer's own key-derived row, counted against it). Now the accepted review is the baseline and `oursFor` knows the key-derived rows. | outboxDrain "a correction of an Add mine too answer steps from that answer's reading..." (fails on 15e9aef4e) |
| 6 | "deleted" on a profile switch; follow-up path retried a deleted card forever | Confirmed, fixed | A missing card is refused as deleted only after a fresh read shows the same collection; the follow-up path tests `!c.cardId` like the batch path. | outboxDrain "every card reading as missing because the profile changed mid-send..." and "Add mine too for a card deleted since..." (both fail on 15e9aef4e) |
