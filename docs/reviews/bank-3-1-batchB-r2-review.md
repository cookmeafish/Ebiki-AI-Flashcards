# Bank 3.1 batch B, round 2 review: the 15 changed questions and the short reasons

Reviewer: fresh; did not write these questions and did not do round 1. Scope: the 15 ids changed after round 1 in
`b31/wB/src/bank/3-1.json` (scratch copy, file and build log both 2026-12-17 05:21), their t2 notes in
`b31/wB/src/bank/t2/3-1.json`, and `b31/wB/short31.json`. Each was read against every other question on its card
(T8), the rest of batch B, batch A's draft (`b31/wA/src/bank/3-1.json`, obvious repeats only) and
`dev/careers/briefs/decisions-for-3-1.md` (T2). Judged by `bank-review-brief.md` (FIRST CHECK, passes 1 and 3),
`bank-clarity-rubric.md` (T1 to T10, both tiers), `bank-writer-brief-3-1.md` (ownership, CONTESTED rules) and the
round 1 log [bank-3-1-batchB-review.md](bank-3-1-batchB-review.md). Teaching text: the cards in
`public/careers/security-plus-sy0-701.json` and chapter `knowledge/d3.md` section 3.1. The writer's preview build shows
no C16 or other error on these ids (one C10 warning on c06713e4.2, a deliberate lure). Nothing was edited but this file.

Related: [round 1 log](bank-3-1-batchB-review.md), [3.4 batch 3 round 4 review](bank-3-4-batch3-r4-review.md).

## Summary
- **MUST fails (pass 3): 6 of 15**: db898bcf.1 (T7), db898bcf.2 (T5 + T7), ef2db9e6.3 (T5), 80f0f7b9.2 (T7),
  d26e9140.5 (T2), d111e6ae.2 (T8 + T7). Each has an exact fix below.
- **Pass 1 / pass 4 FAIL: 1**: d26e9140.4 (option A's why says user traffic never goes through the controller; the
  OpenFlow 1.3.0 table-miss rule sends unmatched packets to it). **WEAK: 3**: ef2db9e6.0 (option A's why calls a
  network with an internet link "physically isolated" without saying from what), c06713e4.2 (CNSSI 4009 and
  SP 800-82r3 use "air gap" for an interface, which supports decoy D; passes only by the writer brief's explicit
  ruling), 80f0f7b9.2 (no primary source on VLAN hopping read).
- **SHOULD: 5**: db898bcf.0 (T4), c06713e4.0 (T7), ef2db9e6.0 (T7), 80f0f7b9.1 (T7), ef2db9e6.3 (T7 and T8, beside its
  MUST).
- **T10: 15 PASS.** Every key and deciding fact is in the card or chapter text quoted in the rows.
- **No fix needed (4):** c06713e4.2 (WEAK note only), ef2db9e6.2, d1864274.3, d111e6ae.4. **Pass on MUST with a
  SHOULD fix (4):** db898bcf.0, c06713e4.0, ef2db9e6.0 (also its WEAK why), 80f0f7b9.1.
- **Short reasons:** 8 true, 3 must change (d26e9140 after the .5 drop, d111e6ae after the .2 replacement, c06713e4
  wording on what ef2db9e6.0 asks).

## The three judgments asked for
- **d111e6ae.2 and the "staff collect by hand" fact.** The writer's own account settles it: the fact is there to rule
  out the IoT decoy, and it does so for any reader, because the decoy's own name says "Internet" and the stem says the
  data leaves by hand. That is T7 MUST (a decoy the stem rules out). ICS goes the same way ("sells tickets" against
  "Industrial"), so a reader with no security knowledge is left with RTOS against Embedded. Worse, the question
  restates d111e6ae.0 as a scene: the key is embedded's own traits (one fixed program, factory firmware) and the three
  decoys are the same siblings as .0's (IoT, ICS, RTOS). The rubric names this exact case a T8 fail ("a definition
  restaged as a scene that only restates the term's traits, with the same sibling decoys"). Replace it (row below) with
  a scene whose decoys test a different confusion: the categories overlapping.
- **The hybrid cloud (and cloud, microservices) decoys in c06713e4.0 and ef2db9e6.0.** They are real 3.1 cards taught
  earlier, so the questions pass on MUST as sibling definitions, but a knowing reader would not weigh "workloads split
  between on-site and cloud" as a meaning of physical isolation or of an air gap. In ef2db9e6.0 the real choice is
  between A and the key. A real neighbor is allowed at level 1: **Segmentation (mitigation technique)**,
  `i2-5-a7bcfccc`, is an earlier objective (2.5), so C16 does not block it (round 1's suggestion, the 3.3 data
  segmentation card, comes later). SHOULD fix in the rows.
- **d26e9140.5 against batch A's i3-1-12406f1e.2 and i3-1-59565207.1.** 59565207.1's deciding fact is "many units each
  set their own rules, so the rules differ; one central console sets them everywhere". d26e9140.5's is "many switches
  each edited by hand, so the rules differ; one central controller applies them everywhere". Only the domain and the
  label change: same deciding property, T2 MUST inside 3.1 (59565207.3 also keys "more places where policy must be
  kept consistent"). 12406f1e.2 is related (a hand edit drifting from one source of truth) but decides by
  "redeployment undoes a hand fix", so it alone would not fail. On top, d26e9140.5's three decoys are separation
  designs, not ways of managing configuration, and each why says "still edited by hand": only the key answers the
  ask (T7, counted under the T2 fail). Drop it; the card goes to 5.

## Sources read this session
- **NIST SP 800-82 Rev. 3** (the extracted text in the writer's scratch folder, `b31/wB/srcs/82.txt`, title page
  checked; read by me this session): 5.2 "An alternative to firewalls is a unidirectional gateway or data diode that
  permits authorized communication in only one direction"; special considerations "OT and their real-time operating
  systems (RTOSs) are often resource-constrained systems that do not include typical contemporary IT security
  capabilities"; SC-7 supplemental text "Devices that do not have a business need to communicate should not be
  connected (i.e., air gapped)" (air gap used between devices, not only for a whole network).
- **NIST CSRC glossary, "air gap"** (fetched): CNSSI 4009-2022 from RFC 4949, "An interface between two systems at
  which (a) they are not connected physically and (b) any logical connection is not automated (i.e., data is
  transferred through the interface only manually, under human control)."
- **RFC 7426** (fetched): Forwarding Plane "responsible for forwarding traffic"; Control Plane "responsible for
  controlling one or more network devices"; Management Plane "responsible for monitoring, configuring, and maintaining
  one or more network devices".
- **OpenFlow Switch Specification 1.3.0** (ONF PDF, fetched and extracted): "If no match is found in a flow table, the
  outcome depends on configuration of the table-miss flow entry: for example, the packet may be forwarded to the
  controller over the OpenFlow channel, dropped, or may continue to the next flow table"; "sending them to the
  controller over the control channel via packet-in messages".
- **Not read:** any primary source on VLAN hopping (80f0f7b9.2 stays WEAK on the chapter alone; the changed stem no
  longer claims a working session, which was round 1's concern).

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-1-db898bcf.0 | PASS | PASS on MUST (key is the plain meaning of "infrastructure"). **T4 (SHOULD)**: B "How traffic is encrypted as it crosses the network" paraphrases the card "Transport/communication encryption" but has `item: null`. The A and D ids from round 1 are now set. | PASS. T10: card "How the network that connects systems is built and separated". | B item: `i1-4-bc32a6d5` (1.4, earlier, so C16 allows it). |
| i3-1-db898bcf.1 | PASS (chapter "SDN is not a fourth level of isolation strength"). | **FAIL T7 (MUST)**: the ask is "Which correction", but A ("SDN is a stronger kind ...") agrees with the architect's claim and C ("the same kind as an air gap") claims even more: neither is a correction, so the ask alone removes them and the choice is B against the key. The round 1 T5 fault is fixed (key now "SDN is a way to run segments, not a stronger kind", no stem word). | PASS. T10: chapter "it is a way to manage segmentation centrally". | Ask: "What should a reviewer tell the architect?" (all four options then answer it; A becomes the knowing trap it was meant to be). |
| i3-1-db898bcf.2 | PASS (chapter "The options combine well"). | **FAIL T5 (MUST), odd-one-out by kind, and T7 (MUST)**: the syntax now matches ("X, since Y"), but every decoy accepts the CIO's "one way for every network" and names one method, while the key alone rejects the premise ("A mix"); and the decoys' reasons are sweeping ("the strongest is safest", "cost matters most", "replaces the other two") beside a measured key. A test-wise reader picks the mix. | PASS. T10: chapter "picking the strongest option everywhere wastes money ... picking the cheapest everywhere leaves critical systems one misconfiguration away from exposure". | Replace D with "A mix, since SDN then makes every zone equally strong" (item `i3-1-d26e9140`; why: "SDN's strength depends on the policy it pushes; it does not raise shared switches to the strength of separate hardware, and zones of different risk need different strength."). B: "Physical isolation, since one rule mistake could expose any zone" (why unchanged). C: "Logical segmentation, since the existing switches can carry every zone" (why unchanged). Key unchanged. |
| i3-1-c06713e4.0 | PASS | PASS on MUST (sibling definitions, all taught earlier, each in its own words; key is the plain meaning). **T7 (SHOULD)**: A (microservices) and D (hybrid cloud) are not confusions a knowing reader weighs for "physical isolation". | PASS. T10: card "completely separate hardware with no shared switches or cables". | Replace D with "Separate zones on shared switches, with traffic filtered between them" (item `i2-5-a7bcfccc`; why: "Zones on shared switches with filtered traffic between them are segmentation; the hardware is shared, not separate."). |
| i3-1-c06713e4.2 | PASS by the writer brief's CONTESTED ruling ("a connection to another isolated network" is a link an air gap does not allow) and the course card ("no physical or wireless connection to any other network"). **WEAK**: CNSSI 4009 defines an air gap as an interface between two systems, and SP 800-82r3 uses "air gapped" for devices that are simply not connected; under that reading the safety and burner networks together are air-gapped from the office, which supports D ("both linked networks are isolated"). See Rubric gaps. | PASS. The round 1 T3 fault is fixed: the stem now says the burner network "also runs on its own switches and cables", so D and A's why rest on stem facts. "Nothing on the office side connects to them" is needed for the key (isolated), not only to exclude a decoy: not T6. C10 ("office" only in C) is a deliberate lure. | PASS. T10: card "no physical or wireless connection to any other network"; chapter "An air gap is the extreme form". | none for MUST. If oversight rules the CNSSI reading must be honored, drop D and add "It is not isolated, since the cable is shared hardware" style decoys instead; otherwise keep. |
| i3-1-ef2db9e6.0 | **WEAK**: A's why "Its own hardware makes it physically isolated" leaves out from what; a network with an internet link is not isolated from the internet (card: "so traffic cannot cross between them"). | PASS on MUST. **T7 (SHOULD)**: B (cloud) and C (hybrid cloud) are not weighed by a knowing reader; the real choice is A against the key. | PASS. T10: card "no physical or wireless connection to any other network". | A why: "Its own switches keep it apart from the other internal networks, but the internet link means it is not air-gapped." Replace C with "One split into zones whose traffic is filtered between them" (item `i2-5-a7bcfccc`; why: "Zones with filtered traffic between them are segmentation; the zones stay connected."). |
| i3-1-ef2db9e6.2 | PASS (SP 800-82r3 5.2: data diode "permits authorized communication in only one direction"; a stateful firewall's outbound rule lets replies back). The round 1 fail is fixed: the stem no longer calls the network air-gapped, and the explain says it is no longer air-gapped with the link. | PASS. A (outbound-only firewall) touches the direction fact too, so the stem fact is not the key's alone; "diode" is the plain meaning of the device (not a tell). | PASS. T10: chapter "consider one-way transfer devices (data diodes) where data must only flow out". | none |
| i3-1-ef2db9e6.3 | PASS (card "updates and data transfer are slow and manual"). | **FAIL T5 (MUST), odd-one-out**: the three decoys open "It ..." and the key alone opens "New fixes must ...". **T7 (SHOULD)**: B (pull from an office server) and D (push from a central tool) are one wrong idea twice. **T8 (SHOULD)**: with .4 this is still the second question turning on "data crosses only by hand". | PASS. T10: card "updates and data transfer are slow and manual". | Key: "It needs new fixes carried in and installed by hand". Replace D with "It can be patched remotely over a one-way link" (why: "A one-way link only lets data out; fixes still come in by hand, and with any link it is no longer air-gapped."). |
| i3-1-80f0f7b9.1 | PASS (chapter "A VLAN by itself ... does not filter traffic between VLANs"). | PASS on MUST. The round 1 T1 SHOULD is fixed (door controllers and a claims team, not guests and finance). **T7 (SHOULD)**: C "Larger address ranges for the two VLANs" is an outcome no reader links to separation. | PASS. T10: chapter "the filtering happens where the VLANs are routed". | C: "Encryption of traffic between the two VLANs" (why: "Encryption hides the content, but the door controller still reaches the server; nothing filters the flow."). |
| i3-1-80f0f7b9.2 | PASS, **WEAK** (no primary source on VLAN hopping read; the new wording "the frames arrive at a server" fixes round 1's one-way concern). | **FAIL T7 (MUST)**: D "Its zones carry data only by hand on media" is contradicted by the stem, which shows frames crossing between VLANs over the network; any reader removes it. | PASS. T10: chapter "a switch misconfiguration or a VLAN hopping attack can defeat it". | Replace D with "Its zones share one address range across the airline" (item null; why: "Address ranges decide routing; crafted tags cross at the switch whatever the addresses are."). |
| i3-1-d26e9140.4 | **FAIL (p1)**: A's why "user traffic flows through the switches, not through it" states as always true what fails in reactive designs: OpenFlow 1.3.0, on a table miss "the packet may be forwarded to the controller over the OpenFlow channel". C's why "the controller only sends them their tables" has the same "only". | PASS | Key PASS (RFC 7426 forwarding plane on the devices). T10: chapter "packets still flow through physical or virtual switches". | A why: "The controller decides and programs; the switches forward the user traffic, though a switch may pass it a packet that matches no rule." C why: "The switches forward all the time; the controller sends them their tables." |
| i3-1-d26e9140.5 | PASS (chapter "Policy is written once at the controller and applied everywhere"). | **FAIL T2 (MUST)** inside 3.1: same deciding fact as batch A's i3-1-59565207.1 (many units set their own rules, so they differ; one central point sets them everywhere); see also i3-1-59565207.3. **T7** under it: the decoys are separation designs, not ways of managing rules, so only the key answers the ask. | PASS. T10: chapter "so devices do not drift". | **Drop.** The card goes to 5; short reason fix below. |
| i3-1-d1864274.3 | PASS (SP 800-82r3 "often resource-constrained ... do not include typical contemporary IT security capabilities"; the key now says "often"). | PASS. Key "often", decoy A "usually": the hedge rule is met; same "They ..." opening throughout. | PASS. T10: chapter "Many general security features are missing or minimal, because anything that adds unpredictable delay ... can break timing". | none |
| i3-1-d111e6ae.2 | PASS | **FAIL T8 (MUST)**: restates d111e6ae.0 as a scene, key = embedded's own traits, decoys = .0's same siblings (IoT, ICS, RTOS). **T7 (MUST)**: the writer's "staff collect by hand" fact rules out IoT for any reader, and "sells tickets" rules out "Industrial". | PASS. T10: chapter table "Dedicated computer inside a device, fixed firmware". | **Replace** (level 2 scenario, tests the overlap confusion instead). Stem: "A product manager at a home appliance maker describes a new smart thermostat: a small board inside runs one fixed program, and the unit joins the home Wi-Fi so owners can set the temperature from a phone. A colleague says the board cannot be an embedded system, because the thermostat is an IoT device." Ask: "What should the product manager tell the colleague?" Options: "It is IoT and not embedded, since it joins the home Wi-Fi" (item `i3-1-dc07a854`; why: "The Wi-Fi link makes it IoT, but the board inside is still a dedicated built-in computer, so it is embedded too."); "It is embedded and not IoT, since it runs one fixed program" (item `i3-1-d111e6ae`; why: "The fixed program on a built-in board makes it embedded, but the network link to the owner's phone also makes it IoT."); "It is real-time and not embedded, since it controls the heat" (item `i3-1-d1864274`; why: "Nothing names a guaranteed deadline, which defines an RTOS, and an RTOS usually runs inside an embedded device rather than replacing it."); key "It is embedded and IoT, since each names a different trait" (item `i3-1-d111e6ae`; why: "Embedded names the dedicated computer inside a device and IoT the network-connected everyday object, so one thermostat can be both."). Explain: "The categories describe different properties, so they overlap: embedded names the build, IoT the network connection and RTOS deterministic timing. Many IoT devices are embedded systems." t2: "closest: i3-1-d1864274.4 (the timing line marks an RTOS); differs: this asks whether two categories can apply to one device, which no question asks." T10: chapter "an IoT camera is embedded ... Embedded describes the build ...; IoT describes network-connected everyday devices". |
| i3-1-d111e6ae.4 | PASS (chapter "Long service lives, so devices keep running long after the vendor stops shipping fixes"). | PASS. Key now the long life alone, so the overlap with dc07a854.4's key is gone; key "often", B "usually" (hedge rule met). T2 vs the 2.3 EOL and legacy hardware rows: those define the terms; this asks a typical trait of embedded devices. | PASS. T10: chapter quote at left. | none |

## Short reasons (short31.json)
| card | verdict | fix |
|---|---|---|
| i3-1-db898bcf | **True.** Every named id is on a card under it; its own .0 to .2 ask what is named (true after the .1 and .2 fixes too). | none |
| i3-1-c06713e4 | **Needs a wording change.** ef2db9e6.0 is the air gap definition; "isolation that keeps an outside link is not an air gap" is only its decoy, not its decision. The rest is true. | Replace "i3-1-ef2db9e6.0 (isolation that keeps an outside link is not an air gap)" with "i3-1-ef2db9e6.0 (the air gap definition, with an isolated network that keeps an internet link as its trap)". |
| i3-1-ef2db9e6 | **True.** c06713e4.2 asks the cabled isolated network; its own .0 to .4 ask what is named. | none |
| i3-1-80f0f7b9 | **True.** | none |
| i3-1-d26e9140 | **Must change** after the .5 drop. | "Five decisions: what SDN is (i3-1-d26e9140.0), the management plane (i3-1-d26e9140.1), SDN versus SD-WAN (i3-1-d26e9140.2), protecting the controller (i3-1-d26e9140.3) and traffic still flowing through the switches (i3-1-d26e9140.4); SDN against separate hardware is asked by i3-1-db898bcf.1, and one central point keeping the rules of many devices the same by i3-1-59565207.1, so a further question would repeat one of these." (Check that 59565207.1 survives batch A's revision before the build.) |
| i3-1-dc07a854 | **True.** i2-2-d05d1d80.8 keys changing camera default logins; i2-4-51bdc35c.3 keys default-credential devices as recruits; e1913e3f.2 keys the vendor's support lifecycle. | none |
| i3-1-e8980629 | **True.** i2-2-52b7c44c.9 segments a PC whose vendor will not certify a newer OS and adds compensating controls; ef2db9e6.2 keys the one-way transfer. | none |
| i3-1-d1864274 | **True.** i2-2-52b7c44c.9 (segment) and i2-3-e7fa81f3.3 (monitor traffic for a device without an agent). | none |
| i3-1-d111e6ae | **Must change** with the .2 replacement. Named outside ids are real and ask what is named. | Replace "i3-1-d111e6ae.2 (telling embedded from IoT, RTOS and ICS by its defining trait)" with "i3-1-d111e6ae.2 (one device can be both embedded and IoT)". |
| i3-1-e1913e3f | **True.** i2-3-0a880ba1.0 keys "A flaw the vendor has not yet fixed"; 199c531a.0 to .4 exist. | none |
| i3-1-199c531a | **True.** i2-2-52b7c44c.4 ("Isolation limits access; the flaws remain"), i1-1-e28fd41b.9 (what a compensating control is) and e1913e3f.4 (move to a supported release) ask what is named. | none |

## Rubric gaps (not counted)
- **A course definition narrower than a primary source's.** c06713e4.2 rests on the course's "no connection to any
  other network", while CNSSI 4009 defines an air gap at an interface and SP 800-82r3 says unconnected devices are
  "air gapped". The writer brief rules for the course; the rubric's T9 ("classification reputable sources split on")
  would fail it. Oversight should say which wins for 3.1.
- **Category questions whose decoy names carry their meaning.** "Internet of Things" and "Industrial control system"
  can be ruled out by plain words once the stem describes a non-networked, non-industrial device. The rubric treats a
  key that is a term's plain meaning as fair but says nothing of decoys excluded by their own plain meaning. Judged
  here as T7 MUST only because the writer stated the stem fact was there to rule the decoy out.
- **Cross-batch T2 depends on a draft in revision.** d26e9140.5's fail and the new d26e9140 short reason rest on batch
  A's 59565207.1; if batch A drops or changes it, re-check.
