# Review: STATUS item 5, three older card-write edge cases (2026-12-17)

Branch `item5-lows` off app-expansion ece74d469. Commits 5d764c3cb (1.108.6), f68743824, 203a87ca2.
Two independent reviewers (it rewrites card data; merges delete notes).

- 5d764c3cb: (a) a div-layout merge drops the second recording WITH its credit, no empty line; (c) a recording glued
  between two words leaves a space; (b) a nested credit the rebuild loses is refused. Reviewer 1: yes. Reviewer 2: no:
  the space went before punctuation, into CJK and after an entity; the credit guard proved a link once, not per credit.
- f68743824: space only between letters/digits (never no-space scripts); links counted; a credit whose recording is
  deleted is let go. Reviewer 2: no: that let a credit go while the learner KEPT its line (three pairings).
- 203a87ca2: a credit is let go only when both its recording and its own line are gone. Reviewer 2: yes (entities,
  same-text credits, substring traps, the AI path all refuse or keep the link).

Every fix has a test that failed on the commit before. Checks on 203a87ca2: vitest 5713 passed; build ok;
deck-editor-check 18/18; ai-edit-check 48/48.

Open (STATUS item 6, older or low): a duplicate's recording in div layout arrives without its credit; `<div class>`/
`<DIV>` recordings leave an empty block; the rebuild flattens nested blocks; refusal wording; tagged words fuse; an
empty-text credit; a credit text edit silently put back.
