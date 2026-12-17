# Fake AnkiConnect

A small in-memory stand-in for AnkiConnect (legacy API, version 6) with invented decks and notes, for checks that
must not touch a real Anki. Answer shapes follow AnkiConnect's `API_LEGACY.md`.

- `server.mjs`: `node dev/fake-anki/server.mjs --port 8799`, or `startFakeAnki({ port })` / `createFakeAnki()` from a
  script. Point the dev server at it with `EBIKI_ANKI_PORT=<port>` (the `/api/anki` proxy and the Anki mirror both
  follow it).
  - Decks: `Shadow Spanish` (with the subdeck `Shadow Spanish::Harbor`) and `Star Charts`; new, due and not-due cards.
  - Answering a card (`guiAnswerCard`, `answerCards`) moves its interval, due, reps and `mod` (seconds) and writes a
    review-log row; `updateNoteFields` and tag changes move the note's `mod`; `setDueDate`, `forgetCards` and
    `changeDeck` move only the card's `mod` (as in Anki).
  - Searches: `deck:"X"` (subdecks too), `deck:*`, `cid:`, `nid:`, `is:due|new|review|learn|suspended|buried`,
    `edited:N` (the note's mod, as Anki), `rated:N` (review-log rows), `tag:`, quoted text (`nc:` ignores accents),
    `OR`, a leading `-` and parentheses. An unknown action or `is:` term is an error, so a gap shows at once.
- `mirror-check.mjs`: the card store Phase 2 proof (plan `docs/plans/2026-12-16-card-store-phase2-mirror.md`,
  Task D). Starts the fake, then the dev server on port 3004 (`--port`; never 3000 or 3001) on temporary data and
  local folders, waits for the mirror's first refresh, and drives the app in Playwright's bundled Chromium (muted, AI
  hosts stubbed): edits and adds a card on the Deck tab, studies and records answers in Anki, reads the deck again.
  PASS = zero `diff` lines in `logs/anki-mirror.log`; `stale` and `skipped` lines are printed. The log and the
  app-folder files a server on another data folder writes are parked before the run and put back after.

```
node dev/fake-anki/mirror-check.mjs [--port 3004] [--anki-port 8799] [--shots <dir>]
```

- `ai-edit-check.mjs`: the AI edit paths keep a card's formatting (plan `docs/plans/2026-12-17-ai-edit-paths.md`): bulk edit Accept, the Leech Doctor, duplicate merges (read back: nothing lost, a refused merge deletes nothing) and the feedback chat's card update, each applied and refused.
  Stubs the AI by its system prompt and drives bulk edit Accept and the Leech Doctor: a rewritten plain line keeps
  the card's picture, bold label and recording; a change to a line holding formatting is refused, the card is not
  written (writes are counted in the fake), and the suggestion is shown with a Copy button; the per-path counts hold
  no card text. Desktop (light) and phone (dark) screens.

```
node dev/fake-anki/ai-edit-check.mjs [--port 3007] [--anki-port 8797] [--shots <dir>]
```
