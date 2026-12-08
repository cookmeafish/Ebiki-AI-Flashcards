# Independent review: the Arena Mammoth's fight content (`behemoth`, draft), v1 (2026-12-08, commit f8e0218)

The reviewer did not build this. It was judged against [the builder's report](apex-behemoth-fight-v1.md) and, as the
bar, [the Final Curtain's fight review](apex-finalcurtain-fight-review-v1.md).

## How it was checked
- **The real arena card** (`BossArena`, 460 px wide, dark theme) in phases 1, 2 and 3. A scratch harness set each
  strike after mount, and every moment was shot at 150, 350 and 600 ms (the slam also at 1000 ms). No repo file was
  changed.
- **The knockout** two ways: in the real arena (shots at 150 to 4000 ms), and frozen on `/dev/raid-impact/` at 12
  times in phases 1 and 3.
- **Powers** (Focus, Fury, Sharpen, Shield) cast in phase 3, at desktop and phone width (390 px).
- **Focus mode** for heavy, slam, strike and the knockout.

Images are in `.scratch/behemoth/fightreview/`:
- `S-<moment>.png`: one sheet per moment, a row per phase;
- `S-heavyzoom.png`, `S-z2.png`, `S-slamzoom.png`: close-ups;
- `D-ko-p3.png`, `D-ko-p3-mid.png`, `S-ko-p*.png`: the knockout;
- `S-pw.png`: the power casts;
- `S-phone.png`: phone width;
- `S-calm.png`: focus mode.

## Verdict per item
| Item | Verdict | Reason |
|---|---|---|
| hit | PASS | A white pop on the hide, a sand puff and a flinch. Reads at once in every phase. |
| crit | PASS | The shared starburst plus its own ivory chips. Same standard as the kitsune's. |
| sharpen | PASS | A long cut, a white flash and falling grey hair. Distinct from the hit. |
| strike (tusk toss) | PASS | The head heaves and ivory sweeps cut toward the hearts. It is its own move. |
| heavy (rear and stamp) | FAIL | In phase 3 at about 350 ms, the stamping "foot" is a grey block floating mid-air. It covers the whole head and face (`S-heavyzoom.png`). At about 150 ms the rear lifts the phase 3 head off the top of the card. At 600 ms the foot still reads as a detached translucent box in front of the body, not a foot. Phases 1 and 2 also have the block in mid-air beside the face. |
| assault (charge and gore) | PASS | A tusk charges low with sand puffs and lands on the exact heart it takes. Then two tusks thrust up through the heart and the card flashes red. It clearly harms the player and is unique. |
| block | PASS | A bronze plate swings across the chest with a spark cross. It fits the boss. |
| shield / second wind | PASS | Its own debris glancing off the bubble, and a rising heart. Neither covers the face. |
| Stampede ability (rules) | PASS | Every right answer moves it (clean 2, choice or slip 1, block 2). A miss only holds it. There are no timers, nothing is hidden, nothing is taken away, and Fury never multiplies the +3. The HUD track "To the wall: n of 7" is always visible and plain. |
| slam fx (readability) | FAIL (weak) | The wall is a narrow brick pillar drawn OVER the figure: it covers the right ear in phase 2 and the spears and body in phase 3. On phone width in phase 3 it runs straight down the middle of the beast. The "shoved into the wall" is barely visible at card size: it reads as a pillar appearing in front, with a crack. The "-5 Wall slam!" floater sits over the cobra hood (P2) and the head (P3) for its whole life. |
| drawing acts every moment | PASS | Head, ears, trunk and legs react in every moment, and the body moves (toss, stamp, buckle, brace) differ per moment. |
| knockout cinematic | FAIL (weak) | Strong start (white-hot flash, speed lines) and a good end (shockwave ring, sand furrows, DEFEATED! plate, eyes shut). But from 500 to 1100 ms almost nothing changes. The "spears shake loose and fall" the report describes is not visible at arena size: the spears stay where they are in every frame. The kneel is only a small drop with one leg tucked. It is themed but not yet "very dramatic" next to the bar (`D-ko-p3-mid.png`). |
| knockout holds | PASS | The held pose is a greyed, kneeling mammoth with its head up, its eyes shut and the tag below. It matches the end of the cinematic. On phone the DEFEATED! tag covers the legs, not the head. |
| joint warning (P1 knockout, 8.4 units) | PASS (moot) | A real fight always shows the knockout in phase 3: `BossArena` sets the phase to 3 when the boss goes down. The phase 1 knockout plays only on the dev sheet. Frozen frames show the trunk swinging across the tusk, with no visible break. |
| powers in phase 3 (face clear) | PASS | Focus, Fury, Sharpen and Shield play on the chest and belly, low right. The head at the top left stays clear at desktop and phone width. |
| phase 3 head at the art box edge | FAIL (part of heavy) | The head sits at the top-left corner, so the heavy rise pushes it out of the card. Other moments only turn it up or down, which is smaller but acceptable. |
| calm modes | PASS | In focus mode, heavy, slam and strike play nothing: no animation runs outside the SVG, no floater and no effect. The knockout shows only the greyed boss and the tag. Still bosses goes through the same `quiet` path, but was not driven separately. |
| phone width | PASS, except the slam wall | Moments and the assault fit the small card. The slam wall (above) is the one problem there. |

## Overall verdict
**Not ready for the owner yet.** The ability, the assault and most moments are good. But the heavy blow covers phase
3's face and lifts its head off the card, which breaks the "nothing covering the face" rule. The slam wall covers the
figure, and its floater covers the head. The knockout's middle is flat. All of these are small fixes.

## Changes (most important first)
1. **Heavy blow, the stamping foot.** Draw it as a foot attached to the body coming down onto the sand (low, under the
   belly line), never a free block at head height. It must not cover the phase 3 face at any frame. Give it the hide's
   texture and toenails so it reads as a foot.
2. **Heavy blow, the phase 3 rise.** Cap the rise (`behemothStamp` -16/-20 px) in phase 3, or rotate the body about
   the hind feet so the head stays inside the card.
3. **Slam wall.** Put it behind the figure, or at the box's right edge clear of the body and spears (on phone too),
   and make the shove visible: the body squashes against the wall and recoils. A thin pillar in front of the beast
   does not read as "slammed into a wall".
4. **Slam floater.** Move "-5 Wall slam!" off the head: lower, or to the right side near the wall.
5. **Knockout middle (500 to 1100 ms).** Make the spears really fall (big enough to see at arena size, landing in the
   sand), and make the kneel a clear drop of the front half with dust at the knees. The "last stamp" heave should read
   too.
6. Small: the shared labels ("HEAVY BLOW!", "SHARPENED!", "BLOCKED!") sit over the phase 2 cobra hood. This is a
   shared placement, but this boss's hood is the tallest part.

## Not checked
- The entrance (`lgArenaTurn`).
- The light theme.
- The Still bosses switch as a separate setting, and reduced motion.
- The check scripts (`check-moment-clip`, `check-ko-hold`, `check-joints`); findings here come from screenshots only.
- A full test fight, since this server has no Anki.

## Re-review after round 2 (commit 8c11474)
The six changes were checked again in the real arena, plus what round 1 had not checked. Images are in
`.scratch/behemoth/fightreview/` (`T-*.png`; the round 1 shots moved to `r1/`). The builder's entrance and light shots
are in `.scratch/behemoth/fight2/`.

| # | Item | Verdict | Reason |
|---|---|---|---|
| 1 | Heavy blow: foot over the phase 3 face | PASS | The foot now lands low under the leg. The face is clear in every phase at 150, 350 and 600 ms (`T-heavy.png`, `T-z.png`). The foot is small and the same colour as the hide, so the quake ring and the shake carry the blow. That is acceptable. |
| 2 | Heavy blow: phase 3 head lifted off the card | PASS | The head stays inside the card at every frame. |
| 3 | Slam wall over the figure | PASS | The wall stands at the right edge with a white contact burst, a crack, and the flank squashed against it. It now reads as a slam. It still overlaps a spear tip in phase 3, which is minor. |
| 4 | Slam floater over the head | PASS (weak) | It no longer covers the head or hood. But at 26 px it is very large: it runs across the legs and touches the card's bottom edge, and on the narrow phone layout it spans the whole lower body (`fight2/Z-phone.png`). |
| 5 | Knockout middle | PASS | Spears tear out with pennants, tumble (500 to 900 ms) and land point first around it. It then crashes to its knees into a lower, heavier hold (`T-koz.png`). For about 100 ms at 500 ms the hide's spears and the loose copies show together (doubled). This is small. |
| 6 | Labels over the phase 2 hood | PASS | In phases 2 and 3, "HEAVY BLOW!" and the other labels sit at the feet, inside the card. |
| - | Entrance (`lgArenaTurn`) | PASS | Judged from the builder's frames. It comes out of the dark and plants under its own title in both themes. The turn itself was not seen frame by frame. "GUARDIAN OF {AREA}" is the harness's missing area name, not this boss. |
| - | Light theme | PASS | Moments, slam and knockout read on the light card (`T-stilllight.png`). |
| - | Still bosses (own setting, FeatureContext `still: true`) | PASS | Heavy, slam, strike and the knockout play nothing: no SVG animation, no effect and no assault. Only the shared damage number fades, as for every boss ("the numbers stay"). |
| - | Ability track text on phone | FAIL | At a 300 px arena, "To the wall: 0 of 7" is cut at the card's right edge ("To the wall: 0 o"). The same check on horseman, deathmoth, leviathan and kitsune cut nothing (`T-track.png`). This is new and specific to this boss: 8 circles plus a long label. The builder's phone layout cuts it to "To the w". |

### Verdict
**Ready for the owner after one last fix.** No moment covers the face, nothing is broken, and the knockout is now
dramatic and holds.

### Last changes
1. **Fit the track label on phone.** Use a shorter label (for example "Wall 0/7"), or let the label wrap under the
   circles as Horseman's does.
2. **Shrink the slam floater.** Bring it to the normal floater size (22 px), so it stops spanning the legs and touching
   the card's bottom edge.
3. Optional: hide the drawn spears one frame before the loose ones appear, so they never show doubled at about 500 ms.
