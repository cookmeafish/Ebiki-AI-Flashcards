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


## Second pass (`git diff 9e83eebd4..c0470af5f`), unchanged

Verdict: no, not yet safe to merge for at-most-once, because of finding A. Finding A is the only one I would hold the merge for; B and C are small fixes worth taking in the same pass. I edited nothing; this is a read of `git diff 9e83eebd4..c0470af5f` plus the surrounding code in c0470af5f.

**Status of my six findings**
1. Closed for a lost reply or a crash. `followUpPre` is saved before the first send, so a resend writes the same interval. `settleFromRevlog` and `oursFor` now recognise our own key-derived review row, so the resend is settled as recorded. The fix opens one new risk (A below).
2. Closed. A card whose hand-off got no reply never takes the direct path. The `ratingsToSync` reassignment is correct: `directOnly` excludes both marked and already-handed cards, and the switch-on case returns before the direct path. The marks survive a reload, and `runId` is restored from the snapshot, so a retry uses the same key and gets `existed`.
3. Closed. `beginStudy` sets `studyBasedOnAtRef` from `r.readAt` on the `/offline-cards` branch (Appc.jsx:9915), keeps it in the snapshot, and both the answer and the correction appends use it.
4. Closed while the dropped answer's file still exists (`dropWith`). One gap remains (B below).
5. Closed. The correction steps from the answer's `followUpPre`, and its conflict baseline is the accepted `otherReview.id`.
6. Closed. "Deleted" is decided only after `sameCollection()`. A follow-up uses the `!c.cardId` test, so an `{}` reply reads as missing.

**New findings, most important first**

**A. MEDIUM: a saved `followUpPre` can overwrite a later review from another device.** outboxDrain.js, the `followUp` branch, and outbox.js `isConflict`, which returns false for any `recordAnyway` item.
- Scenario: "Add mine too", then `followUpPre` is saved. `setDueDate` throws because Anki closes. The item goes `uncertain`, finds no row, and goes back to `pending`.
- Days later the phone reviews the card again. The next run skips the conflict check and steps from the old `followUpPre`. That rewrites the schedule the phone's newer review set, the overwrite finding 2 of my last pass warned about, now through "Add mine too".
- Before this change, the follow-up read the schedule fresh on each attempt (which caused double steps); now it can be stale.
- Fix: give the follow-up the same baseline as the correction. Check conflicts for reviews newer than `otherReview.id` and not ours, instead of skipping the check. If there is one, return the item to `conflict` and clear `followUpPre`.

**B. LOW-MEDIUM: a correction queued after its dropped answer was removed is sent anyway.** outbox.js `correctionHeld`: an answer missing from disk means "free to go".
- Scenario: the learner drops a conflict from Settings or another window. More than 10 minutes later, once the copy is read, `mayRemove` deletes the dropped answer.
- The learner then overturns that card's grade in the still-open session. `correctSyncedRating` does not check `outboxDropped`; the mark is set only in the window that clicked. The correction finds no answer and goes out.
- Result: a correction review added to a card that never got our answer, stepped from the pre-session schedule.
- Fix, either:
  - keep a small tombstone (key and outcome) when an answer is removed, and have `correctionHeld` or the drain drop a correction whose answer's tombstone says `dropped`;
  - or have `/append` refuse a correction whose `forKey` is not in the queue and was never done.

**C. LOW: a card can stay marked for the whole session, and its answer can be lost when the session ends.** App.jsx about line 13628.
- After a 409, an earlier mark clears only if `heldCards` does not list the card. `heldCards` is per card, not per key, so another session's `done` or `dropped` item for that card keeps the mark. A failed `queueStatus` does too.
- While the 409 lasts (`noDeviceId` lasts the whole server session), the card is retried through the queue, never sent directly, never handed.
- `exitStudy` and `beginStudy` clear the marks, and the answer may never be recorded.
- This is not a double. It is a quiet loss, unless the exit's unsynced warning catches these cards; I did not check that.
- Fix: have `/status` report the held keys (`r-<run>-<card>`) and clear by key. When a card stays marked at exit, say so instead of dropping it.

**Checked and fine**
- Saving `followUpPre` before the send: a failed save throws before anything goes to Anki (the run fails, nothing is sent), and a crash after the save reuses the same reading.
- `sameCollection()` in the middle of a send under the lease: it runs before any batch item is marked `sending`. A busy or failed refresh reads as "not the same", so the safe outcome follows: the batch stops, and nothing is refused as deleted. It never re-enters the drain, and the reviewer lease is not needed for the mirror read. Its only cost is time: a full mirror refresh holds the lease.
- `dropWith` is legal only from pending, conflict or refused, never from `sending` or `uncertain`.
- A correction of an "Add mine too" answer: the follow-up's own row is in `oursFor` through the key-derived id, so it is not a false conflict.
- The `notSaved` return with the switch on never reaches the direct path. With the switch off, only the marked cards are kept from the direct path.

## Verdicts (second pass)

| # | Finding | Verdict | What was done | Proof |
|---|---|---|---|---|
| A | A kept follow-up's saved reading steps over a later review elsewhere | Confirmed, fixed | A follow-up and a correction of one are checked for reviews newer than the accepted `otherReview.id`; one found makes the item a conflict again and clears `recordAnyway` and `followUpPre`. | outboxDrain "a kept follow-up never steps over a review made elsewhere after the one the learner accepted" (fails on c0470af5f) |
| B | A correction queued after its dropped answer was removed is sent | Confirmed, fixed | `removeItem` leaves `outbox/dropped/<key>` for a dropped answer (30 days, pruned by the holder); the drain drops a correction whose answer is gone and marked dropped. | outboxDrain "a correction queued after its dropped answer was removed goes too" (fails on c0470af5f) |
| C | A mark cleared by card, not key; a quiet loss at exit | Confirmed, fixed | The status lists every key; the page clears its mark by `r-<run>-<card>` and locks a card found in the queue as handed over. A sync that leaves only marked cards answers "not saved", so `exitStudy` asks before leaving. | outboxDrain "the status lists every answer key on disk" (fails on c0470af5f); outbox-check D |


## Third pass (`git diff c0470af5f..b9919e648`), unchanged

Verdict: yes, safe to merge for at-most-once. A, B and C are closed, and I found nothing new of medium severity or higher. Three low-severity edge cases remain, listed below as follow-ups.

This is a read-only review of `git diff c0470af5f..b9919e648`; I edited nothing.

**A. Closed.** A follow-up (an "Add mine too" answer) and its correction are now checked against `max(basedOnAt, otherReview.id)` with `recordAnyway` off.
- A newer review from another device sends the item back to `conflict`.
- That transition clears `recordAnyway` and `followUpPre`, so an old reading can no longer step over the phone's later review.
- The check runs in `runOnce` before the lease, and the follow-up's own key-derived row is still counted as ours.

**B. Closed.**
- `removeItem` writes the `dropped/<key>` marker before it unlinks the answer. A failed marker write throws, so the item stays and nothing is lost.
- The drain drops a correction whose answer is gone but has a marker.
- Marker names pass `KEY_RE`. Only the lock holder prunes them. Growth is bounded by the number of drops, each kept 30 days.

**C. Closed.**
- On a 409, a mark is now cleared by its own key, never by card.
- A key the queue holds is locked as handed over.
- When only marked cards remain, the result is `notSaved`, so `exitStudy` asks before leaving instead of losing them quietly.
- With the switch on, a `notSaved` reply still returns before the direct path.

**Low-severity edge cases (none needs to block the merge)**
1. **An absent key can mean "never queued" or "already sent and removed".** App.jsx, the C branch.
   - Scenario: a hand-off's reply is lost, the queue sends an Again answer, and the done item is removed after the copy is read 10 minutes later. A later append then gets a 409. The key is now absent, so the mark clears and the card takes the direct path. A learning card is due again by then, so the reviewer answers it a second time.
   - The same happens for a removed dropped answer: the direct path records an answer the learner dropped.
   - It needs a lost reply, then a lasting 409, then 10 or more minutes.
   - Fix: also report keys from the `dropped/` markers and the recent `outbox-log.jsonl` lines in `keys`.
2. **A failed read of the markers counts as "no markers".** outboxFs.js `droppedKeys`.
   - Any `readdirSync` error, not just ENOENT, returns an empty set. A correction of a dropped, removed answer then counts as free to go.
   - Fix: return a failure for anything but ENOENT, and in that case hold such corrections.
3. **Pre-existing: "Add mine too" on a correction conflict.**
   - The correction steps from the old reading (the answer's `followUpPre`, or the session's `preSchedule`). That replaces the newer review instead of adding to it.
   - Also, a follow-up whose `setDueDate` was applied but whose review row was never written settles as not recorded, can turn into a conflict, and if dropped leaves our interval change in Anki with no review row.
   - Neither records an answer twice; both are about the meaning of the schedule.

**Checked and fine**
- The conflict move is legal only from `pending`, so it cannot catch an item in `sending` or `uncertain`.
- `keys` lists every state, including `done` and `dropped`.
- The page clears marks with the same `run` that built the key.
- The final file name only ever appears whole: append writes a temp file and then links it. So a status read cannot see a half-written answer and miss its key. The one exception is the exFAT fallback, which is negligible.

Verdicts on its lows: 1 and 2 fixed (plan decision 19, third pass; two drain tests that fail on b9919e648); 3 recorded as a known limit (no double answer).
