# Bank 2.4 review r9 (42 questions)

Scope: the 42 ids in r9rev.ids, rewritten by [review r8a](bank-2-4-review-r8a.md) and [review r8b](bank-2-4-review-r8b.md)
and not reviewed since. Each was compared with every **Scenario:**, mini-example, worked example and common confusion of
dev/careers/out/next/knowledge/d2b.md section 2.4, with the other questions of its card, and (by its distinctive scene
words) with bank/1-1.json to 2-4.json. Blind solve notes weighed: [bank-2-4-r10-blind-solve.json](bank-2-4-r10-blind-solve.json)
(42 of 42 right and confident).

## Totals
- Reviewed 42. Pass p1, p3 and p4 as they stand: 37. FAIL: 5 (p1 1, p3 4, p4 0). Rewritten: 5. Dropped: 0.
- C22 and C16 kept: every fixed question keeps its kind and level; new wrong options name only cards already named on
  that question or `null`.
- Proof: fixes (`/tmp/claude-1000/s/787807346055/scratchpad/r9w/fixes.mjs`; drop reasons file `short-r9.json` there is
  empty) applied with `.scratch/bank-2-4/apply-fixes.mjs` to a copy of the source
  (`/tmp/claude-1000/s/787807346055/scratchpad/r9src`); `build-bank.mjs --preview --allow-short --src <copy> --package
  dev/careers/out/next/security-plus-sy0-701.json`: "2375 questions ... no problems" (the only C10 warning on a fixed id
  falls on a wrong option). The preview was then rebuilt from the repo source: "2375 questions ... no problems". The 42
  ids hash the same at start and end: the repo bank was not edited.
- Primary sources read this session (p4): Marlinspike, "New Tricks for Defeating SSL in Practice", Black Hat DC 2009
  slides (blackhat.com PDF, text extracted): sslstrip watches HTTP traffic, switches `https://` links and `Location:`
  redirects to `http://`, and "when we see an HTTP request for a URL that we've stripped, proxy that out as HTTPS to the
  server"; "The server never knows the difference." This settles 3bd9a87b.5. Toronto to Madrid nonstop: travel sites
  give about 7h25m to 8h30m (secondary, scenario plausibility only; 95 minutes into the flight is impossible on any of
  them). The birthday numbers were recomputed (2^32: 50% near 77,000 tries; 5,000 of 10^6 codes: a shared code with
  probability above 0.9999). Everything else rests on the course text.

## Retelling judgments
Kept as the card's own evidence, not a retelling of a worked example: cf13f8ad.2 (backup report, laptop, wallpaper; the
chapter's is a file server change log and a note file), bfab7689.2 (desk audit, no victims; the chapter's is a hotel PC
with stolen webmail), 2bbd7772.2 (the abuse complaints from the reflectors are a different clue; no resolver count or
volume), e1e9db1e.2 (a customer's call about a bank app; many guesses on one account is the listed evidence itself),
f6d365d2.2 (the regular round-the-clock interval decides it, no missed updates), 018cc75e.5 (a mining script, not a
checkout skimmer), e8724fb2.2 (the decisive clue is the bag held to the badges, not a valid read during a flight),
dde8a1a9.2 (no scene; asks the distinguishing detail). Failed: cb64fc0e.3, not as a retelling but because card
question .6 already uses the same scene (humidity set point to 90% through a building login, then condensation).

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-0e97f8b5.4 | PASS | PASS | n/a | none; worm by shared password, logic bomb by date | none |
| i2-4-cf13f8ad.2 | PASS | PASS | n/a | WEAK: key is the plain meaning once the payment demand is read (calibration: not a tell) | none |
| i2-4-96a9b23a.2 | PASS | PASS | n/a | WEAK: key phrased as an explanation; decoys need knowledge; .4 names RAT, this one infers control from signs | none |
| i2-4-96a9b23a.5 | PASS | PASS | n/a | none; lines 1 and 4 are the chapter's listed Trojan indicators | none |
| i2-4-2b3c7b1d.2 | PASS | FAIL | n/a | setting reused from i2-2-d05d1d80.2 (temperature sensors at a cold storage company) | stem: "A maintenance lead at a plant nursery sees network traffic spike as, one after another within an hour, 40 greenhouse climate sensors start running the same unknown program. Each sensor was reached through the same flaw in its remote management service." |
| i2-4-dae45351.6 | PASS | PASS | n/a | none | none |
| i2-4-2110785a.9 | PASS | PASS | n/a | WEAK: a TV app flaw also appears in i2-3-9e632540.2, but there a TV maker and a library (supply chain); different actor and decision | none |
| i2-4-bfab7689.2 | PASS | PASS | n/a | WEAK: the inline device is the card's defining evidence; scene differs from the chapter's | none |
| i2-4-65272121.2 | PASS | PASS | n/a | none | none |
| i2-4-1cc7ed5a.6 | PASS | PASS | n/a | none | none |
| i2-4-cd6298dd.2 | PASS | PASS | n/a | WEAK (blind note): the code-guessing decoy is a real non-force alternative for opening a kiosk, so it stays | none |
| i2-4-e8724fb2.2 | PASS | PASS | n/a | WEAK: physical brute force runner with "nothing forced" is the natural neighbor | none |
| i2-4-cb64fc0e.3 | PASS | FAIL | n/a | scene reused inside the card: i2-4-cb64fc0e.6 is the same humidity set point raised to 90% through a building login, then condensation; also the only environment-related option (blind note) | stem: "On a hot afternoon, the servers in a TV broadcaster's equipment room shut down one by one for overheating. A facilities security lead checks four findings from that day." Options: "Cooling unit filters changed under an approved ticket" (null; Approved, ticketed maintenance is planned work, not an attack on the room's conditions.), "A door-forced alarm on a storeroom across the car park" (cd6298dd; A forced storeroom door points to physical brute force; it does not touch the equipment room's cooling.), KEY "Cooling unit's power cable cut behind the building" (cb64fc0e; Cutting the cooling unit's power so the servers overheat attacks the conditions they need to run: an environmental attack.), "A badge of a worker on leave used at the staff door" (e8724fb2; A badge used without its holder points to badge cloning; it does not touch the equipment room's cooling.). detail: "shut down one by one for overheating". explain: "An environmental attack works through the conditions servers need, such as cooling, humidity and power, and physical tampering such as cutting a power feed counts. Planned work, forced doors and borrowed badges point elsewhere." |
| i2-4-0690524d.2 | PASS | PASS | n/a | INHERENT: "DDoS" sits in two other option names; the card's decision is DoS vs DDoS vs amplified | none |
| i2-4-2bbd7772.2 | PASS | PASS | n/a | WEAK: shares the listed reflection evidence with the chapter scenario; the complaint clue is new | none |
| i2-4-845c48e2.2 | FAIL | PASS | n/a | explain: "every visitor is redirected" restates an absolute the 2.4 sweep corrected (users are redirected as cached answers expire) | explain: "Domain hijacking is taking over the domain registration. With control of the domain, the attacker can point its name servers anywhere, so visitors everywhere are redirected as cached answers expire, not only the users of one resolver." |
| i2-4-fc7c77b6.2 | PASS | PASS | n/a | none; the 2 by 2 options are balanced | none |
| i2-4-f9828ba1.5 | PASS | PASS | n/a | none; switch log differs from the chapter's arp table | none |
| i2-4-347bdabe.2 | PASS | PASS | n/a | none; session hijacking is not among the options | none |
| i2-4-018cc75e.5 | PASS | PASS | n/a | WEAK: a script on a site is the card's evidence; payload differs from the chapter's skimmer | none |
| i2-4-b842e26b.7 | PASS | PASS | n/a | none | none |
| i2-4-3a55667f.2 | PASS | PASS | n/a | none | none |
| i2-4-a3fe1e40.4 | PASS | PASS | n/a | WEAK (blind note): "her own valid vote" echoes the stem, but every option names her | none |
| i2-4-a3fe1e40.8 | PASS | PASS | n/a | none; course lists one-time tokens and short expiry; 24 hours is not short | none |
| i2-4-290bfb08.3 | PASS | PASS | n/a | none | none |
| i2-4-3bd9a87b.5 | PASS | PASS | PASS | mechanism matches the sslstrip slides (links rewritten, HTTPS kept to the server) | none |
| i2-4-f97f4f0b.2 | PASS | PASS | PASS | WEAK: physical brute force is a weak decoy, forced by C16 (no closer level 1 neighbor) | none |
| i2-4-f97f4f0b.3 | PASS | PASS | PASS | none | none |
| i2-4-f97f4f0b.6 | PASS | FAIL | PASS | key was the intersection of the most repeated parts ("Code B" in two options, "2 to the 48th" in three): a test-wise pick | options: "Code A needs about 2 to the 48th tries" (Any pair of 48-bit values collides after about 2 to the 24th tries; 2 to the 48th is for matching one given value.), KEY "Code B needs about 2 to the 48th tries" (unchanged why), "Code C needs about 2 to the 192nd tries" (2 to the 192nd is the count for matching one given value; any pair of 192-bit values collides after about 2 to the 96th tries.), "Code A needs about 2 to the 12th tries" (2 to the 12th takes the square root twice; a 48-bit output collides after about 2 to the 24th tries.) |
| i2-4-d1d7e5a4.8 | PASS | PASS | n/a | INHERENT: a mirrored label pair is the nature of a two-incident label question | none |
| i2-4-e1e9db1e.2 | PASS | PASS | n/a | WEAK: see retelling judgments | none |
| i2-4-ceb40b27.4 | PASS | FAIL | n/a | key was the longest option and the only two-part one, naming both stem clues | key text: "Malware on the server stealing data", why: "Both signs fit malware: blocked security updates protect it from removal, and unusual outbound volume to an unknown host is data leaving." Other options, runner and edge unchanged. |
| i2-4-bfcdba56.3 | PASS | PASS | n/a | WEAK: .6 names the same indicator from an artifact; in 2.4 a scene and an artifact for one indicator are different evidence | none |
| i2-4-f6d365d2.2 | PASS | PASS | n/a | WEAK: see retelling judgments | none |
| i2-4-fb7f69a2.2 | PASS | PASS | PASS | WEAK: concurrency is ruled out because no overlap is shown, not by a stated fact; the decisive clue is the flight time | none |
| i2-4-734702c2.2 | PASS | PASS | n/a | none | none |
| i2-4-734702c2.9 | PASS | PASS | n/a | WEAK (blind note): "baseline" in the key is the principle the card teaches; the agreeing decoy is not a correction | none |
| i2-4-29c672b8.2 | PASS | PASS | n/a | WEAK: the key is the plain meaning of the term | none |
| i2-4-00db4edb.3 | PASS | PASS | n/a | none; the chapter lists "alert on log clearing" | none |
| i2-4-00db4edb.4 | PASS | PASS | n/a | none; the rotation why already covers a truncated file (forwarding stopped) | none |
| i2-4-51bdc35c.2 | PASS | PASS | n/a | none | none |
| i2-4-dde8a1a9.2 | PASS | PASS | n/a | none; asks the distinguishing detail, no retold scene | none |

## Still weak (for the next blind solve)
- cb64fc0e.3 (new): the key is the only finding that causes heat; the filter change is the power-and-cooling decoy that
  keeps it from being the only environment option. A cloned badge or forced door could in theory be how someone reached
  the cable, but only the cable finding points to the environmental attack.
- f97f4f0b.6 (new): option A is now the intersection of repeated parts (a decoy, so it draws test-wise readers away).
- ceb40b27.4 (new): "antivirus" in the stem appears only in the runner (C10 warning; it is the partly true option).
- No blind solve was run on the 5 rewrites.
