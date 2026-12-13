# Safe deck conversion for every existing install (2026-12-13)

The owner, relayed by the orchestrator: "fix it permanently on the server and keep this in mind so that people that
have ebiki already dont have corrupted or bugged data." The one-time move "each deck owns one teaching record"
(plan 2026-12-13-deck-owns-its-mode.md) must convert ANY older install safely on its first start, and every later
change to how saved data is stored must come with a safe, tested conversion.

## Angles (two fresh agents, no code seen)
- [returning] a returning user with old data, maybe two computers on one share.
- [wrong] what can go wrong: crash, power loss, read-only or full disk, share drop, broken files, odd records.

## Facts checked
- Tombstones (`modes/.deleted.json`) exist since 1.7.0, and one-mode saves (`changedIds`) too; one-mode patches
  (`modePatch`) since 1.39.0. An older build on a second computer therefore never re-creates a removed record and
  only rewrites a record's deck when its user edits that deck. [returning 1]
- The mode record shape has been the same since 1.50 (`defaultMode`); older installs differ only in what the load
  path already repairs (legacy `ankiformat.json`, string or duplicate ids, missing fields).
- The plan is convergent: planning again over ANY partly applied save gives the rest of the same move (a removed record
  had no use; a moved record keeps its use). Proved by a test over every subset of steps. [wrong 1, 7]

## Design
1. **One backup per move, checked.** POST backup takes a lock (`modes/.deck-records.lock`, another computer's
   fresh lock = 409 busy, stale after 10 min) [returning 7, wrong 3], copies modes/, chats/, features/ and
   discover/ [returning 4], then COMPARES file count and bytes with the source; a mismatch or a failed copy = 503 and
   nothing changes [wrong 2]. It then writes a journal `modes/.deck-records.pending.json` naming the backup. A retry
   after a crash REUSES that backup (never a backup of a half-moved state) [wrong 1, 8].
2. **Resume = plan again.** The save runs as today (one save through the tested modes path: tombstones, patches).
   A crash leaves the journal; the next start plans again from disk and finishes the move. `done` writes the marker
   (naming the backup) and removes journal and lock. Running twice does nothing [wrong 7].
3. **Unsure is never empty.** A chat the server cannot parse makes usage `unsure`: that run removes nothing, every
   record that would have been removed gets its own deck instead [returning 2, 3; wrong 4, 5]. Any other read
   failure is 503: no move this start.
4. **Offline, busy, Anki unknown: skip quietly, retry next start.** Any other failure (backup, save, unreadable
   folder, read-only disk) shows ONE notice: nothing was lost, the backup's name, it tries again at the next start
   [owner; wrong 6]. Success shows what moved where (existing note) [returning 8].
5. **Undo in the app.** Settings > Data & updates shows "Undo the deck settings move" while the marker names a
   backup: confirm, server restores modes/ from it (current folder parked, never deleted, the marker kept so it does
   not run again), page reloads. The command line script stays for when the app will not start [returning 6].
   New Anki decks the move made stay (empty; a deck is only made by the move when Anki is open) and copied hooks
   stay: both said in the confirm text.
6. **Older shapes, real path.** Invented data folders in each era's shape (pre-modes `ankiformat.json`, 1.50, 1.68,
   1.73, 1.79) plus broken ones (corrupt config, no id, string id, duplicate ids, deck not in Anki, no deck, BOM,
   `_meta` naming a missing record, unparseable chat) run through the REAL app (dev server on an invented data
   folder, Anki stubbed): converted once, nothing with data lost, second start does nothing, undo puts it back.
7. **Standing rule** in CLAUDE.md + a test that every data-format change ships a conversion fixture
   (`dev/data-fixtures/`), see below.

Not done (said plainly): a version gate refusing writes from builds older than 1.7.0 (none known in use); a size cap
on backups.

## Tasks
- [ ] T1 route: lock, checked backup incl. discover/, journal + reuse, `unsure`, marker names backup, restore action
- [ ] T2 planner: `unsure` keeps every record; convergence test over every subset
- [ ] T3 App: failure notice once, quiet skips, undo button + confirm + reload; i18n x4
- [ ] T4 restore core shared by route and script
- [ ] T5 era + broken fixtures through the real app, judged as a user (screens)
- [ ] T6 project rule + test
- [ ] T7 two independent reviews, fixes, records

## Revision after the owner's review (2026-12-13, 1.84.14)
The first live run (1.84.13) showed a notice on success and made empty "name 2" decks. The owner's orders, now the rule:
- Silent when it works; only a failure speaks, in one short line (`deckmig_failed`).
- A second record on a shared deck: FIRST linked to an Anki deck of its own name (nothing made); else REMOVED when it
  holds nothing (a learner level alone is nothing; backup kept); else a deck of its own name, exactly, never "name 2";
  that name held by another record = no deck ("No deck chosen"). The move itself creates no deck.
- Every chosen deck exists: a deck with settings that Anki lacks is made there, EMPTY, same name, once the move settled
  and Anki answers; never shown as "(missing)". Anki closed = shown normally, made at the next connect.
- From ANY older version in one jump: `dev/data-fixtures/deck-move-check.mjs` covers the 1.0-era single format, the
  profiles list, the modes list, mode folders 1.50, 1.73 and 1.79+, broken and read-only folders (10 of 10 pass);
  `src/server/dataConversions.test.js` fails a fixture check missing any of those shapes or the silent check.
