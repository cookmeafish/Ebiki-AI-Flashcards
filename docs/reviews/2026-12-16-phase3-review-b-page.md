# Phase 3 answer queue: code review B, page half (2026-12-16)

An independent reviewer read `git diff bfc5d8133..HEAD` on branch card-store-p3plan (read only, no edits) before the
review fixes. Its report is below, unchanged. The verdicts at the end say what was done with each finding; the fixes
landed in 53ecac771 (plan `docs/plans/2026-12-16-card-store-phase3-outbox.md`, decision 16, items P1 to P10).

## The report

Read-only review of the page half (`git diff bfc5d8133..HEAD`). `npx vitest run src/cards src/i18n`: 259 tests pass. I edited nothing. Findings, most important first.

**1. HIGH: an offline answer can record a second review.** `src/App.jsx` `sendRatingsToOutbox` sets `basedOnAt: Number(studyRunIdRef.current)`, which is the session start (`beginStudy`, line 9872).
- Offline, the cards come from the mirror, which may have been read days before. Example: mirror read Monday, phone review of card X on Tuesday, Ebiki session Wednesday with Anki closed. X still shows as due, the learner answers it, and the phone review's id is below `basedOnAt`.
- `isConflict` (core/outbox.js:69) therefore does not flag it, and the drain records a second review on top of the phone's.
- Fix: for an offline session use the copy's read time (`offline.readAt`, or the day file's `at` when it is older) as `basedOnAt`. Keep it in a session ref that is saved with the snapshot.

**2. HIGH: a correction can land without its answer, or before it.** `correctSyncedRating` (App.jsx ~13591) queues `c-…` with `basedOnAt: Date.now()`. `nextToSend` (core/outbox.js:76-82) only skips a card whose item is `sending` or `uncertain`. An answer sitting in `conflict` or `refused` does not hold the correction back.
- If the answer is in conflict, the correction is sent anyway. It steps from the old `preSchedule` on top of the phone's review, and since `basedOnAt` is the correction time, a phone review made before the correction is not seen as a conflict.
- If the learner then picks "Add mine too", the original wrong rating is recorded after the correction and wins.
- Fix: give the correction the answer's `basedOnAt`, and have the drain hold a `correctRating` until the same card's `rating` item is `done`. Drop the correction when that answer is dropped.

**3. MEDIUM: cards show "Synced" when they are not in Anki.** `outboxWaitsFor` only reports waiting when `outboxStatus.waitingCards` lists the card. These cases show the green "Synced":
- right after the hand-off, until `refreshOutboxStatus` answers;
- after a reload, while `outboxStatus` is still null;
- after any failed status read;
- after "Keep Anki's" or "Drop it", when the answer was never recorded.

Fix: with `cs.outbox`, show "Waiting" unless a status read after the hand-off says the item is `done`. That needs the status to return the done and dropped card ids, with a separate badge for dropped.

**4. MEDIUM: offline sessions can go over Anki's new-card limit.**
- `/offline-cards` passes `waiting` into `dueFromMirror`, which removes waiting cards before `slice(0, limit)`. Each new offline session the same day brings in `newLimit` more new cards.
- The limit comes from `ebiki-new-limit` (outboxRoute.js), which is Anki's remaining new count at the last online start, not today's allowance. New cards studied online later that day are not subtracted.
- Fix: count waiting and answered-today new cards (queue 0) against the limit before slicing, and store the hint together with its Anki day number.

**5. MEDIUM: turning the switch off strands answers the learner must act on.** The drain never checks the setting. But `AnswerQueueCard` hides everything when `!on`, the header counter needs `outboxOn`, and `beginStudy` stops filtering `waitingCards`. So conflicts and refused answers become invisible with no buttons, and a waiting card can be asked again.
- Fix: show the counter and the attention list whenever there are items, and keep the `waitingCards` filter whatever the switch says.

**6. MEDIUM: a waiting card can be asked again.** In `beginStudy`, a failed `queueStatus()` gives an empty `waitingCards`, and the session asks the card again. This is a failed read used as "nothing waits".
- Fix: if the status read is not ok while the switch is on, refuse the start (offline) or read it again.

**7. LOW/MEDIUM: changing a rating can leave Anki with the old one.** The outbox path never calls `markUncertain` before `queueAppend`.
- Example: the append reaches the server, then the page reloads before `studySyncedIdsRef` is saved. The learner changes the rating to Easy. The next send hits `existed` and the card shows Easy, while the queue sends Good.
- Fix: mark the card uncertain before the append and clear it on the answer. Or have the server compare `ease` on `existed`.

**8. LOW: the 4 AM rollover is fixed.** `ROLLOVER_HOUR = 4` in overlay.js. If the user set another hour in Anki, a copy read between the two hours shifts the day by one.
- Fix: read Anki's `rollover` setting in `recordAnkiDay` and store it.

**9. LOW: the learner sees raw codes or nothing.**
- `outbox_refusedLine` shows `({reason})` as a raw English code (e.g. `noPreSchedule`) in all four languages. Map each reason to a message.
- When the queue cannot be reached, `syncGradedNow` returns `{offline:true}` and says nothing. "Save N for Anki now" then does nothing visible, and the auto-sync timer does not re-arm.

**10. LOW: offline cards can be dropped from the session.** `/offline-cards` returns `cards` only for the first 100 `ids`, but App shuffles before `slice(0,100)`. Cards outside that first 100 are silently removed by `filter(Boolean)`.

**Checked and fine:**
- Switch off by default: the ref defaults to false. The only change while off is one GET `/status` at mount.
- In-doubt cards stay out of the queue and keep the direct path.
- A refusal (409) falls back to the direct path.
- Answer keys stay the same across a reload (the run id is restored), so the server dedupes with `existed`.
- `outbox` survives `snapshotCard`.
- Practice copies (`noSync`) are never queued.
- The rolled-back clock gives null and falls back to the saved due list.
- Deck matching includes subdecks and ignores case.
- `refreshOutboxStatus` uses `tLiveRef`, so it does not read an old `t`.
- Locale keys match in all four languages (tests green) and there are no dashes in the new text.

## Verdicts

| # | Finding | Verdict | What was done (53ecac771 unless noted) | Proof |
|---|---|---|---|---|
| 1 | Offline answer can record a second review (basedOnAt = session start) | Confirmed, fixed | An offline session's `basedOnAt` is its copy's read time (`studyBasedOnAtRef`), saved in the snapshot and restored. | outbox-check C: the phone-reviewed card got nothing added |
| 2 | Correction can land without its answer, or before it | Confirmed, fixed (same fix as review A #2) | `forKey`, `correctionHeld`, `dropWith`; the correction takes the answer's `basedOnAt`. | outboxDrain "a correction waits while its answer is a conflict, and is dropped with it" |
| 3 | Cards show "Synced" when not in Anki | Confirmed, fixed | `outboxBadge`: "Waiting" until a status read asked after the hand-off says otherwise; a dropped answer shows "Not added to Anki", kept on the card across a reload (e7f594a1a). | outbox-check B: each graded card says "Waiting for Anki"; quality judge item B |
| 4 | Offline sessions can go over the new-card limit | Confirmed, fixed | `dueFromMirror` counts waiting new cards against the limit before slicing. The limit hint is still the last online start's remaining count (not tied to Anki's day number): accepted, it can only be lower than or equal to today's allowance on the same day. | overlay "new cards answered offline and still waiting count against the limit: a second session never adds a fresh batch" |
| 5 | Switch off strands answers that need the learner | Confirmed, fixed | Counter, polling, the Settings list and the waiting filter follow the items, not the switch. | quality judge item 5 |
| 6 | Failed status read lets a waiting card be asked again | Confirmed, fixed | A failed read refuses the start (`outbox_statusUnread`). | App path; journey walk item 6 PASS |
| 7 | A changed rating can leave Anki with the old one | Confirmed, fixed differently | The server answers `existedAs` (the queued rating) and the card shows the rating Anki will get. | outboxRoute test answering `existedAs` with the queued rating |
| 8 | 4 am rollover is fixed | Confirmed, accepted as a known limit | Anki's default; written in the plan (decision 16, P8). A different hour shifts an offline day by one only for a copy read between the two hours. | plan |
| 9 | Raw codes or nothing shown | Confirmed, fixed | Every refusal reason is worded (`notDue`, `noPreSchedule`, and `deleted` from e7f594a1a); an unreachable queue says so and retries in 61 s. A failed save says "could not be saved" (e7f594a1a). | journey walk item 19 re-judged PASS |
| 10 | Offline cards dropped past the first 100 | Confirmed, fixed | `/offline-cards` caps ids and cards together at 500. | route code (`/offline-cards` caps ids and cards together at 500); not unit tested |
