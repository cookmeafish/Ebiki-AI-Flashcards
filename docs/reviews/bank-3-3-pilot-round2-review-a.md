# Bank 3.3 pilot, round 2, review A: blind solve (pass 2) and clarity and tells (pass 3)

Date: 14 December 2026. The reviewer did not write these questions. Blind picks were saved to
/tmp/claude-1000/s/787807346055/scratchpad/p33/r2-p2-solve.json before any keyed file was opened.

## Totals
- Questions: 51.
- Pass 2: 0 FAIL. The blind pick matched the key on all 51, all marked sure, no "two could fit".
- Pass 3: 22 FAIL, 29 PASS. Pass 3 fail rate: 43.1% (22 of 51).
- Pass both: 29.
- Fail types: retelling of a chapter scenario, example or common confusion 3 (c9e2e81c.4, 413e22f2.4, 413e22f2.5);
  decision or scene reused from the 1.4 bank 4 (c9e2e81c.2, e4630a19.6, a017f61f.0, a017f61f.6); decision reused inside
  the card 1 (4e539371.4); NEGATION 1 (e4630a19.9); key restates or mirrors the stem, or only the key fits the ask 6
  (c9e2e81c.2, 5cffdf3b.3, 441adeab.4, 00111565.3, 00111565.8, 00111565.9); off topic decoys 1 (a3ea2955.1); key alone
  differs in form 1 (a3ea2955.9); rewrite not read whole (stale ask, explain or role) 3 (ce081e9d.3, 009bbb13.2,
  4e539371.6); a wrong option that is not a course term, or a term without its card id 4 (ce081e9d.0, 413e22f2.0,
  4e539371.3, 00111565.3). Some questions have more than one.
- Proposed drops: c9e2e81c.2, 413e22f2.4, e4630a19.6, a017f61f.0, a017f61f.6, 4e539371.4. Card counts after drops:
  c9e2e81c 6, 413e22f2 6, e4630a19 9, a017f61f 4, 4e539371 5 (short lines below).
- Every rewritten question goes back through every pass; 413e22f2.5 stays MOST and needs two blind solvers.

## Chapter worked scenarios compared (3.3 section of d3.md)
Point of sale malware reading card numbers in memory although disks and links are encrypted; hospital analysis in a
public cloud hidden from the provider (TEE); German retailer recovery region outside the EU (sovereignty); Toronto and
Singapore sign ins (impossible travel); records that must stay in the country (sovereignty); stolen laptop with
contracts (full disk encryption); site that must never read passwords (salted hashing); call center last four digits
(masking); online shop charging returning customers (tokenization); vendor slowing study of its licensing logic (code
obfuscation); marketing and card databases on one server (segmentation); intern reading the salary spreadsheet
(permissions); payroll ACL worked example; support staff reading passwords back (hashing); payment page with TLS and
tokenization. Also the listed uses and confusions: block countries with no staff, extra checks from unusual places,
a device that unlocks data only inside a hospital campus, a rented server inside an allowed country, encryption does
not remove sovereignty duties, permissions do nothing for stolen storage, segmentation does not stop insiders.

## Pass both
i3-3-ce081e9d.1, i3-3-ce081e9d.7, i3-3-009bbb13.4, i3-3-009bbb13.6, i3-3-c9e2e81c.6, i3-3-08b20131.3,
i3-3-08b20131.4, i3-3-08b20131.6, i3-3-413e22f2.1, i3-3-413e22f2.2, i3-3-413e22f2.3, i3-3-413e22f2.6,
i3-3-e4630a19.2, i3-3-e4630a19.3, i3-3-e4630a19.4, i3-3-e4630a19.7, i3-3-e4630a19.8, i3-3-a017f61f.2,
i3-3-a017f61f.7, i3-3-5cffdf3b.2, i3-3-4e539371.7, i3-3-441adeab.3, i3-3-441adeab.7, i3-3-a3ea2955.2,
i3-3-a3ea2955.3, i3-3-a3ea2955.4, i3-3-a3ea2955.5, i3-3-00111565.4, i3-3-00111565.6

## One row per question
id | p2 | p3 | problem | exact fix

i3-3-ce081e9d.0 | pass | FAIL | Format: the option "Rules on which country's laws govern the data" describes data sovereignty, which has a card, but its item is null (the round 1 fix set the other two and missed this one). | Set that option's item to i3-3-d95f8fa0 (already used at level 1 by 413e22f2.2). No text change.

i3-3-ce081e9d.1 | pass | PASS | None found. | None.

i3-3-ce081e9d.3 | pass | FAIL | Rewrite not read whole: the explain still says "so malware on the server can read it there", but the new scene has no malware (a host administrator's snapshot). Scene itself is not a retelling: the mechanism changed. | Explain: "Encryption at rest protects the stored copy. A running program works on decrypted data in memory, which is data in use, so anyone who can copy that memory, such as a host administrator taking a snapshot, can read it there."

i3-3-ce081e9d.7 | pass | PASS | None found; "usually" in the key is the chapter's own safe form and two decoys also hedge with "often". | None.

i3-3-009bbb13.2 | pass | FAIL | Rewrite not read whole: the ask still says "the contracts on the sticks", but the new stem has personal cloud storage folders and no USB sticks. | Ask: "Which protection fits the contracts in the cloud folders?"

i3-3-009bbb13.4 | pass | PASS | None found ("stored" in the key is the plain meaning of at rest). | None.

i3-3-009bbb13.6 | pass | PASS | None found. | None.

i3-3-c9e2e81c.2 | pass | FAIL | Scene and decision reused from i1-4-bc32a6d5.3 (two sites joined over the internet, every packet encrypted) and the TLS versus IPSec link choice of i1-4-bc32a6d5.9; the card's own short line says these choices are left to 1.4 and 3.2. Also a tell: "every application's traffic" rules out "the scheduling program" and "the engineer's own logins" by plain reading, so a non knower lands on the tunnel "joining the two sites". | Drop. Card c9e2e81c goes to 6; its short line already gives the reason.

i3-3-c9e2e81c.4 | pass | FAIL | Retelling of the chapter's Data states scenario: malware on the endpoint captures data as it is worked on although the links are encrypted; only the place (PC, passport details) changed. | New question. Stem: "A network analyst at a ticketing company finds a packet capture tool on a server in the data center. Its capture holds customers' card details in readable form, though customers reach the site only over HTTPS." Ask: "Which design gap explains the readable capture?" Options: KEY "TLS ended before the traffic's last network hop" (item i3-3-c9e2e81c; why: "HTTPS often ends at a load balancer or proxy; traffic past that point crosses the internal network in readable form unless it is encrypted again, and internal links still carry data in transit."); "The web server's disks were not encrypted" (item i3-3-009bbb13; why: "Disk encryption covers stored data; a packet capture records traffic crossing the network."); "The details were read from the server's memory" (item i3-3-08b20131; why: "A packet capture records network traffic, not the contents of a program's memory."); "The site's certificate had expired" (item null; why: "An expired certificate brings browser warnings but leaves the encrypted part of the session encrypted; the readable traffic was inside the data center."). Explain: "Transport encryption protects data only between the points where the session starts and ends. When TLS ends at a load balancer or proxy, the hop behind it is data in transit too and needs its own encryption."

i3-3-c9e2e81c.6 | pass | PASS | None found. | None.

i3-3-08b20131.3 | pass | PASS | Borderline: the chapter's cloud TEE scenario (provider must not see data while processed, full disk encryption as the near miss) is close, but the two mutually distrusting banks are a different situation, not only new names. | None.

i3-3-08b20131.4 | pass | PASS | Two weak decoys (hashed output, administrator read rights), but "approved country" stays plausible, so it narrows to two only (calibration line: leave). | None.

i3-3-08b20131.6 | pass | PASS | None found. | None.

i3-3-413e22f2.0 | pass | FAIL | Format: "Finding where a device or user physically is" (geolocation) and "Laws that apply where data is stored or collected" (sovereignty) both have cards but item null. | Set items: geolocation option i3-3-20391df6, sovereignty option i3-3-d95f8fa0 (both used at level 1 by 413e22f2.2). No text change.

i3-3-413e22f2.1 | pass | PASS | One absurd decoy (publishes locations) and one absolute (GPS on every device), but "apply to stored files, not to sign-ins" stays plausible: narrows to two only. | None.

i3-3-413e22f2.2 | pass | PASS | None found; extra checks by location is a listed use, asked in a new scene. | None.

i3-3-413e22f2.3 | pass | PASS | None found ("Geofencing" is the plain meaning of the term tested). | None.

i3-3-413e22f2.4 | pass | FAIL | Retelling of the chapter's common confusion "blocking a country does not stop an attacker who rents a server inside an allowed country", with names changed. Also the stem rules out every decoy: the block is shown working, hosting provider addresses are not the offices, and the addresses are stated to be inside the country. | Drop. Card 413e22f2 goes to 6; use the revised short line below.

i3-3-413e22f2.5 | pass | FAIL | Retelling of the chapter's geofencing example (a mobile device opens data only inside a set area, the hospital campus), with the area renamed "Depot North". | New artifact on the storage side. Stem: "A cloud engineer at a gas utility reviews this storage policy for the meter readings." Artifact lines: "policy 7  store=meter-readings", "  copies allowed in: us-central, us-east", "  copy to any other region: refused, alert sent"; mark [1, 2]. Ask: "Which method does policy 7 MOST directly put in place?" Options: KEY "Geographic restrictions" (why: "Limiting the regions where copies may be stored is a geographic restriction, and the policy enforces it."); runner, partly: "Data sovereignty" (item i3-3-d95f8fa0; why: "The policy may serve a sovereignty duty, but sovereignty is the legal principle; the policy is the technical control that enforces a location rule."); "Geolocation of the device" (item i3-3-20391df6; why: "Geolocation finds where a device or user is; this policy names storage regions."); "Permission restrictions" (item i3-3-00111565; why: "Permissions decide which accounts may open data; this policy decides which regions may hold copies."). Edge: "The listing is a technical rule on where copies may be stored; sovereignty is the law such a rule may serve, and the clue shows the rule, not the law." Explain: "Data sovereignty states a legal requirement, geolocation supplies location facts, and geographic restrictions enforce a rule based on location, including limiting storage to allowed regions." Grep bank/1-*.json and 2-*.json for a region storage rule before use; two blind solvers (MOST).

i3-3-413e22f2.6 | pass | PASS | None found. | None.

i3-3-e4630a19.2 | pass | PASS | None found; who holds the key is the skill tested. | None.

i3-3-e4630a19.3 | pass | PASS | None found; the chapter confusion is applied in a new scene, and the decoys are legal sounding claims a non knower cannot rule out. | None.

i3-3-e4630a19.4 | pass | PASS | None found. | None.

i3-3-e4630a19.6 | pass | FAIL | Decision reused from the 1.4 bank: the only copy of a key is lost and a kept copy (escrow) would have saved the data (i1-4-6f2d42bd.4, i1-4-08dbfa2e.6). The other key handling decisions (key beside the data, rotation) are also in 1.4 (bcc5302a.3, .7, .9). | Drop. Card e4630a19 goes to 9; add the short line below.

i3-3-e4630a19.7 | pass | PASS | None found. | None.

i3-3-e4630a19.8 | pass | PASS | None found; the stem's "chemists must still read the formulas" is a requirement a knowing reader maps. | None.

i3-3-e4630a19.9 | pass | FAIL | NEGATION tell: "and the studio runs no lookup service the bureau could query" exists only to rule out the Tokenization option. | Stem: "A production manager at a design studio sends finished 3D model files to a print bureau over the internet. The bureau must open whole files after delivery." Replace option Tokenization with "Segmentation" (item i3-3-a3ea2955; why: "Segmentation decides where data is kept; it does nothing for files crossing the internet to another company."). Explain: "Encryption is reversible by anyone holding the key. Segmentation only decides where data is kept, hashing has no way back, and masking only limits what viewers see."

i3-3-a017f61f.0 | pass | FAIL | Decision reused from the 1.4 bank: i1-4-6f84eadd.0 asks the same property (a fixed length value that cannot be reversed is hashing), and i1-4-e6e8fe7f.9 the reverse side (encryption can be reversed with the key). The card's own short line says 1.4 asks hashing's own properties. | Drop. Card a017f61f goes to 4; use the revised short line below.

i3-3-a017f61f.2 | pass | PASS | None found; finding identical copies is a different decision from the 1.4 integrity checks. | None.

i3-3-a017f61f.6 | pass | FAIL | Decision reused from the 1.4 bank: fixed length output is the deciding property of i1-4-6f84eadd.0 and a decoy property in i1-4-78a01b95.3 and i1-4-e6e8fe7f.9. | Drop. Card a017f61f goes to 4.

i3-3-a017f61f.7 | pass | PASS | None found. | None.

i3-3-5cffdf3b.2 | pass | PASS | Weak only: "clerks only confirm the last four digits" narrows to the key and the token option, a requirement a knowing reader maps. | None.

i3-3-5cffdf3b.3 | pass | FAIL | Key restates the stem ("can run any query" and "works out exact salaries" become "Free form queries can reveal values the mask hides"), and the stem rules out two decoys ("masked for her role" against "must hold the unmask right"; nothing shown against "shows the first digits"). | Options: KEY "Masking hides results, not what queries can compare" (why: "Dynamic masking changes what is shown; a query that filters on the real values still tells her whether each guess was above or below."); keep "The column was masked statically, not dynamically" and its why; replace "Her role must hold the unmask right" with "Dynamic masking also rewrites the stored salaries" (item i3-3-5cffdf3b; why: "Dynamic masking leaves the stored values unchanged, which is why filters on them still work."); replace "The mask shows the first digits of each salary" with "The salary column was stored without encryption" (item i3-3-e4630a19; why: "Encryption at rest changes nothing here: the database decrypts the column to run her query, and the mask applies only to what is shown."). Explain unchanged.

i3-3-4e539371.3 | pass | FAIL | Wrong option "Storing each number in a second database" is not a course term (item null), and it echoes the stem's "elsewhere". | Replace it with "Encryption" (item i3-3-e4630a19; why: "Encryption keeps the protected card number inside the loyalty system with a key nearby; the stem puts the real number in a separate system.").

i3-3-4e539371.4 | pass | FAIL | Same decision as 4e539371.1 inside the card (which token kind lets a merchant recognize a returning card: multi use). | Drop. Card 4e539371 goes to 5; use the revised short line below.

i3-3-4e539371.6 | pass | FAIL | Rewrite not read whole: the ask names "the security lead", whom the stem never introduces (the stem has a developer), and two options are proposals while the ask asks for a concern. | Stem: "A developer at a pizza chain asks the security lead to let the marketing app call the de-tokenization service, so mailers can print each customer's full card number for checking." Ask: "Which response should the security lead give?" Options, all as instructions: "Give the marketing app its own token vault" (why unchanged); "Give the app the key that decrypts its tokens" (item null; why: "A vault token is not encrypted data; the lookup goes through the tokenization system, not a key."); KEY "Keep de-tokenizing to systems that need real numbers" (why unchanged); "Mask the numbers after the de-tokenization call" (item i3-3-5cffdf3b; why unchanged).

i3-3-4e539371.7 | pass | PASS | None found; unlinkable visits is the opposite requirement from .1, a different decision. | None.

i3-3-441adeab.3 | pass | PASS | None found; the runner is partly true and named in its why, edge present. | None.

i3-3-441adeab.4 | pass | FAIL | Tell: "protected only by" signals weakness, and the key is the only option about the key itself being exposed; the decoys are side effects (antivirus, signing, rotation) a non knower sets aside for "Which risk remains?". | Stem: "A product security lead at a software vendor learns that the license key embedded in its desktop app is protected by renaming functions and adding confusing logic around it." Ask: "Which statement about the key's protection is accurate?" Options: KEY "An analyst can recover the key with enough effort" (why unchanged); "Renaming functions encrypts the key inside the app" (why: "Renaming and confusing logic use no key or cipher; once found, the license key is readable."); "The key is safe unless the source code leaks" (why: "Analysts recover secrets from the shipped program itself with disassemblers and debuggers; no source code is needed."); "Code signing keeps analysts from reading the key" (why: "Signing proves who published the code and that it was not changed; it hides nothing from a reader."). Explain unchanged.

i3-3-441adeab.7 | pass | PASS | None found. | None.

i3-3-a3ea2955.1 | pass | FAIL | Off topic decoys (finding files, restore time, who needs passwords): not neighboring security terms, so the key is the only security outcome. | Options: keep the key; replace the decoys with "How likely an attacker is to get in" (item null; why: "Segmentation limits impact rather than likelihood: it decides what one breach reaches, not whether a breach happens."), "How much of a value each viewer sees" (item i3-3-5cffdf3b; why: "Limiting what a viewer sees of a value is masking."), "Whether stolen files can be read" (item i3-3-e4630a19; why: "Keeping stolen files unreadable is the job of encryption.").

i3-3-a3ea2955.2 | pass | PASS | None found. | None.

i3-3-a3ea2955.3 | pass | PASS | None found; "where the patient records live" is a description a knowing reader maps, not the term's own word. | None.

i3-3-a3ea2955.4 | pass | PASS | None found; the HR assistant is the named role. | None.

i3-3-a3ea2955.5 | pass | PASS | None found. | None.

i3-3-a3ea2955.9 | pass | FAIL | Form tell: the three decoys start "Its own keys ..." and the key alone is built differently ("A key taken from another segment cannot open it"). | Key text: "Its own keys stop a key stolen elsewhere from opening it". Why unchanged.

i3-3-00111565.3 | pass | FAIL | Tell: the ask "would have caught this" fits only the key; the decoys are preventive or unrelated controls, so a non knower lands on the one detection practice. Format: the decoys name segmentation, masking and encryption but their items are null. | Ask: "Which permission practice addresses this gap?" Options: KEY "Scheduled access reviews" (why unchanged); "Separation of duties" (item i3-3-00111565; why: "Separating duties splits who requests and who approves; it does not find rights left over from an old job."); "Logging access to the folder" (item i3-3-00111565; why: "Logging records each opening; a right that sits unused raises no entry, and the right itself stays."); "Starting every grant from deny" (item i3-3-00111565; why: "Default deny governs new grants; this right was proper when it was granted and was never taken back."). Explain unchanged.

i3-3-00111565.4 | pass | PASS | None found; the chapter confusion is applied in a new scene. | None.

i3-3-00111565.6 | pass | PASS | None found; "Line N" options follow the format of the other banks. | None.

i3-3-00111565.8 | pass | FAIL | Key mirrors the stem: "one clerk can both add ... and approve" becomes "Splitting adding and approving between two roles", sharing the stem's distinctive words; no decoy addresses the two steps. | Stem: "An internal auditor at a manufacturer finds that, in the finance system, one clerk can both add a new supplier and approve that supplier's first payment." Ask: "Which permission practice should the auditor recommend?" Options as named practices: KEY "Separation of duties" (why unchanged); "Monthly sampling of payments" (why from the current sample option); "Audit logging of supplier changes" (why from the current logging option); "A second sign in before approval" (why from the current sign in option).

i3-3-00111565.9 | pass | FAIL | Tell: the key alone shares the stem's distinctive word ("outside the usual pay run days" and "alerting on unusual use"), and it is the only option that notifies anyone. | Key text: "Access logging with alert rules" (why unchanged). Keep "Moving the files to their own segment". Replace "Masking salaries on payroll screens" with "File integrity monitoring on the files" (item null; why: "Integrity monitoring reports changes to file contents; opening a file to read it changes nothing."). Replace "Geographic restrictions on the file server" with "Scheduled access reviews" (item i3-3-00111565; why: "Reviews check who holds rights, which only the payroll group does; they do not report each opening.").

## Short card reasons
- i3-3-ce081e9d (8): sound. Keep.
- i3-3-009bbb13 (7): sound (the 1.4 at rest decisions are there). Keep.
- i3-3-c9e2e81c (7, becomes 6): the reason is sound, but question .2 broke it by asking the TLS versus IPSec link choice. After the drop, change the count only.
- i3-3-08b20131 (7): sound. Keep.
- i3-3-413e22f2 (7, becomes 6): partly unsupported. No question in this bank asks "the storage side of a location rule through data sovereignty" (no sovereignty card has questions here); the 413e22f2.5 rewrite now asks the storage side. New line: "i3-3-413e22f2: Impossible travel and location sign in decisions are asked in the 2.4 bank (i2-4-fb7f69a2), and the rented server bypass is the chapter's own common confusion, so six questions remain."
- i3-3-a017f61f (6, becomes 4): the reason is sound, but .0 and .6 asked exactly the 1.4 properties it names. New line: "i3-3-a017f61f: The 1.4 bank asks hashing's own properties, one way and fixed length, and its integrity versus privacy limit (6f84eadd, 78ec4275, 34d63450, 78a01b95), and verify but never recover is the chapter's own scenario, asked once by .1, so four questions remain."
- i3-3-5cffdf3b (8): sound. Keep.
- i3-3-4e539371 (6, becomes 5): sound; add that the token kind choice is asked once by .1 and its opposite by .7. New line: "i3-3-4e539371: Vault target, PCI scope, tap to pay and compliance are asked in the 1.4 bank (27320b93), charging without storing card numbers is the chapter's own scenario, and the token kind choice is asked by .1 and .7, so five questions remain."
- i3-3-441adeab (6): sound. Keep.
- New, i3-3-e4630a19 (9): "i3-3-e4630a19: Key escrow, keys stored beside the data and rotation are asked in the 1.4 key management bank (6f2d42bd, 08dbfa2e, bcc5302a), so nine encryption decisions remain."
