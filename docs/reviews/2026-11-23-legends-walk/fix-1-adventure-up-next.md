# Legends walk fix 1: the adventure map's "Up next" (2026-11-23)

Answers [the returning walk](returning/findings.md) 7.2 (severity 5: no Up next on the adventure map), 7.3 (a pinned
header over a third of a desktop screen) and 7.5 (a phone opened mid-path with the title off screen).

## What changed
- `nextAdventureStep(map)` (pure, `src/features/legends/map.js`, tested in `map.test.js`): the area in progress and its
  first open required step; null when finished or when a built area has no open required step.
- `MapView.jsx`: an "Up next" card right under the title (step, area, "Show on map", Continue), the same look as the
  course map's card; the header scrolls with the page (no longer pinned, no blur layer); the map opens at its top,
  also when coming back from a lesson or result; "Show on map" scrolls to the step and focuses it (instant under
  reduced motion). New text `lg_showOnMap` in four locales.
- `ui.jsx` `ChunkyButton` passes `aria-*` through (Continue is read as "Continue: <step>").
- `CareerMap.jsx`: its island scroll honors reduced motion too. The course map is otherwise untouched.

## Checks
- Tests: `npx vitest run src/features src/i18n` 2376 passed; `npx vite build` ok.
- Real app (agent server, bundled Chromium, data writes stubbed, progress seeded in memory): desktop 1440x900 and
  phone 390x844, dark and light; open, Show on map, Continue, and a scrolled lesson then Back to the map (map scroll 0).
  "Show on map" is a 126 x 38 px target. The course map header looks as before.
- Independent review (an agent that did not write it): no blocker; 3 should-fix (return lands mid-path, tap target
  too small, no version bump) and 8 nits. All fixed except one nit: Continue with no AI key reports the need for a key
  after the click, as the step circles already do.

## Still open from the walk
Course map length (1.1), codex count mismatch (1.8), lesson tile word breaks (1.5), phone quiz feedback below the fold
(3.2), result has no "Next lesson" (4.1), raid entry with Anki closed (6.1), and the rest of the findings list.
