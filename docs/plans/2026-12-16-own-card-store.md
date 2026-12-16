# Ebiki's own card store (Anki becomes optional): plan

status: open

## For the owner, in short
- **What changes:** Ebiki keeps its own cards and schedules by default, no Anki needed, offline included. With Anki
  on, Ebiki's copy just mirrors Anki: Anki is the boss and every change goes into Anki.
- **What stays:** Anki users stay on Anki unless they choose. Answers given while Anki is closed wait in a queue and
  go in once; if the copy and Anki disagree, Anki wins and nothing queued is silently dropped.
- **Phases:** 1) groundwork; 2) the Anki mirror, read only; 3) studying from it, offline queue; 4) Ebiki's own store
  (cheat mode, with export); 5) the choice in onboarding and Settings; 6) moving between both; 7) Anki files, images.
- **Phone:** not yet, but all card logic sits in plain modules a phone build reuses.
- **Schedule math:** from Anki's published manual and open FSRS documents with an MIT library; no Anki code.
- **Risks:** a stale mirror (refreshed often), an answer recorded twice (existing guards, one writer per computer),
  an old Ebiki version on a shared folder.

**Goal:** Ebiki keeps its own cards by default; with Anki on, Ebiki's local copy is an exact mirror of Anki (Anki is
the truth), all in phone-ready modules, shipped in seven reversible phases of which Phase 1 is a small groundwork
release.
**Done when:** (Phase 1) every Ebiki server writes `devices/<deviceId>.json` with its app version, a second server on
the same computer is refused as writer, a copied app folder mints a new device id, and `npx vitest run`,
`npx vite build` and `npm run smoke` pass. (Program) Tasks 5 to 10 each end with their own detailed plan closed.
**Approach:** Two modes over ONE read model. Ebiki mode: per-device append-only event logs, local first, post-review
state as the truth. Anki mode: a machine-local mirror refreshed from Anki and a durable outbox that sends every change
to Anki under the existing at-most-once rules; the mirror is never a second master and is never merged. All logic in
UI-free, platform-neutral modules under `src/cards/core/`.
**Built with:** Node (the Vite server's `fs`, `writeFileAtomic`, `readUtf8`), vitest, Playwright's bundled Chromium
(run-ebiki skill). Later phases: `ts-fsrs` (MIT), `sql.js`, `fflate`, a zstd reader, each vetted before use.
**Spec:** request of 2026-12-16 (own store, Anki optional, offline first, onboarding choice, safe switch) and the
owner's answers of 2026-12-16 (A1 Anki mode mirrors Anki, Anki is the truth; A2 phone later, keep everything
portable; A3 Ebiki by default, Anki mode when Anki is there and chosen; A4 build the scheduler from published
documentation and permissive code, never Anki's). The design draft and its critique
lived in the session scratchpad; everything this plan uses from them is carried here.
**Assumptions:** (0) A4 is settled by documentation, see "Scheduler sources". (1) The owner, 2026-12-16: "dont complicate it. if the user already has anki then likely the user already knows if
they wanna use it or not": no Anki detection and no preselect; the step shows both options plainly and the user picks. (2) Computers sharing one data folder use one mode (config key `cardStore`);
a JOIN with a different mode asks. (3) The mirror is per computer (each computer's Anki is its own truth, synced by
AnkiWeb), never on the share.
**Confidence:** 8/10 for Phase 1 (Tasks 1 to 4) from this file and the repo. Main risk: the identity fingerprint
misreading a move of the app folder as a copy (Watch for 2). Phases 2 to 7 are scoped here, not detailed: each gets
its own plan before it starts.
**How to resume:** run `node .anzuelo/engine/skills/plan/scripts/plan-tasks.mjs next docs/plans/2026-12-16-own-card-store.md`,
or find the first unticked box. Read the dated notes first. Ticked boxes are done; never redo them. When every box is
ticked and the checks pass, set `status: done`.

## Decisions
- 2026-12-16, owner A1: in Anki mode Anki is the single source of truth; Ebiki's copy mirrors it exactly. No
  two-way merge exists anywhere.
- 2026-12-16, owner A2: no phone app yet; every piece of card logic is a platform-neutral module (list below).
- 2026-12-16, owner A3: Ebiki's own store is the default; Anki mode is a choice in onboarding AND Settings through one
  shared component, `CardStoreChoice.jsx`.
- 2026-12-16, owner A4: the scheduler is built from PUBLISHED documentation and a permissively licensed library,
  never from Anki's code. Anki is AGPL-3.0 or later (its LICENSE, read 2026-12-16), so no line of it is copied, ported
  or run to make reference numbers. Only a documented behavior that is ambiguous AND changes due dates becomes a
  question for the owner, one case at a time, before any Anki run is even proposed. None so far (see "Scheduler
  sources").
- 2026-12-16, vetted: `ts-fsrs` 6.0.1 (MIT; npm registry and its GitHub repo agree, maintained: release 2026-11-22,
  repo pushed 2026-12-15, ~473k weekly downloads; used independently by other flashcard apps). Its one dependency
  `@open-spaced-repetition/srs-kit` 1.0.1 is BSD-3-Clause: ship its notice. Both allow commercial use. Still to check
  in Phase 4: which FSRS version 6.x defaults to (the README badge says v6; Context says FSRS-7). Vulnerability
  database: not checked (outward lookup needs owner OK).
- Phase 1 stays: the mirror makes the writer lock MORE needed (two servers on one computer replaying one outbox
  would answer a card in Anki twice), and Ebiki mode on a shared folder still needs device ids and the old-build gate.

## Scheduler sources (owner A4), each read 2026-12-16
| Source | What it gives | Licence or status |
|---|---|---|
| docs.ankiweb.net/deck-options.html | Defaults stated there: maximum interval 100 years, starting ease 2.50, easy bonus 1.30, interval modifier 1.00, hard interval 1.20, new interval 0.00, FSRS desired retention 90%. NOT stated: learning step, graduating and easy interval defaults, fuzz, load balancing. | Docs CC BY-SA 4.0 (facts used, no text copied) |
| docs.ankiweb.net/faqs/what-spaced-repetition-algorithm | SM-2 rules: ease Again -20, Hard -15, Easy +15 points; floor 130%; Hard = interval x 1.2, Good = interval x ease, Easy = interval x ease x easy bonus, then x interval modifier; each non-Again interval at least one day longer; Again to first step, Good next step, Easy graduates. NOT stated: fuzz ranges, the Hard-on-a-step formula. | Same |
| docs.ankiweb.net/preferences.html | "Next day starts at" default 4 AM; learn ahead limit 20 minutes. | Same |
| github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm | Formulas for FSRS-7, FSRS-6, FSRS-5, FSRS-4.5 and older, e.g. FSRS-6 retrievability R(t,S) = (1 + factor x t/S)^(-w20), factor = 0.9^(-1/w20) - 1. | Public algorithm description |
| github.com/open-spaced-repetition/ts-fsrs (README and LICENSE) | TypeScript FSRS; supports FSRS 3 to 7; defaults to FSRS-7; library and model versions are independent. | MIT, "Copyright (c) 2026 Open Spaced Repetition" |
| github.com/ankitects/anki/releases | Anki 26.09 notes: "Update FSRS to 6.6.2". Not verified: whether 6.6.2 is the library or the FSRS model version. | Release notes |
| github.com/ankitects/anki LICENSE | Anki is "GNU Affero General Public License, version 3 or later": never copied. | AGPL-3.0+ |
Not verified: whether ts-fsrs's tests (`packages/fsrs/__tests__`: `default`, `models`, `version` and others) hold
fixed expected intervals usable as test vectors; the file names do not say so. If they do, they are the expected
numbers; if not, expected FSRS numbers are computed by hand from the wiki formulas inside each test.
How the gaps are settled without asking: learning-step, graduating and easy defaults are Ebiki's own choice for new
collections (`1m 10m`, 1 day, 4 days) and, in Anki mode or after a move, the user's real values read through
`getDeckConfig`; fuzz is Ebiki's own deterministic rule (from card id and review count) inside +-5%, documented; Hard
on a learning step = the average of the current and next step delays. The Phase 3 shadow log (Task 9) compares our
predicted interval with the one Anki actually wrote for the user's own answers; a gap larger than the fuzz window on
a documented rule becomes the owner question.

## The Anki mirror (Anki mode), owner A1
- **What it is:** a machine-local snapshot of this computer's Anki collection (decks, deck options, note types,
  notes, cards with schedule fields, revlog, media names) in `.ebiki-store/anki-mirror/<ankiCollectionKey>/`,
  `ankiCollectionKey` = Anki's collection creation time plus profile name. Written ONLY by the refresh. Never on the
  share, never in a JOIN, offline reconcile or backup merge.
- **Refresh:** at server start and whenever Anki becomes reachable; before a study session (that deck subtree);
  right after the outbox drains; every 5 minutes while a page is visible; a full check once a day. Incremental reads
  use `findNotes`/`findCards` with `edited:1` and `rated:1`, then `notesInfo`/`cardsInfo`/`getReviewsOfCards` in
  batches of 500; deletions come from comparing the full id lists (ids only, cheap). Each refresh stamps `readAt`.
- **A failed or partial read changes nothing** (never "Anki has no cards"); the mirror keeps its last good state and
  the UI says "last read from Anki at" its time. A different `ankiCollectionKey` (another profile, a restored or
  replaced collection) parks the old mirror and builds a new one; nothing is merged or deleted.
- **What the app sees:** mirror state plus an overlay of this computer's PENDING outbox items (a rated card shows as
  answered, a queued edit shows its new text, each marked "waiting for Anki"). The overlay is computed, never stored
  into the mirror. When Anki answers, the refresh replaces the card from Anki and the overlay item retires.
- **The outbox** (`.ebiki-store/anki-outbox.jsonl`, append-only, machine-local, gitignored): one item per change
  `{ key, kind, cardId|noteId, payload, answeredAt, preSchedule, state }`, kinds `rating`, `correctRating`, `addNote`,
  `updateFields`, `setTags`, `move`, `suspend`, `delete`. States: `pending`, `sending`, `uncertain`, `done`,
  `conflict`, `refused`. Drained in order by the existing `srs.recordRatings` / `correctRating` paths, so every
  at-most-once rule in "Study to Anki sync" and `src/cards/contract.js` holds: `markUncertain` BEFORE sending, cleared
  only on a definite outcome; a thrown call is never retried blindly (`uncertain`, resolved by the revlog re-check
  counting only `ease >= 1` rows); each card answered once with its final rating; `preSchedule` from the time of the
  answer. `addNote` carries a hidden tag `ebiki-out-` plus the key so a resend finds the note it already made.
  Pushed revlog ids are derived from the item key, never `Date.now()+n`.
- **Disagreement rules (Anki wins, nothing lost):** a queued rating whose card Anki shows as reviewed AFTER the
  answer time (a phone, another computer) is NOT forced in: it becomes `conflict`, kept, and listed in Settings >
  Cards & Anki ("answered elsewhere first") with "Record it anyway" and "Drop it". A queued edit whose field changed in
  Anki since it was queued is `conflict` too (both texts shown). A change Anki refuses (deleted note, unknown deck) is
  `refused` with Anki's reason. Only the user's click removes a `conflict` or `refused` item; `done` items are pruned
  after the next refresh confirms them.
- **One writer:** only the server holding the writer lock (Task 2) drains the outbox and refreshes the mirror; a
  second server on the same computer reads only.

## Phone-ready modules (owner A2)
Pure, UI-free, no `window`, `document`, `localStorage`, `navigator` or `fetch`; each added to `PURE_APP` in
`src/platform/platform.test.js` so the existing scan enforces it:
- `src/cards/core/model.js` (card, note, deck shapes; `dueAt`), `query.js` (structured query on a state), `stats.js`
  (today, per day, streak inputs, via `ankiDayOf`), `render.js` (basic and cloze);
- Ebiki mode: `events.js`, `hlc.js`, `ids.js`, `segments.js`, `fold.js`, `fsrs.js`, `sm2.js`, `limits.js`;
- Anki mode: `mirrorPlan.js` (diff a read from Anki against the mirror, returns changes or "read failed, keep"),
  `outbox.js` (item states and transitions, the drain order, conflict rules), `overlay.js` (mirror plus pending);
- `src/utils/offlineQuestion.js` (saved question, then a no-AI question, then a flip card).
Device halves are thin adapters: `src/cards/core/adapters/fsNode.js` (desktop files) and the AnkiConnect reader in
`src/cards/anki/`; a phone build adds its own file adapter and, on Android, an AnkiDroid reader.

## Context
- `src/cards/contract.js`, `src/cards/template.js`, `src/cards/index.js`: the backend seam (`REQUIRED_METHODS`,
  `OPTIONAL_METHODS`, `registerBackend`, `selectBackend('anki')` at import, lines 70-71). App reaches cards only via
  `srs.*`; the mirror goes INSIDE the Anki backend, so App code does not branch on it.
- `src/cards/anki/index.js`: `recordRatings`, `markUncertain`, `insertReviews` with `Date.now()+n` ids (about lines
  608, 654, 676). The outbox drains through this code; the ids change to key-derived ones.
- `src/server/activeDeck.js` + test: the model for a machine-local file honoring `EBIKI_LOCAL_DIR`
  (`activeDeckPath(SELF_DIR)`, vite.config.js line 2943). Task 1 copies it.
- `vite.config.js`: `DATA_ENTRIES` (line 115), `BACKUP_ENTRIES` (482), `DATA_ROUTES` (2767), `dataPath()`,
  `dataMode()`, `writeFileAtomic`, `readUtf8`, `datadirSwitchedAt`, `deepMergeInto`, `enterOffline`, `runBackup`.
- `src/platform/platform.test.js` `PURE_APP` (line 48): where phone-ready modules are listed.
- `src/server/dataConversions.js`, `deckMigrationRoute.js`, `deckRestore.js`, `dev/data-fixtures/deck-move-check.mjs`:
  the model every conversion copies (Task 9).
- `src/utils/studyStats.js` `ankiDayOf(now, rolloverHours)`: the ONE day function for both modes.
- `src/utils/questionTier.js` `tierOf(card)` reads `type`, `queue`, `reps`, `interval`: both modes return these.
- `src/utils/questionBank.js`: saved questions keyed by NOTE ID; Anki ids are kept everywhere.
- Facts checked by the critique (URLs): SQLite WAL fails on a network filesystem (sqlite.org/wal.html), network locks
  can corrupt (sqlite.org/howtocorrupt.html); ts-fsrs is MIT, defaults to FSRS-7, Anki ships FSRS 6.x
  (github.com/open-spaced-repetition/ts-fsrs, github.com/ankitects/anki/releases); FSRS default retention 90%,
  learn-ahead 20 minutes (docs.ankiweb.net/deck-options.html); leech threshold 8 (docs.ankiweb.net/leeches.html); a
  `.colpkg` import REPLACES the collection (docs.ankiweb.net/exporting.html); AnkiMobile is paid ($24.99).
- Not verified, settle from documentation (never from Anki's AGPL code) before anything depends on it: v3
  parent/child limits; `nc:` folding; whether AnkiConnect exposes guid, FSRS state, `odid`, and whether
  `edited:1` catches every field and tag change; media collision renaming.
- Trap: two Ebiki servers on one computer are normal (owner on 3000, agents on 3001), sharing the app folder.
- Trap: agents never stop or restart port 3000; use `npm run dev:agent` (3001) with a temp `EBIKI_DATA_DIR` and
  `EBIKI_LOCAL_DIR`.

## Checks for this project
- Tests, one file: `npx vitest run src/server/deviceRegistry.test.js`; all: `npx vitest run` (or `npm test`).
- Build: `npx vite build`.
- Real app: `npm run dev:agent`, then `npm run drive` (run-ebiki skill; Playwright's bundled Chromium, muted).
- Smoke of every screen on empty data: `npm run smoke`.
- Release gate (what a push to master runs): `npm run release-check`.

## Constraints for every task
- Port 3001 only; never touch port 3000. Playwright's bundled Chromium only, launched with `--mute-audio`.
- New server data paths go through `dataPath()`; whole-file writes use `writeFileAtomic`; parsed reads use
  `readUtf8`; new routes live under `/api` behind `apiRequestAllowed`.
- Never write back what failed to read: an unreadable file is kept, a failed Anki read leaves the mirror unchanged.
- In Anki mode nothing in Ebiki is a second master: every change goes to Anki through the outbox.
- A folder switch freezes writers (`datadirSwitchedAt`, 3 s); no heartbeat, refresh or drain runs during it.
- A change to existing stored data ships a listed conversion (`DATA_CONVERSIONS`). Phase 1 only ADDS files.
- New card logic goes in `src/cards/core/` and is listed in `PURE_APP`.
- No em dashes in user-facing text; all text in all four locales.
- Bump `package.json` `version` in each behavior-changing commit; no AI attribution anywhere in git.
- Machine-local and gitignored: `store-device.json`, `.ebiki-store/`; `devices/` joins the gitignored data entries.
- The owner's real modes, decks and ids never appear in tests or fixtures; invent them.

## Watch for
1. Two servers on one computer share `store-device.json`: only one holds the writer lock; the other reads and writes
   nothing. Test in Task 2.
2. The app folder moved on the same computer vs copied to another computer or VM: a different hostname always mints
   a new id with `copiedFrom`; the same host keeps its id. Test in Task 1.
3. The share is down at start: the heartbeat is skipped, never written to `.local-offline/`, retried next tick. Test
   in Task 3.
4. A damaged `devices/<id>.json` from another computer: listed as `ok: false`, never rewritten by us. Test in Task 3.
5. Anki opened on another profile while answers are queued: the outbox does NOT drain into it (its
   `ankiCollectionKey` differs from the items'); the user is told. Test in Task 6.

### Task 1: Device identity (this computer's store id)
**Files:** create `src/server/deviceIdentity.js`, test `src/server/deviceIdentity.test.js`; change `.gitignore`.
**Uses / provides:** provides `identityPath(selfDir)` (honors `EBIKI_LOCAL_DIR` like `activeDeckPath`),
`machineFingerprint({ hostname, selfDir })` (sha256 hex of hostname + NFC real path, first 16 chars),
`loadIdentity({ file, fingerprint, fs, readUtf8, writeFileAtomic, randomId })` returning
`{ deviceId, fingerprint, minted: boolean, copiedFrom?: string }`. `deviceId` = 10 base32 characters.
- [ ] 1. Tests: a missing file mints and saves an id; a matching fingerprint returns the saved id with `minted:
  false`; a different hostname mints a new id with `copiedFrom` set to the old id; a BOM-prefixed file reads fine; a
  non-JSON file is renamed `store-device.json.corrupt-` plus a stamp and a new id is minted; a failed write throws
  and leaves the old file.
- [ ] 2. Run `npx vitest run src/server/deviceIdentity.test.js`: fails (module missing).
- [ ] 3. Implement the three functions; add `store-device.json` and `.ebiki-store/` to `.gitignore`.
- [ ] 4. Run `npx vitest run src/server/deviceIdentity.test.js`: passes.

### Task 2: Writer lock (one writer per computer)
**Files:** create `src/server/writerLock.js`, test `src/server/writerLock.test.js`.
**Uses / provides:** uses `deviceId` from Task 1. Provides `acquireWriterLock({ dir, deviceId, pid, host, port, now,
fs, isPidAlive, staleMs = 30000 })` returning `{ ok: true, release, beat }` or `{ ok: false, holder: { pid, host,
port, beatAt } }`. Lock file `dir/.writer` holds `{ deviceId, pid, host, port, beatAt }`, written atomically; `beat()`
refreshes `beatAt` every 10 s. Later used for the own log (Task 8) and the mirror and outbox (Tasks 5, 6).
- [ ] 1. Tests: a free lock is taken; a live holder on the same host (pid alive, beat under 30 s) refuses with its
  port named; a dead pid on the same host is taken over; another host's beat under 30 s refuses, over 30 s is taken
  over; `release()` removes only our own lock.
- [ ] 2. Run `npx vitest run src/server/writerLock.test.js`: fails (module missing).
- [ ] 3. Implement `acquireWriterLock`; `isPidAlive` defaults to `process.kill(pid, 0)` inside a try.
- [ ] 4. Run `npx vitest run src/server/writerLock.test.js`: passes.

### Task 3: Device registry heartbeat in the data folder
**Files:** create `src/server/deviceRegistry.js`, test `src/server/deviceRegistry.test.js`; change `vite.config.js`
(`DATA_ENTRIES` adds `devices`, `DATA_ROUTES` adds `/devices`, start-up wiring beside the `activeDeck` imports);
change `CLAUDE.md` "Porting to phones" route list (adds `devices`) and "Data folder" (one line on `devices/`).
**Uses / provides:** uses Tasks 1 and 2 (lock dir = the app folder's `.ebiki-store/`). Provides
`writeHeartbeat({ dataDir, identity, appVersion, label, now, fs, writeFileAtomic, readUtf8 })` writing
`devices/<deviceId>.json` = `{ deviceId, label, appVersion, fingerprint, firstSeen, lastSeen, copiedFrom? }`
(keeps `firstSeen` from a successful read), and `listDevices({ dataDir, fs, readUtf8 })` returning
`[{ deviceId, ok, appVersion, lastSeen, label }]`. Route `GET /api/devices` answers that list. Heartbeat runs at start
and every 6 hours, only when `dataMode()` is `online`, never within 3 s of a folder switch, only with the lock held.
- [ ] 1. Tests: first write sets `firstSeen = lastSeen`; a second keeps `firstSeen`; an unreadable own file is not
  overwritten (skipped and reported); `listDevices` returns an unreadable file as `ok: false`; no `devices/` = `[]`.
- [ ] 2. Run `npx vitest run src/server/deviceRegistry.test.js`: fails (module missing).
- [ ] 3. Implement both functions and the wiring; the second server (lock refused) logs one line naming the holder's
  port and skips heartbeats.
- [ ] 4. Run `npx vitest run src/server/deviceRegistry.test.js src/server/deviceIdentity.test.js src/server/writerLock.test.js`:
  all pass.

### Task 4: Phase 1 QA and release record
**Files:** change `package.json` (patch bump), `docs/CHANGELOG.md`; review note `docs/reviews/2026-12-16-device-registry.md`.
**Uses / provides:** uses Tasks 1 to 3. Provides the registry and lock every later phase depends on.
- [x] 1. Run `npx vitest run`: all pass. Run `npx vite build`: exits 0. Run `npm run smoke`: every screen PASS.
  (2026-12-16, on card-store-p2: 5395 passed, build ok, SMOKE PASS.)
- [x] 2. Run two agent servers against one temp data folder (`EBIKI_DATA_DIR` and `EBIKI_LOCAL_DIR` set, ports 3001
  and 3002): expect exactly one `devices/*.json`, and the 3002 log line naming port 3001 as writer. (Done by
  `dev/data-fixtures/device-registry-check.mjs` on ports 3021 and 3022, since 3001 is the agent dev port: 22 PASS,
  incl. one file, the second server refused naming 3021, takeover, copied folder, share gone and back, read-only.)
- [x] 3. Run `npx vitest run src/server/deviceIdentity.test.js` with a stubbed hostname over a copied local dir:
  expect a new id with `copiedFrom`. (16 pass.)
- [x] 4. Independent review (one reviewer, given the diff): writes on a failed read, writes while offline, paths
  outside `dataPath()`. Findings fixed and re-run. (`docs/reviews/2026-12-16-device-registry.md`: no high finding.
  M1, a copy whose original's drive is unplugged read as a move, FIXED with a failing test first. OPEN, due before
  Phase 3 when the device id starts naming outbox files: M2, a cloned machine with the same host name and path keeps
  one id (no machine id in the fingerprint), and L1 to L5.)
- [x] 5. Patch bump, CHANGELOG line. Reversal: delete `devices/` and `store-device.json`; nothing else reads them.
  (Shipped in 1.103.0; the M1 fix is its own patch bump.)

### Task 5: Phase 2: the Anki mirror, read only, in shadow
**Files:** create `src/cards/core/{model,query,stats,mirrorPlan}.js` + tests, `src/cards/core/adapters/fsNode.js`,
`src/server/ankiMirrorRoute.js`; change `src/cards/anki/index.js` (reader), `src/platform/platform.test.js` (`PURE_APP`).
**Uses / provides:** provides `planMirrorRefresh(mirror, read)` returning `{ changes }` or `{ keep: true, reason }`
and the mirror files described in "The Anki mirror". In this phase the app still reads Anki live; the mirror is built
beside it and compared ("shadow"): for every `findCards`/`cardsInfo`/`notesInfo` the app makes, the mirror's answer is
checked and any difference logged to `logs/anki-mirror.log`. Ships to everyone in Anki mode; no visible change.
- [ ] 1. Write the phase's own plan before code.
- [ ] 2. Run `npx vitest run src/cards/core`: passes, including a failed and a partial read leaving the mirror
  unchanged and a new `ankiCollectionKey` parking the old mirror.
- [ ] 3. Run `npm run drive` against a fake AnkiConnect with invented decks: expect zero shadow differences in
  `logs/anki-mirror.log` after studying, editing and adding cards.

### Task 6: Phase 3: study from the mirror; the outbox; offline questions
**Files:** create `src/cards/core/{outbox,overlay}.js` + tests, `src/utils/offlineQuestion.js` + test,
`src/utils/aiQueue.js` + test; change `src/cards/anki/index.js` (reads from mirror plus overlay, writes via outbox),
App.jsx study path, `src/components/CardStoreCard.jsx` (conflict list), the four locales.
**Uses / provides:** provides `outbox.append(item)`, `outbox.nextToSend(state)`, `outbox.settle(key, outcome)` with
outcomes `done`, `uncertain`, `conflict`, `refused`; `overlay(mirror, pending)`; `pickOfflineQuestion(card, { bank,
tier, signature })` (saved set at the tier, saved set at a lower tier with a "saved question" chip, a no-AI question
from `exactQuestion.js` or the choice pool, then a flip card rated Again to Easy). Changes the Anki path: full
triple check for Anki users.
- [ ] 1. Write the phase's own plan with its User journey (angles a, b, e) before code.
- [ ] 2. Run `npx vitest run src/cards/core src/utils/offlineQuestion.test.js src/utils/aiQueue.test.js`: passes,
  including a rating queued offline and recorded exactly once after a crash mid-send, a card reviewed in Anki after
  the queued answer landing as `conflict`, and Watch for 5.
- [ ] 3. Run `npm run drive` with the fake AnkiConnect stopped mid-session, then started: expect studying continues,
  every queued answer appears once in the fake revlog, and the mirror equals the fake collection.

### Task 7: Phase 4: Ebiki's own store, behind cheat mode, with export
**Files:** create `src/cards/core/{events,hlc,ids,segments,fold,fsrs,limits,render}.js` + tests,
`src/cards/ebiki/index.js`, `src/cards/ebiki/store.js`, `src/server/cardStoreRoute.js`,
`src/cards/ebiki/export/{ebkpkg,apkg}.js`; change `src/cards/contract.js`, `src/cards/index.js`.
**Uses / provides:** uses Tasks 1, 2 and 5. Decisions fixed here:
- Own log LOCAL FIRST in `.ebiki-store/<collectionId>/log/<deviceId>/`; a replica goes to
  `DATA_DIR/collection/log/<deviceId>/` after each write and on reconnect (none when `DATA_DIR` is the app folder);
  `seq` read from the local file; offline mode never touches it.
- Segments close at the local day's end or 64 KB; the open one is rewritten whole with `writeFileAtomic`; a closed
  one ends with a `seg.end` footer (count and sha256); readers trust seq and footer, never size or mtime.
- `collection/` is never deep-merged (excluded from `deepMergeInto`, offline reconcile, JOIN/RETURN merges); a JOIN
  with collections on both sides asks.
- Each review stores `pre`, `post`, `algo`, `algoVersion`, `confId`, `confHash`, `answeredAt`, `key`; the card's
  schedule is its latest `post`. Replay only when two devices reviewed one card without seeing each other, from the
  last shared review with the stamped algorithm; "Reschedule all with current settings" is the only bulk replay.
- FSRS only here, ts-fsrs (MIT) pinned to the FSRS model Anki uses (confirmed from Anki's release notes and the FSRS
  wiki before the pin), retention 0.9.
- Contract: both backends return Anki's fields plus `dueAt` (ms); `mod` = seconds of the latest change; a deleted
  note returns `{}`; tags case-insensitive, hierarchical, add before remove. New: `studyQueue`, `deckOptions`,
  `setDeckOptions`; capabilities `media`, `blobs` (renamed from `files`, alias one release), `scheduler`,
  `exportPackage`.
- `.ebkpkg` and `.apkg` export exist before anyone can choose this store.
- [ ] 1. Write the phase's own plan (with a security review of the routes and export) before code.
- [ ] 2. Run `npx vitest run src/cards`: passes, including every subset and order of two devices' logs folding to
  the same state and a review key sent twice counting once.
- [ ] 3. Run `npm run drive` with cheat mode on and no Anki: Study, Deck, Picture, Chat cards, Discover, raids and
  Legends work; expect no console errors.

### Task 8: Phase 5: the choice in onboarding and Settings
**Files:** create `src/components/CardStoreChoice.jsx` (the ONE component for onboarding and Settings); change
`OnboardingWizard.jsx` (new step "Where your cards live", before "first mode"), `CardStoreCard.jsx`,
`SettingsModal.jsx` (pane "Cards & Anki", `PANE_ALIAS` keeps the old id), `scripts/setup.ps1`, `scripts/launch.ps1`,
`scripts/launch.sh`, `electron/main.cjs`, the four locales.
**Uses / provides:** uses Tasks 3, 6 and 7. Shared `config.json` `cardStore: 'ebiki' | 'anki'`; missing and
onboarded = `anki` (existing users unchanged, never written by default); new users default to `ebiki`. The step shows
two tiles: "Keep cards in Ebiki" (works now, offline, nothing to install, no phone app yet) and "Use my Anki" (Anki
stays the boss, Ebiki mirrors it; AnkiWeb and Anki's phone apps; AnkiMobile is paid). Nothing is detected or
preselected (owner, 2026-12-16): each tile states its short benefits and the user picks. A machine-local `cardstore.json` mirror tells the launchers;
an Ebiki-mode computer never installs, starts or updates Anki. JOIN with a different `cardStore` asks. Choosing
`ebiki` on a shared folder is refused while `listDevices` shows a computer seen in the last 30 days on an older
version, named. Every `ankiConnected` gate (about 120), banner and the Help prompt gets a decision.
- [ ] 1. Run the six user-angle agents, merge into the phase plan's User journey, then write it.
- [ ] 2. Run `npx vitest run` and `npm run smoke`: pass, including a fresh profile with no key and no Anki.
- [ ] 3. Run `npm run drive` at desktop and phone width, both themes, with and without a fake Anki: expect both tiles
  shown plainly with nothing preselected, no Anki prompt for an Ebiki-mode user; journey walk and quality verdict written.

### Task 9: Phase 6: moving between Anki mode and Ebiki mode
**Files:** create `src/cards/core/sm2.js` + reference cases, `src/cards/ebiki/import/fromMirror.js`,
`src/cards/ebiki/integrations/anki/pushToAnki.js`, `src/server/cardStoreMigrationRoute.js`,
`scripts/restore-card-store.mjs`, `dev/data-fixtures/card-store-check.mjs`; change `src/server/dataConversions.js`.
**Uses / provides:** a `DATA_CONVERSIONS` entry `card-store-ebiki` (marker `collection/.converted-from-anki.json`).
Anki to Ebiki: drain the outbox (no `conflict` left unanswered), `srs.sync()`, full mirror refresh, then import FROM
THE MIRROR (Anki ids, guid, current schedule as baseline, revlog as history); blobs merged through `BLOB_MERGERS`;
opt-in, refused offline, lock and journal, checked backup of `config.json`, the discover store and deck records;
verification (counts, 200 cards, today's due per deck) blocks on any mismatch; the dialog says phone reviews after
this point do not reach Ebiki. Ebiki to Anki (and Undo): push notes and every review with revlog ids derived from the
review key, recorded, then switch to Anki mode, whose mirror is rebuilt from Anki; the parked `collection/` is kept.
Schedule references per "Scheduler sources": SM-2 cases computed by hand from the manual's rules (each step written
out in the test), FSRS cases from ts-fsrs's tests if they hold fixed numbers or else from the wiki formulas, and,
from Phase 3 on, a local shadow log comparing our predicted interval with the interval Anki actually wrote after each
recorded answer. No Anki code is copied or run.
- [ ] 1. Verify every "not verified" fact in Context and "Scheduler sources", then write the phase's own plan.
- [ ] 2. Run `npx vitest run src/cards src/server/cardStoreMigrationRoute.test.js`: passes, including a crash at
  every batch resuming to the same result and two computers starting at once.
- [ ] 3. Run `node dev/data-fixtures/card-store-check.mjs`: expect every invented collection (SM-2, FSRS, cloze,
  reverse, suspended, buried, leech, learning mid-step, non-ASCII media, broken) to pass move, Undo and move again.

### Task 10: Phase 7: Anki package files, media and images
**Files:** create `src/cards/ebiki/import/apkg.js` (worker), a card image renderer; change `BACKUP_ENTRIES`
(excludes `collection/media`, backed up by content hash daily).
**Uses / provides:** reads `.apkg`/`.colpkg` with `sql.js`, `fflate` and a zstd reader after vetting; size caps,
zip-slip-safe names, template scripts dropped and counted. Media is fetched with `apiFetch` into `blob:` URLs and
mapped into the card AFTER sanitizing. Deck rename and delete UI stays off until a conversion moves every name-keyed
store.
- [ ] 1. Write the phase's own plan; run a security review on the untrusted-file and media paths.
- [ ] 2. Run `npx vitest run src/cards/ebiki/import`: passes, including import, export, import with equal results.

## Later, not planned
Ebiki cloud sync, the phone build (file adapter, AnkiDroid reader, on-device router), note type editor, filtered
decks, FSRS optimizer, shared checkpoints. Two-way merge between Ebiki and Anki is ruled out (owner A1).

## User journey (preliminary)
The angle agents have not run yet; Tasks 6 and 8 run them before their plans. Raised so far: (a) first-time user
with no Anki: picks Ebiki mode, studies with no install, no key, offline; (b) returning Anki user: nothing
changes unasked, answers given with Anki closed are never lost, a move keeps every saved question and hook; (e) what
can go wrong: Anki closed, another Anki profile, a phone review racing an offline answer, two servers, an old Ebiki on
the share, a damaged file; (c) phone user: told the Ebiki store has no phone app yet; (f) power user: conflict list,
deck options, export any time.

## How each critique item was resolved
| Item | Verdict | Where and why |
|---|---|---|
| C1 offline fork of own log | Accepted | Own log local first, replica on the share, seq from the local file (Task 7). |
| C2 two writers, one id | Accepted | Writer lock + fingerprint (Tasks 1, 2); now also guards the outbox drain. |
| C3 revlog watermark misses phone reviews | Resolved by A1 | No two-way merge; the mirror reads per card (`rated:1`, `getReviewsOfCards`) and Anki is the truth. |
| C4 pushed reviews come back | Accepted | Key-derived revlog ids for the outbox and the push, recorded (Tasks 6, 9). |
| C5 profile switch mass delete | Resolved by A1 | The mirror is keyed by `ankiCollectionKey`; another collection parks it, nothing is deleted. |
| C6 replay rewrites the past | Accepted | Post-state is truth; replay only for one card's interleaved reviews (Task 7). |
| C7 old build split brain | Accepted | Registry first (Phase 1); the switch is refused while an old build was seen (Task 8). |
| C8 JOIN fuses collections | Accepted | `collection/` never deep-merged; the mirror never leaves the computer (Tasks 5, 7). |
| C9 import races Anki and the phone | Accepted | Drain, sync, full refresh, import from the mirror, plain warning (Task 9). |
| C10 Undo loses reviews | Accepted | Ebiki to Anki push ships with the move (Task 9). |
| H1 media blocked | Accepted | Blob URLs via `apiFetch`, renderer after sanitizing (Task 10). |
| H2 launcher still runs Anki | Accepted | Machine-local `cardstore.json` read by the launchers (Task 8). |
| H3 blob copy clobbers | Accepted | Merge through `BLOB_MERGERS` (Task 9). |
| H4 deck rename breaks name keys | Changed | No rename or delete UI until a rename conversion exists (Task 10). |
| H5 delete vs offline add | Accepted | A deleted deck that still has cards comes back and the user is told (Task 7). |
| H6 backup is not the rule's | Accepted | Checked backup of the files the move writes; refused offline (Task 9). |
| H7 JOIN flips store | Accepted | JOIN asks on a different `cardStore` (Task 8). |
| H8 no way out | Accepted | `.ebkpkg` and `.apkg` export before anyone can choose (Task 7). |
| M1 1 MB rewrites | Accepted | 64 KB or one day per segment (Task 7). |
| M2 SMB cache | Accepted | Read by seq and footer, never size or mtime (Task 7). |
| M3 media doubled by backup | Accepted | Media out of `BACKUP_ENTRIES`, backed up by hash (Task 10). |
| M4 `due` shape | Changed | Anki's fields kept; both backends add `dueAt` ms (Task 7). |
| M5 `mod` | Accepted | Latest change touching the note; in Anki mode, Anki's own `mod` (Tasks 5, 7). |
| M6 missing shapes | Accepted | Specified in Task 7's contract list. |
| M7 guards to retire | Accepted | Anki mode keeps every guard (the outbox runs through them); Ebiki mode decides per guard in its plan. |
| M8 rollover | Accepted | One day function, `ankiDayOf`; Anki mode uses Anki's hour. |
| M9 gap cries wolf | Accepted | Solved by C1; gaps reported only from the local log. |
| M10 text and gates unowned | Accepted | Phase 5 owns them (Task 8). |
| (a) logs vs mutable JSON | Accepted | Per-device logs for Ebiki mode, with C1, C2, M1, C8. |
| (b) replay vs post-state | Accepted | Post-state is the truth (C6). |
| (c) FSRS default | Accepted with pin | FSRS for new Ebiki collections via ts-fsrs (MIT), pinned to the FSRS model Anki uses (to confirm in Phase 4's plan). |
| Golden fixtures from Anki's program | Changed (owner A4) | Published docs, hand-computed cases and the shadow log instead; no AGPL code run or copied. |
| (d) two-way sync | Replaced by A1 | Anki mode is a mirror plus outbox, Anki the only master; no two-way merge. |
| (e) store per folder | Accepted with additions | Plus launcher mirror, JOIN question, old-build gate; the mirror itself is per computer. |
| Phasing | Changed | Phase 1 registry; the mirror (Phases 2, 3) comes before Ebiki's own store, since it serves today's users. |
