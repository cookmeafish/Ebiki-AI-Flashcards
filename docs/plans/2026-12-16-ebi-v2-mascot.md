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
3. **The judge (Opus, vision)**: rendered PNGs at 46/64/128 and the emote sheet, beside the current Ebi, on light and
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
