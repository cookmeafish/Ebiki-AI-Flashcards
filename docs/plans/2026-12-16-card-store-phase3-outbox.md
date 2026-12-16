# Card store Phase 3: answers through the outbox, studying from the mirror, offline

status: open (approved by oversight 2026-12-16 with three additions, decisions 7 to 9; building)

Parent: [own card store](2026-12-16-own-card-store.md), Task 6. Built on
[Phase 2 mirror](2026-12-16-card-store-phase2-mirror.md) and [Phase 3 prerequisites](2026-12-16-card-store-phase3-prereqs.md).
Owner answers A1 (Anki is the one master) and A2 (portable modules) apply.

## The five recorded conditions (oversight), each with the test that proves it
Nothing here writes a single answer to an outbox until all five pass.

| # | Condition | Test that proves it (fails first, then passes) |
|---|---|---|
| G1 | The outbox never relies on the writer lock's takeover mutex alone. | `outboxStore.test.js` "two writers append at once": two adapters on one folder append 200 answers each, interleaved, with the lock flipping between them mid-run; every answer is on disk exactly once and none is overwritten. Appends are one file per answer created with an exclusive create (`wx`), so two servers can never clobber each other, lock or no lock. Only the drain needs the lock, and it re-checks the lock before every send. |
| G2 | A server with no device id records no answer to an outbox, and the app says so before studying. | `outboxRoute.test.js` "no device id": the append route answers 409 `{code:'noDeviceId'}` and writes nothing; `dev/data-fixtures/outbox-check.mjs` step 2 starts a server with an unreadable machine id and sees the start screen notice (`cs_noDeviceId`) BEFORE the first card, with no answer accepted. |
| G3 | A server that only reads never treats the mirror as its own Anki. | `outboxDrain.test.js` "collection key": an item stamped with key K is never sent while the live Anki answers key K2 (another profile, a replaced collection); it stays `pending` with `wrongCollection`, nothing is marked refused. `mirrorRead.test.js`: study reads come from the mirror only when the mirror's key is this computer's current key; a reader server never refreshes or writes the mirror. |
| G4 | A read-only computer never takes an answer and drops it. | `outbox-check.mjs` step 4, two simulated machines on one shared app folder plus a second server on one of them (3 servers, 2 Ankis faked), all three answering 50 cards each: every one of the 150 answers ends either in the right fake Anki's review log exactly once or in an outbox that its own writer will send (counted by key); none in another machine's outbox, none lost. |
| G5 | An outbox left by a renamed computer is adopted and drained. | `outboxStore.test.js` "renamed computer": answers queued in `host-<old>/outbox/` whose identity names this machine's hash are moved into this machine's outbox (exclusive create, then the old file removed) and drained once; a `host-*` folder of ANOTHER machine hash is never touched. `outbox-check.mjs` step 5 repeats it with a real server restart under a new host name. |

## For the owner, in short
- **What changes:** studying no longer stops when Anki is closed. Answers are kept safely on this computer and go
  into Anki when it opens, each exactly once. Anki is still the record.
- **If the phone got there first:** Ebiki never forces its answer over a review Anki already has. It keeps Anki's,
  shows the card in a short list, and asks.
- **Without internet or an AI key:** saved questions, then questions made from the card itself, then a flip card.
- **Risk:** a card answered twice (the worst case: intervals compound). Every rule below exists to stop that.

**Goal:** in Anki mode, every answer goes through a durable per-machine outbox drained by the one writer server,
studying continues from the mirror while Anki is closed, and nothing is lost, doubled or forced over Anki.
**Done when:**
- G1 to G5 tests pass (table above);
- `npx vitest run`, `npx vite build`, `npm run smoke`, `device-registry-check.mjs`, the mirror check and the new
  `outbox-check.mjs` pass;
- the phone scenario of the User journey passes in the real app against the fake AnkiConnect (Task H);
- two independent reviews, each given the CODE (not this plan's conclusions), every high and medium fixed;
- a journey walk of the real app against "User journey" by an agent that did not build it, every item pass;
- oversight has seen it before the merge.
**Approach:** below. **Confidence:** 7/10. Main risks: the reviewer-window answering run from the server (same code
as today, new caller) and the upgrade from a live session with unsent ratings.

## Decisions (and why)
1. **The answer engine is today's, moved, not rewritten.** `recordRatings` / `correctRating` (src/cards/anki/index.js
   lines 506 to 719) move into `src/cards/anki/record.js` taking `ask(action, params)` instead of `ankiRequest`.
   The page keeps calling them through `srs.*` (unchanged behaviour while Anki mode is live and the outbox is off),
   the server drain calls the same code with its own `ask` to AnkiConnect. Every at-most-once rule (reviewer first,
   `markUncertain` BEFORE each call, a thrown call never retried, revlog `ease >= 1` settle, the not-due guard, the
   one-step fallback from `preSchedule`) stays in ONE place. AnkiConnect v1 `scheduling.answer` stays a later option.
   Revlog ids of the fallback paths become key-derived (`revlogIdFor(key)`), never `Date.now()+n`.
2. **One file per answer, not one append-only file** (parent plan said `anki-outbox.jsonl`). `outbox/<key>.json`,
   created with an exclusive create: G1 without the mutex, G4 for a second server on the same machine (it appends,
   only the lock holder drains), and a torn write damages one answer, never the queue. State changes (`sending`,
   `uncertain`, `done`, `conflict`, `refused`) are written ONLY by the lock holder through `writeFileAtomic` into the
   same file, re-reading it first.
3. **The outbox lives in this machine's store folder** (`.ebiki-store/machine-<hash>/outbox/`), machine-local, never
   on the data share, never in a JOIN, backup or offline reconcile.
4. **Send only after Anki has pulled AnkiWeb** (angle e, most dangerous): when the AnkiWeb probe says signed in, the
   drain runs `sync` and waits for it before the first send of a run; if the sync fails the queue waits with
   `waitingAnkiWeb` and a "Send anyway" button. Signed out: no wait.
5. **The conflict rule is one sentence:** an item is a conflict when Anki's review log for its card holds a real
   answer (`ease >= 1`) newer than `basedOnAt` (when Ebiki read the card state the question was built from) that is
   not ours (not one of our uncertain-send windows, not a key-derived id). Checked right before each send, after the
   AnkiWeb pull. "Record it anyway" adds one follow-up review stepped from Anki's CURRENT interval (the correction
   path), never a second full answer.
6. **A card with a waiting answer is not offered again** until that answer settles (one card never has two pending
   answers); the due list is worked out from the mirror against today, with waiting answers counted against the deck's
   daily limits.
7. **Default off behind a switch for one release** (`cardStore.outbox`, machine-local, Settings > Cards & Anki and the
   cheat card): the shadow period of Phase 2 repeated for writes. **Turning it on by default is ON ONLY WITH THE
   OWNER'S OK** (a change the learner sees); after a clean shadow log the plan asks, it never flips itself.
8. **Settled items do not pile up** (oversight, 2026-12-16): a `done` item is deleted once the mirror refresh after
   its send shows the card's new state (the revlog settled it); a `dropped` item is deleted at once. Before deleting,
   one line goes into `outbox-log.jsonl` (key, card, outcome, time; no card text), capped at 2 MB and rotated to
   `.old` like the mirror log. Test (`outboxStore.test.js` "bounded"): after 500 answers sent and settled, the outbox
   folder holds 0 item files and the log stays under its cap.
9. **"Send anyway" skips ONLY the AnkiWeb wait** (oversight, 2026-12-16): the conflict check (decision 5) and the
   collection-key check (G3) still run on every item. Test (`outboxDrain.test.js` "send anyway still checks"): with
   AnkiWeb unreachable and a newer phone review already in the local revlog, Send anyway turns that item into a
   `conflict` and sends nothing for it; an item for another collection stays `pending`.

10. **A card Anki no longer shows as due is `refused` (reason `notDue`), never silently done** (stricter than today's
    page path, which counts it as recorded; accepted by oversight 2026-12-16, named in the merge message). The learner
    can ACT on it: one plain line why, "Drop it" or "Keep it for when Anki shows the card again" (`keepForLater`: back
    to pending with `waitDue`; the drain sends it only once Anki lists the card as due, else it waits, never refused
    again in a loop).

11. **Anki's day is read, not guessed.** After each LIVE mirror refresh the lock holder stores `anki-day.json` (Anki's
    day number, from a card with `prop:due=0`, and the `is:due` list as a fallback), keyed by the collection. Offline,
    `dayNumberNow` advances it by the 4 AM rollover; a clock that went back means "unknown", and then only the stored
    due list counts. New cards offline: up to the deck's new-card count saved at the last online start
    (`ebiki-new-limit`), unknown = none.
12. **`pickOfflineQuestion` was dropped.** Only Anki is closed, not the AI: questions come from the normal generator
    (and saved sets when question reuse is on), so a second picker would only differ from Study.
13. **No upgrade conversion (Task G is not needed).** The outbox is new storage that nothing older reads. A stored
    session snapshot from an older build syncs through the page path as before; its uncertain cards always keep the
    direct path (its revlog check), never the queue. A rollback leaves `.ebiki-store/.../outbox/` untouched (an older
    build never reads it), and the waiting answers are sent once this build runs again.
14. **Built differently from the tasks above:** the page reaches the queue only through the card layer's `answerQueue`
    capability (`queueStatus`, `queueSetOn`, `queueAppend`, `queueResolve`, `queueRun`, `queueDecks`,
    `queueDueCards`; `cards.test.js` forbids `/api/anki*` in app code). Two more routes: `GET /decks` (deck names
    from the copy while Anki is closed) and `POST /run` (the page saw Anki come back). The queue card lives in
    Settings > Anki & audio (`AnswerQueueCard.jsx`). The header counter opens it. While Anki is closed the sync button
    reads "Save N for Anki now" and graded cards say "Waiting for Anki", never "Synced".
15. **Task H, as run:** `dev/fake-anki/outbox-check.mjs` (30 checks) covers steps 1, 3 (Anki closed between sessions,
    then reopened) and 6 (the phone scenario), plus the screenshots. Unit tests cover the rest: G2 no device id and no
    collection (`outboxRoute.test.js`), G4 a reader server appending (same), G1 two processes appending at once and a
    damaged file (`outboxFs.test.js`), G5 adoption (same), another collection (`outboxDrain.test.js`), a full disk
    mid-batch (`outboxRoute.test.js`: 503, no torn file, the resend keeps each answer once). Step 10 is moot
    (decision 13). Not covered in the real app: Anki killed in the middle of a send (a unit test covers a crash mid-send: an
    answer left "sending" is settled from Anki's log, never sent twice).

16. **Fixes from the two reviews (2026-12-16).** Server half:
    - S1: one driver of Anki's review window at a time. `src/cards/anki/reviewerLease.js`: the page's reviewer calls
      through `/api/anki` hold it for 5 s; the drain waits for a quiet page (up to 60 s, else "waiting").
    - S2: a correction carries `forKey`, waits while its answer is not in Anki (`correctionHeld`), and is dropped with
      it. Its `basedOnAt` is the answer's.
    - S3: a done answer stays while another item for its card is open (`mayRemove`).
    - S4: the page sends the collection its session read; another one is a 409 `collectionChanged`, and the answers
      take the direct path.
    - S5: a failed state save inside the engine never throws into it. It answered a card twice through the fallback
      (a test fails without the fix).
    - S6: Anki's day is read only with the switch on, and at once when it goes on.
    - S7: runs asked for while one runs join one waiting run.
    - S8: a status read moves nothing; only the lock holder adopts.
    - S9: the holder clears stale `.tmp` files.

    Page half:
    - P1: an offline session's `basedOnAt` is its copy's read time, kept in the snapshot.
    - P3: a card shows "Synced" only after a status read asked after its hand-off. A dropped answer shows "Not added to
      Anki".
    - P4: waiting new cards count against the new-card limit.
    - P5: with the switch off, waiting answers still show, are polled, and stay out of new sessions.
    - P6: a failed status read refuses the start.
    - P7: a resend keeps the queued rating and the card shows it.
    - P9: refusal reasons are worded, and "Save now" with the queue unreachable says so and retries.
    - P10: the offline card list is capped with its ids (500).
    - Known limit (P8): the offline day rollover assumes Anki's default 4 am.
17. **Fixes from the journey walk (2026-12-16; 10 pass, 10 fail, 2 not walked).** Report:
    `docs/reviews/2026-12-16-phase3-journey-walk.md`.
    - Most serious: a card Anki already had was asked again offline (Anki took the answers and closed before the copy
      was read again). A done or dropped answer now stays, and keeps its card out of every session, until the copy
      is read 10 minutes after it (`heldCardIds`, `COPY_READ_MARGIN_MS`); the status's `waitingCards` (badge, counter)
      is unchanged, `heldCards` feeds the offline list.
    - 13: "Add mine too" is one follow-up review stepped from the card's schedule now (`setDueDate !` +
      `insertReviews`, like a correction), never the reviewer, which refuses a card the other device already moved.
    - 17: an answer for a deleted card is refused as `deleted` ("was deleted in Anki"), never "not due" with a promise
      to wait.
    - 2: the counter separates "waiting" from "need you" and is a short number on phones; Settings lists the waiting
      cards (front, rating, time).
    - 3: the start screen says how old the copy is ("as of <time>", status `copyReadAt`).
    - 7: with no AI, the fallback question uses the card's meaning line, never its whole back with labels.
    - 12: the badge is looked at again 2.5, 6 and 12 s after a hand-off (it stayed up about 20 s after Anki had it).
    - 16: the other-profile line names the profile Anki has open (`liveProfile`).
    - 19: a failed save says it was not saved (`outbox_notSaved`), never "your answers stay saved".
    - 20: a file set aside as damaged is counted for a week from `damaged/`, so the learner is told.
    - Also: a dropped answer is marked on the card (it said "Synced" after a reload); the AnkiWeb line shows only
      while answers wait; the drain's log counted "[object Object] sent".
    - Not changed, with why: 8 (first-start notice) is moot under decision 7 (off by default, the switch's own text
      explains it); the "locks into Anki in 4:57" timer with Anki closed is right with the switch on (the timer hands
      the answers to the queue); the one-second Anki banner flash and the reload that brought an old session back
      were not reproduced and stay open for the quality judge.
18. **Quality judge (2026-12-16): 17 pass, 3 fail, 2 not walked; "not yet".** It confirmed the decision 17 fixes in the
    real app (no card asked twice over three offline sessions; Add mine too = one review row). Fixed after it:
    - 1 (the blocker): the Study Session setup screen showed the full "Anki needs setting up" banner before every
      offline session (the walk's "one-second flash"). With the switch on it shows the calm line; outbox-check checks it.
    - The countdown with Anki closed says the ratings are "saved here for Anki", never "lock into Anki".
    - The deck chip is hidden until its numbers are read (a reload showed 0 · 0 · 0); Help says nothing then too.
    - The counter tooltip covers answers that need the learner; on a phone those show as ⚠ beside ⏳; the damaged line
      sits above the count.
    - Left as is: item 7's red "could not reach the AI provider" toast (true, and the question underneath is now clean);
      item 8 (decision 7); a second "Send anyway" for an "Add mine too" while AnkiWeb is still unread (it goes in as
      soon as AnkiWeb answers); the AnkiWeb pull counting for 10 minutes (Phase 3 decision, unchanged).
19. **At-most-once review of the fixes (2026-12-16, `53ecac771..15e9aef4e`; verdict "not yet").** Record:
    `docs/reviews/2026-12-16-phase3-review-c-at-most-once.md`. Fixed:
    - 1: "Add mine too" reads the card's schedule ONCE and saves it in the item before the first send
      (`followUpPre`); a resend after a lost reply steps from it, so the same interval and the same review row. A
      settle from Anki's log also counts the row under the item's key-derived id (dated at the answer, not the send).
    - 2: a page hand-off whose reply was lost marks its cards "maybe queued" (`outboxMaybeRef`, kept in the snapshot).
      They go to the queue again with the same key, even with the switch off since, and never take the direct path
      while unknown; a refusal clears the mark only when the queue's status holds no answer for the card.
    - 4 (gap): a correction whose answer is dropped goes too, also one queued after the drop.
    - 5: a correction of an "Add mine too" answer steps from that answer's reading; the review elsewhere the learner
      already accepted no longer makes the correction a conflict, and the answer's own follow-up row is known as ours.
    - 6: a card reading as missing is "deleted" only after the collection is read again and is the same one (a
      profile switched mid-send made every card read as missing); the follow-up path uses the same test.
    - 3: already fixed (P1, decision 16): an offline session's `basedOnAt` is the copy's read time.
    Proof: six drain tests that fail on the old code, outbox-check scenario D (a lost hand-off, then the switch off).
    Confirm pass on those fixes (`9e83eebd4..c0470af5f`): findings 1 to 6 closed; three new ones, fixed:
    - A: a kept "Add mine too" (and a correction of one) is checked for reviews elsewhere NEWER than the one the
      learner accepted; one found makes it a conflict again, its saved reading cleared (`transition` conflict drops
      `recordAnyway` and `followUpPre`). A follow-up kept for days never steps over the phone's later review.
    - B: a dropped answer leaves a marker (`outbox/dropped/<key>`, 30 days) when its file is removed; a correction
      queued later for it is dropped, never sent for an answer Anki never got.
    - C: the status lists every key on disk; the page clears a "maybe queued" mark by its own key (a card in the queue
      is locked as handed over). A card still in doubt makes the sync answer "not saved", so leaving the session asks.
    Third pass (`c0470af5f..b9919e648`): "yes, safe to merge for at-most-once". Its lows:
    - 1, fixed: the status keys also list answers already sent and removed (the log) and dropped ones (the markers),
      so a lost hand-off's key absent from disk is never read as "never queued".
    - 2, fixed: an unreadable `dropped/` folder is unknown, never "no markers": such a correction waits.
    - 3, known limit (no double answer, a matter of what the schedule means): "Add mine too" on a CORRECTION conflict
      steps from the old reading and replaces the newer review's schedule; a follow-up whose `setDueDate` landed but
      whose row did not, then dropped by the learner, leaves our interval with no review row.

**Lesson (oversight, 2026-12-16):** a pure module under about 60 lines whose proving reference IS the module is
written directly, not sent as a local AI ticket (Task A: the reference was smaller than its test file).

## Merge record (2026-12-16, oversight OK)

The merge is a fast-forward (no commit message of its own); this is its text.

Card store Phase 3: study with Anki closed (the answer outbox), off by default.

With the switch on (Settings > Anki & audio, per computer), answers wait in this computer's outbox while Anki is closed and go into Anki once each when it opens, after AnkiWeb has brought in reviews from other devices.
- A review done elsewhere since the session's copy is a conflict for the learner to settle.
- "Add mine too" adds one follow-up review from the card's schedule then.
- An answer for a deleted card is refused as deleted.
- Offline sessions come from this computer's copy of Anki. No card whose answer is waiting, sent recently or dropped is asked again.
- One driver of Anki's review window at a time (the reviewer lease).

The stricter notDue rule, on the outbox path only: when Anki's reviewer does not present a card and Anki says it is not due, the page's direct path counts it as already recorded and locks it. The drain instead refuses the answer as notDue, records nothing, and lets the learner keep it for when Anki asks for the card again, or drop it. It never marks it done unseen.

With the switch OFF (the default), today's page path is unchanged:
- Answers are recorded exactly as before. src/cards/anki/record.js is the old recordRatings and correctRating moved unchanged: comments only, and fallback review-log ids are still Date.now()+n. That includes the page's own notDue rule (not due = already recorded, locked).
- The drain sends nothing unless answers were saved while the switch was on.
- Anki's day is not read.
- The reviewer lease never makes a page request wait while no drain runs.

What a learner can still see with the switch off:
- One status read when the page opens.
- The switch itself in Settings.
- Two changes that apply to everyone: the deck chip in a session is hidden until its numbers are read, instead of showing 0 · 0 · 0 after a reload; and with no AI the fallback question uses the card's meaning line instead of its whole back.
- Answers saved earlier with the switch on still show, wait and go in.
- Answers whose hand-off to the queue got no reply while the switch was on are sent to the queue again, never also recorded directly.

Reviews, all in docs/reviews:
- the two code reviews (2026-12-16-phase3-review-a-server.md, -b-page.md);
- the journey walk;
- two quality judges (the second says yes);
- three at-most-once passes over the fixes (2026-12-16-phase3-review-c-at-most-once.md; the last says yes).

Oversight's ruling on the two changes everyone sees: both accepted (judge-found display fixes, recording untouched). The no-AI fallback question shows the WHOLE back, as before, when no line reads as a meaning (`fallbackMeaningText`, `src/utils/fallbackMeaning.test.js`).

Follow-up (judge item 10, not part of this change): the Deck editor's plain-text save drops bold and moves an image after the sound; present before Phase 3.

## Context (files the tasks touch)
- `src/cards/anki/index.js` 506-719 (`recordRatings`, `correctRating`), `src/cards/contract.js` (`oneStepInterval`,
  method list), `src/cards/index.js` (facade).
- `src/App.jsx` 13296-13470 (`doSyncRatings`, guards `studySyncedIdsRef`, `preSyncInfoRef`, `uncertainSyncRef`,
  `persistSyncGuards`, `syncChainRef`, `correctSyncedRating`), the study start (`beginStudy`, about 9891 to 9926), the
  session snapshot restore (about 10301).
- `src/cards/anki/mirror.js`, `mirrorRoute.js`, `src/cards/core/mirrorPlan.js`, `adapters/fsNode.js` (mirror key =
  profile + oldest note id, `readCurrentKey`).
- `src/server/writerLock.js` (`lockLooksHeld`, `storeDirFor`), `src/server/deviceIdentity.js`, `vite.config.js` device
  block (lock, identity, `lockDir`).
- `src/server/dataConversions.js` (the conversion list), `src/platform/platform.test.js` `PURE_APP`.
- Fake AnkiConnect of the mirror check (`dev/data-fixtures/`), reused and extended with a review log, profiles, a
  `sync` that brings in "phone" reviews, and a kill switch.

## Tasks (L = local AI ticket, a whole pure module with its tests, each test file under 30 s; C = written by Claude)

### Task A (L1): `src/cards/core/outbox.js`, the pure state machine + tests
`newItem({ key, kind, cardId, deck, ease, rating, answeredAt, basedOnAt, preSchedule, collectionKey, deviceId })`,
`transition(item, event)` over `pending → sending → done | uncertain | conflict | refused`, `uncertain → done |
pending` (settled by the revlog), `conflict → pending (recordAnyway) | dropped`, `refused → dropped`; illegal moves
throw. `isConflict(item, reviews, ours)` = decision 5. `nextToSend(items, { collectionKey, now })` = oldest
`pending` first by `answeredAt`, skipping other collections, one item per card. `settleFromRevlog(item, rows)`.
`revlogIdFor(key)` (stable, unique per key, inside Anki's ms range). In `PURE_APP`. Tests list every transition,
both conflict directions (phone first, Ebiki first), and the same card twice.

### Task B (L2): `src/cards/core/overlay.js` + `src/utils/offlineQuestion.js` + tests
`overlay(mirrorCards, items)`: a card with a waiting answer shows answered with `waiting: true`; a `done` item retires
once the mirror's card `mod` is newer than the send. `dueFromMirror(cards, { today, limits, waiting })` (decision 6).
`pickOfflineQuestion(card, { bank, tier, signature, exact })` = saved set at the tier, a saved set at a lower tier
(chip `savedQuestion`), a no-AI question (`exactQuestion.js` or the choice pool), else a flip card (Again to Good;
never Easy, angle b). Both in `PURE_APP`.

### Task C (C): move the answer engine into `src/cards/anki/record.js`
Verbatim move with `ask` injected; key-derived revlog ids. Proof: `cards.test.js` and a new `record.test.js` run the
SAME scripted AnkiConnect conversations through the page path and the server path and get identical calls.

### Task D (C): store adapter and drain (`src/cards/core/adapters/outboxFs.js`, `src/cards/anki/outboxDrain.js`)
Exclusive-create append, read-all with damaged files set aside as `.corrupt-<stamp>` (counted, never "empty"),
state writes by the lock holder only, G5 adoption at start. The drain: lock held, not switching, Anki reachable, live
collection key equals the item's (G3), AnkiWeb pulled (decision 4), then per item: conflict check, `sending` written,
`record.js`, outcome written. Runs at start, when Anki becomes reachable (send at once, angle a), after each append,
every 60 s while items wait. Tests: G1, G3, G5, crash at every step resuming without a second answer.

### Task E (C): routes `/api/anki-outbox` (machine-local, desktop only, not a data route)
`POST /append` (G2: 409 with no device id), `GET /status` (counts by state, oldest age, `waitingAnkiWeb`,
`wrongCollection` with both profile names), `POST /resolve {key, action: recordAnyway|drop|sendAnyway}`. Added to the
CLAUDE.md desktop-only route list and the api guard tests.

### Task F (C): the page
Behind `cardStore.outbox`: `doSyncRatings` appends instead of driving Anki (the same "lock after the grace window"
moment; `syncedIds` now means "in the outbox"); study start and pulls read the mirror plus overlay when Anki is
unreachable; post-lock corrections append `correctRating` items. One waiting counter in the header, the start screen
line, toasts, the conflict list in Settings > Cards & Anki (`CardStoreCard.jsx`), all four locales, no dashes.

### Task G (C): the upgrade conversion
`outboxFromSession` (listed in `dataConversions.js`, `olderBuild: 'refuses'` while items wait): a stored study
snapshot with unsynced ratings becomes outbox items, `uncertainSync` cards as `uncertain` (never new), `syncedIds`
skipped; once per snapshot (marker in the snapshot), proven on invented snapshots of the last three releases, a
damaged one and one mid-sync. A rollback with items waiting keeps them (the update guard's refuse rule).

### Task H (C): `dev/data-fixtures/outbox-check.mjs`, real app, own ports, invented data
Steps: (1) online study, every answer once in the fake revlog; (2) no device id (G2); (3) Anki killed mid-session
and mid-send, restarted: study continues, each answer once; (4) G4 three servers; (5) G5 rename; (6) the phone
scenario below; (7) another profile; (8) a damaged item file; (9) disk full on append; (10) upgrade from a live
snapshot. Screenshots at desktop and phone width, both themes, of the counter, start line, conflict list.

## User journey (merged from three fresh angle agents that had not seen the code, 2026-12-16)
Angles: (a) first-time learner in Anki mode, (b) returning learner with years of history whose Anki is closed,
(e) what can go wrong, led by oversight's phone scenario. Each item names the angle that raised it.

**Studying with Anki closed**
1. Before the first card, one calm line, no red wall: "Anki is closed. Keep studying: your answers are saved here and
   go into Anki when it opens." (a)
2. One header counter "N answers waiting for Anki" and a small grey "waiting for Anki" on a graded card, no badge pile;
   a tap shows the list. (a, b)
3. Due counts say "as of <time>" while they come from the copy; the start screen says how old the copy is after a long
   gap ("Cards last read from Anki 3 days ago"). (a, b)
4. Lid closed or the page reloaded mid-session: the same waiting count comes back, never a reload box. (a)
5. When Anki opens, sending starts at once (not on the 5-minute cycle), then one green toast "N answers sent to
   Anki" and the counter goes. (a)
6. While answers wait: "Until these are sent, don't review the same cards in Anki or on your phone." (a, b)
7. No key or no internet: one line "Offline: simpler questions for now"; a flip card never offers Easy. (a, b)

**A returning learner's data**
8. First start after the update: one short notice ("Answers now wait on this computer until Anki takes them. Anki is
   still the record."), no setting changed, no long freeze. (b)
9. A session left open from the old version keeps its ratings: already sent stays locked, an uncertain send stays
   uncertain, nothing is sent twice. (b)
10. Edits keep images, audio and markup, and never land over a newer change made in Anki. (b)

**What can go wrong: the phone scenario** (20 answered offline, 6 of them also reviewed on the phone, then Anki opens)
11. Ebiki waits for Anki's AnkiWeb pull first; if AnkiWeb can't be reached: "Waiting for AnkiWeb" + "Send anyway". (e)
12. The 14 answered only in Ebiki: sent in answer order, each once, marked "Saved in Anki". (e)
13. The 6 answered on both: nothing added. One toast points to the list; each row names the card, when it was reviewed
    elsewhere and Ebiki's answer, in plain words: "You also reviewed this on another device. Anki kept that review."
    Buttons "Keep Anki's (recommended)" and "Add mine too" (a follow-up review, never a second full answer). Nothing
    applies without a click. (a, b, e)
14. Cards reviewed only on the phone: they leave Ebiki's due list at the next refresh, no message. (e)

**Other failures**
15. Anki closed or the computer off mid-send: the answer shows "checking"; settled from Anki's review log, never resent
    blindly. (e)
16. Anki on another profile: "Anki is open on profile X. These answers belong to Y. Switch profiles in Anki to send
    them." Nothing is marked refused. (a, b, e)
17. A deleted note: "This card was deleted in Anki, so this answer can't be saved. Nothing else is affected." Anki's
    reason behind Details; Drop only on a click. (a, e)
18. A computer that can't identify itself: told BEFORE studying, with what to do; never after a session. (a)
19. Disk full: an answer shows saved only once it is on disk; else "Couldn't save this answer" and it stays in the page
    to retry. (e)
20. A damaged queue file: the readable answers kept, the damaged one set aside, a notice with the count. (e)
21. An update or a rollback while answers wait: they stay and still go in once. (b, e)
22. A card Anki no longer shows as due: "Anki isn't asking for this card right now, so this answer wasn't added."
    Choices "Drop it" and "Keep it for when Anki shows the card again"; a kept one goes in once the card is due, never
    asked again meanwhile. (oversight)

## Reviews and walk
- Two independent reviewers (Opus), each given the code and the G1 to G5 table, not this plan's reasoning: one on
  Tasks A, C, D, E (the at-most-once path), one on F, G (the page and the conversion). Written to `docs/reviews/`.
- Journey walk: a fresh agent walks items 1 to 22 in the real app (Task H's server and fake Anki), desktop and phone
  width, and writes pass or fail per item to `docs/reviews/`; a separate judge reads the screens as the learner would.

## Local AI tickets
L1 (Task A) and L2 (Task B): whole pure modules with tests written by Claude first (failing, then proven passable on a
scratch reference), each test file under 30 s, `test_command` `npx vitest run <file>`. Everything touching Anki, disk,
the lock or the page is written by Claude: it is the data-safety path and cannot be checked by those tests alone.
