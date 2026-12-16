# Ebiki's own card store (Anki becomes optional): plan

status: open

## For the owner, in short
- **What changes:** Ebiki will be able to keep your cards, schedules and review history itself, so it works with Anki
  never installed, and keeps working offline. Anki stays a choice: "Use Anki" keeps AnkiWeb and Anki's phone apps.
- **What stays:** if you use Anki today, nothing changes until you press "Bring my cards into Ebiki" in Settings.
  Your Anki collection is only read, never changed, during that move, and you can move back.
- **Phases:** 1) an invisible groundwork release (each computer signs its name and version in the data folder);
  2) studying keeps going offline from saved questions, and ratings made while Anki is closed are never lost (for Anki
  users too); 3) the new store, hidden behind cheat mode, with export to a file and to Anki; 4) new users can pick it;
  5) Anki users can move into it and back, with their history; 6) import and export of Anki package files.
- **Changed from the first draft:** no "keep Ebiki and Anki in sync both ways" for now: three ways it could count a
  review twice or delete cards were found. Instead: import, export, and sending your Ebiki reviews back to Anki.
- **Risks:** a wrong schedule after a move (guarded by checks against Anki's own numbers), a computer on an old Ebiki
  version on the same shared folder (the move is refused until it updates), and no phone app for the Ebiki store
  until Ebiki has its own.

**Goal:** Ebiki keeps its own cards, decks, schedules and review history, local first, with Anki an optional choice,
shipped in six reversible phases of which Phase 1 is a small groundwork release.
**Done when:** (Phase 1, this plan's detailed part) every Ebiki server writes `devices/<deviceId>.json` with its app
version into the data folder, a second server on the same computer is refused as writer, a copied app folder mints a
new device id, and `npx vitest run`, `npx vite build` and `npm run smoke` pass. (Program) Tasks 5 to 9 each end
with their own detailed plan closed.
**Approach:** Per-device append-only event logs, authoritative in the app folder and replicated to the share; the
stored post-review state is the truth and replay is used only to merge one card's interleaved reviews; one-way Anki
import and export plus an Ebiki to Anki review push replace two-way sync. Phase 1 ships only the device registry,
which later phases need for the writer lock and the old-build gate.
**Built with:** Node (the Vite server's `fs`, `writeFileAtomic`, `readUtf8`), vitest, Playwright's bundled Chromium
(run-ebiki skill). Later phases: `ts-fsrs` (MIT), `sql.js`, `fflate`, a zstd reader, each vetted before use.
**Spec:** request of 2026-12-16 (own card store, Anki optional, offline first, onboarding choice, safe switch both
ways). Inputs: the design draft and its independent critique (session scratchpad, not kept); everything this plan
relies on from them is carried here.
**Assumptions:** the owner's decision list below is open; until answered, the plan follows its recommendation for
each. Phase 1 does not depend on any of them.
**Confidence:** 8/10 for Phase 1 (Tasks 1 to 4) from this file and the repo. Main risk: the identity fingerprint
misreading a legitimate move of the app folder as a copy (Watch for 2). Phases 2 to 6 are scoped here, not detailed:
each gets its own plan before it starts.
**How to resume:** run `node .anzuelo/engine/skills/plan/scripts/plan-tasks.mjs next docs/plans/2026-12-16-own-card-store.md`,
or find the first unticked box. Read the dated notes first. Ticked boxes are done; never redo them. When every box is
ticked and the checks pass, set `status: done`.

## Questions only the owner can answer
1. Two-way "keep Anki in sync" is dropped for now (see C3 to C5 below). Recommendation: accept; the "Use Anki" mode
   already gives AnkiWeb and phone apps. Alternative: a later redesign of two-way sync, months of work.
2. Ebiki-store users have no phone app until Ebiki's own phone build. Recommendation: accept, and say it on the
   onboarding tile.
3. All computers sharing one data folder use the same store. Recommendation: accept (mixed stores would mix Anki ids
   and Ebiki ids in the same question banks and hooks).
4. Golden schedule fixtures are produced once at dev time with Anki's own Python package (AGPL); only the numbers are
   committed, no Anki code ships. Ebiki has no license file today. Recommendation: accept.

## Context
- `src/cards/contract.js`, `src/cards/template.js`, `src/cards/index.js`: the backend seam (`REQUIRED_METHODS`,
  `OPTIONAL_METHODS`, `registerBackend`, `selectBackend('anki')` at import, lines 70-71). The new store is one more
  backend; App reaches cards only through `srs.*`.
- `src/cards/anki/index.js`: the reviewer-driving `recordRatings`, `markUncertain`, `insertReviews` with
  `Date.now()+n` revlog ids (lines about 608, 654, 676). The Ebiki to Anki review push (Task 8) reuses this path.
- `src/server/activeDeck.js` + its test: the model for a machine-local file honoring `EBIKI_LOCAL_DIR`
  (`activeDeckPath(SELF_DIR)`, vite.config.js line 2943). Task 1 copies this pattern for `store-device.json`.
- `vite.config.js`: `DATA_ENTRIES` (line 115), `BACKUP_ENTRIES` (482), `DATA_ROUTES` (2767), `dataPath()`,
  `dataMode()`, `writeFileAtomic`, `readUtf8`, `datadirSwitchedAt`, `deepMergeInto`, `enterOffline`, `runBackup`.
- `src/server/dataConversions.js` + `deckMigrationRoute.js` + `deckRestore.js` + `dev/data-fixtures/deck-move-check.mjs`:
  the model every conversion copies (Tasks 8 and 9).
- `src/utils/studyStats.js` `ankiDayOf(now, rolloverHours)`: the ONE day function; the store uses it (critique M8).
- `src/utils/questionTier.js` `tierOf(card)` reads `type`, `queue`, `reps`, `interval`: the store returns these.
- `src/utils/questionBank.js`: questions saved per NOTE ID under `decks/<deckDirName>/questions/`; Anki ids kept on
  import means every saved question survives a move.
- Facts checked by the critique (URLs): SQLite WAL does not work on a network filesystem (sqlite.org/wal.html) and
  network locks can corrupt (sqlite.org/howtocorrupt.html), so no SQLite on the share; ts-fsrs is MIT and defaults to
  FSRS-7 while Anki ships FSRS 6.x (github.com/open-spaced-repetition/ts-fsrs, github.com/ankitects/anki/releases);
  Anki's FSRS default retention is 90%, learn-ahead 20 minutes (docs.ankiweb.net/deck-options.html); leech threshold
  8, tag and suspend (docs.ankiweb.net/leeches.html); a `.colpkg` import REPLACES the collection
  (docs.ankiweb.net/exporting.html); AnkiMobile is a paid app ($24.99).
- Not verified, must be checked against Anki's source (rslib) before any fixture depends on it: Anki's default steps,
  limits and rollover hour; fuzz ranges; v3 parent/child limits; `nc:` folding; whether AnkiConnect exposes guid, FSRS
  state and `odid`; whether a legacy `.apkg` import updates existing cards' schedules; media collision renaming.
- Trap: two Ebiki servers on one computer are normal (owner on 3000, agents on 3001). Both read the same app folder.
- Trap: agents never stop or restart what answers on port 3000; use `npm run dev:agent` (3001) and a temp
  `EBIKI_DATA_DIR` + `EBIKI_LOCAL_DIR`.

## Checks for this project
- Tests, one file: `npx vitest run src/server/deviceRegistry.test.js`; all: `npx vitest run` (or `npm test`).
- Build: `npx vite build`.
- Real app: `npm run dev:agent`, then `npm run drive` (run-ebiki skill; Playwright's bundled Chromium, muted).
- Smoke of every screen on empty data: `npm run smoke`.
- Release gate (what a push to master runs): `npm run release-check`.

## Constraints for every task
- Port 3001 only; never touch port 3000. Playwright's bundled Chromium only, launched with `--mute-audio`.
- New server data paths go through `dataPath()`; every whole-file write uses `writeFileAtomic`; every parsed read
  uses `readUtf8`; every new route lives under `/api` behind `apiRequestAllowed`.
- Never write back what failed to read: an unreadable device file is kept, never replaced.
- A data-folder switch freezes writers (`datadirSwitchedAt`, 3 s); a heartbeat never writes during it.
- A storage change that alters existing data ships a listed conversion (`DATA_CONVERSIONS`). Phase 1 only ADDS files;
  it changes no existing data, so it needs no conversion entry.
- No em dashes in any user-facing text; all text in all four locales.
- Bump `package.json` `version` in each behavior-changing commit; no AI attribution anywhere in git.
- New machine-local files are gitignored: `store-device.json`, `.ebiki-store/`; `devices/` joins the gitignored data
  entries.
- The owner's real modes, decks and ids never appear in tests or fixtures; invent them.

## Watch for
1. Two servers on one computer (3000 and 3001) share `store-device.json`: only one may hold the writer lock; the
   other runs and reads normally and writes no heartbeat. Test in Task 2.
2. The app folder moved on the same computer (new path) vs copied to another computer or VM: a moved folder on the
   same host keeps its id only if the old path no longer holds a live writer; a different hostname always mints a
   new id and records `copiedFrom`. Test in Task 1.
3. The share is down or offline at start: the heartbeat is skipped, never written to `.local-offline/`, and retried
   at the next tick. Test in Task 3.
4. A damaged `devices/<id>.json` (BOM, torn, non-JSON) from another computer: listed as `unreadable`, never rewritten
   by us. Test in Task 3.
5. A clock that is hours wrong on one computer: `lastSeen` is informational; the later old-build gate (Task 7) uses
   `appVersion` plus a 30-day window and names the computer instead of trusting the clock silently. Test in Task 3
   (registry returns raw values, no judging).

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

### Task 2: Writer lock (one writer per device log)
**Files:** create `src/server/writerLock.js`, test `src/server/writerLock.test.js`.
**Uses / provides:** uses `deviceId` from Task 1. Provides `acquireWriterLock({ dir, deviceId, pid, host, port, now,
fs, isPidAlive, staleMs = 30000 })` returning `{ ok: true, release, beat }` or `{ ok: false, holder: { pid, host,
port, beatAt } }`. Lock file `dir/.writer` holds `{ deviceId, pid, host, port, beatAt }`, written atomically; `beat()`
refreshes `beatAt` every 10 s.
- [ ] 1. Tests: a free lock is taken; a live holder on the same host (pid alive, beat under 30 s) refuses with its
  port named; a dead pid on the same host is taken over; another host's beat under 30 s refuses, over 30 s is taken
  over; `release()` removes only our own lock (a lock taken over by another holder is left alone).
- [ ] 2. Run `npx vitest run src/server/writerLock.test.js`: fails (module missing).
- [ ] 3. Implement `acquireWriterLock`; `isPidAlive` defaults to `process.kill(pid, 0)` inside a try.
- [ ] 4. Run `npx vitest run src/server/writerLock.test.js`: passes.

### Task 3: Device registry heartbeat in the data folder
**Files:** create `src/server/deviceRegistry.js`, test `src/server/deviceRegistry.test.js`; change `vite.config.js`
(`DATA_ENTRIES` adds `devices`, `DATA_ROUTES` adds `/devices`, start-up wiring beside the `activeDeck` imports);
change `CLAUDE.md` "Porting to phones" route list (adds `devices`) and "Data folder" (one line on `devices/`).
**Uses / provides:** uses Tasks 1 and 2 (the lock dir is the app folder's `.ebiki-store/`). Provides
`writeHeartbeat({ dataDir, identity, appVersion, label, now, fs, writeFileAtomic, readUtf8 })` writing
`devices/<deviceId>.json` = `{ deviceId, label, appVersion, fingerprint, firstSeen, lastSeen, copiedFrom? }`
(keeps `firstSeen` from a successful read), and `listDevices({ dataDir, fs, readUtf8 })` returning
`[{ deviceId, ok, appVersion, lastSeen, label }]` with `ok: false` for unreadable files. Route `GET /api/devices`
answers that list. Heartbeat runs at start and every 6 hours, only when `dataMode()` is `online`, never within 3 s
of a folder switch, only while this server holds the writer lock.
- [ ] 1. Tests: first write sets `firstSeen = lastSeen`; a second write keeps `firstSeen`; an unreadable own file
  is not overwritten (the write is skipped and reported); `listDevices` returns an unreadable file as `ok: false`;
  a folder with no `devices/` returns `[]`.
- [ ] 2. Run `npx vitest run src/server/deviceRegistry.test.js`: fails (module missing).
- [ ] 3. Implement both functions and the wiring; the second server (lock refused) logs one line naming the holder's
  port and skips heartbeats.
- [ ] 4. Run `npx vitest run src/server/deviceRegistry.test.js src/server/deviceIdentity.test.js src/server/writerLock.test.js`:
  all pass.

### Task 4: Phase 1 QA and release record
**Files:** change `package.json` (patch bump), `docs/CHANGELOG.md`; review note `docs/reviews/2026-12-16-device-registry.md`.
**Uses / provides:** uses Tasks 1 to 3. Provides the registry the old-build gate (Task 7) and the log writer lock
(Task 6) depend on.
- [ ] 1. Run `npx vitest run`: all pass. Run `npx vite build`: exits 0. Run `npm run smoke`: every screen PASS.
- [ ] 2. Run two agent servers against one temp data folder (`EBIKI_DATA_DIR` and `EBIKI_LOCAL_DIR` set, ports 3001
  and 3002): expect exactly one `devices/*.json`, and the 3002 log line naming port 3001 as writer.
- [ ] 3. Copy the temp local dir with a changed `hostname` stub and run `npx vitest run src/server/deviceIdentity.test.js`
  plus a manual start: a second `devices/*.json` appears with `copiedFrom` set.
- [ ] 4. Independent review (one reviewer, given the diff, not this plan's conclusion): reads for writes on a failed
  read, writes while offline, paths outside `dataPath()`. Findings fixed and re-run.
- [ ] 5. Patch bump, CHANGELOG line. Reversal: delete `devices/` and `store-device.json`; nothing else reads them yet.

### Task 5: Phase 2: offline studying and the Anki rating outbox (ships to everyone)
**Files:** create `src/utils/offlineQuestion.js` + test, `src/utils/aiQueue.js` + test, machine-local
`pending-anki-ratings.json` (gitignored); change App.jsx study path, `src/cards/anki/index.js` (outbox replay).
**Uses / provides:** provides `pickOfflineQuestion(card, { bank, tier, signature })` with the order: saved set at the
tier, saved set at a LOWER tier with a "saved question" chip, a no-AI question (`exactQuestion.js`, choice pool,
typed recall), then a plain flip card rated Again to Easy; `aiQueue` jobs pin mode id and deck at creation. Changes
the Anki path, so it gets the full triple check for Anki users.
- [ ] 1. Write the phase's own plan `docs/plans/` file with its User journey (angles a, b, e) before code.
- [ ] 2. Run `npx vitest run src/utils/offlineQuestion.test.js src/utils/aiQueue.test.js`: passes after build.
- [ ] 3. Run `npm run drive` with AI hosts failing mid-session: studying continues from saved questions; expect no
  "Anki" or AI error dead end in the screenshots.

### Task 6: Phase 3: the Ebiki store core and backend, behind cheat mode, with export
**Files:** create `src/cards/ebiki/core/{events,hlc,ids,segments,fold,fsrs,query,stats,render}.js` + tests,
`src/cards/ebiki/index.js`, `src/cards/ebiki/fsNode.js`, `src/cards/ebiki/store.js`, `src/server/cardStoreRoute.js`,
`src/cards/ebiki/export/{ebkpkg,apkg}.js`; change `src/cards/contract.js`, `src/cards/index.js`.
**Uses / provides:** uses the writer lock and identity (Tasks 1, 2). Decisions fixed here:
- Own log is LOCAL FIRST in `.ebiki-store/<collectionId>/log/<deviceId>/` (app folder); a replica goes to
  `DATA_DIR/collection/log/<deviceId>/` after each local write and on reconnect. When `DATA_DIR` is the app folder,
  the local log is the only copy. `seq` is read from the local file, never memory. Offline mode never touches it.
- Segments close at the local day's end or 64 KB; the open one is rewritten whole with `writeFileAtomic`; a closed
  one ends with `{"k":"seg.end","n":N,"sha256":"..."}` and is never touched again; readers trust seq and footer,
  never file size or mtime.
- `collection/` is never deep-merged: excluded from `deepMergeInto`, offline reconcile and JOIN/RETURN merges; a JOIN
  with collections on both sides asks (keep the share's, keep mine, import mine into the share's with id remap).
- Each review event stores `pre`, `post`, `algo`, `algoVersion`, `confId`, `confHash`, `answeredAt`, `key`. The card's
  schedule is the `post` of its latest review. Replay runs only when two devices reviewed one card without seeing
  each other (a `pre` that differs from the previous `post`), from the last review both share, with the stamped
  algorithm and options. "Reschedule all with current settings" is the only bulk replay.
- FSRS only in this phase, ts-fsrs pinned to the FSRS model version Anki ships (6.x), retention 0.9.
- Contract: cards keep Anki's fields and gain `dueAt` (ms) from BOTH backends; notesInfo `mod` = seconds of the
  latest event touching the note; a deleted note returns `{}`; tags case-insensitive, hierarchical, add before remove.
  New: `studyQueue`, `deckOptions`, `setDeckOptions`; capabilities `media`, `blobs` (renamed from `files`, alias kept
  one release), `scheduler`, `exportPackage`.
- Export before anyone can choose the store: own lossless `.ebkpkg` and `.apkg` (notes, cards; scheduling optional).
- [ ] 1. Write the phase's own plan (with security review of the routes and the export) before code.
- [ ] 2. Run `npx vitest run src/cards`: passes, including property tests (every subset and order of two devices'
  logs folds to the same state; a duplicate event changes nothing; a review key twice is one review).
- [ ] 3. Run `npm run drive` with cheat mode on and Anki absent: Study, Deck, Picture, Chat cards, Discover, raids
  and Legends work on the Ebiki store; expect no console errors.

### Task 7: Phase 4: new users can choose; Anki is no longer assumed
**Files:** create `src/components/CardStoreChoice.jsx` (onboarding and Settings share it),
`src/components/CardStoreCard.jsx`; change `OnboardingWizard.jsx`, `SettingsModal.jsx` (pane "Cards & Anki",
`PANE_ALIAS` keeps the old id), `scripts/setup.ps1`, `scripts/launch.ps1`, `scripts/launch.sh`, `electron/main.cjs`,
the four locales.
**Uses / provides:** uses Tasks 3 and 6. Shared `config.json` `cardStore: 'ebiki' | 'anki'` (missing and onboarded =
`anki`, never written by default); machine-local `cardstore.json` mirror read by the launchers so an Ebiki-store
computer never installs, starts or updates Anki. JOIN detects differing `cardStore` and asks. Old-build gate: choosing
`ebiki` on a shared folder is refused while `listDevices` shows a computer seen in the last 30 days on a version older
than the store's, naming it. The tile names Anki's real benefits (AnkiWeb, phone apps, AnkiMobile is paid) and the
Ebiki store's missing phone app. Every `ankiConnected` gate (about 120), banner and the Help prompt gets a decision.
- [ ] 1. Run the six user-angle agents, merge into the phase plan's User journey, then write it.
- [ ] 2. Run `npx vitest run` and `npm run smoke`: pass, including a fresh profile with no key and no Anki.
- [ ] 3. Run `npm run drive` at desktop and phone width, both themes: expect onboarding shows the choice and Anki-only
  screens and launcher prompts never appear for an Ebiki-store user; journey walk and quality verdict written.

### Task 8: Phase 5: Anki users move in, and back, safely
**Files:** create `src/cards/ebiki/core/sm2.js` + golden fixtures, `src/cards/ebiki/import/{bundle,ankiconnect}.js`,
`src/cards/ebiki/integrations/anki/pushReviews.js`, `src/server/cardStoreMigrationRoute.js`,
`scripts/restore-card-store.mjs`, `dev/data-fixtures/card-store-check.mjs`; change `src/server/dataConversions.js`.
**Uses / provides:** a `DATA_CONVERSIONS` entry `card-store-ebiki` (marker `collection/.converted-from-anki.json`).
SM-2 with Anki v3 semantics, checked by golden fixtures. Conversion: opt-in; refused offline; lock and journal;
checked backup of `config.json`, the discover store and deck records first; Anki only read; `srs.sync()` before and
after; a final delta pass re-baselines every card whose `mod` changed during the read; imported cards keep Anki's
ids, guid and current schedule as baseline, revlog as history; blobs merged through `BLOB_MERGERS`, never copied;
verification (counts, 200 cards, today's due per deck) blocks the switch on any mismatch. The dialog says reviews on
the phone after this point do not reach Ebiki. Undo pushes every Ebiki review back to Anki with revlog ids derived
from the review `key` and recorded, so nothing is counted twice; the parked `collection/` is never deleted.
- [ ] 1. Verify every "not verified" Anki fact in Context against rslib, then write the phase's own plan.
- [ ] 2. Run `npx vitest run src/cards/ebiki src/server/cardStoreMigrationRoute.test.js`: passes, including a crash
  at every batch resuming to the same result and two computers starting at once.
- [ ] 3. Run `node dev/data-fixtures/card-store-check.mjs`: expect every invented collection (SM-2, FSRS, cloze,
  reverse, suspended, buried, leech, learning mid-step, non-ASCII media, broken) to pass move, Undo and move again.

### Task 9: Phase 6: Anki package files, media and images
**Files:** create `src/cards/ebiki/import/apkg.js` (worker), media renderer for card images; change `BACKUP_ENTRIES`
(excludes `collection/media`, backed up by content hash daily).
**Uses / provides:** reads `.apkg`/`.colpkg` with `sql.js`, `fflate` and a zstd reader after vetting; untrusted-file
rules (size caps, zip-slip-safe names, template scripts dropped and counted). Media is fetched with `apiFetch` into
`blob:` URLs and mapped into the card AFTER sanitizing (the API guard refuses `<img>` and `<audio>` requests and the
sanitizer forbids media). Deck rename and delete UI stays off until a tested conversion moves every name-keyed store.
- [ ] 1. Write the phase's own plan; run security review on the untrusted-file and media paths.
- [ ] 2. Run `npx vitest run src/cards/ebiki/import`: passes, including import, export, import with equal results.

## Later, not planned
Two-way Anki sync (only with per-card revlog sets, recorded pushed ids and Anki collection identity, see C3 to C5),
Ebiki cloud sync, phone storage adapter, note type editor, filtered decks, FSRS optimizer, shared checkpoints.

## User journey (preliminary)
The angle agents have not run yet; Task 7 runs all six before Phase 4's plan. Items already raised by the draft and
the critique: (a) first-time user with no Anki: studies with no install, no key, offline; (b) returning Anki user:
nothing changes unasked, a move keeps every saved question and hook, Undo keeps weeks of reviews; (e) what can go
wrong: share down mid-write, two servers, an old Ebiki on the share, phone reviews during the move, a damaged log
file; (c) phone user: told plainly the Ebiki store has no phone app yet; (f) power user: deck options, export any
time.

## How each critique item was resolved
| Item | Verdict | Where and why |
|---|---|---|
| C1 offline fork of own log | Accepted | Own log local first, replica on the share, seq from the local file (Task 6). |
| C2 two writers, one id | Accepted | Writer lock + fingerprint that mints a new id on copy (Tasks 1, 2), shipped first. |
| C3 revlog watermark misses phone reviews | Accepted | Two-way sync dropped; any future sync uses per-card revlog sets. |
| C4 pushed reviews come back | Accepted, applied to Undo | The review push uses ids from the review key and records them (Task 8). |
| C5 profile switch mass delete | Accepted | Two-way sync dropped; a future one needs collection identity and a deletion cap. |
| C6 replay rewrites the past | Accepted | Post-state is truth; replay only for one card's interleaved reviews (Task 6). |
| C7 old build split brain | Accepted | Device registry ships first (Phase 1); the switch is refused while an old build was seen (Task 7). |
| C8 JOIN fuses collections | Accepted | `collection/` never deep-merged; JOIN asks (Task 6). |
| C9 import races Anki and the phone | Accepted | Sync before and after, delta pass, plain warning (Task 8). |
| C10 Undo loses reviews | Accepted | Review push ships with the import, not later (Task 8). |
| H1 media blocked by guard and sanitizer | Accepted | Blob URLs via `apiFetch`, renderer after sanitizing (Task 9). |
| H2 launcher still runs Anki | Accepted | Machine-local `cardstore.json` read by the launchers (Task 7). |
| H3 blob copy clobbers | Accepted | Merge through `BLOB_MERGERS` (Task 8). |
| H4 deck rename breaks name keys | Changed | No rename or delete UI until a rename conversion exists (Task 9); keying by id is deferred. |
| H5 delete vs offline add | Accepted | A deleted deck that still has cards comes back and the user is told (Task 6 fold rule). |
| H6 backup is not the rule's | Accepted | Checked backup of the files the move writes; refused offline (Task 8). |
| H7 JOIN flips store | Accepted | JOIN asks on differing `cardStore` (Task 7). |
| H8 no way out | Accepted | `.ebkpkg` and `.apkg` export in Phase 3, before anyone can choose (Task 6). |
| M1 1 MB rewrites | Accepted | 64 KB or one day per segment (Task 6). |
| M2 SMB cache | Accepted | Read by seq and footer, never size or mtime (Task 6). |
| M3 media doubled by backup | Accepted | Media out of `BACKUP_ENTRIES`, backed up by hash (Task 9). |
| M4 `due` shape | Changed | Anki's fields kept; both backends add `dueAt` ms (Task 6). |
| M5 `mod` | Accepted | Latest event touching the note (Task 6). |
| M6 missing shapes | Accepted | Specified in Task 6's contract list. |
| M7 guards to retire | Accepted | Per guard in the Phase 3 plan: grace lock and `syncChainRef` stay; uncertain marks become key lookups. |
| M8 rollover | Accepted | One day function, `ankiDayOf`, with the collection's rollover hour (default Anki's, verified first). |
| M9 gap cries wolf | Accepted | Solved by C1; gaps are reported only from the local log. |
| M10 text and gates unowned | Accepted | Phase 4 owns them (Task 7). |
| (a) logs vs mutable JSON | Accepted | Keep per-device logs, with C1, C2, M1, C8. |
| (b) replay vs stored post-state | Accepted | Post-state is the truth (C6). |
| (c) FSRS default | Accepted with pin | FSRS for new collections, pinned to Anki's model version. |
| (d) two-way sync | Accepted | One-way import and export plus the review push; two-way deferred (owner question 1). |
| (e) store per folder | Accepted with additions | Plus launcher mirror, JOIN question, old-build gate. |
| Phasing | Changed | Phase 1 is the device registry alone (smaller than the critique's Phase A); offline work is Phase 2. |
