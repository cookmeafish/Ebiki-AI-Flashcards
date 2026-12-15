# Study walk

Drives the real Study tab end to end in Playwright's bundled headless Chromium (muted, never the installed Chrome or
Edge), with every external call stubbed:

- Ebiki's own `/api` routes answer from in-memory fakes (config, modes, keys, the blob store, feature data, players).
  An `/api` request the script does not know is aborted (POST) or answered 404 (GET), and printed at the end.
- AnkiConnect (`POST /api/anki`) is a fake collection: deck "Walk Spanish", 25 invented cards plus "árbol".
- The AI provider host (`api.anthropic.com`) answers by prompt kind: question writing, the review pass, the option
  check, grading, the appeal. Unknown prompts get `{}` and are printed.

Nothing reaches the data folder, Anki or an AI provider. Only GETs of the page and its static files reach the server.

## Run

Start the agent dev server first (`npm run dev:agent`, port 3001), then:

```
node dev/study-walk/walk.mjs
```

Environment:

- `APP_URL`: the server to drive (default `http://localhost:3001/`).
- `SHOTS`: where screenshots go (default a `study-walk-shots` folder in the system temp folder).
- `WALK_VERBOSE=1`: print the page's `[Study]` log lines.

The first run installs `playwright-core` and its Chromium into `~/.ebiki-drive` (outside the repo), like the
run-ebiki skill.

## What it checks

1. A typed word the grader calls an equally fitting word ("veloz" for "rápido") is graded correct and remembered in
   the 'accepted' blob under `c:<cardId>`.
2. In a new session that word matches at once (no shake, no retry hint) and the grading prompt names it as accepted.
3. The appeal ("I think my answer is right"): a won appeal for another fitting word (rating up from Again, remembered),
   a won appeal for a typo (correct, NOT remembered), a rejected appeal ("still not right", no button).
4. No appeal button on a correct row, an answer picked from choices, or a skipped answer.
5. A new card with a labelled meaning and an example gets its question from its own fields, with no AI request.

Each check prints PASS or FAIL with its evidence; the run exits 1 on any FAIL. The appeal button and both outcomes are
shot at desktop (1400x900) and phone (390x844) width, light and dark theme. Look at every screenshot.

To add a scenario: set what the AI stubs answer in `plan.grade` / `plan.appeal` (keyed by card front), narrow the
deck with `deckView.only` when the scenario needs one card, and drive the screen with the helpers (`startStudy`,
`answerCurrent`, `openGradedRow`, `shoot4`).
