# Bank 1.3 to 2.3: reading the why-cited negate flags (started 2026-12-13)

The local screen's negate flags whose cited text sits in an option's why, not in what the solver sees (stem, bullets,
exhibit, ask). Solvers never see whys, so a flag here is judged on the FRONT text only: can a reader who knows no
security land on the key, or rule out a wrong option, from the stem and options alone? Verdicts: CLEAN, WEAK (a mild
cue a learner still needs the concept for), STRONG (a giveaway: fix, then p1 to p4 and oversight).

List: the 152 ids where the cited text is not in the front (`whyflags.mjs` in the session scratchpad; the earlier note
said about 143), in the order of `dev/local-tasks/screen-flags-1-3_to_2-3.json`. Qwen4 strict flags are "look here
first" hints only; every item is read by Claude.

| Batch | Ids (positions) | Read | STRONG | WEAK | Notes |
|---|---|---|---|---|---|
| 1 | 0 to 25 | 26 | 0 | 1 | WEAK i1-3-e75812c9.7: the stem says the vendor's domain is on the deny list and the tool must work, so "remove it from the deny list" follows from plain reading. It is the concept the item tests (deny lists), like its sibling e75812c9.6 judged borderline before; kept, noted for oversight. Every other flag cites why text only. |
