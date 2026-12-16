# Card store Phase 2: the Anki mirror, read only, in shadow

status: open

Parent: [own card store](2026-12-16-own-card-store.md), Task 5. Owner answers A1 (Anki is the one master, Ebiki
mirrors it) and A2 (portable modules) apply.

## For the owner, in short
- **What changes for a user:** nothing visible. Ebiki quietly keeps a copy of this computer's Anki collection and
  checks it against what Anki answers. Differences go to a log, never to the screen.
- **Why:** Phase 3 studies from this copy (offline included). Before anything trusts it, it must agree with Anki on
  real use for a while.
- **Undo:** delete `.ebiki-store/anki-mirror/` and the shadow log; nothing else reads them.

**Goal:** a machine-local mirror of the Anki collection, refreshed by the one writer server, and a shadow check that
logs every difference between the mirror's answer and Anki's live answer.
**Done when:**
- `npx vitest run src/cards` passes, including: a failed read and a partial read leave the
  mirror unchanged; a new collection key parks the old mirror;
- `npx vitest run` and `npx vite build` pass;
- a drive against the fake AnkiConnect (Task D) studies, edits and adds cards with ZERO lines in
  `logs/anki-mirror.log` marked `diff`;
- one independent review of the diff, findings fixed.

**Approach:** server side. The dev server already proxies `/api/anki` to AnkiConnect (`src/server/ankiProxy.js`); the
refresher talks to AnkiConnect through the same host and port. Pure planning lives in `src/cards/core/`. The disk
part lives in `src/cards/core/adapters/fsNode.js` and the route in `src/server/ankiMirrorRoute.js`. The client
reports what Anki answered for three read actions, throttled, and the server compares.
**Confidence:** 7/10. Main risk: the collection key (Open question 1).

## Open questions (settle from published docs before the task that needs them; never from Anki's code)
1. **Collection key (settled 2026-12-16 from AnkiConnect's API_LEGACY.md and API_V1.md, FooSoft/anki-connect master).**
   `getActiveProfile` returns the profile name or null. No action returns a collection creation time: v1's
   `collection.get` gives only `profile`, `session` and `scheduler`. So the key is the profile name plus the smallest
   note id seen. A note id is its creation time in ms, so the oldest note dates the collection. Weak spot: deleting
   the oldest note changes the key and parks a good mirror. That costs one full re-read and loses nothing. A null
   profile (Anki on the profile chooser) is a failed read.
   Also from those docs: `cardsModTime` and `notesModTime` (legacy) return mod times for a list of ids. The full read
   can compare them and fetch only changed rows. AnkiConnect now has a JSON-RPC "API v1" with `scheduling.answer` (Anki
   2.1.45+ with the v3 scheduler). The legacy root endpoint stays supported; Ebiki keeps it. v1 answering is a candidate
   for Phase 3's outbox, in place of driving the reviewer window: not decided here.
2. **What `edited:1` and `rated:1` cover**: SETTLED by not using them (2026-12-16). The real-app check suspected, and
   the plan could not rule out, that a card moved, reset, suspended or rescheduled changes only its card `mod`, which a
   search on note edits and reviews misses until the daily full read. The incremental read now lists every card and
   note id and their mod times (`cardsModTime`/`notesModTime`, AnkiConnect legacy API, small rows) and reads whole
   records only for what is new or changed. Deletions still come only from the daily full read.

## Mirror files (`.ebiki-store/anki-mirror/<key>/`, machine-local, gitignored, never on the share)
`meta.json` `{ format: 1, key, profile, readAt, fullAt, counts }`, `cards.json` (by card id: the `cardsInfo` fields
the app reads: `cardId, note, deckName, modelName, fields, question?, answer?, type, queue, due, interval, factor,
reps, lapses, left, mod`), `notes.json` (by note id: `noteId, modelName, tags, fields, mod, cards`), `decks.json`
(names). Whole-file writes through `writeFileAtomic`; parsed reads through `readUtf8`. A parked mirror moves to
`.ebiki-store/anki-mirror/.parked/<key>-<stamp>/`.

## Tasks

### Task A: pure model and refresh plan (`src/cards/core/model.js`, `mirrorPlan.js` + tests)
- `cardFromInfo(info)` and `noteFromInfo(info)`: keep only the fields above, numbers as numbers; anything else is an
  error. A row with no id is rejected, never stored.
- `planMirrorRefresh(mirror, read)`: `read` = `{ ok, key, ids: { cards, notes } | null, cards: [...], notes: [...],
  full: bool, error? }`. Returns `{ keep: true, reason }` when `ok` is false, when an asked batch came back short (a
  partial read), or when a full read's id list is empty while the mirror has cards ("Anki has no cards" is never
  believed without `confirmedEmpty`). Returns `{ park: true }` when `key` differs from `mirror.key`. Otherwise
  `{ changes: { putCards, putNotes, dropCards, dropNotes }, meta }`. Drops come only from a full id list.
- `applyChanges(mirror, changes)` is pure, returns a new mirror.
- Tests: each keep reason; park; add, change and drop; a second plan over the applied result changes nothing.
- Added to `PURE_APP` in `src/platform/platform.test.js`.

### Task B: disk adapter and refresher (`src/cards/core/adapters/fsNode.js`, `src/cards/anki/mirror.js` + tests; it sits in the Anki backend because the
facade test allows Anki search syntax only there, and the page never imports it)
- `loadMirror(dir)`: an unreadable or damaged file is `{ ok: false }`, and the refresh then does nothing (never
  rebuilds over it until a full read succeeds AND the old files are set aside as `.corrupt-<stamp>`).
- `refreshMirror({ ask, load, save, now })`: `ask(action, params)` calls AnkiConnect. First `getActiveProfile` (null
  = failed read). Incremental: the id lists plus `cardsModTime`/`notesModTime`, then `cardsInfo`/`notesInfo` for new or changed
  rows only, in batches of 500 (see open question 2).
  Full (start of day or no mirror): `findCards deck:*` and `findNotes deck:*` for the id lists, `cardsModTime`/
  `notesModTime` over them, then `cardsInfo`/`notesInfo` only for new or changed ids. Any thrown call means the
  whole read failed.
- Runs only on the writer-lock holder; never while `datadirSwitchedAt` is under 3 s old; never two at once. Triggers:
  server start, Anki reachable again, every 5 min while a page beats, a full read once a day.
- Tests with a fake `ask`: a throw mid-batch keeps the mirror byte-identical; a short batch keeps it; a key change
  parks it; a second server (no lock) never writes.

### Task C: shadow compare (`src/server/ankiMirrorRoute.js`, client hook in `src/cards/anki/index.js`)
- `POST /api/anki-mirror/shadow` `{ action, params, result }` for `cardsInfo`, `notesInfo` and `findCards`. The server
  answers from the mirror and compares. `cardsInfo`/`notesInfo`: per id, the stored fields. `findCards`: the id set,
  only for queries without a state term (`is:due`, `is:new`), which are logged as `skipped: state`, because due
  needs the collection's day. A card whose `mod` is newer than `readAt` is `stale`, not `diff`.
- `logs/anki-mirror.log` lines: `diff`, `stale`, `skipped`, with ids only (never field text).
- Client: after a successful answer to one of those three actions, `apiFetch` posts it, fire and forget, at most one
  per action per 10 s (the overlay's reads count too: a read compare is harmless there). No await anywhere in the
  study path.
- `GET /api/anki-mirror/status` `{ key, readAt, counts, lastDiffAt }` for Help and debugging; not in `DATA_ROUTES`
  (machine-local).
- Tests: route answers and the log lines, through `createAnkiMirrorRoute` with a temp folder.
- The route list in CLAUDE.md "Porting to phones" gains `anki-mirror` (desktop only).

### Task D: proof in the real app
- A fake AnkiConnect (`dev/fake-anki/server.mjs`, invented decks and notes, the actions above plus the study ones the
  drive uses) and an `EBIKI_ANKI_PORT` override in `createAnkiProxy` and the refresher (default 8765).
- Agent server on 3001 with `EBIKI_DATA_DIR`/`EBIKI_LOCAL_DIR` in temp folders; study, edit, add; then read
  `logs/anki-mirror.log`: no `diff` lines.
- Independent review of the whole diff (one reviewer), then a patch bump and a CHANGELOG line.

## Local AI
Tasks A and B are test-checkable whole tickets: I write the failing tests, the local AI writes the code, and I review
every diff. Tasks C and D touch the live study path and the real app, so I write and check them myself.

## Done (2026-12-16) and what changed after review
- A to D built and checked: `npx vitest run` 5418 passed, `npx vite build` ok, `node dev/fake-anki/mirror-check.mjs`
  PASS (0 diff lines; stale 2, skipped 2). Tasks A to D were written directly, not as local-AI tickets: proving the
  tests passable needed the code itself.
- The real-app check exposed two misses, both fixed with failing tests first: card-only changes (move, reset,
  suspend) were missed until the daily read, and an edited note's cards kept old fields.
- Two independent reviews (data safety: `docs/reviews/2026-12-16-anki-mirror-review-a.md`; correctness and cost:
  `docs/reviews/2026-12-16-anki-mirror-review-b.md`). No data loss found. Fixed:
  - forced refresh after a diff: at most once a minute; stale answers are compared again after the next refresh and a
    real miss is logged as `after-refresh diff` (B H1, B M6, A);
  - deck and note type renames re-read their rows (`deckNamesAndIds`, `modelNamesAndIds`) (B H2);
  - every read is id lists + mod times; whole rows only for what changed; rendered HTML and css dropped as each batch
    lands; a 50 ms pause between batches; the first read a minute after start (B H3);
  - deletions dropped at every read, since every read has the complete id lists; empty lists from the same profile
    keep the mirror, so an empty collection can never take over (B M1, A);
  - filtered decks and Anki's case-insensitive deck search: a card Anki lists that the mirror holds under another deck
    is `stale`, not `diff` (B M2);
  - the oldest-note key: no argument spread (200,000 notes tested); the same profile with most notes shared keeps its
    key, so deleting the oldest note is no rebuild (B M3, B L1);
  - a malformed row is left out and named, the rest stored (B M4);
  - a refresh with no change rewrites only `meta.json`; the route reuses the loaded mirror until `meta.json` changes
    (B M5);
  - one folder per collection: a profile switch moves the `current.json` pointer, nothing is parked; damaged copies
    are parked only after a good read, at most 2 kept; at most 3 mirror folders (B M7, A);
  - a generation token in all three files: an interrupted save loads as damaged, never as a mix (A);
  - the writer lock and the folder switch are asked again right before the write (A);
  - error text never quotes file contents; a damaged `current.json` is rewritten after a good read (A, B L2);
  - the log follows `EBIKI_LOCAL_DIR` (A); the page hook skips answers over 200 rows and posts after the caller has its
    answer (B L3); a template added to a known note re-reads that note (B L6).
- Reviewer A's second pass (data safety, on the fix diff) confirmed every fix and found N1: a passing read error
  (a file held open) made the rebuild save only the changed rows. Fixed with a failing test first (the plan is applied
  to the base it was made against; a mirror that loads on a second try is not damaged), and A confirmed it closed.
  Left (low, bounded to 2 copies): a passing read error in the same refresh as the oldest note's deletion still parks
  a good mirror, which costs one re-read.
- Not changed: `writeFileAtomic`'s non-atomic fallback is the app-wide helper (A low; out of this phase); an app folder
  on a share shares its mirror (A low; the same holds for every machine-local file there). In Phase 2 the mirror is
  only a rebuildable copy of Anki: no answer is ever stored in it (answers go to Anki live), and only the server
  holding that folder's writer lock writes, so the worst case is a mirror read from the other computer's Anki, i.e.
  false diffs in the log and a re-read. It can lose no learner answer. DUE BEFORE PHASE 3, like M2: the outbox that will
  hold answers before they reach Anki must be per device (keyed by device id, never one file in a shared app folder),
  or a second computer's write could lose an answer; no "Anki reachable again"
  trigger yet (B L4: a page report or the 5-minute timer starts the next read).
