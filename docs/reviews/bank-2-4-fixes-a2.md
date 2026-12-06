# Bank 2.4: fixes for review A2 (60 rows: 59 p3 FAIL plus the p4 fail fc7c77b6.8)

Date: 2026-12-06. File `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`; only the review's FAIL ids were touched (a script guard compared every other question line with the file as read: 456 byte-identical). Changed questions are rev 2 (each raised by exactly one); drops are gone and the rest keep their slots. `bank/short.json`: new reasons for i2-4-cb64fc0e (9), 182a478a (8), 2bbd7772 (9), fc7c77b6 (9), b842e26b (8), the review's texts (the leading "card: N." count dropped to match the file's format; the 182a478a list names the two questions kept for C22). Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` reports no problems. The 22 C10 warnings on these ids all point at wrong options that repeat a stem word on purpose (the attacker-controlled building system, the room alarm during planned work, the scrubbing service, wireless intrusion detection beside 802.11w, staff passwords, the database server under load and similar); none is a key tell. No em dashes. Not committed, stamps untouched.
Related: [review A2](bank-2-4-review-a2.md), [fixes A1](bank-2-4-fixes-a1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Summary: 7 dropped (cb64fc0e.9, 182a478a.6, 182a478a.9, 2bbd7772.7, fc7c77b6.1, b842e26b.5, b842e26b.9); 53 rewritten. Two review drops were NOT made (182a478a.1, .3): with all four 182a478a drops the card fails C22 (needs 2 level 1 definitions and 2 level 1 scenarios) and its other level 1 questions are not FAIL ids, so both were rewritten as new questions on decisions the card did not ask. They are not the review's text and need a blind solve and a review before ship.

| id | result | what changed | departure (why) |
|---|---|---|---|
| i2-4-cb64fc0e.2 | rewritten | Sprinklers over the tape vault scene; key why, detail, explain follow the new scene; source card definition. |  |
| i2-4-cb64fc0e.3 | rewritten | Takeover scene, ask "Which warning source", the review options; detail and explain to the new stem. | Option D "Traffic graphs on the internet link" has item null, not 0690524d: a level 1 question may not name a card from a later lesson (C16). |
| i2-4-cb64fc0e.5 | rewritten | Hospital building log events, the review options; detail and explain to the new stem. | Ask reads "Which event is a sign of an environmental attack?" (review: "points to"): "points" sat in the ask and in the key's "Set points" alone (C10). |
| i2-4-cb64fc0e.6 | rewritten | Humidity log, ask which defense blocks the 03:58 step, the review options; detail line 1. | Key reads "MFA for remote logins" (review: "... to the building system"): "building" from the stem sat in the key alone (C10). |
| i2-4-cb64fc0e.7 | rewritten | Options as the review gave (key now C, "An accident outside security's scope" added). |  |
| i2-4-cb64fc0e.8 | rewritten | Now pick 1: grid feed or cooling unit goal, the review options; detail and explain. | Key reads "Spare generators and standby chillers" (review: "... standby cooling units"): "cooling" and "unit" from the stem sat in the key alone (C10, C25). |
| i2-4-cb64fc0e.9 | dropped | short.json reason as the review gave (card at 9). |  |
| i2-4-182a478a.1 | rewritten, not dropped | See departure. | NOT DROPPED (review: drop). Dropping .1 and .3 left the card with 1 level 1 definition and 1 level 1 scenario, which fails C22 (2 and 2 needed), and the card's other level 1 questions are not FAIL ids. Rewritten as a new level 1 definition on a decision the card did not ask: what the network attack group targets (the card definition). Needs a blind solve and review. |
| i2-4-182a478a.2 | rewritten | Office DNS answers abroad with authoritative records unchanged; the review options; detail. |  |
| i2-4-182a478a.3 | rewritten, not dropped | See departure. | NOT DROPPED (review: drop), for C22 as in .1: kept as a level 1 scenario with a new scene and the decision "which records to check" (the card's key points), not the sign-to-group sorting of .2. Needs a blind solve and review. |
| i2-4-182a478a.4 | rewritten | Artifact kept; ask "direct DDoS rather than reflection", key Line 1; detail line 1. |  |
| i2-4-182a478a.6 | dropped | short.json reason (review text, decision list extended by the two kept questions; card at 8). |  |
| i2-4-182a478a.9 | dropped | Reason under .6. |  |
| i2-4-0690524d.3 | rewritten | Decoys B (larger connection table) and C (new IP address) as the review gave. |  |
| i2-4-0690524d.4 | rewritten | Announced launch, sale-day rate stem; the review options; detail. |  |
| i2-4-0690524d.5 | rewritten | Counters show drops; the review options A and C; detail. | Key reads "The link fills before traffic gets to the firewall" (review: "The flood fills the internet link before the firewall drops it", 62 characters, over the C1 limit; the shorter "The flood fills the link before the firewall drops it" echoed the stem, C25). Option C reads "The attacker has switched to forged source addresses" so the key is not the longest option (C11 on the card). |
| i2-4-0690524d.7 | rewritten | Decoys B (spraying) and D (one MAC for several IPs) as the review gave. |  |
| i2-4-0690524d.8 | rewritten | EDR new admin account alert added; ask and options as the review gave; detail. | Option B reads "It is likely noise caused by the flood" (review: "It is noise caused by the flood") so the key is not the only hedged option (brief rule 7). Option D adds "normal" so the key is not the longest option (C11: the card had 6 longest keys). |
| i2-4-0690524d.9 | rewritten | Session table artifact, DoS family ask, the review options; detail, explain and source to the DoS section. | Option C reads "Application or service exhaustion", the course's full family name (review: "Application exhaustion"), so the key is not the longest option (C11 on the card). |
| i2-4-91be0d0b.2 | rewritten | Ask "Which of the following fits?". |  |
| i2-4-91be0d0b.3 | rewritten | Decoys A (DNS records) and D (admin login) as the review gave. |  |
| i2-4-91be0d0b.6 | rewritten | Byte sizes replaced by "(multi-packet)", line 3 as the review gave, option D "Reflected DDoS with no amplification"; key why, detail, explain. | The new option replaces D (DNS cache poisoning), the off-family decoy; the review did not say which decoy to replace. |
| i2-4-91be0d0b.7 | rewritten | Decoys ICMP, scrubbing, lockout as the review gave. |  |
| i2-4-91be0d0b.8 | rewritten | Decoy D "Their replies come from forged addresses". |  |
| i2-4-2bbd7772.2 | rewritten | Decoys A (bots) and B (larger replies) as the review gave; DNS record decoy kept; malware decoy removed. |  |
| i2-4-2bbd7772.3 | rewritten | Key text "Ingress filtering (BCP 38) at customer links". |  |
| i2-4-2bbd7772.4 | rewritten | Options as the review gave (runner A, botnet amplification decoy). |  |
| i2-4-2bbd7772.6 | rewritten | Byte size removed ("DNS ANY answers, large"); FIRST response ask; options; detail line 4; explain. | Option C reads "Sign the studio's DNS records" (review: "Turn on DNSSEC for the studio's domain"): DNSSEC is not a known acronym for the build (C14). |
| i2-4-2bbd7772.7 | dropped | short.json reason as the review gave (card at 9). |  |
| i2-4-2bbd7772.8 | rewritten | Decoy B botnet as the review gave. |  |
| i2-4-845c48e2.2 | rewritten | Decoy D DNS tunneling. |  |
| i2-4-845c48e2.7 | rewritten | Decoy C replaced. | Option C reads "The browser skips certificate checks on known sites" (review: "The browser trusts any site the name points to"): "certificate" from the stem sat in the key alone (C10); the review's why fits unchanged. |
| i2-4-845c48e2.8 | rewritten | Decoys B, D, E as the review gave. | Ask reads "Which TWO course indicators point to an attack on the domains themselves?" in place of "Which TWO indicators does the course list for DNS attacks?": the review's new decoys (a DNS answer flood, tunneling lookups) are themselves listed DNS attack signs, so under the old ask three or four options would be right; their whys already rest on "not a change to its domains". |
| i2-4-fc7c77b6.1 | dropped | short.json reason as the review gave (card at 9). |  |
| i2-4-fc7c77b6.4 | rewritten | Rogue access point detection, the review options. | Made a level 1 definition (no stem; the hotel engineer scene folded into the ask): dropping .1 left the card with one level 1 definition (C22). Decoys lengthened ("on the network", "for staff devices", "from guests") so the key is not the longest by far (C11). |
| i2-4-fc7c77b6.6 | rewritten | Pick 1, artifact kept, which defense keeps clients connected; options; detail line 2; explain. | Key reads "802.11w required on the Wi-Fi" (review: "Protected management frames (802.11w)"): "frames" from the artifact and "clients" from the ask sat in the key alone (C10, C25). The why names protected management frames. |
| i2-4-fc7c77b6.8 | rewritten | Key text and why with clients set to check the server certificate. | Decoys A and B lengthened ("for all staff", "from outsiders") so the review's longer key is not the longest by far (C11). |
| i2-4-f9828ba1.2 | rewritten | HTTP with no padlock on a conference network; the review options; detail and explain. | Ask reads "Which of the following fits?" (review: "Which attack fits?"): "attack" sat in the ask and in the key "On-path attack" alone (C10). |
| i2-4-f9828ba1.3 | rewritten | Decoy C client isolation. |  |
| i2-4-f9828ba1.7 | rewritten | Decoys B (no password) and D (update pop-up); slow page kept as C. | Option D reads "A pop-up asking to update the browser" (review: "asking her to"): the stem is about staff in general, no "her". |
| i2-4-f9828ba1.8 | rewritten | Decoy E hiding the Wi-Fi name. |  |
| i2-4-347bdabe.4 | rewritten | "NTLM credential" stem; options as the review gave (key A). |  |
| i2-4-347bdabe.5 | rewritten | Decoys B and C as the review gave. |  |
| i2-4-347bdabe.6 | rewritten | Artifact with the shared local admin password line; ask which line a replay defense fixes; options; detail and explain. | Stem changed to "reviews findings about the service account svc-admin and the workstation it was used from" (the review kept the old stem, "pulls security events for svc-admin", which no longer fits lines 3 and 4). |
| i2-4-347bdabe.7 | rewritten | Captured cleartext login scene; key credential replay, runner stuffing, edge as the review gave; detail and explain. |  |
| i2-4-347bdabe.8 | rewritten | Decoys B (vendor default) and D (reset answers). |  |
| i2-4-018cc75e.1 | rewritten | Options as the review gave (allow lists key). | Kept a level 1 definition (no stem; the review made it a scenario): as a scenario the card had one level 1 definition (C22). The ask carries the review's scene (only approved programs run); options as the review gave. |
| i2-4-018cc75e.2 | rewritten | Macro in an invoice attachment; the review options; detail and explain; source card keyPoints. |  |
| i2-4-018cc75e.3 | rewritten | Skimmer stem; the review options. | Option B reads "A web application firewall in front of the store", item null (review: "A WAF in front of the store", b842e26b): a level 1 question may not name a card from a later lesson (C16). A and D lengthened ("requests to", "encryption") so the key is not the longest by far (C11). |
| i2-4-018cc75e.6 | rewritten | Quarterly review stem, release-based artifact, key line 3, line whys; detail. |  |
| i2-4-018cc75e.9 | rewritten | Decoys B (sale spike), D (database error), E (crash after long field). |  |
| i2-4-b842e26b.3 | rewritten | Decoys scrubbing, MFA, segmentation. |  |
| i2-4-b842e26b.5 | dropped | short.json reason as the review gave (card at 8). |  |
| i2-4-b842e26b.6 | rewritten | "Crafted file name" stem; the review options; detail. | Key reads "It reaches files not meant to be served; injection runs code": the review's "It reaches files the app did not mean to serve; injection gets code run" is over 60 characters (C1). |
| i2-4-b842e26b.8 | rewritten | Parking app resend scene; decoys B and D; detail. |  |
| i2-4-b842e26b.9 | dropped | Reason under .5. |  |
| i2-4-65592187.2 | rewritten | Main fix ask; the review options; explain. |  |
| i2-4-65592187.7 | rewritten | Options as the review gave (key A). |  |
| i2-4-3a55667f.5 | rewritten | EDR remote thread scene, DLL injection key; options; detail, explain and source to the injection section. | Stem says "loaded an unsigned library from a temp folder" (review: "loaded an unsigned DLL"): "DLL" sat in the stem and in the key "DLL injection" alone (C25). |
| i2-4-3a55667f.7 | rewritten | Ask "Which label fits what the IDS saw?"; options as the review gave; explain. | Decoys C and D lengthened ("into the historian", "against the plant") so the key is not the longest by far (C11). |

## Still weak (re-read as a careful candidate)
- 182a478a.1 and .3 (new, not the review's text): no blind solve yet. In .1 the ask names DDoS, DNS and on-path, so a reader who knows no security may land on "Network traffic and the services it reaches" from those names alone.
- 182a478a.2: two of the three decoys are physical-group labels (physical, environmental) and the stem says DNS; a non-knower can still reason to "A network attack".
- 347bdabe.6: line 1 shows svc-admin, an admin account, logging on from a workstation, and "never use domain admin accounts on workstations" is also a listed replay defense. A careful candidate could argue line 1 shows a weakness too; line 3 wins only because line 1's why calls it "the replay, not the gap". Consider making line 1 a plain user account or saying the account is not a domain admin.
- f9828ba1.2: the domain hijacking decoy's why ("a hijacker can get a valid certificate and keep HTTPS") is a "can": a hijacker could also serve plain HTTP. On-path wins on the conference-network setting, which is the usual reading, but nothing in the stem says other networks see the site normally.
- 2bbd7772.6: remotely triggered blackholing drops all traffic to the target address, so "helps the studio" is true for the link and the rest of the network, not for that server. The course lists it, so the key holds.
- 0690524d.8: key "It may be ..." stays hedged; B now reads "likely" and C "can wait", so it is no longer the lone hedge, but the key is still the only option that asks for action.
- 0690524d.9: an "edge router" showing a session table is closer to a stateful firewall; harmless but a pedant may notice.
- 91be0d0b.6: "(multi-packet)" signals a large reply only to someone who knows monlist; the decoy "Reflected DDoS with no amplification" rests on that knowledge (fair at level 2, course: NTP about 557 times).
- 845c48e2.8: options B and C say "the firm" while the stem names a magazine.
- 018cc75e.1: option C uses the acronym WAF at level 1, which this card does not teach (the build accepts it as a known acronym).
- b842e26b.6: decoy D "It works only on Windows servers" is an absolute a non-knower can discard.
- p4 still open for every touched question (no primary source was read in this run): 4624/4625 event and logon type 3 wording (347bdabe.6), NTP monlist and DNS ANY reply behavior (91be0d0b.6, 2bbd7772.6), memcached exposure (91be0d0b.3), humidity and condensation as an environmental attack effect (cb64fc0e.6).
- The rewrites have had no blind solve.
