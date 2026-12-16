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

## Second pass (fixes in 63965d6d8..6868e5eae)

Read `git diff 63965d6d8 6868e5eae -- src/cards vite.config.js` against the plan's "Done (2026-12-16)" list. One
scenario was run in a scratch store (outside the repo) with the real `refreshMirror` and fsNode adapter and a stub
AnkiConnect; nothing in the worktree was changed except this section.

### Earlier findings

| Finding | Verdict | Notes |
|---|---|---|
| M1 `.parked` without bound | Confirmed, with one gap | A profile switch now moves `current.json` to that key's own folder (mirror.js:103-113); nothing is parked. Parks happen only for a damaged copy after a good read, newest 2 kept; at most 3 mirror folders (fsNode.js:105-117). Deleting the oldest note keeps the key while half the notes are shared (mirrorPlan.js:39-53). Gap: a TRANSIENT read error (EBUSY/EPERM/EMFILE) still counts as damaged and parks a good mirror (fsNode.js:29, mirror.js:94); it is now bounded, so it is low. It is also the trigger for N1 below. |
| M2 empty guard bypassed | Confirmed | `resolveKey` keeps on empty id lists from the SAME profile over a mirror with rows (mirrorPlan.js:42), before any key change; the plan repeats the check (:62). An empty answer from a DIFFERENT profile becomes that profile's own folder; the first mirror's folder stays untouched. |
| M3 forced refresh unlimited | Confirmed | At most once a minute (mirrorRoute.js `FORCED_EVERY_MS`); the parsed mirror is reused until meta.json's gen or readAt changes. |
| L1 lock only at start | Confirmed | `holdsLock` and `switching` are asked again right before the park/save (mirror.js:117-118); the park, save and prune after it are synchronous, so nothing can move in between. |
| L2 mixed generations | Confirmed | cards.json and notes.json carry `{ gen, rows }`, meta.json the same gen; a load with any mismatch or no gen is damaged (fsNode.js:62-63). Crash after cards.json: loads as damaged and is rebuilt after a good read. Crash after meta but before current.json on a switch: current.json still names the old, intact folder; the new folder is complete and is found by key next time. |
| L4 card text in errors | Confirmed | `readJson` never passes `e.message` from JSON.parse on (fsNode.js:27-31). |
| L5 log path | Confirmed | The log follows `localDir` (vite.config.js). |
| L3, L6 | Not changed, as the plan says | Unchanged risk, still low. |

### Points asked about

- **pruneMirrors (fsNode.js:105-117): confirmed safe.** It deletes only (a) entries inside `anki-mirror/.parked`
  past the newest 2 and (b) non-dot DIRECTORIES directly inside `anki-mirror/` other than `keyDirName(keepKey)`,
  past the newest 2 by mtime. Names come from `readdirSync` (no separators), `withFileTypes` skips symlinks and files
  (current.json), and the call is made only right after `saveMirror`/`saveMeta` wrote `current.json` = `keepKey`
  (mirror.js:121-123), so the current mirror is never removed and nothing outside `anki-mirror/` is reachable. A
  locked file on Windows stops the prune quietly (best effort). Removing a fourth profile's mirror is by design (a
  copy of Anki, rebuilt on that profile's next read).
- **Switched branch: confirmed.** The old mirror is never parked or written; the new key's folder is loaded as the
  base, a failed load there is parked only for that key, and an incremental read is redone as a full read before
  planning over the new base.
- **Damaged branch: NOT confirmed; see N1.**
- **saveMeta same-generation write: confirmed.** Used only when `plan.same && !damaged && !switched`, i.e. no row,
  deck or note-type name changed against the base just loaded and verified; `applyChanges` keeps that base's `gen`,
  so meta.json is rewritten with the gen cards.json and notes.json already carry; a missing gen or folder falls back
  to a full `saveMirror`. A crash during it leaves the old meta (atomic rename).
- **Generation check in loadMirror: confirmed** (see L2 above). A format-1 mirror from the earlier build loads as
  damaged and is parked once after a good read (bounded to 2): acceptable for an unreleased cache.
- **Lock asked again before the write: confirmed** (L1 above).

### New finding

**N1 (medium). A transient read error makes the refresh save a mirror that holds only the changed rows.**
mirror.js:94, 106-108, 114, 120.
Sequence: the first `loadMirror` of the current key fails for a passing reason (cards.json held open: EBUSY or
EPERM on Windows from antivirus or the second, read-only Ebiki server's route). `damaged = { key: cur.key }`,
`mirror = null`, so a full read runs. Since `mirror` is null, `resolved.key !== mirror?.key` is true, so the same
folder is loaded again as `there`; by now the file is free, it loads fine, and `base` = the whole good mirror, but
`damaged` is NOT cleared. The plan is computed against that full `base` (so `putCards` holds only rows that differ
from it), then line 120 applies it to `null` because `damaged.key === resolved.key`. The saved mirror holds only the
changed rows, with a fresh gen and `fullAt = now`, and loads as valid; the good copy is parked.
Reproduced in a scratch store: 5 cards in the mirror, one card's mod changed in Anki, cards.json read fails once ->
result `rebuilt`, saved mirror has **1 card**, `ok: true`, `fullAt` set. The next refresh puts the missing rows back
(an incremental read treats a row the mirror lacks as changed), so today it is a few minutes of a wrong mirror and
diff lines in the log. In Phase 3, where the app answers from the mirror, that would be missing cards served as
truth.
Fix: plan over exactly the base that is applied. For example, when `there` loads ok for `damaged.key`, clear
`damaged` (the folder is fine), or compute `const applyBase = damaged?.key === resolved.key ? null : base` before
`planMirrorRefresh` and pass `applyBase` to both. Add a test: current mirror's first load throws EBUSY, second load
succeeds, Anki has one changed card -> every card is still in the saved mirror (and, ideally, nothing parked).
Also consider one retry of a read error (not a parse error) before calling a mirror damaged, which closes the M1 gap.

### N1 fix check (uncommitted change to src/cards/anki/mirror.js)

- **N1: closed.** `applyChanges(base, plan)` now uses the same `base` passed to `planMirrorRefresh`, on every branch:
  current key (base = loaded mirror), switch (base = that key's folder or null), damaged (base = null), and
  retried load (base = the reloaded mirror). No branch plans against one base and applies to another. The scratch
  scenario that left 1 of 5 cards now keeps all 5 and parks nothing; `npx vitest run src/cards` 98 passed.
- **M1 gap: closed for the usual case, with one narrow case left (low).** A passing read error on the current key is
  retried once (after the Anki read) and, if the retry succeeds, nothing is parked and the refresh saves normally
  (`saveMeta` with the same gen when nothing changed, which is consistent because base is the reloaded mirror).
  Left: the retry loads `resolved.key`, which with `mirror = null` is `collectionKey(...)` (profile + smallest LIVE note
  id). If the mirror kept an older key because its oldest note was deleted (the "mostly shared" rule), the keys differ,
  the retry looks in an empty folder, and the good mirror is still parked and rebuilt under the new key. Nothing is
  wrong in the result (a full read over an empty base), only one needless park (bounded to 2) and a key change. Fix if
  wanted: when `damaged.key` is set, retry `loadMirror(damaged.key)` itself and, if it loads, use it as `mirror` before
  `resolveKey`.
