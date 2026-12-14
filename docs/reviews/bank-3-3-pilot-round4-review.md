# Bank 3.3 pilot, round 4: independent review of 6 questions

Reviewer did not write these questions and solved them blind before opening the source
(`r4-blind.json` → `r4-solve.json`, scratch). Clarity judged only by
`dev/careers/briefs/bank-clarity-rubric.md`. Source judged: scratch copy `src33/bank/3-3.json`.

## Totals
- Blind matches: **6 of 6** (two picked "fairly", not "sure": `i3-3-413e22f2.5`, `i3-3-009bbb13.2`; no item had two fitting options).
- Clarity FAIL: **5 of 6** (`.1` T7, `ce081e9d.3` T7, `009bbb13.2` T5, `009bbb13.5` T2 and T1, `441adeab.4` T2).
- Fact FAIL: **1 of 6** (`ce081e9d.3`, one why overstates what a snapshot copies).

## Sources read
- Course: `dev/careers/out/next/knowledge/d3.md` section 3.3 (data states, geolocation and geographic restrictions,
  obfuscation, encryption, permissions, choosing a method by goal; every **Scenario:** paragraph in 3.3).
- T2 grep: `dev/careers/sources/security-plus-sy0-701/bank/1-*.json`, `2-*.json` for tape, obfuscation, snapshot,
  geographic, geofencing, cloud storage, key separation.
- Primary: W3C Geolocation API (www.w3.org/TR/geolocation, introduction: sources include GPS and location "inferred
  from network signals such as IP address, RFID, WiFi and Bluetooth MAC addresses, and GSM/CDMA cell IDs");
  Microsoft Learn, Hyper-V checkpoints (standard checkpoints take the VM and its memory state; production checkpoints
  take "No snapshot of the virtual machine memory state"; nothing captures network traffic); Microsoft Learn,
  Digital Signatures (Authenticode: a signature verifies the signer and that files were not altered; it adds an
  encrypted thumbprint, the code stays as it was).
- Not read from a primary source: the tape handover-log claim. Judged by reasoning: a log records custody and shows
  where a tape went missing; it changes nothing on the tape. Consistent with d3.md (Encryption at rest is the method
  for "Stolen laptop or backup must be unreadable"). Not a dispute.
- Card file `d3-cards.r9.json` was not opened: d3.md covered every claim checked.

## Per question

| id | blind | clarity | facts | fix for any FAIL |
|---|---|---|---|---|
| i3-3-413e22f2.5 | match (fairly) | PASS. Geolocation decoy is the marked runner and the edge settles it; items set on every named card. | PASS. d3.md: "Geolocation finds the location, geographic restriction acts on it, and data sovereignty is the law about it." | none |
| i3-3-441adeab.4 | match (sure) | **FAIL T2.** Deciding property "obfuscation without a key can be undone with effort" is already asked by 1.4 `i1-4-a5317701.5` (fixed-pattern rearranging: "Working out the pattern reveals all addresses"); the same card's `.0` also states it. | PASS. Code signing hides nothing (Microsoft Learn, Digital Signatures); d3.md: "a determined analyst can undo it". | Drop `.4`; the card goes to 5 with the reason "its decision 'obfuscation alone can be undone' is asked by the 1.4 bank (i1-4-a5317701.5)". |
| i3-3-413e22f2.1 | match (sure) | **FAIL T7.** Two decoys fall without security knowledge: "They can only use GPS to find a location" is a sweeping absolute, and "They can show each user's exact location to others" is an outcome the control never has. Choice is really between two. | PASS. GPS why matches W3C (IP, Wi-Fi, cell IDs) and d3.md. | Replace option 1 with `"They need a GPS reading from each device that signs in"`, why: `"Location can also come from IP address ranges, Wi-Fi or cell data, which is how sign-ins from laptops are placed."` Replace option 4 with `"They work only where a data sovereignty law applies"`, item `i3-3-d95f8fa0`, why: `"They are a technical control an organization can switch on for any reason; sovereignty is the law, which may or may not exist."` |
| i3-3-ce081e9d.3 | match (sure) | **FAIL T7.** "Disk encryption covers data crossing the host's network" answers a situation the stem never shows (no network in the scene) and is not even a reason for the plain text, so it is dead weight. | **FAIL.** Option 3 why says "A snapshot copies the machine's memory and disks"; Hyper-V production checkpoints (the default) take no memory. True only for a memory-including snapshot, which this one must have been. | Replace option 2 with `"The host's own disks were not encrypted"`, item null, why: `"The VM's disks are encrypted in their own right, so their contents stay ciphertext wherever the files sit; the plain text came from memory."` Option 3 why: `"A snapshot of a running VM can copy its memory and disks, never traffic on the network; the plain text came from memory."` |
| i3-3-009bbb13.2 | match (fairly) | **FAIL T5.** Stem "cloud storage folders", key alone "before they are stored" (near form; C27 type). | PASS. d3.md lists cloud storage under at rest, TLS/VPN under in transit. | Key text: `"Encrypting the contract files themselves"`. Whys unchanged. |
| i3-3-009bbb13.5 | match (sure) | **FAIL T2** (also T1). "Encryption keeps lost media unreadable" is already the decision of 1.4 `i1-4-e6e8fe7f.2` (lost USB drive, records protected by encryption); d3.md's goal table row "Stolen laptop or backup must be unreadable → Encryption at rest" is the same situation and decision with names changed. | PASS. Handover log, cases and server permissions whys are true. | New decision (key separation; grep found no 1.x/2.x question asking it). Stem: `"A records manager at a title insurer sends monthly encrypted backup tapes to an offsite vault by courier. So the vault can restore quickly, the courier carries the decryption key in an envelope inside the same case."` Ask: `"Which change BEST keeps a lost case from exposing customer records?"` Options: key `"Sending the key to the vault by another route"` (why: `"Encryption protects a lost tape only while the finder lacks the key; a key in the same case unlocks it."`); `"Sealing the key envelope in a tamper-evident bag"` (partly; why: `"The seal shows the key was opened but does not stop a finder from using it."`); `"Logging the key's handover to the courier"` (why: `"The log shows where the case went missing; it leaves the key with the tapes."`); `"A longer key for the tape encryption"` (why: `"Key length resists guessing; a finder who holds the key does not need to guess."`). Edge: `"A tamper-evident seal only reveals that the key was used; keeping the key apart is what keeps a lost tape unreadable."` Explain: `"Encryption at rest is only as strong as the key's separation from the data: tapes and their key travel apart."` |

## Rubric gaps
1. **Format as the only difference (T8).** `413e22f2.2` (scenario) and `.5` (artifact) share the key, the runner
   (geolocation) and the sovereignty decoy; only the artifact form differs. The rubric lists "read an artifact" as a
   distinct decision, so `.5` passes here, but `.6` asks the same three-way split again. Does a trivially readable
   artifact count as a different decision when the neighbors and key are the same?
2. **Course table rows under T1.** T1 names "Scenario paragraphs, examples, listed uses and common confusions". The
   3.3 "Choosing a method by goal" table maps situations to methods; is each row a listed use? I treated it as one
   for `009bbb13.5` (secondary to T2).
3. **Optional parts of a mechanism in a why.** A why stated as always true when the scene only implies one variant
   (snapshot with memory) is judged here as a fact fail; the rubric does not cover it as clarity.
4. **T7 and "only" in decoys.** The hedge rule addresses a hedged key beside definite decoys; a decoy carrying "only"
   while the key carries "can" (`.1`) is caught by "sweeping absolutes", but the rubric gives no example of it.
