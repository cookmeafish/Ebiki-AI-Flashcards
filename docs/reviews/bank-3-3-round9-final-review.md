# 3.3 bank: round 9 final review (stamp or drop)

Reviewer had not seen the bank before. Blind solve first (13 changed questions, no keys), then the clarity rubric
(`dev/careers/briefs/bank-clarity-rubric.md`). Changed questions: both tiers. Kept questions: MUST only (T2, T8, T9).
T1 judged against section 3.3 of `dev/careers/out/next/knowledge/d3.md`; T2 against
`dev/careers/briefs/decisions-1-4-for-3-3.md`, the t2 notes, and a grep of the 1.x and 2.x banks.

## Totals
- Blind solve: 13 of 13 match the key, 0 misses, 0 twoFit (12 sure, 1 fairly: i3-3-a3ea2955.8).
- MUST fails: 4 of 53 (7.5%): i3-3-413e22f2.3, i3-3-00111565.5, i3-3-a3ea2955.4 (changed), i3-3-009bbb13.2 (kept).
- SHOULD fails among the 13 changed: 0.

## Rows
| id | changed or kept | verdict | type (tier) | evidence |
|---|---|---|---|---|
| i3-3-ce081e9d.0 | kept | PASS | | Defines data states; no 1.4 row asks it. |
| i3-3-ce081e9d.2 | kept | PASS | | One record at rest on disk and in use in memory at once; asked nowhere else. |
| i3-3-ce081e9d.4 | kept | PASS | | Finds the CPU cache line mislabeled; distinct from the in-use definition (.0 of 08b20131). |
| i3-3-ce081e9d.6 | kept | PASS | | Sorts threats by state; i1-4-75d0df84.9 asks what full-disk encryption covers, a different decision. |
| i3-3-ce081e9d.7 | changed | PASS | | Common confusion (in use hardest) on a new scene; decoys hedged like the key ("often"); no stem word in the key. |
| i3-3-009bbb13.0 | kept | PASS | | Identifies one stored place as at rest. |
| i3-3-009bbb13.1 | kept | PASS | | At-rest control family; 00111565.1 asks the limit of permissions, not this. |
| i3-3-009bbb13.2 | kept | FAIL | T2 (MUST) | Same deciding fact as i1-4-e6e8fe7f.3 (transit protection does not cover the stored copy; stored data needs encryption at rest) and i1-4-e6e8fe7f.5 (files in cloud storage made unreadable to those who reach them: encryption). The t2 note names c5a77381.2 and misses both closer rows; the cloud-is-at-rest fact is also 009bbb13.3's. |
| i3-3-009bbb13.3 | kept | PASS | | Several places at once, correcting cloud=transit and tapes=outside; .0 is a single-place definition. |
| i3-3-009bbb13.6 | changed | PASS | | Shut-down VM images are files at rest; corrects two misconceptions (a VM runs, so in use; at rest only once encrypted). Odd-one-out fixed: two decoys open "In", two options "At rest". |
| i3-3-c9e2e81c.0 | changed | PASS | | Synonym ask differs from i1-4-bc32a6d5.0; decoys distinct, each with its id; "Data in storage" duplicate gone. |
| i3-3-c9e2e81c.3 | changed | PASS | | Internal copy between arrays is in transit; i1-4-bc32a6d5.7 picks the control for internal traffic, not the state; .6 decides by the moment named on a wireless link. |
| i3-3-c9e2e81c.6 | kept | PASS | | Stored readings sent over Bluetooth: the named moment decides. See gaps (close to .3). |
| i3-3-08b20131.0 | kept | PASS | | Defines the state, not the hardware. |
| i3-3-08b20131.1 | kept | PASS | | Names memory scraping as the attack; .2 identifies the state from an administrator threat. |
| i3-3-08b20131.2 | kept | PASS | | Identifies in use from a provider administrator copying memory. |
| i3-3-08b20131.3 | kept | PASS | | TEE for two distrusting parties and the cloud; not the 1.4 enclave rows. |
| i3-3-08b20131.4 | kept | PASS | | Attestation; i1-4-75cb4b03.4 is boot code. |
| i3-3-08b20131.6 | kept | PASS | | Select-two TEE plus memory access limits; only one key repeats a sibling (.3). See gaps. |
| i3-3-413e22f2.0 | kept | PASS | | Defines the method against geolocation, sovereignty, impossible travel. |
| i3-3-413e22f2.1 | kept | PASS | | VPN or proxy looks local; i2-4-fb7f69a2.1 is the opposite (false positive). |
| i3-3-413e22f2.3 | changed | FAIL | T7 (MUST) | Decoy "Geofencing needs a GPS signal, which buildings block" is contradicted by the stem (the cameras do turn off inside the building), and the key restates the stem's own event (an app makes the phone claim a spot outside = the phone reported a false location), so a reader with no security knowledge picks it. |
| i3-3-413e22f2.5 | kept | PASS | | Artifact chain: restriction vs geolocation, law, log. |
| i3-3-413e22f2.6 | kept | PASS | | Contract term on where a folder is opened: restriction vs sovereignty. |
| i3-3-413e22f2.7 | changed | PASS | | Chapter common confusion (rented server in an allowed country) on a new scene; .1 is a spoofed address, this a truly local one; decoys not ruled out by the stem. |
| i3-3-e4630a19.3 | kept | PASS | | Encryption does not lift a storage-location law; no 1.4 row. |
| i3-3-a017f61f.7 | kept | PASS | | Small input set guessable (rubric's own PASS example); i1-4-6f84eadd.4 is fast password hashes. |
| i3-3-5cffdf3b.1 | kept | PASS | | Risk masking targets (viewers); i1-4-95a8f79d.4 asks its limit on stored data. |
| i3-3-5cffdf3b.2 | kept | PASS | | Who gets the unmask right; i1-4-95a8f79d.8 reads a grant result. |
| i3-3-4e539371.1 | changed | PASS | | Multi-use to recognize a returning card; .7 asks single-use (opposite requirement); masked number now carries its id. |
| i3-3-4e539371.7 | kept | PASS | | Single-use so visits cannot link. |
| i3-3-441adeab.1 | kept | PASS | | Example technique (renamed variables). |
| i3-3-441adeab.3 | kept | PASS | | Why an attacker obfuscates. |
| i3-3-441adeab.5 | kept | PASS | | Identifies obfuscation from shipped code vs steganography. See gaps (close to .7). |
| i3-3-441adeab.7 | kept | PASS | | Split and reversed page text to evade a filter, vs masking and tokenization. |
| i3-3-a3ea2955.0 | kept | PASS | | Definition. |
| i3-3-a3ea2955.1 | kept | PASS | | Blast radius. |
| i3-3-a3ea2955.2 | changed | PASS | | New stem (labels just applied, one account) is not the chapter's shared-server scenario; whys fit the new scene; no permission option that could also fit. |
| i3-3-a3ea2955.3 | kept | PASS | | Audit scope. |
| i3-3-a3ea2955.4 | changed | FAIL | T2 (MUST) | Same key and deciding fact as i2-1-34d297c4.4 (an insider who already holds valid access: "Least privilege and activity monitoring") with i2-1-d01a9792.6 (a boundary control does not stop insiders already past it). The t2 note names only 00111565.9 and misses the 2.1 rows. |
| i3-3-a3ea2955.5 | changed | PASS | | Chapter confusion (data vs network segmentation) on a new scene; key now definite like the decoys. |
| i3-3-a3ea2955.6 | kept | PASS | | Copies spread outside the segment. |
| i3-3-a3ea2955.7 | kept | PASS | | Firewall line breaking the boundary. |
| i3-3-a3ea2955.8 | changed | PASS | | Classify first and watch the boundary; neither is a sibling's deciding fact (.7 is a broken rule); decoys are other methods. |
| i3-3-a3ea2955.9 | kept | PASS | | Own keys per segment; i1-4-bcc5302a.9 is retiring an exposed key. |
| i3-3-00111565.0 | kept | PASS | | Definition. |
| i3-3-00111565.1 | kept | PASS | | Permissions do nothing when storage is read elsewhere. |
| i3-3-00111565.2 | kept | PASS | | Choose the method for read vs change split; .6 reads an ACL. |
| i3-3-00111565.5 | changed | FAIL | T5 (MUST) | Odd-one-out shape: all three decoys read "<method> of <thing>" ("Masking of billing fields", "Tokenization of card fields", "Obfuscation of the table"); the key alone is a bare term ("Permission restrictions"). |
| i3-3-00111565.6 | kept | PASS | | ACL line exceeding the role; i2-1-5d300acf.5 is all-admin help desk, a different read. |
| i3-3-00111565.7 | changed | PASS | | Start from deny and grant to groups; not asked elsewhere; the predecessor-rights decoy is the real anti-pattern. |
| i3-3-00111565.8 | kept | PASS | | Separation of duties; no earlier key. |
| i3-3-00111565.9 | kept | PASS | | Logging with alerts for openings at odd times; differs from a3ea2955.4's insider limit. |

## Rubric gaps
- **Key that restates the stem by meaning, not by word.** T5 catches shared words; nothing names a key that paraphrases
  the event the stem already describes (413e22f2.3 failed on its contradicted decoy, but 413e22f2.7 has the same echo:
  the stem says the run came from servers inside the country, the key says the attackers hired machines there). Ruling
  wanted: is "the stem states the cause, the key restates it" a T5 fail?
- **T2 against 2.x banks.** The lookup list covers only 1.4; two of the four fails here matched 1.4 or 2.1 rows the t2
  notes missed. A decisions list for 2.1 (insider controls) would have caught a3ea2955.4 before review.
- **Same-card identification questions with different scenes** (441adeab.5 code artifact vs .7 page text, both
  "obfuscation, not encryption, since it runs with no key"; c9e2e81c.3 vs .6, both "crossing any link, however local,
  is in transit"). Passed here because the decoy contrasts differ; the rubric does not say how much a shared core fact
  may overlap before T8 applies.
- **Select-two with one key repeating a sibling** (08b20131.6 TEE = .3's key). T8's ruling covers two keys only.
- **Odd-one-out by structure, not opening word** (00111565.5). The T5 MUST line speaks of a shared opening word or
  pattern; failed here as a pattern, but the C27/C10 build checks may not catch a "<X> of <Y>" shape.

## Round 10 (2 new questions)

Blind solve (before reading the rubric or the bank):
- i3-3-413e22f2.8: picked "Extra verification for sign-ins made abroad" (= key). Sure: about 80%. twoFit: weak, "Impossible travel alerts instead of the country block" also keeps a location signal and lets the partners in; it loses only because it is detective and drops the protection the stem says the block gave.
- i3-3-00111565.3: picked "Granting the login select rights and nothing else" (= key). Sure: about 95%. twoFit: no.

| id | verdict | type (tier) | evidence |
|---|---|---|---|
| i3-3-413e22f2.8 | PASS | | T1: the chapter's listed use "require extra verification from unusual places" is a generic row with no concrete scene; the travelling-partners scene is new, and the chapter Scenario (Toronto then Singapore) is impossible travel, not this. T2: no 2.4 row asks a step-up instead of a block (fb7f .6/.7 are VPN false positives, .9 correct-password takeover); the t2 note names a real difference. T8: .7 is how attackers pass the block, .1 a VPN weakness, .6 picking the method; none asks how the restriction acts on real travellers. T9: the impossible-travel decoy keeps a location signal but blocks nothing, so the automated attacks the stem says the block stopped return; a knowing reader rejects it, though the ask could say "keeps the protection" to close the gap fully (blind twoFit flag, weak). T5/T7: no key-only stem word, decoys are real neighbors in the same gerund/noun shape. C16 line for the 2.4 decoy is expected. |
| i3-3-00111565.3 | FAIL | T8 (MUST) | Same deciding fact as .2: permissions, not masking, segmentation or encryption at rest, control what an account may do (read vs change/delete). The three decoys are .2's three decoys and each fails for the same reason .2's whys give ("changes what is shown, not what it may do", "decides where data lives", "decryption does not split read from delete"). The app-takeover detail does not discriminate any option. It also repeats .6's decision (cut a principal holding more than it needs down to read, "read rather than modify"), and sits on i2-1-5d300acf.5 (least privilege for an over-rights account), so the t2 note's difference ("an application login, a database grant") is the scene, not the deciding fact. T1 passes (chapter Scenario is an intern on a finance share). Fix: drop it and leave the card short with the reason "read-vs-change and least-privilege decisions are asked by .2, .6 and 2.1", or ask a decision no sibling asks. |
