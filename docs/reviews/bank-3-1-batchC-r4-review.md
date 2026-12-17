# Bank 3.1 batch C, round 4 review (the 9 changed questions)

Independent final read of the questions changed after [[bank-3-1-batchC-oversight]]. I wrote none of them and did not
edit the bank, the t2 file or the stamps. Read whole: `b31/wC/src/bank/3-1.json`, `b31/wC/src/bank/t2/3-1.json`,
`b31/wC/short31.json`, the course cards for every option's `item`, `d3.md` section 3.1 (and 3.4 snapshots), the
shipped banks (`dev/careers/sources/security-plus-sy0-701/bank/*.json`, grepped for battery, degraded mode, uptime
credits, deep inspection, scaling down, owned servers, golden images) and `decisions-for-3-1.md` (2.5 included).
Rules: `bank-review-brief.md` (FIRST CHECK), `bank-clarity-rubric.md` (T1 to T10).

Related: [[bank-3-1-batchC-review]], [[bank-3-1-batchC-r2-review]], [[bank-3-1-batchC-r3-review]].

## Verdict
NOT READY TO STAMP. 9 questions read: 6 PASS both tiers, 3 FAIL (2 MUST, 1 SHOULD). Every oversight fix landed as
written; two of them brought in a new problem (c846fcfa.1, c846fcfa.3), and one older round 3 option fails T4.
Short reason for i3-1-9d816ccd: TRUE.

## Sources read this session (fetched by me, 2026-12-17)
- RFC 7228 (rfc-editor.org text), section 4.3: "Especially when wireless transmission is used, the radio often
  consumes a big portion of the total energy consumed by the device" and "the duration of transmission and reception
  (including potential reception) influence the total energy consumption." The 27b1cde0.2 t2 quote is word for word.
- NIST SP 800-145 (official PDF): rapid elasticity, "provisioned and released, in some cases automatically, to scale
  rapidly outward and inward commensurate with demand." Supports the new 3c8bd353.1 key ("slow", not "manual").
- NIST SP 800-41 Rev. 1 (official PDF), 2.1.4: the gateway "spends much more time reading and interpreting each
  packet ... some of these gateways are poorly suited to high-bandwidth or real-time applications"; a dedicated proxy
  "can be used to secure less time-sensitive services". Supports the daf6e87f.1 key.
- NIST SP 800-146 (official PDF): Executive Summary economic paragraph (no large up-front costs; elastic cloud avoids
  over-provisioning costs; overall savings "depends on a careful analysis of all the costs") and 4.3 outsourced private
  cloud (consumer pays provider for provisioned resources; startup costs exclude server-side equipment). Supports
  8d1baaea.1 with the ask's "likely".
- Teaching checked: cards i3-1-daf6e87f, c846fcfa, 3c8bd353, 3c464e9d, f0fa565c, 8d1baaea, 27b1cde0, 9d816ccd,
  c5b49b60, c20a9533, d4d98b74, bc669c02, i5-3-7711b560, i3-4-4a34f17a; chapter d3.md lines on deep inspection latency
  (448), cloud not always cheaper (453), transference steps 1 to 3 (461 to 463), battery devices and frequent
  scanning (490).

## Per question

| id | verdict | tier, type | finding | exact fix |
|---|---|---|---|---|
| i3-1-daf6e87f.1 | PASS | | New decoy and reworded key landed. Key matches chapter line 448 and SP 800-41r1 2.1.4. No stem word in the key alone ("live video" is also in a decoy). The second gateway decoy is wrong for a knowing reader: the lag began with per-packet decryption, not with load. | none |
| i3-1-c846fcfa.1 | FAIL | MUST, T7 | The new decoy "The breach costs stay with the clinic chain as well" is ruled out by the stem's own sentence ("The contract makes the provider pay the costs of any breach on its side"); its why says so. A reader drops it with no security knowledge, leaving the key against two accountability options. | Replace it with `{"t": "The clinic chain still patches the booking servers", "item": "i3-1-c5b49b60", "why": "In software as a service the provider patches its own servers; what stays with the clinic chain is accountability for the data."}` (50). Level 1 is fine: the responsibility matrix is taught in Architecture concepts 1/6, before this lesson. Update the t2 decoy note: "a learner who mixes up what a SaaS provider runs with what the customer keeps picks this". |
| i3-1-c846fcfa.3 | FAIL | MUST, T5 (odd one out) plus T4 (SHOULD) | Oversight's decoys landed, but now all three decoys are contract clauses (a stricter promise, an exit clause, an audit clause) and the key alone is an ongoing check. The stem shows reports already listing the misses and invoices at full fee, so a non-expert picks the only option that acts on the existing contract. Also, the right-to-audit option is a plain paraphrase of card i5-3-7711b560 ("Right-to-audit clause") but carries i3-1-bc669c02; level 2, so that card is allowed. | Options, all checks of the same form: key `{"t": "A monthly check of service levels against the contract", "ok": true, "item": "i3-1-c846fcfa", why unchanged}` (54); `{"t": "A monthly check that invoices match the agreed fee", "item": null, "why": "The invoices do match the base fee; the credit owed for each month below 99.9 percent shows only when service levels are checked against the contract."}` (50); `{"t": "A yearly review of the contract's terms with the provider", "item": "i3-1-c846fcfa", "why": "A yearly review looks at what was promised, not what was delivered, and leaves the monthly misses unchecked."}` (57); `{"t": "A yearly audit of the provider under a right-to-audit clause", "item": "i5-3-7711b560", "why": "An audit inspects the provider's controls, but the misses are already in its reports; nobody compares them with the contract."}` (60). Drop "A stricter uptime promise in the next contract" and "A clause letting the agency end the contract early". Explain unchanged. Rewrite the t2 decoy notes for the three new decoys. |
| i3-1-3c8bd353.1 | PASS | | Key "Scalable, not elastic, since scaling down is slow" and both whys landed as oversight wrote them; consistent with the card (elasticity is quick both ways) and SP 800-145 ("in some cases automatically"). The stem's stressed fact (manual, weeks later) is touched by the key and the "Not scalable" decoy, so it does not point at the key. | none |
| i3-1-3c464e9d.1 | FAIL | SHOULD, T4 | The golden image why fix landed ("switch settings ... over days"); pass 1 now passes. Older option "Host snapshots reverted after each course" has `item: null` while card i3-4-4a34f17a "Snapshots (backups)" exists, and at level 1 that 3.4 card is taught later, so the null hides a later term (T4: never null it to pass C16). | Replace it with `{"t": "Containers restarted from the course's own images", "item": "i3-1-c20a9533", "why": "Containers restart the server software quickly, but the 40 networks' switch settings are still set up one at a time."}` (49; Containerization is taught in Architecture concepts 5/6, before this lesson). Explain: "Automation and templates make deployment fast and consistent. Images and containers reset the servers' software, but the networks' settings are still done step by step, which cannot finish overnight." Update the t2 decoy note: "a learner who thinks fast-starting containers rebuild a whole lab picks this". |
| i3-1-f0fa565c.1 | PASS | | Scalability replaced High availability with item i3-1-3c8bd353; all four options are now Considerations. Explain landed. Runner Availability keeps its partly why and edge. | none |
| i3-1-8d1baaea.1 | PASS | | New decoy landed; item i3-1-d4d98b74 (the cloud card covers private deployment). Its why fits SP 800-146 4.3 (the consumer pays the provider monthly for resources) and the ask's "likely". Chapter line 453 teaches the key. | none |
| i3-1-27b1cde0.2 | PASS | | Vendor note gone; key why and t2 updated. The t2 RFC 7228 4.3 quote is exact. T10: chapter line 490 teaches that frequent scanning costs a battery device; applying it to scans from the network is the decision tested. No 2.5 or other shipped question asks it (decisions-for-3-1.md 2.5 rows and a battery grep of all banks). | none |
| i3-1-9d816ccd (short reason) | TRUE | | All seven ids exist and ask what the gloss says: i3-4-0c39a8dc.0 recovery from backup, .1 RTO and RPO, .2 a test restore, .3 close the way in then restore, .4 order set by the BIA, .5 golden images; i3-4-8f93d34f.4 a nightly point-in-time backup beside a two-node cluster. The card has 4 questions (.0 to .3), as stated. Oversight's gloss wording is applied. | none |

## Rubric gaps (not counted)
- i3-1-daf6e87f.1: the card's key points say load balancing keeps systems responsive "under load" and chapter line 492
  says inspection can scale with demand. A reader could argue an overloaded gateway; the stem gives no load fact either
  way. I judged it single-answer because the lag started with the per-packet work and the chapter's own line 448 names
  the placement fix. If a blind solver splits on it, replace the decoy rather than adding a load sentence (NEGATION).
- i3-1-8d1baaea.1: "use the room you already pay for" is close to everyday sense; that is the card's teaching, not a
  wording tell.
- i3-1-27b1cde0.2: the three decoys reuse the stem's phrases while the key is reworded. Test-wise readers favor the
  echo, so this does not point at the key; the rubric has no line for a reverse echo.
