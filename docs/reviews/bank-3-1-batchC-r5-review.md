# Bank 3.1 batch C, round 5 review (the 5 changed questions)

Independent final read of the questions changed after [[bank-3-1-batchC-r4-review]] and after the blind solve. I wrote
none of them and did not edit the bank, the t2 file, the short reasons or the stamps. Read whole:
`b31/wC/src/bank/3-1.json`, `b31/wC/src/bank/t2/3-1.json`, `b31/wC/short31.json`, the generator history
(`b31/wC/gen.r0.mjs` to `gen.r5.mjs`), the latest build log (`b31/wC/bsrcT.log`), the course cards for every
option's `item`, `d3.md` section 3.1 (and the 3.4 sections it points to), the shipped banks
(`dev/careers/sources/security-plus-sy0-701/bank/*.json`, grepped for accountability, uptime, nines, fault tolerance,
templates, credits and service levels) and `decisions-for-3-1.md` (2.5 included). Rules: `bank-review-brief.md`
(FIRST CHECK, passes 1 to 4), `bank-clarity-rubric.md` (T1 to T10).

Related: [[bank-3-1-batchC-review]], [[bank-3-1-batchC-r2-review]], [[bank-3-1-batchC-r3-review]],
[[bank-3-1-batchC-oversight]].

## Verdict
NOT READY TO STAMP. 5 questions read: 3 PASS both tiers (i3-1-c846fcfa.3, i3-1-3c464e9d.1, i3-1-ed0f0cd2.0), 2 FAIL,
both MUST. Every requested change landed as written. One change brought back an old fail (i3-1-72170fc6.2, odd one
out), and one older problem no round caught is still there (i3-1-c846fcfa.1 repeats a shipped 2.3 decision).

## Sources read this session (fetched by me, 2026-12-17)
- NIST SP 800-34 Rev. 1 (official PDF, nvlpubs.nist.gov), section 5.1.6: HA is "a process where redundancy and
  failover processes are built into a system to maximize its uptime"; "an uptime of 99.999 percent or higher, which
  equates to just a few minutes per year of downtime"; "HA systems cannot be a replacement for a solid backup
  strategy, as a corruption of data on a system may propagate through an HA system". Supports the ed0f0cd2.0 key
  (measured as uptime) and both backup decoys, and the idea that HA still allows some downtime.
- NIST SP 800-145 (official PDF), SaaS: "The consumer does not manage or control the underlying cloud infrastructure
  including network, servers, operating systems, storage". Supports the new c846fcfa.1 patch decoy's why.
- Arithmetic: 99.99 percent of a year (525,960 minutes) leaves 52.6 minutes, so "about 53 minutes" in 72170fc6.2 is
  right, and one eight-hour repair exceeds it.
- Teaching checked: cards i3-1-ed0f0cd2, i3-1-72170fc6, i3-1-3c464e9d, i3-1-c846fcfa, i3-1-c5b49b60, i3-1-c20a9533,
  i5-3-7711b560, i3-4-4d012c0f, i3-4-8f93d34f; chapter d3.md lines 397 (HA measured as the share of time up), 405 (one
  server sets the ceiling), 407 (HA may allow a short pause; does not replace backups), 458 to 469 (transference,
  accountability never moves, step 3 monitoring), 1468 to 1479 (fault tolerance vs HA).

## Per question

| id | verdict | tier, type | finding | exact fix |
|---|---|---|---|---|
| i3-1-ed0f0cd2.0 | PASS | | New decoy "It means a failed part causes no pause at all" landed (item i3-1-ed0f0cd2, a wrong claim about the tested term, allowed). A knowing reader rejects it: card key point and chapter line 407 say HA may allow a short pause and only fault tolerance aims for zero interruption. It still tempts a non-expert, who thinks "highly available" means never down, so it is a working decoy. Key is chapter line 397 and SP 800-34r1 5.1.6. All options start "It ..."; no stem; no hedge pattern. T2: i3-4-8f93d34f.1 asks cost of more nines and i3-4-4d012c0f.5 corrects "five nines means never down"; neither asks how HA is measured. | none |
| i3-1-72170fc6.2 | FAIL | MUST, T5 (odd one out) | The change replaced "It cannot hold without fault-tolerant hardware", the option round 2 added to break the pattern, with "It holds once the server has dual power supplies". Now every decoy claims the promise holds under some condition ("would let it hold", "enough to make it hold", "It holds once") and the key alone says it cannot. This is the exact fail round 1 recorded; a reader who knows nothing picks the one option that disagrees with the other three. The build's C29 no longer fires only because the openings differ. The dual power decoy itself is sound (wrong for a knowing reader; chapter line 1471 lists redundant supplies as one fault tolerant part, other failures still stop the server). | Break the pattern with a decoy that agrees the promise fails for a wrong reason. Replace `"A faster processor would let it hold"` with `{"t": "It falls short until the server gets a faster processor", "ok": false, "item": null, "why": "It does fall short, but a faster processor only makes the server quicker; any failure still stops it for up to eight hours."}` (55). Keep the other three options, the stem and the explain. t2 decoy note for the new text: "a learner who confuses speed with uptime picks this". |
| i3-1-3c464e9d.1 | PASS | | Containers decoy landed with item i3-1-c20a9533 (Containerization, taught in 3.1 before this lesson); its why matches the card (containers package the app, not the network). Explain landed. Snapshot option gone, so the r4 T4 point is closed. BEST has a partly true runner (golden images, index 1, `partly: true`) and an edge. Golden images have no card, so `item: null` is right. Stressed fact "switches and servers" is touched by three options. T2 against i3-1-9d816ccd.1 (rebuild a compromised server from its template): that one decides on a known good state, this one on network settings that server images cannot reach; different deciding facts. | none |
| i3-1-c846fcfa.1 | FAIL | MUST, T2 | The r4 fix landed ("The clinic chain still patches the booking servers", item i3-1-c5b49b60; why matches SP 800-145 and the responsibility matrix card). But the question repeats shipped i2-3-72607afc.4: the COO of a clinic network says a breach at an outsourced firm is "that firm's problem, not the clinic's", key "It is wrong: the clinic stays accountable for that data". Its decoys already test that insurance or contract terms do not change this ("It holds once the payroll firm carries insurance", "It is wrong only when the contract lacks security terms"). Same key, same deciding fact, nearly the same scene and speaker. The t2 note names i3-1-4b64ee9c.1 as closest and misses it (listed in decisions-for-3-1.md, 2.3 section, row .4). No earlier round flagged it. | Drop i3-1-c846fcfa.1. Short reason for i3-1-c846fcfa: "Its decisions are asked by i2-3-72607afc.4 (accountability for outsourced data stays with the organization), i3-4-08d9118e.2 (moving risk to a second provider), i3-1-bc669c02.0 and i3-1-bc669c02.1 (vendor contract terms); four distinct transference decisions remain here." The card then has no level 1 scenario (C22 will report it, as it does for other short cards). A replacement is allowed only with a decision no bank asks; do not re-stage the card's own SaaS email example (T1). |
| i3-1-c846fcfa.3 | PASS | | All four options from r4 landed: two monthly and two yearly checks, same opening form, so the odd one out is gone. Right-to-audit option now carries i5-3-7711b560 (level 2). The stem's stressed facts (reports list the misses, invoices at full fee) are each touched by a decoy as well as the key. A knowing reader cannot defend the invoice check: the credit shows only when uptime is compared with the contract, which is the key. Key matches chapter step 3 (line 463). T8: .4 asks which clause transfers cost; this asks enforcement; different deciding facts (at the SHOULD limit of 2 on uptime credits, as oversight noted). No shipped question asks service level monitoring of a provider. | none |

## Rubric gaps (not counted)
- i3-1-3c464e9d.1: "A remote console that reaches every lab from one desk" is near card i3-2-05e43451 "Remote access
  (secure communication)", a 3.2 card taught after this level 1 question. I read the option as a management tool, not
  a paraphrase of that card's front (which is about secure user connections), so no T4 fail. If oversight reads it as
  a paraphrase, the fix is a decoy already taught, not setting the id.
- i3-1-72170fc6.2: the build check C29 compares opening words only, so it missed a pattern carried by a shared word
  ("hold") placed later in each decoy. A check for a distinctive word shared by every decoy and absent from the key
  would have caught this regression.
- i3-1-c846fcfa.1: the T2 miss came from a wrong "closest" row in the t2 note; reviewers judged the note's stated
  difference instead of searching the lookup list for the key. Worth a line in the review brief: grep the lookup list
  for the key's words, not only the row the note names.
