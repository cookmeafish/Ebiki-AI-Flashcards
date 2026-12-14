# Bank 3.3, round 8: fresh review (blind solve, then clarity by the rubric)

Date: 2026-12-14. Reviewer: a fresh reviewer who had not seen these questions. Judged only by
`dev/careers/briefs/bank-clarity-rubric.md` (MUST and SHOULD tiers, rulings of 2026-12-14). No fact pass.
Related: [[bank-clarity-rubric]], [[decisions-1-4-for-3-3]].

## Totals
- **Blind solve** (before the source was opened): 65 of 65 match the keys. Misses: 0. Guesses: 0.
  Fairly sure rather than sure (5): i3-3-009bbb13.2, i3-3-c9e2e81c.1, i3-3-c9e2e81c.7, i3-3-e4630a19.7,
  i3-3-5cffdf3b.6. twoFit (3): i3-3-c9e2e81c.1 (carried removable media is sometimes called in transit),
  i3-3-c9e2e81c.7 (tapes in a van read as moving), i3-3-5cffdf3b.6 ("Card numbers are stored without masking" is
  literally shown). In all three the key was still clear to a knowing reader.
- **MUST fails: 18 of 65 (27.7%)**, well above the ~10% target.
- **SHOULD fails: 4 of 65** (i3-3-a3ea2955.2, i3-3-c9e2e81c.0, i3-3-4e539371.1, i3-3-00111565.7; the first two also
  fail MUST).
- **Fails per type**: T2 (MUST) 8; T7 (MUST) 4; T3 (MUST) 2; T5 (MUST) 2; T8 (MUST) 2; T1 (SHOULD) 1;
  T4 (SHOULD) 2; T7 (SHOULD) 1.
- Main cause: 8 T2 repeats of the 1.4 bank (four on the shared cards, which are meant to be short, so dropping is the
  fix), and 4 T7 fails from decoys the stem contradicts or hedged keys.

## T1 source list (section 3.3, data states to the method decision table)
Concrete situations the T1 check compared against:
- Data states: point-of-sale malware copying card numbers while processed, disks and links encrypted (in use).
  Table cells: stolen laptop, drive or backup tape; exposed storage bucket (at rest); sniffing, on-path interception
  (in transit); memory scraping malware, a malicious administrator (in use).
- TEE: a hospital analyzing records in a public cloud, provider admins must not see them (TEE); a phone wallet's
  device account number in a secure chip.
- Sovereignty: a German retailer's cheaper disaster recovery region outside the EU (sovereignty first).
- Geolocation and restrictions: block sign-ins from countries with no staff; extra checks from unusual places;
  impossible travel; a device unlocking data only inside a hospital campus (geofencing); data residency; an attacker
  renting a server in an allowed country (confusion); Toronto then Singapore (impossible travel).
- Comparison table cells: citizens' records stay in the country; a sign-in from another continent; blocking logins
  from countries with no staff. Scenario: a national law keeping records in the borders (sovereignty).
- Encryption: a laptop with contracts stolen from a car (full-disk encryption).
- Hashing: passwords nobody can read back (salted slow hashing); worked example of an invoice digest.
- Masking: agent sees XXXX-XXXX-XXXX-4321; static masking of a test database; call center confirming the last four
  digits (masking).
- Tokenization: an online shop charging returning customers without storing cards (tokenization).
- Obfuscation: a vendor slowing study of its app's licensing logic (code obfuscation).
- Segmentation: a marketing database and the card database on one server, a marketing flaw exposed both
  (segmentation).
- Permissions: an intern opening the salary spreadsheet on a share open to all (least privilege, payroll group);
  worked example ACL payroll-2026.xlsx.
- Method comparison: encrypted passwords read back by support (hashing). Decision table rows (generic). Scenario: a
  payment page (TLS plus tokenization).

## Verdicts
| id | blind | verdict | type (tier) | exact fix |
|---|---|---|---|---|
| i3-3-ce081e9d.0 | match | PASS |  |  |
| i3-3-ce081e9d.1 | match | FAIL | T2 (MUST) | Drop. Its key (full-disk encryption leaves data in transit and in use open) is the deciding fact of i1-4-75d0df84.1 and .3 and i1-4-415b3a42.3. Add to the i3-3-ce081e9d short reason: "full-disk encryption leaving transit and in-use data open is asked by the 1.4 bank (i1-4-75d0df84.1, .3; i1-4-415b3a42.3)". |
| i3-3-ce081e9d.2 | match | PASS |  |  |
| i3-3-ce081e9d.3 | match | PASS |  |  |
| i3-3-ce081e9d.4 | match | PASS |  |  |
| i3-3-ce081e9d.5 | match | FAIL | T2 (MUST) | Drop. Traffic read while crossing a network, so transport encryption, is the deciding fact of i1-4-bc32a6d5.2 and .7 and (as the cause) i2-2-14b90d03.3, also on a cafe network. Add both ids to the i3-3-ce081e9d short reason. |
| i3-3-ce081e9d.6 | match | PASS |  |  |
| i3-3-ce081e9d.7 | match | FAIL | T5 (MUST) | Stem: change "A CISO at a payroll processor" to "A CISO at a payroll services company" ("processor" is a near form of "processed", which only the key has). |
| i3-3-009bbb13.0 | match | PASS |  |  |
| i3-3-009bbb13.1 | match | PASS |  |  |
| i3-3-009bbb13.2 | match (fairly) | PASS |  |  |
| i3-3-009bbb13.3 | match | PASS |  |  |
| i3-3-009bbb13.6 | match | FAIL | T5 (MUST) | Odd-one-out: all three decoys open "In ...", the key alone "At rest". Replace option "In use, since an image holds a whole system" with "At rest only after the images are encrypted" (item i3-3-009bbb13; why: "Encryption protects stored data; it is not what makes data stored. An image file on a disk is at rest whether or not it is encrypted."). |
| i3-3-009bbb13.7 | match | FAIL | T2 (MUST) | Drop. i1-4-e6e8fe7f.3 asks the same deciding fact (card numbers stored on the server need encryption at rest although orders already cross TLS), even with an online florist. Add to the i3-3-009bbb13 short reason: "a stored copy needing its own protection when traffic is already encrypted is asked by i1-4-e6e8fe7f.3". |
| i3-3-c9e2e81c.0 | match | FAIL | T7 (MUST); also T4 (SHOULD) | Replace "Data in storage" (item null; not a course term, a paraphrase of data at rest, which is already an option) with "Data residency" (item i3-3-413e22f2; why: "Data residency is keeping data stored only in chosen countries or regions, a location rule, not a data state."). If C16 bars i3-3-413e22f2 at level 1, use another taught card's term with its id. |
| i3-3-c9e2e81c.1 | match (fairly) twoFit | PASS |  |  |
| i3-3-c9e2e81c.3 | match | PASS |  |  |
| i3-3-c9e2e81c.4 | match | FAIL | T2 (MUST) | Drop. i1-4-bc32a6d5.4 asks the same deciding fact (transport encryption protects only up to the point where the session or tunnel ends; past it the traffic is readable). The card's own short reason already says "which protocol protects which link" is asked by i1-4-bc32a6d5; add .4 to it. |
| i3-3-c9e2e81c.6 | match | PASS |  |  |
| i3-3-c9e2e81c.7 | match (fairly) twoFit | PASS |  |  |
| i3-3-08b20131.0 | match | PASS |  |  |
| i3-3-08b20131.1 | match | PASS |  |  |
| i3-3-08b20131.2 | match | PASS |  |  |
| i3-3-08b20131.3 | match | PASS |  |  |
| i3-3-08b20131.4 | match | PASS |  |  |
| i3-3-08b20131.6 | match | PASS |  |  |
| i3-3-413e22f2.0 | match | PASS |  |  |
| i3-3-413e22f2.1 | match | PASS |  |  |
| i3-3-413e22f2.3 | match | FAIL | T7 (MUST) | Decoy "Location rules cover sign-ins, not device features" is contradicted by the stem (the rule switches the camera), and the key is hedged ("can be spoofed") beside definite decoys. Key: "The phone reported a false location". Replace that decoy with "Impossible travel checks were not run on the phone" (item i2-4-fb7f69a2; why: "Impossible travel compares sign-in places over time; the camera rule acted on the one location the phone reported."). |
| i3-3-413e22f2.5 | match | PASS |  |  |
| i3-3-413e22f2.6 | match | PASS |  |  |
| i3-3-413e22f2.7 | match | FAIL | T7 (MUST) | Decoy "Country blocks guard stored files, not sign-ins" is contradicted by the stem (the site refuses sign-ins by country), and the key is hedged ("can rent") beside definite decoys. Key: "The attackers rented servers inside the permitted country". Replace that decoy with "Impossible travel detection was switched off" (item i2-4-fb7f69a2; why: "Impossible travel flags one account signing in from far-apart places; it does not decide whether a country block lets a request in."). |
| i3-3-e4630a19.3 | match | PASS |  |  |
| i3-3-e4630a19.7 | match (fairly) | FAIL | T2 (MUST) | Drop. Key "Reading archived statements back later" is the deciding fact of i1-4-e6e8fe7f.4 and .9 (encryption is reversible, so the original comes back), and key "Keeping sign ins private across the internet" is the TLS half of i1-4-e6e8fe7f.6. Shared card: the 1.4 questions count toward it. |
| i3-3-a017f61f.4 | match | FAIL | T2 (MUST) | Drop. Hashing to show a later change is the deciding fact of i1-4-6f84eadd.3 (the mapped card), and encryption keeping stored data private while key holders read it is asked by i1-4-e6e8fe7f.2 and .5. Shared card: the 1.4 questions count toward it. |
| i3-3-a017f61f.7 | match | PASS |  |  |
| i3-3-5cffdf3b.1 | match | PASS |  |  |
| i3-3-5cffdf3b.2 | match | PASS |  |  |
| i3-3-5cffdf3b.6 | match (fairly) twoFit | FAIL | T2 (MUST) | Drop. i1-4-95a8f79d.8 (the mapped card) asks the same deciding fact from the other side: under dynamic masking an account sees full values exactly when it holds the unmask right. Shared card: short is by design. |
| i3-3-4e539371.1 | match | FAIL | T4 (SHOULD) | Set "A masked card number" item to i3-3-5cffdf3b (it is the masking card, and .7 already carries that id at level 1). |
| i3-3-4e539371.3 | match | FAIL | T2 (MUST) | Drop. What rules out masking and encryption here is "the real number lives only in a separate secured system", the deciding fact of i1-4-27320b93.1, .4 and .6 (the mapped card); the 16-digit format only rules out hashing. Shared card: short is by design. |
| i3-3-4e539371.7 | match | PASS |  |  |
| i3-3-441adeab.1 | match | PASS |  |  |
| i3-3-441adeab.3 | match | PASS |  |  |
| i3-3-441adeab.5 | match | PASS |  |  |
| i3-3-441adeab.7 | match | PASS |  |  |
| i3-3-a3ea2955.0 | match | PASS |  |  |
| i3-3-a3ea2955.1 | match | PASS |  |  |
| i3-3-a3ea2955.2 | match | FAIL | T3 (MUST); also T1 (SHOULD) | T3: the Geographic restrictions why names "the website's images", which the scene does not have; change it to "Location rules decide where access comes from; they do not separate the designs from the public marketing images." T1: sensitive data sharing one store with marketing data, answer segmentation, is the chapter's own segmentation Scenario with names changed; replace the stem with "An architect at a toy maker has just labeled its data public, confidential and restricted, but all of it sits in one storage account under one set of access rules. She wants each label's data under controls that fit it." and reread the whys. |
| i3-3-a3ea2955.3 | match | PASS |  |  |
| i3-3-a3ea2955.4 | match | FAIL | T3 (MUST) | The Geographic restrictions why says "The assistant works on site", which the scene never says. Change it to "The assistant has legitimate access to the segment, so a rule on where access comes from would not stop the copy." |
| i3-3-a3ea2955.5 | match | FAIL | T7 (MUST) | Key is hedged ("one way") and every decoy is a definite claim ("are two names", "removes the need", "is limited to"). Key: "Network segments enforce the separation data segmentation decides". |
| i3-3-a3ea2955.6 | match | PASS |  |  |
| i3-3-a3ea2955.7 | match | PASS |  |  |
| i3-3-a3ea2955.8 | match | FAIL | T8 (MUST) | A select-two whose keys are siblings' deciding facts: "dedicated database" is .2's (own store per kind, against the same masking, geographic and hashing decoys) and "deny-by-default rules" is .7's. Replace the keys with "Classifying the data first to decide what to separate" (why: "Classification says which sets need their own store, the first step of segmenting.") and "Watching the new segment's boundary closely" (why: "Flows across the boundary are where a breach would spread, so they are monitored."), both item i3-3-a3ea2955. |
| i3-3-a3ea2955.9 | match | PASS |  |  |
| i3-3-00111565.0 | match | PASS |  |  |
| i3-3-00111565.1 | match | PASS |  |  |
| i3-3-00111565.2 | match | PASS |  |  |
| i3-3-00111565.4 | match | FAIL | T8 (MUST) | Same key and deciding fact as .1 in another format: .1 "They do not apply when the storage is read elsewhere", .4 "The rights bind only the OS that enforces them". Drop .4 (the fix question would be full-disk encryption for a drive sent to repair, which i1-4-75d0df84.9 asks) and add to the i3-3-00111565 short reason "permissions not binding outside the enforcing system is asked by .1". |
| i3-3-00111565.5 | match | PASS |  |  |
| i3-3-00111565.6 | match | PASS |  |  |
| i3-3-00111565.7 | match | FAIL | T7 (SHOULD) | "Keeping a copy of the share in every region" is off scene for a permission standard. Replace with "Copying the rights of the person each new lawyer replaces" (item null; why: "Copying a predecessor's rights carries over access the new person may not need; rights go to roles at the lowest level needed."). |
| i3-3-00111565.8 | match | PASS |  |  |
| i3-3-00111565.9 | match | PASS |  |  |

## Short reasons (i3-3 entries in short.json)
- **i3-3-ce081e9d: TRUE.** The three state cards exist and ask each state's own decisions. Once .1 and .5 are dropped
  (above), the reason must also name i1-4-75d0df84.1/.3, i1-4-415b3a42.3, i1-4-bc32a6d5.2/.7 and i2-2-14b90d03.3, and
  the count becomes six.
- **i3-3-009bbb13: TRUE.** i1-4-75d0df84 (.1 lost or stolen device, .9 stolen laptop) and i1-4-415b3a42 ask stolen
  devices, full-disk encryption and levels; i1-4-bcc5302a.3 asks keys kept apart from the data; the exposed bucket is
  a chapter table cell; six remain. With .7 dropped it must add i1-4-e6e8fe7f.3 and say five.
- **i3-3-c9e2e81c: TRUE as cited** (i1-4-bc32a6d5 asks which link a VPN protects in .4 and eavesdropping in .1;
  i2-2-14b90d03.3 is the open-network neighbour). But the card's own .4 asks exactly the "which link is protected"
  decision the reason says it leaves to 1.4. With .4 dropped: five remain.
- **i3-3-08b20131: TRUE.** i1-4-75cb4b03 asks phone enclave details; the point-of-sale memory scenario is the
  chapter's own; six remain.
- **i3-3-413e22f2: PARTLY TRUE.** i2-4-fb7f69a2 asks impossible travel, and six remain. But two of the "examples that
  would be retold" are used anyway: .7 is a country sign-in block and .3 a geofence inside a building. Both keep
  the situation with a different decision, which the T1 ruling allows, so the questions pass T1; the reason's
  wording overstates and should say the examples are used only with other decisions.
- **i3-3-00111565: TRUE.** i2-1-5d300acf.9 asks rights piling up after job moves (recertification); nine remain. With
  .4 dropped: eight, adding "the limit outside the enforcing system is asked by .1".

## Writer flags
- **i3-3-e4630a19.7 vs i1-4-e6e8fe7f.6: repeats (T2 fail).** Its "private across the internet" key is the TLS half
  of .6, and its "read archived statements back later" key is the deciding fact of i1-4-e6e8fe7f.4 (read the real
  numbers again) and .9 (reversed with the right key). Both keys are already asked.
- **i3-3-413e22f2.1 vs i2-4-fb7f69a2.1 / .6: does not repeat.** 2.4 asks a benign VPN or carrier routing that makes a
  real user look far away, a false positive in a detection. 3.3 asks an attacker's VPN or proxy that makes them look
  local, a way past an allow or block rule. Same mechanism, opposite direction and a different decision.

## Rubric gaps
- **Definition and scene of the same weakness.** i3-3-413e22f2.1 (IP location faked by a VPN or proxy) and .3 (a
  phone app faking the device's location) share the deciding fact "the location a rule acts on can be faked", from
  different sources. T8 lists "identify" and "spot the sign" as different decisions but also fails the same fact in
  another format. I failed i3-3-00111565.1/.4, whose keys say the identical thing, and left 413e22f2.1/.3 as PASS;
  oversight should rule.
- **Repeats across cards inside one objective.** T2 tells writers to grep "the rest of the objective", but its fail
  is defined against another objective's bank, and T8 covers one card. Not judged: i3-3-ce081e9d.3 (memory snapshot
  of a running VM shows plain text) beside i3-3-08b20131.2 (provider admin copying memory, so data in use).
- **"Why it matters" examples are outside the T1 list.** i3-3-a3ea2955.3 (isolating regulated data shrinks the audit)
  restates the segmentation section's card-audit example for health records, and i3-3-ce081e9d.3 echoes "a database
  encrypted on disk is still readable in memory". Passed, since the ruling names only Scenario paragraphs, worked
  examples and examples inside listed uses or table cells.
- **A common confusion whose own text is a concrete example.** i3-3-413e22f2.7 uses the confusion "an attacker who
  rents a server inside an allowed country" on a country sign-in block (a listed use). Passed as "a confusion applied
  to a new scene", but the confusion is itself the situation.
- **A why that points at "the stem".** i3-3-4e539371.3's Encryption why says "the stem keeps the real number only in
  a separate system". T3 covers an ask or stem pointing at course material, not a why pointing at the question.
- **"Two options fit" has no type.** The MUST tier names it, but no T number does; the twoFit notes above were not
  failed for it.
- **A decoy that means the same as another decoy** ("Data in storage" beside "Data at rest" in i3-3-c9e2e81c.0) is not
  named in T7; I failed it as an invented non-term.

## Fact notes
None plainly wrong. (One small overstatement: the i3-3-ce081e9d.3 why says a VM snapshot copies memory and disks,
"never traffic on the network"; memory can hold network buffers, but the why's point is right.)
