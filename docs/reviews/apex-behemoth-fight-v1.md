# Apex behemoth (the Arena Mammoth): fight content v1

Draft raid boss `behemoth`, built like `finalcurtain` (7c5d1eb, c606296, 295a11c). Spec:
[apex-behemoth-concept-v2.md](apex-behemoth-concept-v2.md) (and v1 §11 to §13). The art (`raids/behemoth.svg`) was
not touched; every move uses its existing `lg-behemoth-*` groups.

## What was built
- **Ability, Stampede** (`abilities/behemoth.js`, 10 tests): a clean typed answer drives it 2 steps toward the wall, a
  slip or a choice 1 (Hint and 50:50 count as a choice), a blocked attack 2. A miss only holds it ("Dug in"). At 7 it
  slams the wall for +3 (Fury never multiplies the +3) and goes back to the centre. Nothing is ever taken away, no
  timers, nothing hidden, no verdict changed, no day state. HUD: a 7-step track, "To the wall: n of 7".
- **Profile** hp 96, hearts 8, heal 5 (the draft fairness test passes). **Voice**: slow, proud, immovable ("Hrrm.",
  "little champion", "stumble", "the sand remembers"). **Lore**, ability text, bestiary rows, HUD and floater in en,
  es, ja, zh. **Family**: top of the Beast Pit (behemoth > chimera > savanna). **Tint** #d9b77a. **Glyph**: an ivory
  tusk with a bronze cap.
- **Entrance** `lgArenaTurn`: backs in from the left narrow and dark, then wheels round to face you and plants.
- **Assault** (new pair, `charge + gore`): its tusk charges low at the heart with sand puffs kicking up behind it,
  then two tusks thrust up through the heart, the ground rings and sand sprays.

## Each moment (judged on the contact sheet, the real arena and the asset view)
| Moment | What it looks like | Verdict |
|---|---|---|
| hit | bronze sparks and sand puff; head jolts, ears flap, eye blinks, trunk swings, the spears in its hide rattle | PASS |
| crit | ivory chips in a bronze starburst; head snaps back, eye squeezes shut, trunk whips, legs buckle (P3 jaw drops) | PASS |
| sharpen | one long cut and grey hair falling; the hide flinches, eye widens | PASS |
| strike (tusk toss) | head dips then heaves up; two ivory tusk sweeps rip out toward the hearts; P1 paws the sand | PASS |
| heavy (rear and stamp) | the whole beast rises then slams down; a great slate foot stamps, a sand wave, quake and cracks; P2 hood spreads, P3 spears bristle | PASS |
| block | a bronze war plate swings across its chest; it ducks behind the tusks, legs plant | PASS |
| shield / wind | glances off the bubble, head turns / heart rises, hair and sand drift down, head and ears droop | PASS |
| ko (2400 ms) | struck white hot, shudders while old champions' spears shake loose and fall, heaves for one last stamp, drops to its knees: sand furrows spray from the tusks, shockwave, eyes shut, trunk limp, head still lifted; held pose matches | PASS |
| fx slam | a sandstone wall rises at its side, the whole beast is shoved into it (1100 ms), the wall cracks, rubble and a sand cloud; head jars, ears flap, eyes squeeze, trunk whips, spears rattle | PASS |

Against the guide's fight vision: every moment and the knockout are its own, the death is themed (it kneels, never
falls flat), powers stay off the face (P3 power stage low right), nothing covers the face. PASS.

## Checks
- `npx vitest run`: 278 files, 4503 tests passed. `npx vite build`: ok.
- `EBIKI_ONLY=raids/behemoth node dev/legends-gallery/check-art.mjs`: 0 failures, 1 warning (joint, below).
- REACH=1: the slam fires in 71% of typical raids (needs 40% for a non-button effect). About 1.8 slams in a typical
  real run (hp 96, 75% right).
- Screenshots: `.scratch/behemoth/fight/` (moments per phase at 260 and 480 ms, knockout timelines per phase, the slam
  on the real arena in phases 1 to 3, the held knockout arena, the asset view, its ability card and Try it).

## Still weak
- **Joint warning** (not a failure; behemoth is not a strict joint boss): 31 animations move the head away from its
  chin probe, worst the phase 1 knockout (8.4 units at 1320 ms). The front-facing head turns on a neck pivot, so the
  low trunk swings sideways. Worth a look at 4x before the owner sees it.
- **The test fight was not played**: this server has no Anki, so "Fight this boss" stops at "Anki isn't connected".
  The arena, moments, slam and knockout were seen on the dev sheet and the asset view's demo arena instead.
- The slam's wall is drawn OVER the figure's right edge (on phase 3 it covers part of the spears for about a second).
  A wall behind the boss would read better but needs a layer under the art.
- Phase 3's trunk tip sits right at the art box's left edge, so its head and trunk only turn up or drop, never left;
  some phase 3 moments are smaller than phases 1 and 2 for that reason.
- Effects were judged at contact-sheet size; no 4x zoom pass of every frame yet.

## Round 2 (2026-12-08): fixes from the independent review
What the review ([apex-behemoth-fight-review-v1.md](apex-behemoth-fight-review-v1.md)) failed, and what changed:

| Item | Fix | Looked at |
|---|---|---|
| 1. Heavy blow: a grey block at head height over the phase 3 face | The foot is redrawn as this boss's foot (slate hide, ankle wrinkles, five ivory toenails), its top fading into the leg. It lifts at most 12% of the box and lands ON the ground line under its own leg (phase 3: under the raised foreleg, bottom left), so it never reaches the face. The shared `crack` (drawn mid-box, over the face) is gone; fissures now run along the ground from the foot, and the quake ring sits at the feet (`top: 94`). | `f-heavy-p2/p3-*`, `Z-heavy3.png`, phone `f-heavy-p3-*-phone.png` |
| 2. Heavy blow rise lifts the phase 3 head off the card | `behemothStamp` rears by a tilt back plus at most 7 px (was 16 to 20 px); the weight stays in the slam squash. | `f-heavy-p3-150-phone.png`, `m-heavy-p3-150.png` |
| 3. Slam wall over the figure | The wall stands at the box's right edge, in the headroom beside the figure (`left: 100%`). The beast is shoved 9% of the box into it, pivoting on its right foot so the flank squashes flat against the stone, then rebounds. A white burst marks the contact, the crack spreads from it, sand and blocks blow out. | `Z-slam.png` (all phases), `f-slam-*-phone.png`, asset view `av-slam.png` |
| 4. "-5 Wall slam!" over the hood and head | The slam floater sits under its feet, in the headroom below the box (per boss CSS on `[data-ab-floater]`). | `Z-slam.png`, phone, asset view |
| 5. Knockout flat from 500 to 1100 ms, spears not visible, small kneel | The drawing's spears are torn out at 384 ms (they shrink away in the hide and stay gone in the held pose), and four bigger spears with bronze pennants tumble out, then land point first in the sand around it with a puff each (about 700 to 1300 ms). The body shudders side to side through that beat, heaves back for the missed stamp, then crashes to its knees (squash 1.13 x .80) and bounces once into a lower, heavier hold (5 px down, .87 tall). Opacity never drops; the hold matches the last frame. | `Z-ko3b.png`, `Z-ko3.png`, phone `f-ko-p3-*-phone.png` |
| 6. Shared labels over the phase 2 hood | In phases 2 and 3 the strike labels ("HEAVY BLOW!") sit under the feet instead of over the head (phase 3's head is at the top left). Phase 1 keeps the shared place above its dome of hair. CSS on this boss only. | `S-heavy.png`, `Z-heavy-350.png` |

Also checked: the entrance (`lgArenaTurn`, `Z-intro.png`, `Z-intro-early.png`: dark and side-on from the left, then the
turn), the light theme (`Z-light.png`), and the calm path (`focus=1`: heavy and slam play nothing outside the drawing).
Still bosses goes through the same `quiet` path and was not driven as its own setting.

Checks: `npx vitest run` 278 files, 4503 tests passed. `EBIKI_ONLY=raids/behemoth node dev/legends-gallery/check-art.mjs`:
0 failures, 1 warning (the same phase 1 knockout joint warning as round 1; a real fight always shows the knockout in
phase 3). Shots: `.scratch/behemoth/fight2/`.

### Still weak after round 2
- The stamping foot is small at arena size and shares the hide's colour, so it reads as its own leg landing rather
  than as a separate effect; the quake ring and the shake carry most of the blow.
- The falling spears are separate drawings, so at 384 ms the hide's spears vanish and the copies appear near (not
  exactly at) where they stood.
- The labels under the feet sit across the card's bottom edge in phases 2 and 3, and on phone the slam floater covers
  the lower body (never the face).
- The joint warning (phase 1 knockout, dev sheet only) is unchanged.
