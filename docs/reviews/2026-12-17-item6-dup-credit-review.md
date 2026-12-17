# Review: STATUS item 6, a duplicate's recording keeps its credit link (2026-12-17)

Branch `item6-dup-credit` off app-expansion cf1b4ddee. Commits 64680deb0 (1.108.7), 926f214a9, 04e847d56.
Two independent reviewers (merges delete notes).

- 64680deb0: `fieldSounds` paired a credit block after a div-layout recording, so a merge brought it over linked.
  Both reviewers: no. The pairing also fed the flattened-credit restore, which runs on EVERY write path; on div fields
  it turned safe refusals into writes that dropped words on a credit line, moved a recording to the top, wrote the
  credit twice, added a blank line, or swapped the survivor's credit for a duplicate's.
- 926f214a9: the div pairing only for bringing a recording over (`fieldSounds(h, { blocks: true })`); the restore
  replaces a line only when it is the original credit word for word (this also fixed the same word loss in the older
  glued `<br>` form); no credit added that the field already shows. 14 fail-first tests. Both reviewers: yes.
- 04e847d56: both flagged a low: a credit with `&` was refused (the line is now compared decoded); and a credit shown
  in another spelling could be added twice (compared as plain text now). Fail-first tests.

Checks on 04e847d56: vitest 5731 passed; build ok; deck-editor-check 18/18; ai-edit-check 48/48.
Open, low (unchanged by this work): two duplicates where the first has an unlinked recording bring that one over;
row 7, an untouched survivor whose flattened credit matches word for word gets its link back (a write, no visible
change; accepted by the reviewer); `&eacute;`-style entities only decode with a DOMParser (the app has one).
