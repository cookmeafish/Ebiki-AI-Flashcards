# Independent review: the Death's-Head Moth's fight content (`deathmoth`, draft), v1 (2026-12-08)

Reviewer: did not build it. Judged against the kitsune and the owner's fight rules ("hit hard and unique per raid
boss", the boss "actually doing something to harm the player", knockouts "creative, dramatic, and unique"). The art
review (`apex-deathmoth-art-v2.md`) was not read before this verdict was written.

## How it was looked at
- The agent server on 3001 only, Playwright's bundled Chromium (muted), 2x device pixels, 1000x1000 window.
- Every moment was played in the REAL arena (`BossArena`, the `?fx=` page of `/dev/raid-impact/`), with its strike
  state swapped in by a request route (the repo file was not changed): damage 4 / 14 / 24 of 30, so the arena itself
  showed phase 1, 2 and 3 (checked with `data-phase`). This means the assault on the hearts, the labels and floaters
  were all real.
- Each moment and phase is a real-time series (one frame about every 85 ms for 1.3 s), beside the kitsune's.
- The knockout: the real arena (`?arena=`) in real time for 4.2 s, full (1000 px tall) and compact (700 px), and the
  frozen P3 timeline (`?moment=ko&times=...&only=deathmoth,kitsune&phase=3`).
- Images (scratchpad, not in the repo): `/tmp/claude-1000/s/787807346055/scratchpad/dmfightrev/`. Each moment sheet
  is three phase rows; time is printed on each frame. `dm-*` = the moth (boss box), `dmW-*` = the whole arena card,
  `ki-*` / `kiW-*` = the kitsune.

## Verdict per moment
| Moment | Verdict | Why | Image |
|---|---|---|---|
| hit | PASS | White pop on the chest, gold moth dust puffs off both wings, a flicker. Short, reads at once, fits a moth. | `dm-hit.png` |
| crit | PASS | White-hot body, then a gold six-point starburst with dust and torn pages. It covers the face for about 400 ms and the "-3!" floater sits behind "CRITICAL!", but the kitsune's crit does exactly the same (`ki-crit.png`), so this is the shared standard, not a fault of this boss. | `dm-crit.png` |
| sharpen | PASS | White-hot flash, two pale blade slashes across the wing and chest, small paper scraps. The falling pages are tiny at arena size (hard to name), but the moment reads as a sharp cut. | `dm-sharpen.png` |
| hurt (its strike) | FAIL | The proboscis "lash" is a lime green squiggle that hangs from the head straight DOWN over the chest and runs off the bottom of the card (cut at the card edge around 275 to 450 ms). It never points at the player or the hearts, so it reads as a green worm wriggling on the moth, not a lash at you. The lime green is outside the boss's gold and oxblood pair. In P3 it comes out of the skull's mouth, which fits, but still hangs downward. | `dm-hurt.png`, `dm-hurt-p1-key.png` |
| hurtBig (heavy blow) | FAIL (P1, P3) / PASS (P2) | The shriek swell plus the hindwing eyes snapping open with light beams is strong and this boss's own. P2: the glare eyes land on the drawn wing eyes, good. P1: the eyes float in the air over the casing, attached to nothing (the wings are folded below). P3: two big violet eyes appear on the skull's cheeks either side of the jaw, partly covering the face and contradicting P3's own design (wing eyes shut and tucked). In all phases the beams shine DOWN at the bottom of the card, not at the player. | `dm-hurtBig.png`, `dm-heavy-key.png` |
| block | FAIL | The "book snapping shut" reads as a red double door or a cabinet (two tall panels with keyhole marks), not a book. In P3 it sits square over the skull and hides the whole face for about 500 ms (180 to 680 ms), the one moment where P3's reveal is erased. The kitsune's block never hides her face. | `dm-block.png`, `dm-block-key.png` |
| shield | PASS | Blue bubble, pages deflected round it, a ricochet. Close to the shared shield look but the page glyph makes it the moth's. Reads at once. | `dm-shield.png` |
| wind (heart back) | PASS | A pink heart rises with paper scraps and dust while the moth shrinks and dims. In P3 the heart sits over the skull's throat glow for most of the moment; acceptable for a mild moment, but it could sit lower. | `dm-wind.png` |
| ko (sheet and real arena) | PASS, with a fix | Themed and dramatic: white-hot, the eaten pages burst out and whirl round it (1.1 to 1.6 s), then a brass pin with a black head drives in through the skull at an angle, a gold shockwave, DEFEATED!, pages drift down, the socket light goes out. The pin reads clearly at arena size and is unique on the roster. Weak points: by about 2.6 s the pin is GONE from the held, greyed pose, so the ending image ("pinned like a specimen") does not survive into the result screen; the jaw does not shut as the spec says; the "wings slam flat" beat is not visible. Held pose fits the card in full and compact layouts (no clipping, the tag covers only the jaw, like the kitsune's). | `dm-ko-full.png`, `dm-ko-pin-key.png`, `ko-timeline-p3.png`, `ko-held-compare.png` |
| assault (attack on the player) | FAIL | What really travels is the stock `lunge`: the page glyph flies from the chest and grows to about 2.6x, so for about 150 ms a big yellow page covers the HP bar, a heart, the "Page" HUD chip and (P3 heavy) the boss name. Then a thin peach line from the heart back to the chest with a few sparks (`drain`). The idea "the proboscis lunges out and drinks your heart" is not what is drawn: the proboscis goes down, a paper flies across. The landing is small next to the kitsune's (foxfire into the heart, then flames filling the bottom of the card, `kiW-hurt-p1.png`). The card's red flash and the wing dart do land. | `dmW-hurt-p1.png`, `dmW-hurtBig-p3.png`, `dm-hurt-p1-key.png` |
| eat (Bookworm) | PASS, with a fix | A small page tears out of the book and is drawn up the proboscis (P3: into the skull's jaw) with a green ink bead and a gulp. Unique and fitting, readable once you know it, though small at arena size. Two problems: (1) the dev sheet and any "Try it" with no demo state shows "-3 Page eaten!" (the fx module has no `demo` entry, so the default damage 3 shows); a real skip deals no damage, so the demo misleads. (2) Nothing tells the player the moth HEALED 1: no "+1" on the floater and no visible bar rise in the effect. | `dmW-eat.png`, `dm-eat-key.png` |
| entrance | NOT CHECKED | Not visible on the pages I was pointed at; not judged. | none |

## Overall verdict
**Not ready to show the owner yet**, but close. Hit, crit, sharpen, shield, wind and the eat effect are fine, and the
knockout is genuinely this boss's (the specimen pin is a good, clear idea). The moments that carry the owner's two
loudest rules are the weak ones: the boss "actually doing something to harm the player" (hurt + assault) reads as a
green squiggle hanging down and a paper icon thrown across the HUD, and two moments erase or clutter the P3 face
(block hides the skull; the heavy blow puts floating eyes on its cheeks). These are fixable in the boss's own files.

## Fix list (most important first)
1. **Make the attack on the player the proboscis, aimed at the hearts.** The lash (`deathmothLash`) should uncoil
   TOWARD the hearts (right), not hang down off the card, in the boss's own colours (ink black or oxblood with a gold
   tip, not lime green). Then let the drain be visibly fed by it: the heart's red running back along a thicker tube to
   the mouth (P3: the skull's jaw).
2. **Stop the traveling page covering the HUD.** The `lunge` page grows to about 2.6x right over the HP bar, hearts,
   name and "Page" chip. Either a different travel that is the proboscis itself, or keep the page small and under
   the hearts row; the landing should be bigger on the heart, not on the text.
3. **Block: a book, and never over the P3 face.** Draw it as a book (one cover, a spine, page edges) and in P3 put it
   low (the casing / lower jaw area) or to the side, so the skull's eyes stay visible.
4. **Heavy blow eyes belong on the wings.** P1: open them on the folded wings (or flash the markings under the wing
   edge) instead of floating over the casing. P3: keep them off the skull's cheeks (on the spread wings, or skip the
   eyes and let the skull itself shriek). Aim the beams at the player, not the floor.
5. **Knockout hold keeps the pin.** Keep the pin in the `[data-down]` held pose (the ending image is the pinned
   specimen), shut the jaw, and make the "wings slam flat" beat visible. Run `check-ko-hold.mjs` after.
6. **Bookworm feedback.** Add an fx `demo` for `eat` with damage 0 (no "-3" in the asset view), and show the heal
   ("Page eaten! +1" through `fxVars`, as the Lich's escape does), so the player sees why the bar went back up.
7. Small: the sharpen page scraps are too small to name at arena size; in P3 the wind heart could sit below the jaw.

## What this review did not check
- The entrance (`ENTRANCES`) and the phase-change stamp.
- Light theme, focus mode / Still bosses (calm renders), reduced motion.
- `check-art.mjs`, `check-joints.mjs`, `check-moment-clip.mjs`, `check-ko-hold.mjs` were not run; the visible clip
  (the lash past the card bottom) is from the screenshots only.
- Power casts and power hits over this boss.

## Re-review (round 3) (2026-12-08, commit 558f722)
I re-checked only what v1 failed or flagged, using the same method: the real arena in all three phases, real-time
frame series at 2x, and the knockout at full and compact height, compared with the kitsune frames from v1. Images are
in `.scratch/dmfightrev2/`: `key-*.png` are close-ups, `W-*` show the whole card, `C-*` show the boss box.

| Item | Verdict | What I saw | Image |
|---|---|---|---|
| assault | PASS | An oxblood proboscis now leaves the mouth (in P3, the skull's jaw), arcs straight to the heart it takes and drinks it. The heart bursts into a red spray, the card flashes red, and the line drains back. It reads in one second as the moth harming the player. The big flying page is gone. One small thing: in P3 the tube crosses the "Phase 3" chip for about 1 s. The kitsune's flames cover HUD chips the same way, so this is not a fail. | `key-hurt.png`, `W-hurt.png` |
| hurt | PASS | The strike lash now aims up and to the right, at the player. No green squiggle runs off the bottom of the card, and it stays in the boss's colours. | `key-hurt.png` |
| hurtBig, P1 / P2 / P3 | PASS / PASS / PASS | P1: the glaring eyes open on the folded wings instead of floating over the casing. P2: they sit on the drawn wing eyes. P3: no eyes on the skull's cheeks; the beams come from the skull's sockets. In all three phases the beams point at the hearts. | `key-hurtBig.png`, `W-hurtBig.png` |
| block | PASS | It now reads as a book: pages, then a red cover with a skull emblem slamming shut. In P3 it sits to the right of the skull, so the face stays visible apart from the brief parry spark. | `key-block.png`, `C-block.png` |
| ko hold | PASS | The pin stays in the held, greyed pose (full and compact), the jaw is shut, and the wings visibly drop from raised to flat between about 1.6 s and 2.5 s. The held pose fits both card heights. | `key-ko.png` |
| eat floater | PASS | It now says "Page eaten! +1" with no "-3", in all phases. | `W-eat.png` |
| sharpen scraps | PASS | The page scraps are now big enough to name at arena size. | `C-sharpen.png` |
| P3 wind heart | PASS | The heart now settles on the lower jaw under the teeth. The eyes and teeth stay clear. | `C-wind.png` |

**Overall (round 3): ready to show the owner as a draft.** Every item that failed or was flagged in v1 now passes. The
entrance, light theme, calm modes and the check scripts were still not part of this review.
