# Bank 3.1 batch B, round 3 review: the 10 changed questions and 3 short reasons

Reviewer: fresh; did not write these questions and did not do rounds 1 or 2. Scope: i3-1-db898bcf.0, .1, .2;
i3-1-c06713e4.0; i3-1-ef2db9e6.0, .3; i3-1-80f0f7b9.1, .2; i3-1-d26e9140.4; i3-1-d111e6ae.2 in
`b31/wB/src/bank/3-1.json` (scratch copy), their t2 notes in `b31/wB/src/bank/t2/3-1.json`, and the short reasons of
d26e9140, c06713e4 and d111e6ae in `b31/wB/short31.json`. Each was read whole and against every other question on its
card (T8), and batch A's draft (`b31/wA/src/bank/3-1.json`) for T2 inside 3.1. Judged by `bank-review-brief.md`,
`bank-clarity-rubric.md` (T1 to T10, both tiers), `bank-writer-brief-3-1.md` and `decisions-for-3-1.md`. Teaching
text: the cards in `public/careers/security-plus-sy0-701.json` and chapter `knowledge/d3.md` section 3.1. Nothing was
edited but this file.

Related: [round 1 log](bank-3-1-batchB-review.md), [round 2 log](bank-3-1-batchB-r2-review.md).

## Summary
- **MUST fails (pass 3): 2 of 10.** db898bcf.1 (T5 odd-one-out) and d26e9140.4 (T7: the ask "corrects" removes the
  option that agrees with the manager, the same fault round 2 found and fixed on db898bcf.1).
- **Pass 1 / pass 4 FAIL: 1.** ef2db9e6.3, option D's why "A one-way link only lets data out": a data diode passes
  data in one direction, which a site picks; SP 800-82r3 calls outward only "a common use case".
- **WEAK: 1.** 80f0f7b9.2 (no primary source on VLAN hopping found this session; key rests on the chapter, which
  teaches it).
- **SHOULD: 2.** 80f0f7b9.1 (T4: option D paraphrases the 802.1X card, a 3.2 card, with `item: null`), d111e6ae.2
  (T7: the key is the only option whose reason is general rather than a scene fact).
- **T10: 10 PASS.** Every key and deciding fact is in the card or chapter text quoted in the rows.
- **Pass both tiers, no fix: 5.** db898bcf.0, db898bcf.2, c06713e4.0, ef2db9e6.0, 80f0f7b9.2 (WEAK note only).
- **d111e6ae.2 option C (the writer's change):** accepted. Round 2's "It is real-time and not embedded" would have
  given three decoys a "not" the key lacks (odd-one-out); the writer's "It is embedded and real-time, since it controls
  the heat" pairs with the key as a second "both" answer, so neither the "not" pattern nor the "both" pattern points
  at the key. It is partly true (embedded) and its why names what it misses (no deadline named; the IoT link left
  out). Not a second fit: nothing in the stem gives a guaranteed deadline.
- **Short reasons: 3 true.** No change needed.

## Sources read this session
- **NIST SP 800-82 Rev. 3** (`b31/wB/srcs/82.txt`, title page checked): 5.2 "a unidirectional gateway or data diode
  that permits authorized communication in only one direction"; glossary "The hardware permits data to flow from one
  network to another but is physically unable to send any information at all back to the source network"; E.1.2 "A
  common use case is placing a data diode at the boundary between the operational network and the enterprise network.
  The data diode would allow network traffic to leave the operational network but not enter"; E.1.4 SDN "keeping the
  data plane at the switch and moving the control plane to a centralized controller ... eliminating the need to
  individually manage each switch"; 1.x "OT and their real-time operating systems (RTOSs) are often
  resource-constrained".
- **RFC 7426** (rfc-editor.org text, fetched): Forwarding Plane "responsible for forwarding traffic"; Control Plane
  "instructs network devices with respect to how to process and forward packets"; Management Plane "monitoring,
  configuring, and maintaining one or more network devices".
- **OpenFlow Switch Specification 1.3.0** (ONF PDF, fetched and extracted): table miss "the packet may be forwarded to
  the controller over the OpenFlow channel, dropped, or may continue to the next flow table"; on losing the controller
  in fail secure mode "the only change to switch behavior is that packets and messages destined to the controllers are
  dropped".
- **NISTIR 8259** (`b31/wB/srcs/8259.txt`; withdrawn 2026-04-20, superseded by IR 8259r1, read as the definition
  source only): IoT devices "have at least one transducer ... and at least one network interface (e.g., Ethernet,
  Wi-Fi ...)"; use cases include "embedded within another device or not embedded".
- **VLAN hopping:** a web search found only community, vendor-blog and encyclopedia pages, no standard or vendor
  hardening guide. Not counted as a source: 80f0f7b9.2 stays WEAK.

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-1-db898bcf.0 | PASS | PASS both tiers. Round 2's T4 fixed (B now `i1-4-bc32a6d5`, Transport/communication encryption). Four "How ..." options of one form; the key is the plain meaning of the term. | PASS (card). T10: card "How the network that connects systems is built and separated". | none |
| i3-1-db898bcf.1 | PASS (chapter "SDN is not a fourth level of isolation strength"; SP 800-82r3 E.1.4: the data plane stays at the switch, so B's why holds). | Round 2's T7 fixed: the neutral ask makes A a real knowing trap. **FAIL T5 (MUST), odd-one-out**: A "SDN is a stronger kind", B "SDN is a weaker kind", C "SDN is the same kind as" all place SDN on the strength scale, and the key alone opens "SDN is a way to ...". | PASS. T10: chapter "it is a way to manage segmentation centrally". | C: "SDN is a way to air-gap segments, only faster to change" (item and why unchanged: "An air gap has no connection at all; SDN programs shared, connected switches."). Two options then open "SDN is a way to". |
| i3-1-db898bcf.2 | PASS (chapter "The options combine well"; D's why matches the chapter table "Depends on the policy it pushes"). | PASS both tiers. Round 2's fix applied: two options open "A mix", so the key no longer alone rejects the premise; decoy reasons are real reasons (a rule slip, existing switches, SDN). T1: the chapter's "picking the strongest option everywhere wastes money" is a generic line applied to a new scene (a CIO's one-option rule): passes by the ruling. T8: D touches .1's point as a decoy only (allowed). | PASS. T10: chapter "picking the strongest option everywhere wastes money ... picking the cheapest everywhere leaves critical systems one misconfiguration away". | none |
| i3-1-c06713e4.0 | PASS | PASS on MUST. D is now a real neighbor (segmentation, `i2-5-a7bcfccc`, 2.5, so C16 allows it) and breaks the "Separate ..." opening the key shared with A and C. A (microservices) stays a sibling definition in its own words, allowed by "NOT a fail"; a knowing reader weighs B, C and D. | PASS. T10: card "completely separate hardware with no shared switches or cables". | none |
| i3-1-ef2db9e6.0 | PASS. A's why now says from what it is apart ("from the other internal networks") and why it is not air-gapped (round 2 WEAK cleared). | PASS on MUST. C is now segmentation (a real neighbor); A is the knowing trap; all "One ..." openings. B (cloud) is a sibling definition in its own words, allowed. T2 inside 3.1: c06713e4.2 decides isolated-but-not-air-gapped by a link; here that idea is only A's trap and the decision is the definition. | PASS. T10: card "no physical or wireless connection to any other network". | none |
| i3-1-ef2db9e6.3 | **FAIL (p1)**: D's why "A one-way link only lets data out" states as a property of the device what is only its common use. SP 800-82r3: a data diode lets data "flow from one network to another" in "only one direction", and outward is "a common use case"; the direction is a design choice. | PASS. Round 2's odd-one-out fixed (all four open "It ..."); D now a different wrong idea from B (a one-way link, not an office server). T8: .3 and .4 both lean on manual transfer, 2 questions, within the SHOULD limit. | Key PASS (card "updates and data transfer are slow and manual"). T10: card quote. | D why: "Any link, even a one-way one, means the network is no longer air-gapped; an air-gapped network takes fixes only by hand." |
| i3-1-80f0f7b9.1 | PASS (chapter "A VLAN by itself ... does not filter traffic between VLANs"). | PASS on MUST. C fixed (encryption, `i1-4-bc32a6d5`). **T4 (SHOULD)**: D "Sign-in checks on the ports the two VLANs use" is a plain paraphrase of the 802.1X card (`i3-2-a5b1dba0`, 3.2) with `item: null`; C16 keeps that card out of 3.1, so the rule is to pick a taught decoy. | PASS. T10: chapter "Route between groups only through a firewall or ACL that allows named flows and denies everything else (deny by default)". | D: "Monitoring of traffic between the two VLANs" (item `i2-5-62e91e64`; why: "Monitoring would show the door controller reaching the server; it would not stop it."). t2 decoy note: "a learner who confuses detecting a flow with blocking it picks this". |
| i3-1-80f0f7b9.2 | PASS, **WEAK** (no primary source on VLAN hopping read; the stem claims only that the frames arrive, which holds for double tagging). | PASS. Round 2's T7 fixed: D (one address range) is not ruled out by the stem and breaks the key's "share" opening with it. Key "can cross" is a capability, not a hedge; the decoys are wrong on substance. | PASS on the chapter. T10: chapter "a switch misconfiguration or a VLAN hopping attack can defeat it". | none (WEAK note only) |
| i3-1-d26e9140.4 | PASS. Round 2's p1 fail fixed: A's why now allows a table-miss packet to reach the controller (OpenFlow 1.3.0); C's "The switches forward all the time" holds (fail secure mode only drops packets bound for the controller). | **FAIL T7 (MUST)**: the ask "Which reply corrects the manager?" removes A ("The controller forwards every packet, so upgrade its links"), which agrees with the manager and corrects nothing; any reader is left with three. The same fault round 2 failed on db898bcf.1. | PASS (RFC 7426 forwarding plane; SP 800-82r3 E.1.4 "keeping the data plane at the switch"). T10: chapter "packets still flow through physical or virtual switches". | Ask: "What should the network team tell the manager?" |
| i3-1-d111e6ae.2 | PASS (chapter "an IoT camera is embedded ... Embedded describes the build; IoT describes network-connected everyday devices; RTOS describes deterministic timing"; NISTIR 8259: an IoT device has a network interface and may be "embedded within another device"). C's why is accurate to the stem: no deadline is named. | PASS on MUST. T8: tests category overlap, a different confusion from .0's definition (round 2's T8 cleared). T1: the chapter's overlap line is a common confusion applied to a new scene; passes by the ruling. Option C judged above: no odd-one-out, not a second fit. **T7 (SHOULD)**: the three decoys give a scene fact as their reason (Wi-Fi, fixed program, controls the heat); the key alone gives a general one ("each names a different trait"). | PASS. T10: chapter quote at left. | Key: "It is embedded and IoT, since it runs one fixed program and joins Wi-Fi" (why unchanged). Its words appear in A and B too, so no stem word sits in the key alone. |

## Short reasons (short31.json)
| card | verdict | fix |
|---|---|---|
| i3-1-c06713e4 | **True.** Round 2's wording fix applied; c06713e4.0 to .3, ef2db9e6.0, ef2db9e6.1 and db898bcf.2 exist and ask what is named. | none |
| i3-1-d26e9140 | **True.** d26e9140.0 to .4 exist and ask what is named; db898bcf.1 keys SDN against separate hardware; batch A's i3-1-59565207.1 keys "A central console that sets and audits rules everywhere" for 60 hotels with their own rules. Re-check if batch A changes 59565207.1. | none |
| i3-1-d111e6ae | **True.** Own .0, .1, .2 (now one device both embedded and IoT), .4; i2-2-0ea4ef17.2 keys "Disable the unused service", i2-3-ad6a05c1.3 "Strip the appliance to what is needed", i2-3-e7fa81f3.3 "Monitor its traffic for unusual connections", i2-3-8784cc77.0 the firmware vulnerability definition, i3-1-e1913e3f.2 "Each vendor's published support lifecycle". | none |

## Rubric gaps (not counted)
- **Asks that presume a correction.** "Which reply corrects X?" over options that include agreeing with X lets the ask
  alone remove an option. Round 2 and this round judged it T7 MUST ("an ask only the key can answer" is the nearest
  line, but here the ask removes one decoy, not all three). Oversight could add a named line: when a stem shows a
  person's claim, the ask is neutral ("What should ... tell ...").
- **Primary sources that are withdrawn.** NISTIR 8259 was withdrawn on 2026-04-20 and superseded by IR 8259r1, but
  the writer brief still names it. The definition used here (transducer plus network interface) was not checked in
  r1; the brief may want the new number.
