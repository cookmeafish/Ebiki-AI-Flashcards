# Local-AI work queued behind the Qwen4 benchmark (submit when it ends, not before: the GPU is the benchmark's)

Two-way tasks on /data/projects/Ebiki-AI-Flashcards. Built-ins only, no network.

**Done 2026-12-13**: both merged after review (tickets T1213-090444-dd77, T1213-090450-ee4e). The code and its tests now
live in `dev/careers/local/` (run with `node --test dev/careers/local/`; vitest skips that folder), so the test copies
that sat here are gone. The briefs below stay as the record; the runs listed at the end are still to do.

## Task A: screen-lib (1 file: dev/careers/local/screen-lib.mjs)
- Brief: write the pure helpers of the question pre-screen. `questionText(q)` lays out a bank question as plain text
  (Stem, optional Bullets joined by " | ", optional Exhibit from `artifact.lines`, Ask, Options with "[CORRECT] " on the
  right one and each "why", Explanation). `parseVerdict(text)` pulls the first JSON object out of a model reply (plain,
  fenced or inside prose), returns exactly the six fields negate/complete/offtype (YES, NO or '') and their `_text`
  ('' when missing), never throws. `pendingIds(questions, doneLines)` returns, in order, the ids with no answered line
  (a line counts only if it parses and its `negate` is YES or NO).
- tests: {"dev/careers/local/screen-lib.test.mjs": A-screen-lib.test.mjs}
- test_command: node --test dev/careers/local/screen-lib.test.mjs

## Task B: cards-lib (1 file: dev/careers/local/cards-lib.mjs)
- Brief: `latestCardFiles(names)` keeps, per stem, the `<stem>.r<N>.json` with the highest N (numeric), sorted by stem,
  ignoring other names. `exampleInput(card)` = "Term: …\nDefinition: …\nExample: …" ('' for a missing field).
  `parseExampleVerdict(text)` returns `{abstract: 'YES'|'NO'|'', reason}` from the first JSON object, never throws,
  '' for both on junk or a value other than yes/no.
- tests: {"dev/careers/local/cards-lib.test.mjs": B-cards-lib.test.mjs}
- test_command: node --test dev/careers/local/cards-lib.test.mjs

## Runs after A and B are merged (Claude writes the thin runners, ~20 lines each, on the measured best model)
1. Pre-screen the remaining sections 1.3, 1.4, 2.1, 2.2, 2.3 (1.1, 1.2, 2.4 done); Claude reads every flag.
2. Owner-fixes item 8: read all 855 card examples, flag abstract ones; Claude checks every flag.
3. The low-priority absence pass (absence.mjs).
4. Owner-fixes item 11: measure the course map's load, only with the GPU and CPU idle.
