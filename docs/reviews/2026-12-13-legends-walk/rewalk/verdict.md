# Legends re-walk: independent judge verdict (2026-12-13)

Scope: fixes 1, 3, 4 and 5 from `../judge/verdict.md` section C (fix 2 waits on the owner). Walked with
`dev/legends-walk/walk.mjs` on the agent server (3001), Playwright's bundled Chromium, desktop 1400x900 and phone
390x844, light and dark, with and without a key. AI calls blocked, so with a key every AI call fails (the offline state).
Raw runs and every screenshot: `/tmp/claude-1000/s/787807346055/scratchpad/rewalk/` (scratch). Key shots copied here.

## Pass/fail table

| # | Item | Verdict | Why (screenshots) |
|---|---|---|---|
| 1a | "Up next here" right under the domain title | PASS | Green button directly under "General Security Concepts", above the blurb, all 4 views (01, 02). |
| 1b | Locked lessons folded behind "Show N more lessons" | PASS | First locked lesson per objective shows, the rest behind "Show 2 / Show 6 more lessons" (03, 04). Mouse and Enter both unfold. |
| 3a | Win is named | PASS | "Region 1 cleared!" + "The Control Sensei is beaten." (05). |
| 3b | One Add-all button, single cards behind a link | PASS | "+ Add 30 to Security+" then "Or pick cards one by one (30)" (08). |
| 3c | Streak popup after the result | PASS | Result alone at 1.5 s and 4.5 s; popup present at about 7 s (05, 06). |
| 3d | Nothing cut off on phone | PASS | Title, boss, buttons and card box fit at 390 px; no element past the screen edge (measured). |
| 4a | No key: course lesson opens | PASS | Lesson with 3 cards opens; Start questions is disabled (10). |
| 4b | Quiz needs-key note + working "Add an AI key" | PASS | Click and Enter both open Settings on AI & cost (10). |
| 4c | Start screen no-key note has the button | PASS | "Building your own map needs an AI key..." + button; Enter opens Settings (11). |
| 4d | Phone: error toast clear of the main buttons, closes by itself | PASS | Toast sits above the Next button; seen at about 6 s, gone by about 14 s. Checked with a key and AI blocked: with no key a boss cannot start, so there is no result or AI toast to see. |
| 5 | Map: no "bosses beaten", counts agree | PASS | Header "0 of 5 islands cleared", card "In progress, region 2 of 4, 12/48 steps", domain page "12/48 steps" (12). |
| K | Keyboard: Tab reaches and Enter works | PASS | Tab order: All islands, Up next here, ..., Show 2 more, Show 6 more. Enter works on Up next here, Show more and Add an AI key. |

## New problems, ranked

1. The AI error toast covers the streak popup's text on desktop and phone (06, 07): it sits over "day streak" and its
   explanation. Toast clearance knows nothing about modals.
2. On desktop the toast covers the result's "30 of 30 right" and "Flawless" lines (05). It avoids the buttons only.
3. "Or pick cards one by one" opens the 30-row list and moves the Add-all button and the deck picker to the bottom
   of it (09). There is no link to fold the list again.
4. After Enter on "Show N more lessons" focus falls back to the page (the button goes away). A keyboard user loses
   their place.
5. Pressing one "Show 2 more lessons" unfolds the whole region (8 lessons), not just the 2 promised.
6. The fold button has a lock icon, so it reads as locked rather than as "show more".
7. Phone map: the final raid row is cut to "Final raid: T..." (12). Desktop map "Up next" card has a stray leading
   "·" before "Show on Domain 1.0".

Not verified: real quiz and fight screens with a working AI; screen reader output.
