# Review of 1.74.6 and 1.74.7, the judge's next steps, and what changed (2026-11-24)

Independent review (agent server, bundled Chromium, stubbed AI and writes; desktop, phone, light and dark, zoom 1.7,
keyboard): the quiz count held in lessons and in a boss fight with an attack; the shorter map kept the domain picture
with the raid boss in the chosen island's banner. Its findings, and the judge's (`judge-2026-11-24.md`) next steps:

| Finding | Done (1.74.9 to 1.74.11) |
|---|---|
| Region boss's locked Fight still solid red | One `fightLook` for every fight button (grey outline when locked); blitz too |
| Compact island rows measured after the first paint (picture cards flashed) | Measured in a layout effect |
| Library line: focus lost on Enter, never closes | A toggle that stays in place, `aria-expanded`, opens and closes |
| Story "first visit" state carried from one island to the next | `AreaExtras` keyed per island |
| Phone rows lost each domain's picture (owner asked for one per domain) | 40 px topic picture on every compact row |
| "Once more: 1 of 3" broke across lines on phone | The count does not wrap |
| Judge: lesson titles break mid-word | Tiles 210 px wide at least (two columns) |
| Judge: raid with Anki off, disabled red Fight and Try again as the main button | Fight only when the raid can start; Back is the main button |
| Judge: Next two screens down on the phone result | Next and Back under the score on a passed step |
| Judge: Start over in the header one tap from Continue | Start over and Change my map under "More"; the course/adventure switch the owner placed in the header stays |

Still open (judge): a separate island page; hiding features until unlocked; the adventure map's order; the boss fight
on phone; the codex layout; New questions at the top of a running quiz; the lesson title; questionnaire duplicates.
