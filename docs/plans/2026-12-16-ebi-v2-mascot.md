# Ebi v2: an original mascot (plan, 2026-12-16)

The app's Ebi today is a borrowed emoji shrimp. The owner wants an ORIGINAL Ebi, still a shrimp ("ebi" means
shrimp), after earlier drafts "never really landed". Nothing in the app changes until the owner picks one.

## Why the current Ebi works (the bar every design is judged against)
Written in general terms: these are the qualities to keep, never the drawing to copy.
1. **One bold flat colour, one darker accent.** A single saturated red body with one deeper red for the
   segment marks and legs. No gradient, no outline, no texture. It reads as "red shrimp" before any detail.
2. **A readable curled silhouette.** A head and body that bends into a C, a fanned tail at the bottom and long
   antennae sweeping back. The outline alone says shrimp, even filled black.
3. **Few details, each one doing a job.** One eye, a few short legs, two or three segment marks. Nothing that
   turns to noise when small.
4. **Reads at 46 px.** At the smallest size the shape, the eye and the curl are still clear; detail that only
   works at 128 px is decoration, not character.
5. **Friendly without being babyish.** A calm, slightly curious face; it can be playful in the emotes without
   becoming a sticker-pack baby.
6. **Emotes change the FACE and one prop, never the character.** The same body in every pose; the emotion is in
   the eye, mouth, antennae and one prop (a book, a camera, a lightbulb, zzz).

What it lacks (why it must be replaced): it is not ours, it has almost no personality, and it looks like every
other emoji shrimp.

## The brief (every designer and the judge get this whole section)
- **Original.** Never traced or adapted from any emoji set, sticker pack or existing mascot; the shape
  vocabulary is our own. Similar subject (a red shrimp), different drawing.
- **20 different STYLES**: each a different take on the character (proportions, eye style, how the curl
  and tail are built, how many colours, how stylized), not recolours of one drawing.
- **Per style**: sizes 46, 64, 128 px from one SVG, and 14 emotes: default, happy, laughing, sad, crying,
  surprised, confused, idea, love, cool, sleep, book, camera, singer. Every emote is the SAME character as its
  style's default (same body, proportions, colours); only face, antennae, pose and one prop change.
- **Mascot qualities** = the six points above. Flat SVG, no `<image>`, no script, no external refs, no
  gradients unless the style is built on them and still reads at 46 px. Brand red near `#DF2540`, readable on
  the app's light AND dark backgrounds, with no glow or halo behind Ebi (owner rule).
- **Never** a shrimp emoji character in text, and no text in the drawings.

## Process
1. **Designers**: 4 independent design passes, each owning 5 styles (no designer sees another's work), each
   writing the style's idea in one line before drawing. The default pose and 2 emotes come first, per style.
2. **Pose variants**: once a style's default passes the judge, the remaining emotes are drawn from it
   (the local AI may draft them; Claude checks every one, since the local AI never QAs).
3. **Mascot-grade, one pose each** (owner 2026-12-17: "lets make 1 varation of each artstyle/character style",
   then "make me 100 each different", then "remember, this has to be modern and sleek yet effective like the current.
   it will be a mascot that represents the app"): ideas are ONE default pose (`public/assets/ebi-v2/ideas.json` +
   `ideas/<id>.svg`); only the owner's favourites get the 14 emotes. Every idea is modern, sleek, clean vector with
   bold simple shapes, a strong silhouette, a friendly face, no clutter, and works as the app icon at 46 px. Variety
   comes from CHARACTER design (body shape, proportions, face and eyes, curl, colour treatment, one signature
   detail), never from gimmick media or food and material gags. The cheap gate (fresh Opus judge, the current Ebi
   shown as the reference): nothing broken, reads as a shrimp, and "Would this work as a modern app's mascot and
   icon, as well as the current Ebi?" Any no fails. Off-brief ideas kept only as `"group": "experiments"` (a
   collapsed group). Lesson: a procedural generator re-skinning one segmented template gave notches at the joints
   and look-alike ideas; draw each idea by hand as a few smooth closed paths, checked at 46 px first.
4. **Nothing broken first** (owner 2026-12-17, docs/legends-art-guide.md "NOTHING BROKEN, AT FULL SIZE"): every
   drawing looked at full size and 2x; the judge lists every flaw before any score; any flaw = FAIL.
   **The judge (Opus, vision)**: rendered PNGs at 46/64/128 and the emote sheet, beside the current Ebi, on light and
   dark. Scores 1 to 10 on: silhouette, reads at 46 px, appeal / personality, originality, consistency across
   poses, emote clarity, brand fit. Verdict **"mascot material: yes/no"** with reasons. A no is redesigned (the
   reasons go back to that designer) until 20 styles pass; each verdict is kept in
   `public/assets/ebi-v2/verdicts.json`.
4. **The owner picks** in the Asset view. Only then does anything in the app change (a separate plan).

## Files and UI
- Art: `public/assets/ebi-v2/<style>/<emote>.svg`, `public/assets/ebi-v2/verdicts.json`
  (`{ <style>: { name, idea, scores: {...}, verdict: 'yes'|'no', reasons: [...] } }`).
- Asset view, "Ebi" tab: a new **"Ebi v2"** group beside **Current**; its buttons are **purple**. The 53 older drafts
  move under a collapsed "Older drafts" row, and their green, red and yellow buttons become the same dark buttons as
  the rest (Current may keep its own look). Each v2 card shows its judge scores and verdict.
- Tests: every style has all 14 emotes; every SVG is well-formed XML with no `<image>`, script or external ref;
  `verdicts.json` names every style.

## Judge table
To be filled by the judge: one row per style, scores, verdict, reasons.
Scores: silhouette / reads at 46 px / appeal / originality / consistency / emote clarity / brand fit. Full reasons in
`public/assets/ebi-v2/verdicts.json`. Renders: current Ebi beside each style at 46/64/128, default + happy + sad,
light and dark, plus a black silhouette.

| Style | Designer | Scores | Verdict | Main reason |
|---|---|---|---|---|
| bean-buddy | A | 4/6/7/4/9/8/7 | no | Silhouette reads as a beetle or octopus (legs under a ball head); generic kawaii blob. |
| comma-kid | A | 8/6/4/5/9/3/8 | no | Mouth hangs off the snout; face too small, emotes differ by a 1 px tear at 46 px. |
| stalk-scholar | A | 4/6/6/7/8/7/7 | no | Stalk eyes + upright tube read as crab or snail; arm strokes read as pins. |
| mochi-ring | A | 5/6/7/6/9/6/7 | no | Ring reads as a donut or snail; tail reads as a hand. |
| armor-hero | A | 8/7/7/7/9/7/8 | yes | Clearest shrimp, own personality; all 14 emotes the same character, props read; some closed-eye faces alike at 46 px. |
| bead-curl | B | 3/5/6/4/9/7/8 | no | Reads as a caterpillar or grub, filled black too; generic kawaii face. |
| origami-fold | B | 9/7/6/8/9/6/8 | yes | Best shrimp silhouette, original facets; bigger eye fixed the face; happy, sleep and camera faces alike at 46 px. |
| dash | B | 6/8/7/7/9/8/8 | yes | U-curl redraw fills the box, biggest clearest eye; U plus forked fan reads partly as a fish tail. |
| ink-badge | B | 7/8/8/6/9/9/7 | yes | Best emotes and personality at 46 px; light-pink edge on dark is a solid sticker line, not a glow. |
| pixel-pal | B | 6/4/4/5/9/4/6 | no | Uneven blocks and broken antennae at 46/64 px; eye barely changes; clashes with the app look. |
| moon-crescent | C | 8/7/6/6/9/6/8 | yes | Clear curled shrimp, friendly; close to the current Ebi, little personality, eye small at 46 px. |
| facet-prawn | C | 8/6/4/4/9/3/8 | no | Face a dot at 46 px, emotes identical; repeats origami-fold facets. |
| peeper-chibi | C | 3/5/6/5/8/7/8 | no | Reads as a crab or frog with a detached tail at 46 px; blob filled black. |
| notch-ribbon | C | 8/7/6/7/9/6/8 | yes | Strong shrimp, own notched look; face too small for emotes at 46 px. |
| outline-plump | C | 6/7/7/6/9/6/7 | yes | Warm and appealing; bean silhouette, outline vanishes on dark. |
| candy-stripe | D | 5/5/6/6/8/4/6 | no | After 2 rounds: grub or seal silhouette, cat-like head, cream bands break the one-red rule, sad reads angry. |
| brush-stroke | D | 4/6/5/6/8/5/7 | no | After 3 rounds: tadpole or comma silhouette, brush idea not visible; floating legs, mouth and brow past the outline. |
| fan-flourish | D | 4/6/5/4/8/6/8 | no | After 3 rounds: the signature fan never reads at 46 px; whale or tadpole silhouette; floating lid line. |
| swoop-prawn | D | 6/6/6/6/8/5/8 | no | After 3 rounds: thick body loses the slim idea; tear past the snout, loose legs, pinned-on rostrum. |
| gummy-jelly | D | 4/5/5/4/8/5/7 | no | After 2 rounds (third skipped, same failures each round): tadpole silhouette, lumpy outline, stuck-on tail. |
| e-stalk | E | 7/7/8/8/6/7/8 | yes (draft) | Stalk eyes are its own hook, clear shrimp; the 14-emote sheet failed 3 fix rounds under the any-flaw rule (drooped eyes hide the rostrum, props cross the antennae). |
| e-stripe | E | 6/6/6/5/8/5/8 | no | Three rounds: tadpole, then carrot, then a round blob with a narwhal horn at 46 px; bands too thin to be its own look. |
| e-snap | E | 6/6/7/5/8/5/8 | no | Reads as a lobster, repeats ink-badge; round 2 failed the full-size flaw check (claw crowds the mouth, drooped claw reads as a lollipop). |
| e-mask | E | 6/8/8/7/9/7/9 | yes (draft) | Dark hero mask gives a face that reads at 46 px and a sly personality; the 14-emote sheet failed 3 fix rounds (laughing mouth off the head, brows above the head, props touch the rostrum). |
| f-brush | F | 4/4/6/7/8/4/7 | no | 3 rounds: a closed C, then a bird head on a hook (snout reads as a beak); emotes alike at 46 px. |
| f-countershade | F | 3/4/5/6/8/4/7 | no | 3 rounds: letter C or grub, then a bird head; cream band reads as a hole, not a belly. |
| f-stencil | F | 3/4/5/7/8/4/7 | no | 3 rounds: grub, then a pill bug or wedge; cut tail reads as a hand, leg tabs as teeth. |
| f-lanky | F | 4/4/5/6/8/4/6 | no | 3 rounds: centipede C, then a bird (snout beside a big eye); legs float above the tail. |

2026-12-17: moon-crescent, notch-ribbon and outline-plump finished with all 14 emotes, each built on its own default's
body (only face, antennae and one prop change), and moved from drafts to styles. Before the emotes, all three got a bigger
eye (notch-ribbon's became white with a pupil), and outline-plump got a solid light sticker edge so it reads on dark. A
fresh Opus judge per style per round, 3 rounds, gave a yes each time: consistency 9, emote clarity at 46 px 7 for all
three. Still close at 46 px: happy and laughing or sleep, sad and crying. The first scores are kept, and the emote notes
are in verdicts.json.

Designer B's rows were re-judged independently on 2026-12-16 (contact sheet: docs/reviews/2026-12-16-ebi-v2-designer-b-sheet.png); designer C's too (docs/reviews/2026-12-16-ebi-v2-designer-c-sheet.png).
