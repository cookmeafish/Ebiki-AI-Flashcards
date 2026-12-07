# Independent review v2: Death's-Head Moth (`deathmoth`, draft apex), concept v2 drawing (2026-12-07)

Reviewer: an agent that did not draw it. Judged on the owner-view panel, against the kitsune and against
[the concept sheet v2](apex-deathmoth-concept-v2.md). The artist's own report was not read before this verdict.

**Overall verdict: FAIL. Not ready for the owner.** The silhouettes now pass and the decoy-head idea shows up in
P3, but the figure reads as a **bee or wasp** (a yellow and black striped abdomen in every phase, which the concept
explicitly banned as the Swarm Queen look). The chest "silk casing" reads as **grey sticks or straps tied round a
barrel**, not silk. P2's face is a **cute open-mouthed cartoon grin with walrus tusks**. The P3 skull is a
**round, smiling, friendly cartoon skull** (Sans-like) with no fangs and no open jaw. It is soft and tame, nowhere
near the kitsune.

## Images looked at
All under `/tmp/claude-1000/s/787807346055/scratchpad/`:
- `dm/panel4.png`: the owner-view panel given to me
- `dmrev/dm.png`, `dmrev/kit.png`: my own renders (`phasepanel.mjs deathmoth|kitsune <out> 2`, agent server on 3001)
- `dmrev/dm_grey.png`, `dmrev/dm_blur.png`: greyscale, and greyscale blurred 14 px at 2x
- `dmrev/p1head.png`, `p1chest.png`, `p2head.png`, `p2chest.png`, `p3skull.png`, `p3dead.png`, `p3low.png`:
  2x crops of the 2x render (4x panel size)

Measured:
- `node dev/legends-gallery/silhouettes.mjs deathmoth`: full P1-P2 0.447, P2-P3 0.574, P1-P3 0.514 (PASS).
- The same with `--hide=.lg-deathmoth-book,.lg-deathmoth-dust,.lg-deathmoth-tufts`: body-only P1-P3 0.501 against
  0.700 (PASS).
- `EBIKI_ONLY=raids/deathmoth node dev/legends-gallery/check-idle-breath.mjs`: "0 idle breath failure(s)". I did not
  confirm that the script actually reaches a draft motif.
- The file has 449 `<path>` and 33 animations. These counts are reported only; they are not the bar.

## Verdict table
| # | Item | Verdict | Reason, as seen in a named image |
|---|---|---|---|
| ★ | **Every phase interesting / WTF** | **FAIL** | **P1** (`p1chest.png`) has an action: the proboscis is in the page, a green bead and a green flick on the page. But no lines are visibly blank, so "drinking the book" reads as "a straw in a book". **P2** (`p2head.png`) is meant to be a shriek but reads as a happy cartoon "ahh!" with a red tongue. The head is not snapped back (it sits upright), and the wing eyes are the only surprise. **P3** has the reveal idea, but the skull's expression is a gentle closed smile (`p3skull.png`). The jaw is not open, there are no fangs and nothing is "speaking", so the WTF lands as "a cute skull mask on a bee". |
| 1 | PHASE FEEL | **FAIL** (partial) | In greyscale (`dm_grey.png`) the three outlines differ well: delta, V and cross. But the moods do not match the sheet. P1 is a neutral stare with a goggle-like eye mask (`p1head.png`), P2 is comic surprise, and P3 is serene-cute. P1's watching gaze is fine. The **striped abdomen, the grey strap X and the book are identical in all three phases**, so the centre of every phase is the same picture. |
| 2 | INTERESTING (busy and badass, never soft or cute) | **FAIL** | The P2 face (`p2head.png`) has round shiny eyes, an open grin with a tongue and white tusks like a walrus: cute and comic. The P3 skull (`p3skull.png`) has round soft cranium plates, a closed upward-curving smile, two dots for a nose and big round dark eyes with a centred blue highlight, which reads as friendly. The concept's own risk table bans "round shiny eyes, a smile". |
| 3 | CLARITY | **FAIL** | Blurred (`dm_blur.png`): P3's skull is the dominant light mass, which is good. In P1 the brightest mass is the **book and the yellow stripes**, not the face. In P2 the bright masses are the two wing eyes and the stripes, and the face is mid-grey and small. "What is it?" at one second: **a bee holding a book**. The grey straps are the third-brightest thing in P1 and P2 and read as rope or sticks. |
| 4 | DETAILED AND BEAUTIFUL (kitsune bar) | **FAIL** | Beside `kit.png` this is flat and mechanical. The abdomen is a ruled grid of yellow bars and a blue-grey ruler down the middle (`p1chest.png`, `p3low.png`): it reads as machine or armour, not fur. The "casing" is about 8 straight grey rods. The thorax fur is a few repeated scallops. The forewing script is a few dashed lines. Only the wing eyes (`p2chest.png`) and the book are finished to the kitsune's level. There is nothing beautiful: no organised light, no elegant line. |
| 5 | THREAT | **FAIL** | P1 is a static upright insect holding a book, with no menace beyond the stare. P2's lunging claw (`p2chest.png`, upper right) is a dark ball with three cream hooks, which reads as a mace or paw, not a foreleg claw crossing the frame edge. It does not cross the frame and is not foreshortened. P3 smiles. Not at least as threatening as the kitsune's P2 snarl. |
| 6 | SAME CHARACTER, DIFFERENT SILHOUETTES | **PASS (numbers) / FAIL (anchor)** | The silhouettes pass on every pair (above). But the P3 dead head (`p3dead.png`) has huge pale grey faceted eyes and is shown upright and frontal. The P1 eyes are dark brown with black pupils (`p1head.png`). It reads as a **fly's head or a gas-mask helmet** sitting on the wing root, not "the same head, dead and hanging". The concept's own open follow-up ("if it reads as a second creature ...") is triggered. |
| 7 | NOTHING BROKEN OR STRAY | **FAIL** | **(a)** P3 (`p3skull.png`, `p3low.png`): the skull sits directly on top of the striped abdomen with no thorax, fur or casing between them. The concept's "fur parting round the cheekbones, casing split down the middle, two sheets peeling aside" is **not drawn**: there are no peeled sheets, only ~6 thin grey vertical strings hanging at the sides, which read as dangling wires or hair. **(b)** The P3 book (`p3low.png`) floats low left with a grey shell-like shape beside it; that shape cannot be named in one word. **(c)** The P2 left foreleg (`p2chest.png`) clamps the book with a claw that sits in front of the cover, with a stray dark arc above. **(d)** The thin grey rods cross the wing bases and the thorax edge in P1 and P2 with no attachment. **(e)** The P2 proboscis curls out of the open mouth like a tongue spiral. |
| 8 | SMOOTH AND SENSIBLE MOTION | **NOT JUDGED** (provisional) | The breath check printed 0 failures, but I did not verify it covers the draft. I watched no frames in the real asset view. This must be measured before showing. |

## Fix list (most important first; each is a drawable change)
1. **Kill the bee: redraw the abdomen.** Remove the yellow and black bar stripes and the blue-grey ruler panel down
   the middle, in all three phases. A death's-head hawkmoth abdomen is a tapered furred body. Draw it as umber
   `#3a2a1f` and sepia fur, with soft ochre lateral side patches that are partly hidden under fur tufts. Never
   regular bars and never a central plate. Vary its pose per phase:
   - P1: tucked under the folded wings;
   - P2: curled forward under the lunge;
   - P3: hanging, its tip lower.
   This single change moves the "what is it" read from bee to moth.
2. **Redraw the casing as silk, not sticks.** Remove every straight grey rod in P1 and P2. Draw 2 to 3 broad,
   irregular translucent-grey sheets (`#5f5a66`, folds `#8d8794`, shade `#3e3a45`) lying diagonally across the chest
   only, with ragged soft hems and fine silk threads at the hems.
   - P1: smooth.
   - P2: the same sheets with radiating strain creases, a taut vertical seam and one fluttering torn end.
   The casing's brightest fold must stay below the face's value.
3. **Draw the P3 split for real.** Between the skull and the abdomen, draw the thorax: fur parting round the
   cheekbones and the two casing sheets torn apart down the seam, peeling outward and sagging, with lit torn edges.
   Replace the dangling grey strings with these two sheets. The skull must sit IN the chest, framed by fur and
   peeled silk, never on top of the abdomen like a ball.
4. **Make the P3 skull menacing.** It should be an insect skull that speaks:
   - **Jaw:** open it (to about y 104), with mandible-like plates, uneven fangs, one broken and one gap, and a soul-blue
     glow `#7fd4ff` in the throat.
   - **No smile:** remove the upward-curved "smile" lip line.
   - **Sockets:** make them angular and deep, sloping inward (not round goggles), each with a faint facet hatch round
     its rim. The blue points should be small pinpoints set low in the socket, not centred discs with highlights.
   - **Cranium:** break up its round outline with sharper sutured chitin plates and a ridge, so it stops reading as a
     friendly round mascot skull.
5. **Redraw the P2 face as a threat display.**
   - Remove the red tongue and the tusks.
   - Snap the head back 25 to 30 degrees, so the pale frons underside shows.
   - Flare the palps open like fangs round a dark mouth gap.
   - Narrow the eyes to hard kidney shapes with the pseudopupils wide.
   - Run the proboscis out straight or kinked, never as a curl. A spiral below an open mouth reads as a tongue.
6. **Rebuild the P3 dead head as the P1 head, dead.** Same brown kidney eyes with the facet hatch and the same frons
   stripe as P1, but with no pseudopupils and the eyes dulled one step. Pose it three-quarter and **hanging**: tilted
   at least 60 degrees and drooping down the right side from a stretched neck that visibly connects to the neck root.
   Draw the antennae trailing down and the proboscis hanging straight with the last green bead in it. No pale grey
   faceted domes: they read as a fly or a gas mask.
7. **P1 head: lose the goggles.** The dark masks round each eye plus a round brown eye with a black pupil read as
   goggles or an owl (`p1head.png`). Make the compound eyes part of the head's outline: kidney shapes with facet
   hatch, a warm rim band and a dark pseudopupil ringed in ember `#ffb347`. Lighten the frons stripe so the face is
   the brightest thing in P1, above the book.
8. **P1 action: show the book being drunk.** Leave the top 2 lines of the page visibly blank or fading, and darken
   the lines nearest the tube. Have the green ink visibly drawn from the page into the tube: a short trail from the
   letters to the tip. Lower the page value one step so the face wins.
9. **P2 lunge claw.** Replace the dark ball with hooks by a real segmented hairy foreleg: tibia and tarsus with
   sickle spines, the claw drawn larger (foreshortened) and crossing the right frame edge. The other foreleg should
   wrap round the shut book against the casing, with the claw tips on the cover's edge.
10. **P3 book and stray shape.** Put the book shut in the left foreleg's shadow, held by the claw. Remove or name the
    grey shell shape beside it. The P3 right foreleg must be tearing a casing sheet (fix 3), not hanging empty.
11. **Detail on the wings.** Fill the forewings with real hawkmoth pattern: a sepia and black marbled scale pattern,
    a pale stigma spot, a wavy postmedian line, varied scale dashes, and the bite notch and burnt edge. Ruled
    parallel lines and two dashed script lines read as a ledger page. Then judge again beside `kit.png` at 4x.
12. **Motion.** After the redraw, verify in the real asset view (all phases, 1x and 2x, baked and `__ebikiNoBake`).
    Confirm `check-idle-breath.mjs` actually covers the draft motif, and run `check-art.mjs` with no `EBIKI_URL`.

## What already works (keep)
- The three silhouettes: delta, V and flat cross. They pass the kitsune on every pair, body-only included.
- The hindwing eyes in P2 (`p2chest.png`): the violet slit, the gilt lids and the oxblood. Kitsune-level finish.
- The book with its drop cap. The P1 green bead in the proboscis.
- The construction idea (the head on top, the skull revealed in the chest in P3, with nothing of the skull showing in
  P1 and P2) is correct and is the right WTF. It is the execution that fails.
