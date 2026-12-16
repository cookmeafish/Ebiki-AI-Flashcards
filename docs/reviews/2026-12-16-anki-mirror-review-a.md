# Anki mirror: data-safety review A (2026-12-16)

Independent review of `git diff app-expansion...card-store-p2`, the Anki mirror part (device-identity commits left
out). Read only; the four mirror test files were run (42 passed). Related: [plan](../plans/2026-12-16-card-store-phase2-mirror.md),
[card store plan](../plans/2026-12-16-own-card-store.md), [device registry review](2026-12-16-device-registry.md).

## Every path that writes, renames, sets aside or deletes

| # | Where | What |
|---|---|---|
| W1 | src/cards/core/adapters/fsNode.js:54 | `mkdirSync` of `anki-mirror/<key>/` |
| W2 | fsNode.js:56-58 | `writeFileAtomic` cards.json, notes.json, meta.json (in that order) |
| W3 | fsNode.js:59 | `writeFileAtomic` anki-mirror/current.json |
| W4 | fsNode.js:67 | `mkdirSync` anki-mirror/.parked |
| W5 | fsNode.js:69 | `renameSync` mirror folder into .parked (the only "delete"; nothing is removed) |
| W6 | src/cards/anki/mirror.js:75-76 | damaged mirror: park (W5) then save (W2, W3) after a full read succeeded |
| W7 | mirror.js:87, 93 | another collection key: park (W5), then save a fresh full read |
| W8 | mirror.js:97 | normal refresh: save (W2, W3) |
| W9 | src/cards/anki/mirrorRoute.js:202-204 | log: `mkdirSync` logs/, `renameSync` log to `.old` past 2 MB, `appendFileSync` |
| W10 | vite.config.js:2980-2990 | wiring: store = `(EBIKI_LOCAL_DIR or app folder)/.ebiki-store`, log = `<app folder>/logs/anki-mirror.log` |
| - | vite.config.js:1698 `writeFileAtomic` | temp + rename; on a failed RENAME it falls back to a plain `writeFileSync` (not atomic) |

## Findings

### Medium

**M1. `.parked` grows without bound, and normal use parks whole collections.**
fsNode.js:63-71, mirror.js:75, 87.
Sequences:
1. A user with two Anki profiles switches profile. The next refresh sees `profile changed`, does a full read of the
   other profile, gets a different key, and parks the whole mirror (mirror.js:87). Switching back parks that one and
   rebuilds the first from scratch. Every switch adds a full copy of a collection (cards.json repeats every note's
   field text per card, so tens of MB for a large deck) and nothing ever reads or removes it.
2. The key is `profile|smallest note id` (mirrorPlan.js:142-146). Deleting the oldest note (or a whole old deck)
   changes the key at the next daily full read, so the mirror is parked and rebuilt.
3. Any read error of a mirror file counts as "damaged" (fsNode.js:45-46), including transient ones (Windows
   EBUSY/EPERM while antivirus or the second, read-only Ebiki server has the file open; EMFILE). Each one parks a full
   copy (mirror.js:75) once Anki answers.
Fix: the folders are already one per key, so a key change does not need a park at all: point current.json at the new
key and load that key's folder if it exists (a profile switch then reuses its mirror). Park only on a real parse or
shape failure, and retry a read failure once (as `readModeCfgState` does: `failed` vs `corrupt`) before calling it
damaged. Cap `.parked` (for example keep the newest 2, or delete parks older than 7 days) and say so in the log.

**M2. The "empty collection" guard is bypassed by the park path.**
mirrorPlan.js:93 runs before the empty check at :117. readFromAnki never sets `confirmedEmpty`.
Sequence: AnkiConnect answers `findNotes deck:*` with `[]` (an empty profile just opened, a collection mid-reload, a
stand-in on the port). The key becomes `Profile|empty`, which differs from the stored key, so the plan says PARK; the
full mirror is moved aside and an empty mirror becomes current (mirror.js:87-93). The rule "an empty full id list over
a mirror with cards keeps" never runs, because the old mirror is not the one compared. Nothing is lost (the old copy is
in `.parked`), but a failed-looking read replaced the current mirror, which is exactly what the rule was meant to stop,
and later phases that trust current.json would trust the empty one.
Fix: in refreshMirror, before parking, refuse (keep) when the new read has empty id lists and the old mirror had rows;
believe it only after a second full read a few minutes later also says empty (that is what `confirmedEmpty` should
carry). Add a test: mirror with cards + full read with `[]` ids and a new key = kept.

**M3. A diff report forces a refresh with no limit.**
mirrorRoute.js:223 (`maybeRefresh(true)` skips the 5-minute limit).
Sequence: one comparison that differs every time (for example a card in a filtered deck, where `findCards deck:"X"`
and the stored `deckName` disagree, or a damaged mirror that keeps failing to load) makes every report (up to 3 per
10 s from each open page, the overlay included) run a refresh: an incremental read of every card's and note's mod time,
or, while the mirror cannot load, a whole full read each time (mirror.js:71). That is a sustained load on Anki and the
server's event loop (current() also parses the whole mirror synchronously twice per report, mirrorRoute.js:207-212),
and every forced refresh rewrites all three files (W2) whenever anything changed.
Fix: give the forced refresh its own floor (for example at most once a minute), and cache the parsed mirror in memory
keyed by meta.json's mtime instead of parsing it per report.

### Low

**L1. The lock is checked only when a refresh starts, never before it writes.** mirror.js:62 vs :76, :93, :97.
Sequence: a full read of a large collection takes minutes; the laptop sleeps mid-read, the lock's beat goes stale (30
s), and the second Ebiki server on this computer takes the lock over and runs its own refresh. On wake, the first
refresh finishes and writes its OLDER read over the newer one, with a later `readAt`, so the shadow check then calls
the newer Anki rows `diff` instead of `stale`. Both reads came from Anki, so the next refresh heals it; it is a short
regression, not a loss. Fix: call `holdsLock()` again immediately before each `parkMirror`/`saveMirror` and keep if
it is no longer ours.

**L2. A crash between the four writes leaves a mixed mirror that loads as valid.** fsNode.js:56-59.
Checked sequences: cards.json new + notes.json old + meta old (crash or full disk after the first write) loads fine.
It is harmless today: `fullAt`/`readAt` stay old, so the next refresh re-reads changed notes (their mods still differ)
and a pending full read repeats; a new key's folder is not trusted because current.json still names the old key, whose
folder was parked (load = "no mirror", full read). The risk is for Phase 3, which will answer from the mirror: nothing
records that the three files belong to one write. Fix: write a `gen` id into cards, notes and meta and refuse a load
whose ids differ (or write into a new folder and swap current.json last).

**L3. The non-atomic fallback in `writeFileAtomic`.** vite.config.js:1709-1712.
On Windows the read-only second server (its route's current() reads these files) or antivirus can hold cards.json
open, so the rename fails with EPERM and the fallback truncates and rewrites in place. A crash there leaves a torn file,
which then counts as damaged and parks (feeds M1). No data is lost (Anki is the truth). Fix: for the mirror, retry the
rename a few times and throw (keep) instead of falling back.

**L4. JSON parse errors can carry a snippet of card text into the server console.** fsNode.js:29, :46, mirror.js:72,
vite.config.js:2984. Current Node versions put up to about 30 characters of the input into some messages
(`Unexpected token 'x', "<text>"... is not valid JSON`), and the refresh reason is printed with `console.log`, which
the launcher sends to logs/dev.log. Fix: log a fixed reason ("cards.json is not valid JSON") instead of `e.message`.
The anki-mirror.log itself is clean (see below).

**L5. `EBIKI_LOCAL_DIR` moves the store but not the log.** vite.config.js:2990.
A check server on another port with a temp store (dev/fake-anki/mirror-check.mjs) appends to and rotates the owner's
real `<app folder>/logs/anki-mirror.log`, so the owner's log mixes in fake ids. Fix: put the log under `localDir`
when `EBIKI_LOCAL_DIR` is set.

**L6. An app folder on a share means a shared mirror.** If two computers run Ebiki from the same app folder on a share,
they share `.ebiki-store` and the lock; when the holder goes stale the other computer's Anki is written into the same
key folder (same profile name and oldest note after an AnkiWeb sync). Rare setup; worth one line in the plan.

## Checked and sound

- **No write after a failed or partial read.** Every thrown AnkiConnect call, a non-list answer, a missing profile,
  a row not returned for an id asked (AnkiConnect's `{}` for a deleted card) and a malformed row all end in `kept`
  before any write (mirror.js:25-57, mirrorPlan.js:91-108). Drops come only from a full read's id lists
  (mirrorPlan.js:114-122). A damaged mirror is parked only after a whole new read succeeded (mirror.js:69-77).
- **A missing current.json, a missing folder or a folder whose current.json still names a parked key** reads as "no
  mirror" and leads to a full read, never to a write over an unread mirror; an unreadable current.json is `kept`
  (fsNode.js:22-31, mirror.js:64-65).
- **Machine-local only.** The store is `.ebiki-store/` in the app folder (or `EBIKI_LOCAL_DIR`), gitignored
  (.gitignore:44) and watch-ignored (vite.config.js:3600); the log is under `logs/` (gitignored, .gitignore:13).
  Nothing goes through `dataPath()` or the shared data folder, and a data-folder switch only delays a refresh.
- **Folder names cannot escape.** `keyDirName` keeps `[A-Za-z0-9._-]`, replaces leading dots and adds a hash, so a
  profile name with `/`, `..`, `:` or a device name cannot leave `anki-mirror/` (fsNode.js:13-16).
- **No two refreshes in one server** (createMirrorRefresher joins a running one, mirror.js:126-133); a second server
  on this computer never refreshes without the writer lock.
- **The log is bounded and holds ids only.** It rotates past 2 MB to one `.old` (about 4 MB in all). Each line is a
  status, the action (one of the three allowed names), a fixed reason and up to 50 numeric ids; no field text, query
  text or profile name reaches it (mirrorRoute.js:219-229, shadow.js:149-181).
- **The route.** It sits behind `apiRequestAllowed` (loopback Host, same Origin, cross-site refused) and `limitBody`
  (8 MB default cap; the route's own 8 MB cap matches), is not a data route (correct: nothing on the share), answers
  204 before comparing, ignores anything that is not JSON or not one of three actions, and keeps the posted card text
  only in memory for the comparison; it is never written anywhere. `/status` returns counts and the key, no text.
  Connect does not route `/api/anki-mirror` into the `/api/anki` proxy (prefix ends at `/` or `.`).
- **The page hook** (src/cards/anki/index.js) is fire and forget, at most once per action per 10 s, never awaited,
  and cannot throw into the study path.
