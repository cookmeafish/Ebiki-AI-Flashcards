# Legends walk fix 2: a shorter course map (2026-11-24)

Answers both walks' worst screen ([first-time](first-time/findings.md) section 2, [returning](returning/findings.md)
1.1 to 1.10): the course map was 7 to 13 screens long and the first lesson about 8 phone screens down.

## What changed (`CareerMap.jsx`, `Extras.jsx`)
- Island cards on a narrow grid (phone) are one short row each (domain, title, steps, a thin bar); the chosen island's
  banner below keeps its picture. Desktop keeps the picture cards.
- The locked final raid is one short row with a small picture and no fight button (outside cheat mode).
- The domain briefing starts closed. The story box and the "how regions work" line show only until a step of the island
  is done. The library and deck tiles become one line that opens them once any step is done.
- A locked "Fight the boss" button is a grey outline, not a bright red disabled button.

## Measured (agent server, bundled Chromium; position of the first lesson tile, in screens of the map's scroll box)
| Case | Before | After |
|---|---|---|
| Returning learner, desktop 1440x900 | 4.0 | 3.3 |
| Returning learner, phone 390x844 | 9.0 | 5.5 |
| Newcomer, phone | about 8 (walk) | 6.5 |

## Still open
The island's own banner and the open region (briefings, 11 lesson tiles) still sit below the island list; a separate
island view (the walk's first suggestion) would cut more and is a bigger change. Start over in the header (sev 3) and
the vocabulary load (sev 4) are not done.
