# Deck editor save rule: independent review 1 (2026-12-17)

Commit reviewed: 8b95f42a5 (1.107.8). The reviewer was given the code and the requirement, not the author's conclusions. Its report, unchanged (its scratch scripts were outside the repo):


## Verdict: NOT safe to merge

A common edit, adding a line above the first line of a field, now writes two lines fused into one. The old
code wrote that edit correctly, so this is a regression on ordinary cards. Every finding below was observed by
running `planFieldWrite` from the worktree in node. A small `DOMParser` shim decoded entities the way the browser
does. Scripts: t1.mjs, t2.mjs and t3.mjs in this folder; harness: h.mjs.

## Findings

### 1. HIGH: a line added above the first line (or a div removed between text) fuses two lines
Each part keeps the separator it had in the original field. The first original segment has `sep: ''`, so a
line inserted before it is joined straight to it. Removing a `<div>` line that sits between two text runs fuses
those runs the same way.

| Input HTML | Editor text saved | Written | Should be |
|---|---|---|---|
| `ventana` | `nueva\nventana` | `nuevaventana` | `nueva<br>ventana` |
| `a<br>b` | `z\na\nb` | `za<br>b` | `z<br>a<br>b` |
| `<b>T:</b> w<br><b>E:</b> x` | `N: n\nT: w\nE: x` | `<b>N:</b> n<b>T:</b> w<br>...` | `<b>N:</b> n<br><b>T:</b> w<br>...` |
| `A<br><b>B:</b> b<br>C` | `B: b2\nA\nC` (line moved up and edited) | `<b>B:</b> b2A<br>C` | `<b>B:</b> b2<br>A<br>C` |
| `a<div>b</div>c` | `a\nc` | `ac` | `a<br>c` |
| `<img src="p.png"><br>a` | `z\n\na` | `z<img src="p.png"><br>a` (the blank line is gone, z is on the picture's line) | `z<br><img src="p.png"><br>a` |

The text is corrupted ("nuevaventana"), and the save reports success.

Fix: work out the separators when the parts are joined, not from the stored `sep`. For every part after the
first: use `''` if the previous part ends with a block close or this part starts with a block open; otherwise
use `<br>` (or the original `<br>` tag when the part keeps it). Add tests for inserting at the top of a
single-line field, a br field and a labelled field; for removing a div line between text runs; and the general
check that `plain(result) === edited text` for every write.

### 2. MEDIUM: a line added after a `<div>` line, in a field that also has `<br>` lines, gets an extra blank line
| Input | Saved | Written | Re-read plain |
|---|---|---|---|
| `a<br>b<div>c</div>` | `a\nb\nc\nd` | `a<br>b<div>c</div><br>d` | `a\nb\nc\n\nd` |
| `x<br><div>c</div>` | `x\nc\nd` | `x<br><div>c</div><br>d` | `x\nc\n\nd` |

`<br>` after a closed block renders as an empty line. Finding 1's separator rule fixes this too: no `<br>`
directly after a block, so wrap the new line in `<div>` there.

### 3. MEDIUM (silent formatting loss; breaks requirement 3)
- **A second bold run right after the label is dropped without a refusal.** Input `<b>Ejemplo:</b> <b>abre</b>
  la ventana`, saved `Ejemplo: abre la puerta`, written `<b>Ejemplo:</b> abre la puerta`: the bold on "abre" is
  lost. Cause: `changedLine` strips `BOLD_LEAD`, then `hasRichFormatting(rest)` strips a leading bold run a
  second time (its regex anchors on `^`), so the second bold is not seen. A `<b>Ej:</b> <i>abre</i>` line is
  correctly refused, so only bold and strong slip through. Fix: check `rest` with a version that does not strip
  a leading bold run, or strip the label only once.
- **A bold run at the start of a line that is not a label is treated as a label and dropped when the line no
  longer starts with it.** `<b>Verbos</b><br>comer` saved as `Sustantivos\ncomer` writes `Sustantivos<br>comer`.
  `<b>perro</b> grande` saved as `el perro grande` writes `el perro grande`. In both cases the bold is gone and
  nothing was refused. Fix: treat a leading bold run as a keepable label only if it ends in `:` or `：` (inside or
  right after the tag); otherwise it is formatting, so refuse, or keep it when the line still starts with that text.
- **Fallback path (lines that cannot be matched) also drops a leading bold run.** `hasRichFormatting(orig)`
  ignores bold runs at line starts, and the rebuild keeps only colon labels.
  `<div><b>Verbos</b><br>comer</div>` saved as `Verbos\ncomida` writes `Verbos<br>comida`.
  `<b>Verbos</b>\ncomer<br>x` saved with `x` changed to `y` writes `Verbos<br>comer<br>y`. In both, the bold
  heading is lost silently. Fix: on the fallback path, count a non-label leading bold as rich formatting.

### 4. MEDIUM: wrong pairing moves a bold label onto another line
`diffLines` pairs the deleted and added lines of one run in plain order, so an edit can be built on the wrong
original line.
- `uno<br>dos<br><b>Ejemplo:</b> abre`: edit `uno`, delete `dos`, edit the Ejemplo line, giving
  `UNO\nEjemplo: cierra`. Written: `UNO<br>Ejemplo: cierra`. The edited Ejemplo line was paired with `dos`, so
  it lost its bold label. The real Ejemplo segment was deleted without a refusal, because a bold lead does not
  count as formatting.
- `<b>Traducción:</b> window<br>Ejemplo: abre`: delete line 1, edit line 2, giving `Ejemplo: cierra`. Written:
  `<b>Ejemplo:</b> cierra`, which bolds a label that was plain.
- `uno<br><img src="a.jpg"><br><b>Ejemplo</b>: abre` saved as `UNO\nEjemplo: cierra` writes
  `UNO<br><img src="a.jpg">Ejemplo: cierra`. The picture's line absorbs the edited line, and the label loses its
  bold.

Fix: inside a del/ins run, pair lines by similarity (the same label before the colon, the longest common
prefix, or an edit-distance threshold), not by position. Lines left over are true deletes and inserts.

### 5. MEDIUM (rare input): an unclosed block fuses lines
`a<div>b` (no `</div>`, as in older imported decks) saved as `a\nB` writes `aB`. `WRAP` needs the closing tag,
`changedLine` drops the `<div>` opener, and `hasRichFormatting` ignores bare `<div>`. Fix: keep a leading
open-block tag that has no close, or move the field to the fallback path when `fieldSegments` ends at depth > 0.

### 6. LOW
- A picture in the middle of a changed line moves to the end of that line: `abc<img src="x.png">def` saved as
  `abcX def` writes `abcX def<img src="x.png">`. The picture is not lost.
- Emptying a field that has a trailing picture writes `<br><img src="p.png">`, an empty line before the picture.
- A raw newline in the HTML (or CRLF) puts the field on the fallback path, and the rebuild turns it into `<br>`:
  `a\nb<br>c` with `c` edited becomes `a<br>b<br>C`, which adds a visible line break in a part the user did not
  touch. The old code behaved the same (the editor already shows these as separate lines).
- The fallback rebuild of a labelled field bolds every label-shaped line, including lines that were plain:
  `<div><b>A:</b> x<br>B: y</div>` gives `<b>B:</b> z`. Same as the old code.
- Duplicate lines: `x<br><i>x</i>` saved as `x` is refused, because the LCS keeps the plain copy and deletes the
  italic one. Safe, but surprising.
- A changed line containing `&nbsp;` is written back with plain spaces.

## Checked and fine
- **Move claim: true.** `decodeEntities`, `fieldHtmlToPlain`, `escapePlainHtml`, `fieldImages`,
  `hasUnkeepableMarkup`, `fieldSounds` and `keepFieldImages` are byte-identical to the parent's App.jsx once
  comments and `export` are removed (diffed). App.jsx imports them back, so other callers are unchanged.
- **Requirement 1:** a field whose text did not change returns `{write:false}`. That includes a field changed
  and then changed back, and App's `val === origFields[name]` skip.
- **Requirement 2** (unchanged lines kept byte-exact) holds for: br lines, div lines, `<p>`, uppercase tags,
  `<div><br></div>` blank lines, trailing `<br>`, trailing images, `&nbsp;`/`&eacute;` lines, a coloured span on
  an untouched line, the 🔊 credit div (both `&nbsp;` and `<br>` forms), cloze, MathJax, raw `<stdio.h>`, and a
  `<b>` that spans a `<br>` when another line is edited.
- **Refusals happen** for: italic, underline or font on a changed or deleted line; links, tables, ruby, hr and
  lists (markup); a removed credit line; a bold label over 30 characters; a fallback field holding rich
  formatting; whitespace-only changes inside formatted lines.
- **Escaping:** typed `<b>`, `&`, `<img onerror>` are written as escaped text. Entities in a kept bold label
  stay as they are.
- **Bold label kept in both forms** (`<b>L:</b>` and `<b>L</b>:`, and `<strong>`), including inside a `<div>`
  wrapper and after a leading image.
- **App.jsx save path:** the plan is built again on the fresh re-read (its own line plains are used, so a fresh
  copy whose HTML differs from the list copy is diffed correctly). The "changed in Anki" check and the "already
  saved" skip are unchanged from the parent. A refusal sets status `refused` and writes nothing. The existing
  35 tests pass.


## Verdicts (fixed in the follow-up commit; each fix has a test that fails on 8b95f42a5)

| Finding | Verdict | Fix and proof |
|---|---|---|
| 1 (high) lines fused when a line is added above the first, or lines are reordered | Confirmed, fixed | Separators are worked out when the parts are joined: an original piece keeps its separator only beside its original neighbour, otherwise none next to a block, else `<br>`. Tests "a line added above the first line stays its own line", "removing the middle of three lines", and the round-trip suite (every write reads back as the typed text, 5 to 20 edits per field kind). Real-app check case D. |
| 2 (medium) extra blank line after a block in a mixed field | Confirmed, fixed | Same separator rule. Test "a line added after a block in a mixed field adds no blank line". |
| 3 (medium) a second bold run, or a leading bold that is not a label, dropped without a refusal | Confirmed, fixed | Only a bold run ending in, or followed by, a colon is a label (`LABEL_BOLD`); any other tag on a changed line is refused; the label is no longer stripped twice. Test "a bold run that is not a label is formatting". |
| 4 (medium) an edit paired with the wrong original line | Confirmed, fixed | Removed and added lines between unchanged ones pair only when alike (the same label, or a shared start and end of at least 30%), in order; others are a removal plus an addition. Test "an edit pairs with the line it is like". |
| 5 (medium) unclosed block fused | Confirmed, fixed | A field whose block never closes is not cut line by line; it is refused as a layout the editor cannot keep. Test in "lines that cannot be matched". |
| 6 a: a picture mid-line moves to the end of its changed line | Accepted (low) | The picture stays on its line; its exact place inside a line the learner rewrote cannot be known from plain text. |
| 6 b: emptying a field with a trailing picture wrote `<br><img>` | Confirmed, fixed | An emptied field has no lines. Test "emptying a field with a picture at the end keeps only the picture". |
| 6 c, d: the fallback turns raw newlines into `<br>` and bolds every label-shaped line | Accepted (low, as before this change) | The fallback is the old rebuild, used only for a field whose lines cannot be matched and which holds no formatting. |
| 6 e: `x<br><i>x</i>` saved as `x` is refused | Accepted (safe) | Removing the italic line would lose formatting; refusing is the rule. |
| 6 f: a changed line's `&nbsp;` is written as a space | Accepted (low) | The editor shows it as a space; unchanged lines keep theirs. |


## Confirm pass on 77ee7ea55 (2026-12-17)

The reviewer reran its scripts against the fixed code: findings 1, 2, 3, 4, 5 and 6b confirmed fixed (every write in
its scripts reads back as the typed text). **Verdict: not safe to merge yet**, five new findings, all in the new code:

| Finding | Verdict | Fix and proof (each test fails on 77ee7ea55) |
|---|---|---|
| A1 (medium) a styled line (`<div style>`, `<p class>`) whose text is replaced lost its style: the pairing read it as a removal plus an addition | Confirmed, fixed | As many removed as added lines between unchanged ones are rewrites in place (paired by position); a removed line whose wrapper has its own style is refused. Tests "a line rewritten in place keeps its own style and picture" and "removing a styled line is refused". |
| A2 (medium) two lines with one label: the first one won, so a plain line took the other's style | Confirmed, fixed | Same-label lines are told apart by the text after the label, and the pairing is the in-order one with the most likeness in total (no first-come pick). Test "two lines with one label". |
| B (medium) removing only the credit line dropped the CC-BY-SA link while the recording stayed | Confirmed, fixed | The credit goes only with its recording; removed alone, the save is refused with its own message (`deck_keepsCredit`, four locales). Test "removing only the credit line while its recording stays is refused". |
| C (low/medium) a picture moved below a replaced word | Confirmed, fixed | The in-place pairing of A1. Test cases `<img src="perro.jpg">perro` and two pictures. |
| D (low) a renamed label was half bold | Confirmed, fixed | The kept bold needs the same label followed by its colon. Test "a renamed label is bolded whole". |
| E (low) `<b>Nota:&nbsp;</b>` was no longer a label | Confirmed, fixed | `LABEL_BOLD` allows spaces after the colon. Test "a bold label ending in a space before </b>". |

## Third pass on a12e599c0 (2026-12-17)

A to E and the other review's blank-line refusal confirmed fixed. **Verdict: not safe to merge yet**:

| Finding | Verdict | Fix and proof (each test fails on a12e599c0) |
|---|---|---|
| (medium, silent) pairing equal counts by position gave moved or rewritten lines another line's style, bold label or picture (five rows) | Confirmed, fixed by a design change | Three passes showed every guess (likeness, position) can be wrong, so a changed line now takes its original's formatting only when the pairing is certain: exactly one line rewritten in that stretch, or lines sharing a label (across moves, closest text after the label first). Every other line is a removal plus an addition: a removed line with style or formatting is refused, its picture kept in place. Test "lines moved or rewritten together never give one line another line's style, label or picture" (all five rows). |
| (low) a credit after `w [sound:x.mp3]` refused when both are removed | Confirmed, fixed | The credit goes when the line before it holds a recording and that line is gone. Test "the credit goes with its recording wherever the recording sits on its line". |
| (low) the same recording on two lines | Confirmed, fixed | Same rule (the line before the credit, not any line with that text). |
| (low) styled or wrapped blank lines (`<div style><br></div>`) refused as layout | Accepted | Safe; rare. |

## Fourth pass on 56db14e61 (2026-12-17)

All five third-pass rows confirmed fixed; crossing label pairs, three-line labels and the credit rule checked fine.
**Verdict: not safe to merge yet** (finding 1):

| Finding | Verdict | Fix and proof (each test fails on 56db14e61 unless marked) |
|---|---|---|
| 1 (medium) one label on several lines paired by a guess, passing on a style | Confirmed, fixed | A label pairs only when it is on exactly one removed and one added line of the stretch. Test "one label on several lines is never paired by a guess". |
| 2 (low/medium) kept pictures moved to the end of the stretch | Confirmed, fixed | A removed line's picture joins the new line at its offset, unless that line is more like another removed line (moved text) or is paired; otherwise its own line at its place. Test "a picture stays with the line that took its line's place". |
| 3 (low) a line moved past its picture leaves the picture behind | Accepted | The picture stays in place; nothing lost. Regression guard "a picture never joins a line moved from elsewhere" (passes on both). |
| 4 (low) a 1x1 stretch is always a rewrite in place | Accepted, by design | One line replaced by one line in the same spot is that line rewritten; documented in the code comment. |
| 5 (low) a duplicated recording lost its credit | Confirmed, fixed | The credit goes only when no copy of its recording is left. Test "a credit stays while a copy of its recording stays". |

## Fifth pass on 666afcd93 (2026-12-17)

Fourth-pass findings 1, 2 and 5 confirmed fixed. Nothing lost or corrupted; what remained is where a kept picture lands.
**Verdict: not safe to merge yet** (finding 1):

| Finding | Verdict | Fix and proof (each test fails on 666afcd93) |
|---|---|---|
| 1 (medium) a picture carried on a near-zero likeness tie | Confirmed, fixed | A picture joins the new line only when that line is clearly like its own (at least 0.3) and strictly more like it than any other removed line; otherwise it keeps its own line at its place. Test "a near tie never carries a picture" (its three rows). |
| 2 (low/medium) a line moved in from another stretch took a picture through the 1x1 rule | Confirmed, fixed | A new line sharing a label with, or clearly like, a line removed in another stretch is never a rewrite in place, and never receives a picture. Test "a line moved in from elsewhere is never a rewrite in place". |
| 3 (low, by design) 1x1 rewrites keep a centred style; a picture left above a moved line; crossing same-label pairs put pictures on their own lines | Accepted | Conservative; nothing lost. |

## Sixth pass on 44b36f9f5 (2026-12-17)

**Verdict: safe to merge: yes.** Fifth-pass findings 1 and 2 confirmed fixed; no input found where a save loses or
corrupts text or formatting or moves a style, label or picture onto another line's text.

| Finding | Verdict | Fix and proof |
|---|---|---|
| (low/medium) `movedIn` un-paired ordinary one-line edits when a similar line elsewhere was deleted (refusals, a picture leaving its caption, a label changing form; six rows) | Confirmed, fixed after the pass | A new line counts as moved in only when it is more like the line removed elsewhere than like its own removed line. Test "editing a line while deleting a similar line elsewhere keeps its style, picture and label" (five of the rows; the italic row is refused by the italic rule itself, as intended). Fails on 44b36f9f5; the fifth-pass moved-line test still passes. |

## Confirm on 92e749e53 (2026-12-17)

**Verdict: safe to merge: yes.** The six sixth-pass rows are edited in place (the italic row refused, correctly); the
fifth-pass moved-line fixes still hold; attempts to undo them through the new comparison failed (a moved-in line never
took the picture or style of the line it landed beside).
