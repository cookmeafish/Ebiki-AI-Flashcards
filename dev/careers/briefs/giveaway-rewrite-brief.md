# Writer brief: removing test-wise tells from shipped Security+ questions

Repo /data/projects/Ebiki-AI-Flashcards (rules in CLAUDE.md: own words, no em dashes or dashes, never the owner's
examples). You rewrite questions that a reader who knows NO security can answer from wording alone.

## Read first
- The calibrated line: `docs/reviews/2026-11-26-giveaway-calibration.md`.
- The sweep row for each of your ids (kind, evidence, suggested fix): `docs/reviews/2026-11-26-giveaway-sweep-1-1-to-1-3.md`
  or `-1-4-and-2-1.md`. The suggested fixes are sketches, not checked.
- What a good fix looks like, and what reviewers still caught after a first fix: `docs/reviews/bank-2-2-oversight-recheck-a.md`
  to `-d.md` (four rounds on 2.2 giveaways).
- Shape and style: `docs/plans/2026-11-16-exam-format-questions.md` D2.1, B3, B4 and the style guide.

## Step 0 (added 2026-11-26 after the 1.3 batch): you only get STRONG ids
The re-judge is a SEPARATE step by a separate reader who sees only the shipped text, recorded per id as STRONG, WEAK,
INHERENT or CLEAN with a reason (`docs/reviews/2026-11-26-giveaway-rejudge-<obj>.md`). Writers receive only the STRONG
ids. In the 1.3 batch both writers rewrote all 85 flags, including ones they themselves judged narrowable to two;
rewriting a non-giveaway adds churn and the risk of a new error for no gain. If you still think one of your ids is not
a strong tell, say so and leave it unchanged.

## Step 1: re-judge each id (do not skip)
Rewrite ONLY if a non-knower would land on the key alone: the stem excludes or names away every wrong option; the stem
or artifact prints or paraphrases the key; the decoys are all absolutes, plainly absurd or plainly bad practice; the key
is the only hedged option; the key alone differs in form, length, timing or a shared word. LEAVE it (record "kept" with a
one-line reason) when the tell only narrows to two, or the key is simply the plain meaning of the term or everyday object
tested (a definition question; an actor or motive named in plain English).

## Step 2: rewrite, keeping what is tested
- **Never drop a clause an earlier fact check added** (found 2026-11-26: two 1.4 rewrites removed a stem clause that
  pass 4 and oversight had added to settle a contested option, and the question became contested again). Before
  rewriting a stem, read that question's history in `docs/reviews/bank-<obj>-*.md` (grep its id); keep the meaning of
  every clause added there, rewording it only if it also carries the tell.
- Keep the card, the decision tested, the key's meaning, slot, kind, level and pick unless the fix needs otherwise.
- The stem keeps the deciding detail a KNOWING reader needs (B3), but must not name away the other options or reword the key.
- Wrong options: real, plausible, same family as the key, each failing a stated stem detail; parallel in form and length;
  no absolutes in wrong options beside a hedged key; nothing everyday sense alone rules out.
- An artifact must not print the answer (a status field that says the key): show the evidence, not the verdict.
- An artifact's `mark` must highlight evidence a knowing reader interprets, never only the line that IS the answer in a
  "which line" question (found 2026-11-26: a mark on the key's line gave it away to any reader).
- Exactly one defensible answer (or exactly the select count). No new absolute a source would contradict.
- Raise `rev` by 1 on each changed question; touch nothing else; keep the file layout
  `'[\n' + qs.map(x => ' ' + JSON.stringify(x)).join(',\n') + '\n]\n'`.
- Edit with a node script in your scratch folder that asserts old text first; never sed -i or inline shell writes.

## Step 3: check
- `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`: no failures on your ids; no "warn C24"
  on them; C10 warnings only on deliberate decoys.
- Re-read each rewrite once as a non-knower. If you can still pick the key, fix it again.
- Log one line per id in the log file named in your task: id, kept or rewritten, the tell, what changed.
- Do not commit; do not touch stamps. Return the ids rewritten, the ids kept with reasons, and any doubt.
