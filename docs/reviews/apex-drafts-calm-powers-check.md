# Draft raid bosses deathmoth and finalcurtain: calm modes, powers, light theme (2026-12-08)

How it was checked: the real `BossArena` (the asset view's own props: power, proc, armed, last strike, fx demo
state) in a scratch harness (`.scratch/calmpowers/h.html`, h2.html), all three phases at once, dev server 3001,
Playwright's bundled Chromium muted, data writes stubbed. Still bosses = a feature context with
`features.legends.still`; reduced motion = emulated `prefers-reduced-motion`; focus = `focus` prop. Probes: running
animations per arena, `data-fx` / `data-moment` / power layers, pixel-identical idle shots, part boxes sampled every
frame during a proc + hit vs the same hit alone. Images: `.scratch/calmpowers/` (calm-*, pow-*, wide-*, face-*,
light-*, ko-end-*). Not done: the asset view page itself (it forces animation through `ArtMotion`, so calm modes never
apply there), phone width, other locales.

| Item | deathmoth | finalcurtain |
|---|---|---|
| 1a Reduced motion: still, no fx/juice | PASS: idle shots identical over 1.3 s; no data-fx, moment or power layer on any action | PASS: same |
| 1b Still bosses | PASS: idle identical; casts change no pixel; only the shared damage number floats (`lgBossFloat`) | PASS: same |
| 1c Focus mode | PASS: no fx, moment, power layer or floater; idle loop plays (by design) | PASS: same |
| 1d Calm knockout = greyed + tag, nothing stuck | PASS: greyed, tag under the skull, no lash/tongue/page left | PASS: greyed fallen pose, tag top left clear of the mask |
| 2a Power fx in lower half, labels whole | PASS: 12 casts at 57%, 6 procs at 80% of the box, no label clipped | PASS: same |
| 2b Nothing over the face | FAIL in P3: the skull face sits at 35 to 98% of the box; FURY badge and every cast label cover it (P1, P2 clear) | FAIL in P3: the mask face (eye ~45%, jaw ~75%) is under the cast badge, the proc swords and "DOUBLE DAMAGE!" (P1, P2 clear) |
| 2c Moment CSS vs power fx | PASS: part motion during proc + hit equals the plain hit (within 1 px) | PASS: same |
| 3 Light theme: moments and knockout read | PASS: lash, labels and the held grey pose read on the light card | PASS, with a note: on HEAVY BLOW in P3 the mask lunges about 26% below the card edge |

## Fix list
1. P3 face in the power stage (both): raise the P3 face into the upper half of the box (deathmoth's skull, finalcurtain's
   mask), or give these bosses a per-boss power-stage offset; re-run `face.mjs`.
2. finalcurtain P3 hurtBig: keep the head lunge inside the card (check-moment-clip on hurtBig, phase 3).
3. Shared, optional: Still bosses still floats the damage number (BossArena line ~780 gates only on focus); decide if
   that is wanted.
