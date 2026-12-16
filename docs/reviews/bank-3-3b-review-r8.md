# Bank 3.3b review, round 8: i3-3-82b44cee.0 (rev 4)

Reviewer: fresh, independent; did not write the question. Judged text: commit 04a6becca (rev 4, decoy A replaced by
"Which country the data is stored in"). Note: while this review ran, commit 69b061b dropped the question; this log is
the record of why that drop stands.

## Blind solve (step 1, before reading anything else)
- Solver a (this reviewer): C, confident. Note: D the only mild pull.
- Solver b (`solve-r8-b.json`, read after step 1): B, confident, but flagged C and D as also fitting.

## Verdict

| id | p1 | p3 | type | problem |
|---|---|---|---|---|
| i3-3-82b44cee.0 | FAIL | FAIL | T9 (MUST); T4 (SHOULD) | The ask "What does knowing a data type decide?" accepts any downstream effect of the type, and the course itself teaches two of the decoys as such effects. A's why misdefines geolocation. |

### p1, accuracy
- Key C is right: card key points "The type drives which laws and protections apply"; chapter d3 r12, "Data types vs
  data classifications (comparison)" table, row "What it drives | Which laws and standards apply".
- A's why is FALSE as written: "Where data sits is its geolocation, a choice of storage site". The chapter defines
  geolocation as "working out where a device, user or piece of data physically is"; CHOOSING where data is stored is
  data residency, enforced by geographic restrictions (chapter "Geolocation and geographic restrictions", item 4).

### p3, by rubric type
- **T9, two options fit (MUST): FAIL.** A is defensible from the course alone. Regulated data: "Apply the required
  controls: access restrictions, encryption, logging, retention limits, transfer limits"; "GDPR also allows transfers
  of personal data out of the EU only under set conditions"; sovereignty: "Some laws go further and require certain
  data to stay inside national or regional borders". So for regulated personal data, knowing the type does decide which
  countries may hold it. D has the same chain: the required controls include "access restrictions", and trade secrets
  need "need-to-know access". The verb "decide" makes every consequence of the applicable law a fair reading; the old
  sensitivity decoy failed for the same reason, and swapping the decoy cannot cure it while the ask stays this open.
  Solver b's note (C and D "also fit") confirms the openness, though its pick B (data states) is a plain error.
- **T4 (SHOULD): FAIL.** The option describes data residency, not geolocation (`i3-3-20391df6`). The same option text
  in i3-3-f3a5ad5d.1 carries `i3-3-d95f8fa0` (sovereignty): one text, two different card ids.
- T1: pass (the key is a generic decision-table row, allowed by the ruling).
- T2: pass (i3-3-45097d84.0 asks what a classification is; .3 asks what drives control choices for a label; neither
  asks what a type drives).
- T3: pass (no stem; ask, options and whys agree).
- T5: pass. The key shares only "data" with the ask, part of the card's own name; options open "Which / Whether / Which
  / Which", so the key is not the odd one out; not a "what does X show" frame.
- T6: pass (no stem).
- T7: pass. All decoys are real neighboring course concepts in the same form; none absurd or absolute.
- T8: pass. .1 asks that one record holds two types; .2 asks what sets the type; .0 asks what the type drives.
- **T10: PASS.** The key is taught: card "The type drives which laws and protections apply"; chapter table "What it
  drives | Which laws and standards apply".

## Fix
Drop the question (as 69b061b did). The "what a type drives" decision is carried by the type cards' own definitions
named in `bank/short.json`. If it is ever rewritten, the ask must not be "decide": any decoy that is a consequence of
the applicable law (location, access, controls) is then a second answer. Rewrite A's why wherever the text is reused
("Where data may be stored is a residency rule, set by law or policy, not by the type alone") and give the option the
geographic restrictions or sovereignty card id consistently.

## Rubric gaps
- An ask with an open causal verb ("decide", "affect") over options that are downstream consequences of the key: T9
  catches it only case by case. A SHOULD line ("ask for what X IS or names, not what it decides, when decoys can be
  consequences of the key") would have saved rounds r3 to r8.
