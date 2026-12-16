# Phase 3 answer queue: code review A, server half (2026-12-16)

An independent reviewer read `git diff bfc5d8133..HEAD` on branch card-store-p3plan (read only, no edits) before the
review fixes. Its report is below, unchanged. The verdicts at the end say what was done with each finding; the fixes
landed in 53ecac771 (plan `docs/plans/2026-12-16-card-store-phase3-outbox.md`, decision 16, items S1 to S9).

## The report

Review of the server half of the answer outbox (`git diff bfc5d8133..HEAD`). `npx vitest run src/cards` passes: 12 files, 187 tests. I edited nothing. Findings, most important first:

**1. HIGH: the drain and the page can drive Anki's review window at the same time, so the wrong card gets answered.** outboxDrain.js:136 → record.js:60-80. `srs.*` serializes rating writes only inside one page (src/cards/index.js:65). The drain runs from the server on a 1-minute timer and after every append, with no shared lock. Raids, Ebi Call, the refused fallback and the "uncertain keeps the direct path" case still record through /api/anki → guiDeckReview at the same time.
- Scenario: the drain reads card X from guiCurrentCard. A raid's `recordReviews` answers X first. The drain's `guiAnswerCard({ease})` then answers whatever card is now current: someone else's card gets our grade, and X gets two answers.
- Fix: one server-side mutex around every reviewer-driving sequence (the drain's recordRatingsWith/correctRatingWith runs, and /api/anki calls for gui*, answerCards, setDueDate, insertReviews), or send every write through the drain whenever the switch is on.

**2. HIGH: a correction is sent even when its rating never reached Anki.** outbox.js:76-83 and outboxDrain.js:96-131. `nextToSend` holds a card back only while another item is `sending` or `uncertain`. A correction (`c-<run>-<card>`) whose rating (`r-<run>-<card>`) ended in `conflict`, `refused notDue` or `dropped` still goes out. Its `basedOnAt` is `Date.now()` at the moment of correction (App.jsx:13593), so a phone review between the session start and the correction is not flagged.
- Scenario: offline, answer Again, then correct it to Good. The phone reviewed the card that morning after the session started. The rating becomes a conflict, but the correction passes and sends `setDueDate <ivl>!` + `insertReviews` from the stale preSchedule. That overwrites the phone's schedule with a correction of an answer Anki never got. The page path forbids this (`notOurs`).
- Fix: send a correction only once the rating with the same run and card is `done`. If that rating is conflict or refused, put the correction in the same state; if the rating is dropped, drop the correction too.

**3. MEDIUM: a false conflict on our own answer.** outboxDrain.js:44-48 and 58. `oursFor` knows our own review-log rows only through `done` items still on disk, and step 2 deletes a `done` item once `mirrorReadAt() > changedAt`. The mirror refreshes on its own timer, so that can happen between the run that sent the rating and the run that sends the correction (the next interval).
- Scenario: the rating is sent at t3, the mirror refreshes, and the done item is removed. The correction's check then sees our own row (id t3 > basedOnAt t2), which is no longer in `ours`, and marks it a conflict. The learner is asked about a "review elsewhere" that was their own; choosing Drop loses the correction.
- Fix: keep a done item until no other item for the same card remains, or store the rating's sent window on the correction.

**4. MEDIUM: answers can be stamped with the wrong collection.** outboxRoute.js:97-107. `collectionKey` is the mirror's current key at append time, not the collection the session's cards came from.
- Scenario: a session starts on profile A. Anki switches to profile B and the mirror re-keys. Answers appended afterwards are stamped B, and the drain sends A's card ids to B. If B is a copy or restore of A, the ids match and the answers land in the wrong profile. Otherwise they come back as `refused notDue`, and "keep for later" can never succeed.
- Fix: the page sends the key its cards were read under (the mirror's `key` is already in the /offline-cards reply, or comes from a read at session start), and the server refuses a mismatch with 409.

**5. MEDIUM (needs a full disk or a write error): a hook that throws makes the fallback answer the card a second time.** record.js:139 → 141. `hooks.recorded` → drain `step` → `writeItem` can throw (ENOSPC, EPERM). In the fallback, that throw lands in the outer `catch {}`. After answerCards succeeded the card is no longer new, so the nudge path answers it again in the review window.
- Fix: in the drain's hooks, catch write errors and remember them (the item stays `sending` on disk and is settled from the log next run), or call the hooks outside the try blocks in record.js.

**6. LOW-MEDIUM: with the switch off, behaviour still changes.** vite.config.js `afterMirrorRefresh` runs `recordAnkiDay` on every live mirror read: two whole-collection `findCards` calls (`is:due`, `prop:due=0 is:review`) plus an `anki-day.json` write. It is gated on the lock, not on the switch.
- Fix: run it only when `enabled()` is true. Append is also accepted with the switch off (outboxRoute.js:95); that is fine if intended, but say so in the plan.

**7. LOW: drain runs pile up.** outboxDrain.js:162-165. Every append and every timer tick adds another run to the chain; each one does a full mirror refresh while answers wait. Fix: if a run is already queued, return it instead of adding another.

**8. LOW: non-writer servers move files.** `status()` (outboxDrain.js:168) and `adoptOutboxes` (run at start on any server) can rename or unlink files without holding the lock. readItems defaults to `setAside: true`. Fix: pass `setAside: false` in `status()`, and run the adoption only on the lock holder.

**9. LOW: leftover temp files are never cleaned.** `<key>.json.<pid>.<rand>.tmp` files left by a crash during `appendItem` stay in `outbox/` forever (readItems skips them). Fix: delete `.tmp` files older than `BUSY_MS` on the writer's read.

**Checked and fine:**
- `appendItem` creates each file exclusively (link or `wx`), so a repeated append does not overwrite and a torn file never sits under its real name.
- A failed folder listing is an error, never an empty outbox; damaged files are set aside, and fresh ones (under 10 s) are skipped.
- Every key goes through the same `KEY_RE`, so no path is built from raw input.
- An item marked `sending` before a crash is settled from the review log; a `threw` → `uncertain` item is never resent blindly.
- The fallback's review-log id is derived from the key, so a resend writes the same row.
- The route sits behind `apiRequestAllowed` and `limitBody` (its own 1 MB cap plus 500 items), and page fields are picked from a whitelist.
- The log file rotates at 2 MB, so it stays under about 4 MB.
- Resolve and send-anyway are writer only, and a malformed item throws before it is stored.

## Verdicts

| # | Finding | Verdict | What was done (53ecac771) | Proof |
|---|---|---|---|---|
| 1 | Drain and page drive Anki's reviewer at once | Confirmed, fixed | `src/cards/anki/reviewerLease.js`: one driver at a time. Page reviewer calls through `/api/anki` hold a 5 s lease; the drain waits for a quiet page (60 s cap, else `waiting`). | reviewerLease.test.js (4 lease cases and the action list, added with this record); outboxDrain "the send waits while the page drives the reviewer, and the page waits while the drain sends" |
| 2 | A correction is sent though its answer never reached Anki | Confirmed, fixed | The correction carries `forKey`; `correctionHeld` holds it while its answer is not done; `dropWith` drops it with a dropped answer; its `basedOnAt` is the answer's. | outboxDrain "a correction waits while its answer is a conflict, and is dropped with it" and "once its answer is in Anki the correction goes, and its own answer in the log is never read as a review elsewhere" |
| 3 | False conflict on our own answer after a done item is removed | Confirmed, fixed | `mayRemove`: a done item stays while any other item for its card is open. Later tightened (decision 17): it also stays until the copy is read 10 min after it. | outboxDrain "once its answer is in Anki the correction goes, and its own answer in the log is never read as a review elsewhere"; "a done or dropped answer keeps its card out of sessions until the copy is read well after it" |
| 4 | Answers stamped with the wrong collection | Confirmed, fixed | The page sends the collection its session read; a mismatch is 409 `collectionChanged` and the answers take the direct path. | outboxRoute test answering 409 `collectionChanged` |
| 5 | A hook that throws makes the fallback answer twice | Confirmed, fixed | `settle` catches a failed state write; the item stays `sending` and the next run settles it from Anki's log. | outboxDrain "a full disk after Anki recorded the answer: the item stays sending and the next run settles it from the log" (fails without the fix) |
| 6 | Switch off still reads Anki's day | Confirmed, fixed | `afterMirrorRefresh` runs only with the switch on (`outboxEnabled`), and once at the moment it goes on (`onEnabled`). Append with the switch off stays accepted on purpose: answers saved before it went off still go in. | outbox-check "Anki's day was read with the mirror"; plan decision 16 S6 |
| 7 | Drain runs pile up | Confirmed, fixed | Asks made while a run is going join one waiting run; Send anyway keeps its own. | outboxDrain "asks made while a run is going join one waiting run instead of piling up" |
| 8 | Non-writer servers move files | Confirmed, fixed | `status()` reads with `setAside: false`; adoption runs only on the lock holder. | outboxDrain "reads without moving anything: a damaged file is counted, never set aside, by a status read"; outboxFs adoption tests |
| 9 | Leftover temp files never cleaned | Confirmed, fixed | The holder's read deletes `.tmp` files older than `BUSY_MS`. | outboxFs "the holder clears a temp file left by a crash mid-append once it is old; a fresh one and a reader leave it" (added with this record) |
