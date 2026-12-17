# Review: a credit's hidden trailing <br> (STATUS item 4), 2026-12-17

Branch `editor-credit-br` off app-expansion 21b76f360. Commits 5a3c5316d (1.108.5), 84dcc235c, 2c6008ce1.
Two independent reviewers given the code (it rewrites card data).

## Round 1 (5a3c5316d): both "safe to merge: yes"
The save rule drops the `<br>` Anki writes inside a credit `<div>🔊&nbsp;<a>…</a><br></div>`, so an edit elsewhere no
longer rebuilds the whole field (credit link lost, layout flattened). Fail-first test added.

Both found the same issue (older, not made worse): a credit in the MIDDLE of a field still made the editor show a
blank line Anki never shows, and an edit elsewhere wrote it into the card. Fixed in 84dcc235c at the source: the rule
lives in `fieldHtml.js` and runs inside `fieldHtmlToPlain`, so the editor text, the changed-since check, the AI text
and the merge text read the field as the save does. Tests: credit mid-field, `<br>` layout, a real blank line after it.

## Round 2 (84dcc235c): "safe to merge: yes"
Finding 1 fixed on every path, all 19 `fieldHtmlToPlain` callers checked. New: a merge into a survivor with two
recordings in `<br>` layout fused the words around the dropped one ("dos" + "tres"), older code in
`keepFieldImages` (oneSound) that the change now reaches. Fixed in 2c6008ce1 (a recording on its own line keeps its
break), fail-first test.

## Round 3 (2c6008ce1): "safe to merge: yes"
Start/end of field, inline mid-line (no break added), three recordings, pictures, formatting around it: no fusion,
nothing lost.

## Open, older, low (follow-up)
- Div layout merge with two recordings: an empty `<div></div>` and the DROPPED recording's credit stay on the card.
- A credit nested inside another block: the whole field is rebuilt and the link is lost (unchanged by this work).
- `dos[sound:b]tres` with no spaces fuses when the merge drops it (hand-made fields only).

Checks on 2c6008ce1: vitest 5700 passed; build ok; deck-editor-check 18/18; ai-edit-check 48/48 (one earlier cold
first run of the latter had 3 unnamed failures, then 4 clean runs).

## Oversight: the unexplained first-run failures (resolved)
Oversight asked for named failures and a cold-start rerun. The check already printed each FAIL line; I had read only
its last line. Its summary now lists every failing case with its reason (1f537aeb0).
Three cold starts (a fresh worktree each, the check run once): the same 3 failures every time, all on the feedback
chat's refused case S ("receipt", "suggestion to copy", "chat counts"). The card was never written (that check passed).
Cause: a CHECK bug, not a start-up race. The study session shuffles the two cards, and the script typed into "the
last chat box on the page", which was the other card's whenever vela came first; the app rightly answered that remo
"already says what I suggested". Fixed in 1b3be54be: the message goes into the opened card's own chat box. Three
more cold starts: 48/48 each, one of them with vela first (the failing order), screenshot looked at.
