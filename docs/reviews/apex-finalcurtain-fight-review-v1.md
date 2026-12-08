# Independent review: The Final Curtain's fight content (`finalcurtain`, draft), v1 (2026-12-08, commit c606296)

The reviewer did not build this and did not read the artist's log. Method, as in the deathmoth review:
- the real arena card (`BossArena`) in phases 1, 2 and 3 (the strike state was swapped in by a Playwright request
  route; no repo file was changed);
- real-time frame series at 2x, compared with the kitsune's;
- the knockout at full and compact height;
- the entrance through the real `BossIntro`.

Images are in `.scratch/fcfightrev1/`:
- `C-*`: the boss box, one row per phase;
- `W-*`: the whole card;
- `key-*`: close-ups;
- `S-intro-*`: the entrance (`S-intro-ki.png` is the kitsune's);
- `ki-ref-hurt.png`: the kitsune's heavy blow and strike, for comparison.

## Verdict per moment
| Moment | P1 | P2 | P3 | Reason | Image |
|---|---|---|---|---|---|
| hit | PASS | PASS | PASS | A white pop and gold dust off the velvet, with a short flinch. It reads at once. The dust is close to other bosses' dust. | `C-hit.png` |
| crit | PASS | PASS | PASS | A hot-pink flash, then the shared gold starburst over the face. The kitsune's crit does the same, so this is the standard. | `C-crit.png` |
| sharpen | PASS | PASS | PASS | A pink flash and two blade slashes. The purple velvet scraps are too small to see at arena size. | `C-sharpen.png` |
| hurt (its strike) | PASS | PASS | PASS | A long velvet arm with a white glove reaches under the hearts and plucks one. The card flashes red. It clearly harms the player and is its own (a stagehand's pluck). Weak point: in the wind-up (about 200 to 250 ms) the whole figure lurches left past the card edge. In P3 half of the gilt head is cut off for about 150 ms, which the kitsune's strike never does. | `key-hurt.png`, `W-hurt.png` |
| hurtBig (heavy blow) | PASS | PASS | PASS | The figure darkens to a silhouette and a gold spotlight ring opens, with a beam from the eye and two plucks. Strong and theatrical. Weak point: in the first frame or two (about 150 ms) the "HEAVY BLOW!" label is cut at the card's left edge ("EAVY BLOW!"). The kitsune's label never clips. | `key-hurtBig.png`, `ki-ref-hurt.png` |
| assault (attack on the hearts) | PASS | PASS | PASS | Same as hurt: the arm travels to the exact heart and plucks it, then a gold spark lands. It is readable and unique. The landing spark is smaller than the kitsune's flames. | `key-hurt.png` |
| block | PASS | PASS | PASS | A velvet drop slides across in front of it: the curtain blocks with a curtain, which fits. In P1 and P2 it hides the slit and the throat for about 400 ms, but the eye above stays visible. In P3 it sits beside the head. | `C-block.png` |
| shield | PASS | PASS | PASS | The shared bubble, with thrown bouquets deflected off it. It is the boss's own touch. | `C-shield.png` |
| second wind | PASS | PASS | PASS | A heart rises in confetti. In P3 it sits beside the head, not on it. | `C-wind.png` |
| Typecast ovation | PASS | PASS | PASS | Two spotlight cones and a shower of roses and coins over the pelmet, with the figure bowing. It reads in one second as an ovation. The floater "-5 Standing ovation! +3" puts two numbers on one line and is a little confusing. | `key-fx.png`, `W-fx0.png` |
| Typecast curtain call | PASS | PASS | PASS | One spotlight and a few roses: clearly the smaller cousin of the ovation, still distinct. | `key-fx.png`, `W-fx1.png` |
| knockout | PASS | | | A white-hot flash, then a velvet drop curtain falls over the whole boss with a ring and dust, DEFEATED!, and the curtain lifts on a greyed, slumped head. Creative and on theme ("the final curtain"). Weak points: the drop is a plain flat rectangle and hides the boss for about 0.8 s at the climax, and nothing happens to the gilt head itself (no crack, no fall). | `key-ko.png`, `ko-timeline-p3.png` |
| ko held pose | PASS (weak) | | | A grey, drooped head under its pelmet. In the full layout the drapery's left side touches or passes the card's left edge. In compact, the DEFEATED! tag covers most of the face. | `ko-held.png` |
| entrance (lgCurtainRise) | PASS | | | It rises from the floor in the dark with its top edge first, then flares warm at the end. It reads as a curtain going up and is its own. | `S-intro-fc.png` |

## Overall verdict
**Ready to show the owner as a draft.** No moment is broken or off-theme, and the attack on the player is clear and
unique. The weak points are brief clipping and a few small readability issues, listed below.

## Fix list (most important first)
1. **P3 sits against the left card edge.** The strike's wind-up lurch carries half the gilt head off the card for about
   150 ms, and the held KO pose touches the left edge. Shorten the lurch to the left (or lurch toward the hearts
   instead), and nudge the P3 figure or its held pose toward the centre.
2. **"HEAVY BLOW!" is clipped for its first frames.** Keep the label inside the card while the swell or shake starts.
3. **Knockout climax.** Give the falling drop some fabric (folds, a fringe, a gilt hem in the boss's style) instead of a
   flat rectangle. Let something happen to the head as it falls: it cracks, sags, or its jaw drops behind the
   curtain. Shorten the time the boss is fully hidden.
4. **Compact held pose.** Move the DEFEATED! tag lower or aside so the head shows.
5. **Ovation floater.** Make it read as one number (for example "Standing ovation! +3" with the damage shown elsewhere).
6. Small: make the sharpen velvet scraps larger; give the assault's landing on the heart a little more weight.

## Not checked
Light theme; calm modes (focus, Still bosses, reduced motion); power casts over this boss; the check scripts
(`check-art`, `check-joints`, `check-moment-clip`, `check-ko-hold`; the clipping above is from screenshots only).

## Re-review (round 2)
Only the six fix items were checked again, in the real arena. Images are in `.scratch/fcfightrev2/` (`k-*.png`).

| # | Item | Verdict | Reason |
|---|---|---|---|
| 1 | P3 strike lurch and held pose at the left edge | PASS | The P3 wind-up now stays inside the card, and the gilt head is never cut. The held pose sits clear of the left edge in both layouts. (`k-hurt-p3.png`, `k-held.png`) |
| 2 | "HEAVY BLOW!" label whole | PASS | The label is whole from its first frame in P1 and P3. (`k-hurtBig.png`) |
| 3 | Knockout curtain drop | PASS | The drop now has velvet folds and a gold fringe. It hides the boss for less time, and the head ends sagging with its jaw dropped. (`k-ko.png`) |
| 4 | Compact DEFEATED! tag off the face | PASS | The tag sits above the figure in both layouts, and the face shows. (`k-held.png`) |
| 5 | One-number ovation floater | PASS | It now reads "-5 Standing ovation!". (`k-fx0.png`) |
| 6 | Sharpen scraps and heart landing | PASS | Big pink velvet tassels now fly off the pelmet. The heart breaks into red shards with a gold spark. (`k-sharpen.png`, `k-hurt-p3.png`) |

**Verdict: ready to show the owner as a draft.**

Weak spots, not blocking:
- In the compact held pose, the gaping jaw reaches the card's bottom edge.
- The check scripts were not run; these verdicts come from screenshots only.
