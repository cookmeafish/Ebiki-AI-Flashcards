# Bank 3.3 pilot review A: blind solve (pass 2) and clarity and tells (pass 3)

Date: 14 December 2026. Reviewer did not write the questions. Blind picks: /tmp/claude-1000/s/787807346055/scratchpad/p33/p2-solve.json (written before any keyed file was read).

## Totals
- Questions: 95.
- Pass 2: 94 pass, 1 FAIL (blind pick matched the key on all 95; one was a guess between two).
- Pass 3: 48 PASS, 47 FAIL.
- Pass both: 48.
- Fail types: retelling of a chapter Scenario or worked example 11; scene or decision reused from the 1.4 bank 6; decision reused within 3.3 1 (441adeab.3); NEGATION tell 9; other tells (key restates stem, absurd decoys, shared word) 12; third plain definition on a card 4; no role 9 (some overlap with other problems); one CONTESTED with the chapter (413e22f2.7); one second defensible answer (e4630a19.8); one MOST without runner and edge; one format (null item ids).
- Proposed drops: a017f61f.3, a017f61f.5, 4e539371.2, 4e539371.5, 441adeab.2, 441adeab.6. Card counts after fixes: ce081e9d 8, 009bbb13 7, c9e2e81c 7, 08b20131 7, 413e22f2 8, e4630a19 10, a017f61f 4, 5cffdf3b 8, 4e539371 5, 441adeab 5, a3ea2955 10, 00111565 10.
- Rewritten questions go back through every pass (accuracy, two blind solvers for MOST, this pass).

## Pass both
i3-3-ce081e9d.1, i3-3-ce081e9d.2, i3-3-ce081e9d.4, i3-3-ce081e9d.5, i3-3-ce081e9d.6, i3-3-009bbb13.0, i3-3-009bbb13.1, i3-3-009bbb13.3, i3-3-009bbb13.5, i3-3-c9e2e81c.0, i3-3-c9e2e81c.1, i3-3-c9e2e81c.3, i3-3-c9e2e81c.5, i3-3-08b20131.0, i3-3-08b20131.1, i3-3-08b20131.2, i3-3-08b20131.5, i3-3-413e22f2.0, i3-3-413e22f2.1, i3-3-413e22f2.5, i3-3-e4630a19.0, i3-3-e4630a19.1, i3-3-e4630a19.5, i3-3-a017f61f.0, i3-3-a017f61f.1, i3-3-a017f61f.2, i3-3-a017f61f.4, i3-3-5cffdf3b.0, i3-3-5cffdf3b.1, i3-3-5cffdf3b.4, i3-3-5cffdf3b.5, i3-3-5cffdf3b.6, i3-3-5cffdf3b.7, i3-3-4e539371.0, i3-3-4e539371.1, i3-3-441adeab.0, i3-3-441adeab.1, i3-3-441adeab.5, i3-3-a3ea2955.0, i3-3-a3ea2955.1, i3-3-a3ea2955.6, i3-3-a3ea2955.7, i3-3-a3ea2955.8, i3-3-00111565.0, i3-3-00111565.1, i3-3-00111565.2, i3-3-00111565.5, i3-3-00111565.7

## One row per question
id | p2 | p3 | problem | exact fix

i3-3-ce081e9d.0 | pass | FAIL | Format: the three wrong options describe real 3.3 terms that have cards, but their item is null. | Set item: option 2 (harm labels) i3-3-45097d84, option 3 (content categories) i3-3-82b44cee, option 4 (which laws) i3-3-d95f8fa0. No text change.

i3-3-ce081e9d.1 | pass | PASS | None found. | None.

i3-3-ce081e9d.2 | pass | PASS | None found. | None.

i3-3-ce081e9d.3 | pass | FAIL | Retelling of the chapter Scenario under Data states (malware reads data in memory although the disks are encrypted; data at rest named as the wrong answer). Same insight, names changed. | New stem: "A cloud host administrator at a hosting company takes a snapshot of a running virtual machine for a support case. The snapshot file shows a dental group's patient appointments in plain text, though the virtual machine's disks are encrypted. A trainer uses the case in a staff session." Ask: "Which reason should the trainer give for the plain text appointments?" Options: keep 1, 2 and 4; replace option 1 with "The snapshot tool broke the disk encryption" (why: "Nothing broke the cipher; the snapshot copied memory, where the running system keeps data decrypted."). Option 3 why: "Nothing points to backups; the snapshot copied the running system's memory." Key why: "A running system works on decrypted data in memory, so a memory snapshot holds it in plain text." Explain unchanged.

i3-3-ce081e9d.4 | pass | PASS | None found. | None.

i3-3-ce081e9d.5 | pass | PASS | None found. | None.

i3-3-ce081e9d.6 | pass | PASS | None found. | None.

i3-3-ce081e9d.7 | pass | FAIL | Third plain definition on the card (.0, .1, .7); the limit is 2. | Make it a scenario. Stem: "A CISO at a payroll processor ranks the three data states by how hard each is to protect, for a board briefing on next year's spending." Ask: "Which state should she rank hardest, and why?" kind scenario, options, whys and explain unchanged.

i3-3-009bbb13.0 | pass | PASS | None found. | None.

i3-3-009bbb13.1 | pass | PASS | None found. | None.

i3-3-009bbb13.2 | pass | FAIL | Scene reused from the 1.4 bank: staff carrying files on a USB drive that must stay unreadable if lost (i1-4-e6e8fe7f.2, i1-4-6b4f11cb.3). | New stem: "A help desk lead at a real estate office learns that agents keep signed client contracts in their personal cloud storage folders so they can work on them at home." Ask unchanged. Option 1: "Encrypting the files before they are stored" (why: "Files kept in cloud storage are data at rest, so encrypting them keeps the contracts unreadable to anyone who reaches the folder, while the key stays safe."). Option 2 why: "A VPN protects data crossing a network; it does nothing for files sitting in the cloud folder." Option 3 why: "TLS protects messages crossing the network; the contracts sit in cloud storage as stored files." Option 4 why: "Masking changes what an app shows its viewers; the files in the folder stay readable." Explain: "Files kept in cloud storage are data at rest wherever they are reached from. The fitting protection is encryption at rest, with the key kept apart from the files."

i3-3-009bbb13.3 | pass | PASS | None found. | None.

i3-3-009bbb13.4 | pass | FAIL | NEGATION tell: "Nothing shows that the app's servers or network links were touched." exists only to rule out the in use and in transit options. | Delete the second stem sentence. Stem: "A cloud engineer at a dating app finds that a storage bucket of profile photos was readable by anyone on the internet for a week." Rest unchanged.

i3-3-009bbb13.5 | pass | PASS | None found. | None.

i3-3-009bbb13.6 | pass | FAIL | NEGATION tell: "The machines are not running." rules out the in use options; "shut down" already sets the moment. | Delete "The machines are not running." Stem: "An auditor at a game studio finds image files of virtual machines that were shut down last month, stored on a shared storage array." Rest unchanged.

i3-3-c9e2e81c.0 | pass | PASS | None found. | None.

i3-3-c9e2e81c.1 | pass | PASS | None found. | None.

i3-3-c9e2e81c.2 | pass | FAIL | NEGATION tell: "not one program at a time" names the TLS option's shape to rule it out. | Stem second sentence: "The protection must cover every application's traffic between the mills at once." Rest unchanged.

i3-3-c9e2e81c.3 | pass | PASS | None found. | None.

i3-3-c9e2e81c.4 | pass | FAIL | Tell: the key alone repeats the stem's distinctive word "PC" ("Malware on one agent's PC" / "read on the PC"). | Key text: "The malware read them where they are not encrypted". Key why: "TLS protects data while it crosses the network; malware on the endpoint sees the page before encryption or after decryption." Rest unchanged.

i3-3-c9e2e81c.5 | pass | PASS | None found. | None.

i3-3-c9e2e81c.6 | pass | FAIL | No role in the scenario (B4: every scenario names a role). | Stem: "A product security engineer at a sports brand reviews a fitness band that measures heart rate every second and stores it. Every few minutes, the band sends the readings it has stored to the wearer's phone over Bluetooth." Rest unchanged.

i3-3-08b20131.0 | pass | PASS | None found. | None.

i3-3-08b20131.1 | pass | PASS | None found. | None.

i3-3-08b20131.2 | pass | PASS | None found. | None.

i3-3-08b20131.3 | pass | FAIL | Retelling of the chapter Scenario under Data in use and trusted execution environments (data processed elsewhere, operators must not see it while it runs, full disk encryption named as the wrong answer). | New stem: "Two banks want to train one fraud model on their combined customer transactions. The data architect must make sure neither bank, nor the cloud provider, can see the other bank's records while the model trains." Ask: "Which protection meets this requirement?" Options and whys unchanged except option 2: "TLS between each bank and the cloud" (why: "TLS protects the records on the way in, not while the model trains on them."). Explain: "When data must stay hidden from every party while it is processed together, the protection is a trusted execution environment: the records are decrypted only inside isolated memory, and attestation proves the expected training code runs there."

i3-3-08b20131.4 | pass | FAIL | No role in the scenario. | Stem: "A cloud architect at a bank sets up a key service that releases a decryption key to a fraud model running in a cloud enclave. Before it does, the key service runs one check on the enclave." Rest unchanged.

i3-3-08b20131.5 | pass | PASS | None found. | None.

i3-3-08b20131.6 | pass | FAIL | NEGATION tell: "already encrypts sample data on disk and on every network link" exists to rule out the volume encryption and IPSec options. | Stem: "An architect at a genomics lab wants protection for sample data while the analysis software works on it." Replace option 2 with "Masking sample names on analysts' screens" (item i3-3-5cffdf3b, why: "Masking changes what a viewer sees; the data is still in plain text in the program's memory.") and option 4 with "Geographic restrictions on the analysis servers" (item i3-3-413e22f2, why: "Location rules decide where access comes from; they do not protect data inside a running program."). Explain unchanged.

i3-3-413e22f2.0 | pass | PASS | None found. | None.

i3-3-413e22f2.1 | pass | PASS | None found. | None.

i3-3-413e22f2.2 | pass | FAIL | Retelling of the chapter's own example and Choosing table row ("block sign ins from countries where the organization has no staff" / "No sign ins from countries without staff"). | New stem: "A security administrator at a regional credit union wants any sign in from outside the two states where all its members live to need a second check before it is allowed." Ask: "Which method puts this in place?" Options unchanged. Key why: "Requiring extra verification by location is a geographic restriction acting on where the sign in comes from." Explain: "Geolocation supplies the location, geographic restrictions act on it (block, or ask for more proof), and data sovereignty is the law about where data may be."

i3-3-413e22f2.3 | pass | FAIL | Retelling of the chapter's geofencing example (a device unlocks data only inside a hospital campus), and the same decision as .5 (data locked outside an area). | New stem: "A defense contractor issues phones to its engineers. The phones must switch their cameras off whenever they are inside the research building and back on when they leave." Ask: "Which technique enforces this?" Options unchanged. Key why: "Geofencing turns device features on or off by whether the device is inside a defined area." Encryption why: "Encryption protects a phone's stored data; it does not switch features by location." Explain: "Geofencing is the geographic restriction that ties data or device features to a defined area. The phone's position comes from geolocation (GPS, Wi Fi or cell data)."

i3-3-413e22f2.4 | pass | FAIL | MOST with no runner or edge (B3), and a tell: the key alone repeats the stem's "in the country" (the stem names hosting addresses "inside the country"; the key says "a server in the country"). | Ask: "Which of the following explains this?" (word "", runner null, edge null). Key text: "A rented server hides the attacker's real location". Key why: "A rented server or VPN exit inside an allowed country gets past a location block, which is why it is one layer." Rest unchanged.

i3-3-413e22f2.5 | pass | PASS | None found. | None.

i3-3-413e22f2.6 | pass | FAIL | NEGATION tell: "Contractors ... already have read rights" exists to rule out the permission restrictions option. | Stem: "A new contract term at a design firm says contractors may open one project folder only while they are in the country where the contract was signed. The project lead must put the term in place." Replace option 1 (Permission restrictions) with "Data sovereignty" (item i3-3-d95f8fa0, why: "Sovereignty is the law that follows where data is stored or collected; it does not enforce where a person opens a folder."). Explain: "Geographic restrictions enforce a condition on where data may be opened from; data sovereignty is the legal principle about where data is kept."

i3-3-413e22f2.7 | FAIL | FAIL | Blind pick Geographic restrictions matched the key but as a guess, two could fit (Data sovereignty). Two could fit (blind guess between Data sovereignty and Geographic restrictions), and CONTESTED with the course itself: the chapter Scenario under the location comparison says a rule that records "may be stored only in data centers inside its borders" is data sovereignty, with geographic restrictions as the wrong answer; the Choosing table maps "Records must stay in the country" to sovereignty. | Replace option 1 (Data sovereignty) with "Permission restrictions" (item i3-3-00111565, why: "Permissions decide which accounts may use data; this policy decides which regions may hold it."). Ask: "Which method does the admin's policy put in place?" word "", runner 2 (Geolocation of the data), edge: "Geolocation only finds where the data is; the policy acts on location by refusing regions, which is a geographic restriction." Explain: "The national law is a data sovereignty duty. The cloud policy that refuses regions outside the country is the method enforcing it: a geographic restriction on where data may be stored."

i3-3-e4630a19.0 | pass | PASS | None found. | None.

i3-3-e4630a19.1 | pass | PASS | None found. | None.

i3-3-e4630a19.2 | pass | FAIL | NEGATION tell: "whose staff work in the same country" exists only to rule out geographic restrictions; also no role. | Stem: "A records manager at a tax preparation firm stores client returns with a cloud storage provider. The returns must stay readable to the firm but not to the provider's staff." Replace option 1 with "Encryption under keys the provider manages" (item i3-3-e4630a19, why: "Provider staff who can reach the provider's key service could decrypt the returns."). Explain: "Encryption keeps data unreadable to everyone without the key, a storage provider included, only if the provider does not hold the key. The firm must manage its own keys, apart from the data."

i3-3-e4630a19.3 | pass | FAIL | Tell: the stem's "Customer records fall under EU rules on where personal data may go" is restated by the key ("does not lift the legal limits on location"); also no named role besides "a manager" proposing. | Stem: "A manager at a Dutch insurer proposes keeping customer records in a data center outside the EU, since the records will be encrypted and only the insurer holds the key. The privacy officer must answer." Ask: "Which response should the privacy officer give?" Key text: "Encryption does not change the rules on where they may go". Rest unchanged.

i3-3-e4630a19.4 | pass | FAIL | No role in the scenario. | Stem: "A developer at a health app chooses how to store each user's emergency contact number. The app must be able to call the number when an alert fires, and a stolen copy of the database must not expose the numbers." Rest unchanged.

i3-3-e4630a19.5 | pass | PASS | None found. | None.

i3-3-e4630a19.6 | pass | FAIL | Tell: "The only copy of the key ... has now failed" makes "Backing up the key" the plain fix for a reader who knows no security; decoys are not backups. Also no role. | Stem: "An IT manager at an accounting firm encrypted its archive of client files. The key lived only on an office laptop, and that laptop's drive has now failed." Ask unchanged. Options: "A key backup held in escrow, apart from the archive" (key, why: "A backed up key kept apart from the data would let the firm decrypt the archive after the laptop failed."); "A copy of the key in the archive's own folder" (why: "A key beside the data defeats the encryption: whoever copies the archive gets the key."); "A copy of the key on a second drive in the same laptop" (why: "A copy on the same device is lost or stolen with it."); "Rotating the key every month" (why: "Rotation limits how long one key is used; it keeps no copy of the key."). Explain unchanged.

i3-3-e4630a19.7 | pass | FAIL | Third plain definition on the card (.0, .1, .7). | Make it a scenario select TWO. Stem: "A data protection lead at a credit union decides where encryption fits in a new member portal." Ask: "Which TWO needs does encryption meet here? (Select TWO)" Options: "Reading archived statements back later" (key, why: "The right key turns ciphertext back into the original."); "Keeping sign ins private across the internet" (key, why: "Encryption in transit, such as TLS, keeps data crossing networks private."); "Storing passwords so nobody can read them back" (item i3-3-a017f61f, why: "Passwords that must never come back call for salted, slow hashing; encryption is reversible."); "Deciding which staff may open a file" (item i3-3-00111565, why unchanged); "Showing tellers only the last digits" (item i3-3-5cffdf3b, why: "Showing part of a value is masking."). Explain unchanged.

i3-3-e4630a19.8 | pass | FAIL | Second defensible answer: the stem never says anyone must read the formulas, so Hashing also keeps a copied table confidential; the Hashing why relies on a requirement the stem lacks. | Stem: "A developer at a fragrance maker proposes scrambling the formula table with a home made letter swap, so no key is needed. Chemists must still read the formulas from the table, and they must stay confidential even if someone copies it." Rest unchanged.

i3-3-e4630a19.9 | pass | FAIL | No role in the scenario. | Stem: "A production manager at a design studio sends finished 3D model files to a print bureau over the internet. The bureau must open whole files after delivery, and the studio runs no lookup service the bureau could query." Rest unchanged.

i3-3-a017f61f.0 | pass | PASS | None found. | None.

i3-3-a017f61f.1 | pass | PASS | None found. | None.

i3-3-a017f61f.2 | pass | PASS | None found. | None.

i3-3-a017f61f.3 | pass | FAIL | Retelling of the chapter Scenario under Hashing (verify without ever being able to read; encryption as the closest wrong answer because anyone with the key recovers it), and NEGATION: "nobody at the company, holding any key" names the encryption option's mechanism to rule it out. | Drop the question (every rewrite of verify but never recover repeats that scenario or .1). Update the short line (below).

i3-3-a017f61f.4 | pass | PASS | None found. | None.

i3-3-a017f61f.5 | pass | FAIL | Decision reused from the 1.4 bank: i1-4-78a01b95.6 (a digest or HMAC is thought to make messages private; correction: it leaves them readable). | Drop the question. Update the short line (below).

i3-3-5cffdf3b.0 | pass | PASS | None found. | None.

i3-3-5cffdf3b.1 | pass | PASS | None found. | None.

i3-3-5cffdf3b.2 | pass | FAIL | Decision and structure reused from the 1.4 bank i1-4-95a8f79d.7 (show only the first character while the stored record stays as it is; options masking, tokenization, hashing, encryption), and a retelling of the chapter masking Scenario (partial view, tokenization the closest wrong). | New question. Stem: "A billing system at a clinic masks patient ID numbers on every screen. The billing supervisor asks for all twelve clerks to get the right to see full numbers to save time, although clerks only confirm the last four digits with callers." Ask: "Which response follows masking practice?" Options: "Keep the unmask right for the few roles that need full numbers" (key, why: "The unmask right goes to as few roles as possible; clerks who only confirm digits do not need it."); "Grant it, since masking also protects the stored numbers" (why: "Masking changes what is shown, not what is stored; giving everyone full view removes its benefit."); "Replace masking with tokens on the clerks' screens" (item i3-3-4e539371, why: "A token hides the whole number, so clerks could no longer confirm the last four digits."); "Grant it, but log every full number view" (item i3-3-00111565, why: "Logging records misuse after the fact; the clerks still see numbers they do not need."). Explain: "Masking cuts how many people see full values. The right to unmask is given to as few roles as possible, and other controls (permissions, logging, encryption) stay in place."

i3-3-5cffdf3b.3 | pass | FAIL | Tell: weak or absurd decoys ("rule switched off", "a weak key", "a type masking cannot cover") beside a key that restates the stem's range testing. | Replace options: "The column was masked statically, not dynamically" (why: "Static masking alters a copy; the live column here was masked in results, and either way her queries still ran against the real values."); "Her role must hold the unmask right" (why: "Her role sees masked results; she worked the values out from what her queries returned."); "The mask shows the first digits of each salary" (why: "Nothing in the results showed digits; the range queries revealed them."). Key text: "Free form queries can reveal values the mask hides". Explain unchanged.

i3-3-5cffdf3b.4 | pass | PASS | None found. | None.

i3-3-5cffdf3b.5 | pass | PASS | None found. | None.

i3-3-5cffdf3b.6 | pass | PASS | None found. | None.

i3-3-5cffdf3b.7 | pass | PASS | None found. | None.

i3-3-4e539371.0 | pass | PASS | None found. | None.

i3-3-4e539371.1 | pass | PASS | None found. | None.

i3-3-4e539371.2 | pass | FAIL | Retelling of the chapter tokenization Scenario (charge returning customers without storing card numbers; hashing the closest wrong answer), plus NEGATION: "whether readable or encrypted" exists to rule out the encryption option. No role. | Drop the question. Update the short line (below).

i3-3-4e539371.3 | pass | FAIL | No role in the scenario. | Stem: "An architect at a retailer designs a loyalty system that must store a value in place of each card number that older programs still accept as a 16 digit card field. The real number must live in one secured system elsewhere." Rest unchanged.

i3-3-4e539371.4 | pass | FAIL | Decision reused from the 1.4 bank i1-4-27320b93.9 ("The vault becomes the most valuable target"). | New question (multi use token applied). Stem: "A product manager at a coffee chain wants the ordering app to recognize a customer's card on each visit to add loyalty points. The chain's systems must never hold the card number." Ask: "Which kind of token fits?" Options: "Multi use tokens" (key, why: "A multi use token maps the same card to the same token each time, so repeat visits match."); "Single use tokens" (why: "Each purchase gets a different token, so visits would not match."); "Masked card numbers" (item i3-3-5cffdf3b, why: "The last digits are shared by many cards, and masking needs the real number stored."); "Session tokens" (why: "A session token identifies a signed in session, not a card."). Explain: "Multi use tokens let a merchant recognize a returning card without holding its number; single use tokens stand for one transaction."

i3-3-4e539371.5 | pass | FAIL | Decision reused from the 1.4 bank i1-4-27320b93.3 (fewer systems holding card numbers, tokenization over masking and encryption). | Drop the question (a rewrite that compares tokenization with hashing or deterministic encryption for matching would have two defensible answers). Update the short line (below).

i3-3-4e539371.6 | pass | FAIL | Tell: only the key is reasonable; the decoys are an absolute ("can never") and an absurd one ("wears out the vault"). | Replace option 1 with "Give the marketing app its own token vault" (why: "A second vault adds another store of real numbers; the issue is which systems may get real numbers at all.") and option 4 with "Print masked numbers from the de tokenization call instead" (item i3-3-5cffdf3b, why: "The app would still receive full numbers from the service before masking them; it should not de tokenize at all."). Rest unchanged.

i3-3-441adeab.0 | pass | PASS | None found. | None.

i3-3-441adeab.1 | pass | PASS | None found. | None.

i3-3-441adeab.2 | pass | FAIL | Retelling of the chapter obfuscation Scenario (shipped app logic made hard to study; encryption the closest wrong because the code must run on the user's device; the key why repeats that reason). | Drop the question. Update the short line (below).

i3-3-441adeab.3 | pass | FAIL | Same decision as .5 (name the technique from meaningless names and junk steps) and .1; .5 asks it better with evidence. | New ask on the same stem: "Which reason MOST likely explains why the attacker obfuscated the script?" Options: "To slow analysts and get past signature scanners" (key); "To keep the script from running on analysts' PCs" (why: "Obfuscated code still runs as written; it is only harder to read."); "To prove the script was not changed on the way" (item i3-3-a017f61f, why: "Proving no change is the job of hashing or signing, not obfuscation."); "To encrypt the files on the staff PC" (item i3-3-e4630a19, why: "Nothing in the stem encrypts files; the script's code was made hard to read."). runner 1, edge: "Obfuscation never stops code from running; it raises the effort to read it and changes what scanners match." Explain: "Attackers use obfuscation to hide what malware does from analysts and from tools that match known code. The code still runs."

i3-3-441adeab.4 | pass | FAIL | Tell: the decoys are absurd ("refuse to run on new computers", "leaks the key in its name", "no longer update"), so only the key is reasonable. Also no role. | Stem: "A product security lead at a software vendor learns that the license key embedded in its desktop app is protected only by renaming functions and adding confusing logic around it." Replace decoys: "Antivirus tools will block the app as malware" (why: "Obfuscation can raise false alarms, but the stem's risk is to the key itself."); "The renamed functions will break code signing" (why: "Code is signed after obfuscation, so signing still works."); "The key can no longer be rotated" (why: "Obfuscation does not stop a new key being shipped in an update."). Rest unchanged.

i3-3-441adeab.5 | pass | PASS | None found. | None.

i3-3-441adeab.6 | pass | FAIL | Third plain definition on the card (.0, .1, .6), and the goal (slow reverse engineering of shipped code) repeats .2 and the chapter Choosing table row. | Drop the question. Update the short line (below).

i3-3-a3ea2955.0 | pass | PASS | None found. | None.

i3-3-a3ea2955.1 | pass | PASS | None found. | None.

i3-3-a3ea2955.2 | pass | FAIL | Retelling of the chapter segmentation Scenario (sensitive data shares a store with a public facing one, and a breach of one must not reach the other). | New stem: "An architect at a toy maker finds that unreleased product designs, supplier contracts and public marketing images all sit in one storage account under one set of access rules. She wants each kind of data under controls that fit its sensitivity." Ask: "Which method should she apply?" Options unchanged. Key why: "Keeping each kind of data in its own store, with controls that match it, is segmentation." Explain unchanged.

i3-3-a3ea2955.3 | pass | FAIL | Scene reused from the 1.4 bank i1-4-27320b93.3 (a compliance manager wants fewer systems under card security audits). | New stem: "A compliance lead at a hospital group wants fewer of its systems to fall under its yearly health records audit. Patient records today sit on servers mixed in with billing, email and scheduling systems." Ask: "Which method shrinks the audit by changing where the patient records live?" Options unchanged; whys: replace "card data" with "patient records". Explain: "The systems that store, process or reach a regulated data set define an audit's scope. Keeping that data on its own isolated segment shrinks both the audit and the blast radius."

i3-3-a3ea2955.4 | pass | FAIL | Tell: the key is the only plausible control; "a second segment holding a copy" and "masking the names of the HR files" are absurd. | Replace option 2 with "Moving the HR files to a smaller segment of their own" (item i3-3-a3ea2955, why: "A smaller segment still lets the assistant in, since the work needs the files.") and option 4 with "Encrypting the HR segment's storage" (item i3-3-e4630a19, why: "The assistant opens the files on the running system, where they are decrypted for her."). Rest unchanged.

i3-3-a3ea2955.5 | pass | FAIL | Third plain definition on the card (.0, .1, .5). | Make it a scenario. Stem: "A network engineer at a clinic moves the lab results database into its own VLAN with deny by default rules. A colleague says this is network work, not data protection." Ask: "Which response is accurate?" Options and whys unchanged. kind scenario.

i3-3-a3ea2955.6 | pass | PASS | None found. | None.

i3-3-a3ea2955.7 | pass | PASS | None found. | None.

i3-3-a3ea2955.8 | pass | PASS | None found. | None.

i3-3-a3ea2955.9 | pass | FAIL | Tell: the key restates the stem ("its own encryption keys, separate from every other segment" / "a key taken from another segment cannot open it") beside absurd decoys ("too slow", "different cipher"). No role. | Stem: "A security architect at a biotech firm gives its research data segment its own access groups and its own encryption keys." Replace option 1 with "Its own keys stop staff inside the segment from copying data" (why: "Staff with access to the segment use its keys; insiders need permissions and monitoring.") and option 2 with "Its own keys make the segment's backups smaller" (why: "Key choice does not change backup size; separate keys limit what one stolen key opens."). Rest unchanged.

i3-3-00111565.0 | pass | PASS | None found. | None.

i3-3-00111565.1 | pass | PASS | None found. | None.

i3-3-00111565.2 | pass | PASS | None found. | None.

i3-3-00111565.3 | pass | FAIL | Tell: the key restates the stem (an employee who "moved from sales to finance" / "Reviewing access when staff change jobs"). | Key text: "Scheduled reviews of folder rights". Key why: "Rights pile up over time, so permissions are reviewed on a schedule and when people move roles." Rest unchanged.

i3-3-00111565.4 | pass | FAIL | Tell: decoys are absurd ("expired when the server shut down", "repair shops hold administrator rights", "protect only data in transit"), so a reader with no security knowledge lands on the key. | Replace decoys: "The folders inherited looser rights from a parent folder" (why: "Inherited rights would matter on the server; the technician read the drives on another computer."); "The rights were set on groups, not on users" (why: "Group based rights are the recommended way and are enforced the same; the drives were read outside the server."); "The technician used a stolen administrator password" (why: "No password was needed: another computer ignores the server's permissions."). Rest unchanged.

i3-3-00111565.5 | pass | PASS | None found. | None.

i3-3-00111565.6 | pass | FAIL | Retelling of the chapter's worked ACL example (payroll spreadsheet, GROUP payroll read, write; GROUP hr_managers read) with one line changed. | New stem: "A security analyst at a shipping firm reviews the ACL on the fleet maintenance log. Mechanics record repairs in it, auditors check it each quarter, and the fleet manager also removes entries made in error." Artifact lines: "fleet_maintenance.xlsx", "  GROUP mechanics: read, write", "  GROUP auditors: read, write", "  USER fleet_manager: read, write, delete". Option whys: line 2 "Mechanics record repairs, so read and write is what they need."; line 3 (key) "Auditors only check the log, so read is enough; write gives them more than they need."; line 4 "The fleet manager removes wrong entries, so delete is part of the job."; no line "Auditors hold write although they only check the log." Explain: "Least privilege grants each role only the level it needs: read rather than modify where reading is enough. Here auditors need read only."

i3-3-00111565.7 | pass | PASS | None found. | None.

i3-3-00111565.8 | pass | FAIL | Tell: the stem says one clerk does both steps, and the key restates the fix ("two different people"); the decoys are other methods a reader rules out by plain sense. | Replace decoys with people based neighbors: "A second clerk checking a sample of payments each month" (why: "A sample check finds some fraud later; the same clerk can still add and pay a fake supplier."); "Logging every supplier change for audit" (why: "Logging records the act after it happens; one person still holds both steps."); "Asking the clerk to sign in again before approving" (why: "A second sign in proves who the clerk is; it does not split the steps."). Key text: "Splitting adding and approving between two roles". Explain unchanged.

i3-3-00111565.9 | pass | FAIL | NEGATION tell ("already sit on their own server, apart from every other system" rules out Segmentation) and a retelling of the chapter permissions Scenario (salary files, only the payroll group may open them); same decision as .5. | New question. Stem: "Only the payroll group at a dental group can open its salary files. The security lead also wants to know when anyone opens them outside the usual pay run days." Ask: "Which practice from the permission restriction standard meets this?" Options: "Logging access and alerting on unusual use" (key, why: "Permission restrictions include logging access to sensitive data and alerting on unusual use."); "Moving the files to their own segment" (item i3-3-a3ea2955, why: "Segmentation changes where the files live; it does not report who opened them when."); "Masking salaries on payroll screens" (item i3-3-5cffdf3b, why: "Masking changes what payroll staff see; it records nothing."); "Geographic restrictions on the file server" (item i3-3-413e22f2, why: "Location rules decide where access comes from, not when it is unusual."). Explain: "Permission restrictions start from deny, grant groups only what they need, separate duties, are reviewed, and log access to sensitive data with alerts on unusual use."

## Short card reasons (writer's lines)
- i3-3-ce081e9d (8): fair. Single state decisions live on the three state cards.
- i3-3-009bbb13 (7): fair. The 1.4 bank asks laptops, full disk and encryption levels. Note .2 still needs the fix above, since its USB scene was the 1.4 one.
- i3-3-c9e2e81c (7): not fair as written. There is no 3.2 bank yet (bank folder holds 1.1 to 2.4 only), so "asked in the 3.2 bank" is not true. New line: "i3-3-c9e2e81c (7): Further transport choices (which protocol for which link) are asked in the 1.4 bank and belong to the 3.2 secure communication cards; more here would repeat the TLS, IPSec and link moment decisions."
- i3-3-08b20131 (7): fair in substance (the chapter gives little more on data in use), but the reason is off: the 1.4 enclave card covers phone enclaves, not TEEs in the cloud. New line: "i3-3-08b20131 (7): The chapter's data in use material (TEEs, attestation, memory scraping, privileged reads) is covered by these seven; phone enclave details are asked by the 1.4 secure enclave card."
- i3-3-413e22f2 (8): fair. Impossible travel is asked in the 2.4 bank (i2-4-fb7f69a2.*).
- i3-3-a017f61f: count changes to 4 if .3 and .5 are dropped. New line: "i3-3-a017f61f (4): The 1.4 bank asks hashing's own properties and its integrity versus privacy limit (6f84eadd, 78ec4275, 34d63450, 78a01b95); the verify but never recover decision is the chapter's own scenario and is asked once, by .1." Fair after the update.
- i3-3-5cffdf3b (8): fair.
- i3-3-4e539371: count changes to 5 if .2 and .5 are dropped. New line: "i3-3-4e539371 (5): Vault target, PCI scope, tap to pay and compliance are asked in the 1.4 bank (27320b93), and charging without storing card numbers is the chapter's own scenario." Fair after the update.
- i3-3-441adeab: count changes to 5 if .2 and .6 are dropped. New line: "i3-3-441adeab (5): The obfuscation umbrella, steganography and Base64 are asked in the 1.4 bank (a5317701), and slowing study of shipped code is the chapter's own scenario." Fair after the update.
