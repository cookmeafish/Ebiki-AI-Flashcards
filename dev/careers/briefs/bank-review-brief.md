# Review brief: bank 1.4, passes 1 and 3 (no edits)

**FIRST CHECK ON PASS 3 (oversight, 2026-11-26):** could a reader who knows NO security pick the key from wording or
option shapes? If yes, FAIL pass 3 with an exact fix. Patterns: the stem rules out every wrong option; the key restates
the stem (or an artifact prints the verdict); only the key is hedged among absolute or absurd decoys; the key alone
shares a distinctive word with the ask or stem, or differs in form, length or timing; an artifact prints the verdict,
or its `mark` highlights only the answer's line. **Named tell, NEGATION (oversight, 2026-12-08):** a stem, bullet or
artifact sentence that rules out a wrong option ("no data is exposed", "does not cover the controller", "monitoring saw
no copy") or restates the key in other words ("decides whether it may go ahead" for Approving) is a FAIL even when a
blind solver gets it right: elimination still reaches the key, so solvers miss it. Fix: describe what happens and let
the learner infer; never state what did not happen when that sentence's only job is to rule out an option. **Description
is not a tell (oversight, 2026-12-08):** describing a mechanism and asking for its name is the skill being tested; a
tell is the term's OWN words or a synonym in the stem or ask ("the weakness" for vulnerability, "path" for vector),
or in the key alone among the options (the key says "OS" or "script" and the ask's term does too). **A requirement is
not a tell (oversight, 2026-12-08):** a requirement that excludes an option only for a reader who knows that option's
properties ("must not depend on anything outside the car", "no access to the source code") is fair; a sentence that
names or negates the distractor itself ("the database files stay unencrypted") is the NEGATION tell. **Fixing a second
defensible answer (oversight, 2026-12-08):** adding a stem or log line that rules the option out is NEGATION; replace the
option instead. **Citing the exam (oversight, 2026-12-08):** "SY0-701 lists" is fine in a stem or ask as exam framing,
never in a why or explain line, which must stand alone. **The false-complete list (oversight, 2026-12-08):** a why or explain
must never state a list as the whole truth ("malware comes in nine kinds", "X, Y and Z are the virus types"): write
"kinds include ..." or "common kinds are ...", and never "only" or "not a kind of" where real exceptions exist (a public
CA can certify an IP address; older exam versions listed competitors as actors). **A definition
describes its own domain (oversight, 2026-12-08):** in a stemless definition question whose options are all sibling
definitions, each in its own domain words, the key describing its term's domain (third parties for a supplier term) is
fair, not a tell; only the term's own word or a synonym in the key alone is. NOT a tell: a stem detail only a
knowing reader maps to the key, or a key that is the plain meaning of the term tested. Calibration:
docs/reviews/2026-11-26-giveaway-calibration.md; rule: B3 "No test-wise tells" in docs/plans/2026-11-16-exam-format-questions.md.

**Pass 3 is judged by `dev/careers/briefs/bank-clarity-rubric.md` (types T1 to T8): every FAIL names its type; a judgment it does not cover goes in a "Rubric gaps" list, never into the fail count.**

You review pre-made Security+ exam questions in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`
(repo /data/projects/Ebiki-AI-Flashcards, rules in CLAUDE.md). You did not write them. Do NOT edit the bank or the
stamps and do not run bank-stamp.mjs: you list verdicts and exact fixes; one writer applies them later.

## Read first
- `docs/plans/2026-11-16-exam-format-questions.md`: D2.1 (shape), Phase B B3 and B4 (from about line 1537), the style
  guide (from about line 1609).
- The writer brief the questions were made from: `/tmp/claude-1000/-data-projects-Ebiki-AI-Flashcards/2d7bf460-8086-4e63-a8c3-d3b69b98ae0f/scratchpad/b14/WRITER-BRIEF.md`.
- How earlier reviews were done and what they caught: `docs/reviews/bank-1-2-pass1-a.md`, `bank-1-2-pass3-a.md`,
  `bank-1-3-review-a.md`, `bank-1-3-round4.md`, `bank-1-3-round5.md`.
- Facts: the course cards (`public/careers/security-plus-sy0-701.json`, items `i1-4-*` and any item an option names),
  the chapter `public/careers/security-plus-sy0-701/knowledge/d1.md` section 1.4, and primary sources you actually
  read this session (NIST SP 800-57, 800-111, 800-175B, 800-38A/D, 800-63B, FIPS 140-3, RFC 5280, 6960, 8446, CSRC
  glossary, CA/Browser Forum Baseline Requirements, OWASP cheat sheets, vendor docs for TPM/EFS/TDE/enclaves).

## Pass 1 (accuracy, CONTESTED)
Every fact in the key, every why line, the explain and the edge. CONTESTED = any reputable source places the concept
differently from the key (a distractor that ALSO fairly describes the scene) = FAIL. An absolute ("always", "never",
"only") a source contradicts = FAIL. Name the source and section for each FAIL.

A why, edge or explain that states as always true what holds only in some cases (a VM snapshot "copies memory": some
default checkpoints do not) is a Pass 1 FAIL; the fix names the condition or softens the claim (oversight, 2026-12-14).

## Pass 3 (clarity, objectivity, format)
Exactly one defensible answer (N for select-N); every scenario names a role and the stem says the same role/organization
throughout; wrong options are real neighboring terms with the right card id in `item`; a partly true option's why names
what it misses; BEST only with a partly true option, a runner and an edge; no scene or decision reused from another
question in bank/1-1.json, 1-2.json, 1-3.json or elsewhere in 1-4.json; no length or form tell; at most 2 plain
definitions per card; no dashes; plain words. (Stored option ORDER does not matter: the app deals positions per quiz.)
No question retells one of the chapter's own worked scenarios or examples (its **Scenario:** paragraphs, decision
paths, common confusions) with only names, numbers or places changed: compare every question with them; a retelling
tests memory of the chapter, not understanding, and is a STRONG tell = FAIL (2.4 blind solves, 2026-12-06). A REWRITTEN question is read whole: its `ask` and every option must still name what the new stem and artifact show (a rewrite of 2.1 to 2.3 kept old asks naming an email, a note or sensors the new scene no longer had; 2026-12-06).

## Flags from the blind solvers (must get a verdict and, if failing, a fix)
- i1-4-79e80afb.6 (BEST): a second solver picked Full-disk encryption over the key Database encryption ("backups are
  shipped", "all of the data"). Recorded as a miss: it MUST be rewritten (stem detail that settles it).
- i1-4-6739a71b.5 (BEST): Blockchain vs Open public ledger, "two could fit". Rewrite or replace the runner.
- i1-4-a5317701.7: tokenization plan comparison; option A true of both plans, the word "only" ambiguous.
- i1-4-82dc7dfc.7: rests on the 2024 CA/Browser Forum change (CRLs required, OCSP optional for public TLS). Verify
  against the Baseline Requirements and make the stem not depend on recall of a date if it can.
- i1-4-f292beae.7: what a client does when the OCSP responder is unreachable (CRL fallback vs soft-fail). Must have
  one defensible answer.
- i1-4-9c84aaa9.6: the stem names "a parking payment company" then asks what "the processor" should do.

## Output
A log `docs/reviews/bank-1-4-review-<your letter>.md`: totals, then one row per question: id | p1 | p3 | problem |
exact fix text (new stem/ask/option/why/explain/edge words). Return: the PASS-both ids (exact list), and every FAIL with
its fix. No em dashes.
