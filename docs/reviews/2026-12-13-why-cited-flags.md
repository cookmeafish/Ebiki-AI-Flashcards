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
| 2 | 26 to 50 | 25 | 2 (candidates) | 7 | STRONG candidates, a novice lands on the key by eliminating options the stem plainly contradicts: **i2-2-05a2b6bb.3** (the stem names a spreadsheet attachment, so "picture", "chat" and "text message" fall without knowledge; "enable content" then leaves the macro), **i2-2-5e6ce1db.3** ("plugged in" rules out Bluetooth, nothing was opened rules out a picture, "types a command line" points straight at "poses as a keyboard"). WEAK, kept (the cue is the concept tested): i2-1-f924dd16.3 (teenagers, free tools, no paid help → Low), i2-1-8023de74.2 (custom implants vs rented kit → sophistication), i2-1-065ea13c.2 (a navy claims the outage → War), i2-2-a91a6faa.7 (no link or file → training), i2-2-8b31aa6a.9 (one web app all students reach → the central server), i2-2-307fa1c4.2 (wrong options belong to other vectors), i2-1-32e687a4.2 (an accusation banner → political beliefs). |
