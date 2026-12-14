# Bank 3.3: fresh full review (blind solve + clarity rubric)

Reviewer: a fresh reader who had not seen the bank. Step 1 solved `full-blind.json` (no keys) before any source was opened; step 2 judged `bank/3-3.json` by `dev/careers/briefs/bank-clarity-rubric.md` alone. Date: 2026-12-14.

## Totals
- Blind solve: 85 of 85 match the keys, 0 misses. No guesses. Marked "fairly" (not "sure"): i3-3-009bbb13.2, i3-3-009bbb13.4, i3-3-c9e2e81c.4, i3-3-c9e2e81c.7, i3-3-413e22f2.2, i3-3-413e22f2.5. Marked twoFit: i3-3-c9e2e81c.7 (tapes in a courier van read as moving data to a plain reader; the bank's rule that only network crossing is transit decides it).
- Clarity: **44 FAIL of 85 (52%)**, 41 PASS. A question can fail more than one type, so the type counts add up to more than 44.
- FAILs per type: T1 8, T2 8, T3 1, T4 13, T5 10, T6 0, T7 11, T8 6.
- By card: geographic restrictions (413e22f2) fails all 6 and masking (5cffdf3b) 5 of 8; most T4 fails are definition questions whose sibling options carry `item: null`.

How I read T1 (stated so oversight can check consistency): a question fails when its concrete scene is a concrete scene of section 3.3 (a Scenario paragraph, a worked example, an example inside a listed use or table cell) kept with its decision. A generic goal row of "Choosing a method by goal" restated in a fresh concrete scene, and a common confusion applied to a new case, were passed and are listed under Rubric gaps.

## One row per question
| id | blind | verdict | type | exact fix |
|---|---|---|---|---|
| i3-3-ce081e9d.0 | match (sure) | PASS | | |
| i3-3-ce081e9d.1 | match (sure) | PASS | | |
| i3-3-ce081e9d.2 | match (sure) | PASS | | |
| i3-3-ce081e9d.3 | match (sure) | FAIL | T5 | Three decoys open "The ..." and the key alone opens "Data ...". Key: "The running VM held the appointments decrypted in memory". |
| i3-3-ce081e9d.4 | match (sure) | PASS | | |
| i3-3-ce081e9d.5 | match (sure) | FAIL | T4 | "Encryption of the stored records" names the encryption card with a qualifier and has item null. Set its item to i1-4-79e80afb (database encryption, taught in 1.4; its why already says database encryption). |
| i3-3-ce081e9d.6 | match (sure) | PASS | | |
| i3-3-ce081e9d.7 | match (sure) | PASS | | |
| i3-3-009bbb13.0 | match (sure) | PASS | | |
| i3-3-009bbb13.1 | match (sure) | PASS | | |
| i3-3-009bbb13.2 | match (fairly) | FAIL | T4 | Set "A VPN for agents who work from home" item i3-2-dd0e1b1e and "TLS between agents' laptops and the cloud service" item i3-2-b1adb240. Replace "Masking client names inside the contracts" (masking card, not yet taught, item null) with "Full-disk encryption on agents' laptops" (item i1-4-75d0df84), why: "Disk encryption covers copies on the laptops; the contracts in the cloud folders stay readable to anyone who reaches them." |
| i3-3-009bbb13.3 | match (sure) | FAIL | T5 | Three decoys open "The ..." and the key alone opens "All three ...". Key: "The copies in all three places are data at rest". |
| i3-3-009bbb13.4 | match (fairly) | FAIL | T1, T5 | T1: an exposed storage bucket is the chapter's own at-rest threat (state table, at rest row); only the company changed. Drop .4 (card goes to 5; add to the short reason). T5 if kept: the key alone echoes the ask's "exposure"; key "At rest, since the files sat in storage". |
| i3-3-009bbb13.6 | match (sure) | PASS | | |
| i3-3-c9e2e81c.0 | match (sure) | PASS | | |
| i3-3-c9e2e81c.1 | match (sure) | FAIL | T4 | Set "Data copied into a backup archive" item i3-3-009bbb13. Replace "Data held in memory while a program runs" (the data in use card, taught after this one, item null) with "Data labeled for how much harm disclosure would cause" (item i3-3-45097d84), why: "Labels for harm are data classifications, not a data state." |
| i3-3-c9e2e81c.3 | match (sure) | PASS | | |
| i3-3-c9e2e81c.4 | match (fairly) | FAIL | T5 | Three decoys open "The ..." and the key alone opens "TLS ...". Key: "The TLS session ended before the traffic's last network hop". |
| i3-3-c9e2e81c.5 | match (sure) | FAIL | T5, T4 | T5: the key alone repeats the stem's "hotel" and "sign in". Key: "A nearby listener capturing the passwords". T4: "Password guessing against the portal" paraphrases the brute force card with item null; set item i2-4-e1e9db1e. |
| i3-3-c9e2e81c.6 | match (sure) | PASS | | |
| i3-3-c9e2e81c.7 | match (fairly, twoFit) | PASS | | |
| i3-3-08b20131.0 | match (sure) | FAIL | T4, T7 | T4: set "Data stored on a disk or a backup" item i3-3-009bbb13 and "Data crossing a network between systems" item i3-3-c9e2e81c. T7: "Data a person has opened at least once before" is a non-term no reader weighs; replace it with "Data on removable media while someone carries it" (item i3-3-009bbb13), why: "Removable media holds stored data, which stays data at rest even while it is carried." |
| i3-3-08b20131.1 | match (sure) | PASS | | |
| i3-3-08b20131.2 | match (sure) | PASS | | |
| i3-3-08b20131.3 | match (sure) | FAIL | T4 | Set "Full-disk encryption on the cloud servers" item i1-4-75d0df84 and "TLS between each bank and the cloud" item i3-2-b1adb240. Replace "Masking the data on analysts' screens" (masking card, not yet taught at level 1, item null; .6 gives the same decoy its id at level 2) with "Database encryption of the combined records" (item i1-4-79e80afb), why: "Database encryption protects the stored files and backups; the training code reads the records decrypted in memory." |
| i3-3-08b20131.4 | match (sure) | FAIL | T7 | "That the model's output will be hashed" answers nothing the stem shows (a check on the enclave). Replace with "That the enclave's disk is encrypted at rest", why: "Disk encryption covers stored data; the check before a key is released confirms real enclave hardware running the expected code." |
| i3-3-08b20131.5 | match (sure) | FAIL | T1, T8 | T1: malware copying card numbers from a running program's memory although disks and links are protected is the chapter's data states Scenario paragraph (point-of-sale malware), renamed to a hotel. T8: same key (in use) and deciding fact (data taken from memory during processing) as .2. Drop .5 (card goes to 6; the short reason names the chapter scenario). |
| i3-3-08b20131.6 | match (sure) | FAIL | T4 | "Hashing the samples before analysis" names the hashing card with a qualifier and has item null. Set item i1-4-6f84eadd (hashing, taught in 1.4). |
| i3-3-413e22f2.0 | match (sure) | FAIL | T4 | "Copying data to sites in several regions" paraphrases the geographic dispersion card (i3-4-381665e2, 3.4, not yet taught) with item null. Replace with "Comparing two sign-in places with the time between them" (item i2-4-fb7f69a2), why: "Comparing sign-in places over time is impossible travel detection; it flags an account, it does not allow or block by place." |
| i3-3-413e22f2.1 | match (sure) | FAIL | T5, T7 | Three decoys open "They ..." and the key alone opens "A VPN ..."; the key is hedged ("can") beside definite decoys. Key: "They are fooled by a VPN or proxy that looks local". |
| i3-3-413e22f2.2 | match (fairly) | FAIL | T1 | A second check for sign-ins from outside the members' home states keeps the chapter's listed use "require extra verification from unusual places" and its decision. Drop .2 and keep .6 as the card's one access-by-location question. |
| i3-3-413e22f2.3 | match (sure) | FAIL | T1 | Phones whose feature switches by whether they are inside a building keep the chapter's geofencing listed use (a device unlocks data or features only inside a set area) and its decision; this is the rubric's own T1 fail case with the area renamed. Ask another geofencing decision, e.g. the camera lock trusts the phone's own GPS reading and a tester fakes it with an app: which weakness this shows ("A location the device reports can be faked"). |
| i3-3-413e22f2.5 | match (fairly) | FAIL | T1, T8 | T1: refusing requests from every other country keeps the chapter's example "blocking logins from countries with no staff" and its decision. T8: same key and deciding fact (access acted on by where the request comes from) as .2 and .6. Rewrite the artifact as the chain: line 1 "geoip: 81.2.69.160 -> GB", line 2 "rule: meter-readings may be stored only in us-east, us-west", line 3 "note: state privacy act applies to US customers' readings"; ask "Which line is a geographic restriction?" (key Line 2; geolocation is line 1, the law line 3). |
| i3-3-413e22f2.6 | match (sure) | FAIL | T8 | Same key and deciding fact (access allowed by where the person is) as .2 and .5. Passes once .2 is dropped and .5 rewritten as above; otherwise drop .6. |
| i3-3-e4630a19.0 | match (sure) | FAIL | T2, T4 | T2: same ask and key as 1.4 i1-4-e6e8fe7f.0 (encryption: reversible with the key). T4: the three decoys paraphrase the tokenization, hashing and masking cards with item null. Replace with ask "Which data states is encryption the main protection for?", key "At rest and in transit", decoys "In use only, while a program works on it" (i3-3-08b20131), "In transit only, never at rest" (i3-3-c9e2e81c), "At rest only, never in transit" (i3-3-009bbb13). |
| i3-3-e4630a19.1 | match (sure) | PASS | | |
| i3-3-e4630a19.2 | match (sure) | FAIL | T7 | "Geolocation of each upload" answers no situation in the stem. Replace with "Hashing the returns before upload" (item i1-4-6f84eadd), why: "A hash cannot be turned back, so the firm could not read its own returns." |
| i3-3-e4630a19.3 | match (sure) | PASS | | |
| i3-3-e4630a19.4 | match (sure) | FAIL | T2 | Same key (Encryption) and deciding fact (the original must be read back, protected from a stolen copy) as 1.4 i1-4-e6e8fe7f.4 and .9. Drop .4; add to the short reason "recovering the original points to encryption is asked by the 1.4 bank (e6e8fe7f.4, .9)". |
| i3-3-e4630a19.5 | match (sure) | FAIL | T7 | Two options are not details of the job at all ("Encrypted exports cannot be restored later", "The export should be hashed instead"). Replace them with artifact details a reader weighs: "The output file name ends in .enc" and "The job runs every night". |
| i3-3-e4630a19.7 | match (sure) | PASS | | |
| i3-3-e4630a19.8 | match (sure) | PASS | | |
| i3-3-e4630a19.9 | match (sure) | FAIL | T2, T8 | Same key (Encryption) and deciding fact (the receiver must recover the whole original) as 1.4 i1-4-e6e8fe7f.4 and this card's .4. Drop .9; card goes to 7 with the short reason above. |
| i3-3-a017f61f.1 | match (sure) | PASS | | |
| i3-3-a017f61f.2 | match (sure) | FAIL | T2 | A short value per file that matches for identical copies is the fixed-length, same-input-same-digest property 1.4 asks (i1-4-6f84eadd.0, .9); the rubric's own T2 fail case. The card's short reason also says 1.4 asks it. Drop .2 (card goes to 3). |
| i3-3-a017f61f.4 | match (sure) | PASS | | |
| i3-3-a017f61f.7 | match (sure) | PASS | | |
| i3-3-5cffdf3b.0 | match (sure) | FAIL | T5 | Three decoys open "It ..." and the key alone opens "The full value ...". Key: "It leaves the full value stored elsewhere". |
| i3-3-5cffdf3b.1 | match (sure) | PASS | | |
| i3-3-5cffdf3b.2 | match (sure) | PASS | | |
| i3-3-5cffdf3b.3 | match (sure) | PASS | | |
| i3-3-5cffdf3b.4 | match (sure) | FAIL | T1 | One group sees the last four digits and a privileged group sees full numbers from the same stored data: the chapter's own dynamic masking example (support agent vs privileged role), renamed to tellers and a fraud team. Drop .4. |
| i3-3-5cffdf3b.5 | match (sure) | FAIL | T2, T7 | T2: same key (masking) and deciding fact (show only part of a value) as 1.4 i1-4-95a8f79d.7 (and .0); the card's short reason names last-four display as 1.4's. T7: "Geographic restrictions" answers nothing on a screen layout. Drop .5. |
| i3-3-5cffdf3b.6 | match (sure) | FAIL | T1, T8 | T1: XXXX-XXXX-XXXX-7719 for one role and the full number for a privileged role is the chapter's dynamic masking example almost verbatim. T8: same key and deciding fact as .4. Rewrite so the deciding fact is new: the agent role sees "XXXX-XXXX-XXXX-7719" in the app, while a nightly export run by svc_export writes "6011 0000 0000 7719" to a shared CSV; ask "Which gap does this output show?", key "The export account holds the unmask right". |
| i3-3-5cffdf3b.7 | match (sure) | FAIL | T1, T2, T7 | T1: a copy handed out with names and numbers replaced by fictional ones for good is the chapter's static masking example (test database). T2: same deciding fact as 1.4 i1-4-95a8f79d.3 (nothing in the copy may lead back). T7: "Masking by role" and "Masking on export screens" are not real neighbouring terms. Drop .7. |
| i3-3-4e539371.0 | match (sure) | FAIL | T5 | Three decoys open "By ..." and the key alone opens "Through ...". Key: "By asking the tokenization system, which checks who asks". |
| i3-3-4e539371.1 | match (sure) | PASS | | |
| i3-3-4e539371.3 | match (sure) | PASS | | |
| i3-3-4e539371.6 | match (sure) | FAIL | T2 | Same key (only systems that need real numbers may de-tokenize) and deciding fact as 1.4 i1-4-27320b93.8 (permitted systems alone get the number back; a caller refused). Drop .6 (card goes to 4) and add 27320b93.8 to the short reason. |
| i3-3-4e539371.7 | match (sure) | PASS | | |
| i3-3-441adeab.0 | match (sure) | PASS | | |
| i3-3-441adeab.1 | match (sure) | FAIL | T4 | Set "Hiding a message inside an image file" item i1-4-7f91bf9e and "Encrypting the program's data files" item i3-3-e4630a19. Replace "Signing the code so changes are detected" (code signing, i4-1-2b131323, not yet taught, item null) with "Hashing the code so changes are detected" (item i3-3-a017f61f). |
| i3-3-441adeab.3 | match (sure) | FAIL | T7 | "To encrypt the files on the staff PC" answers a situation the stem never shows. Replace with "To hide that the script exists inside an image file" (item i1-4-7f91bf9e), why: "Hiding that data exists is steganography; this script is in plain view, only hard to read." |
| i3-3-441adeab.5 | match (sure) | PASS | | |
| i3-3-441adeab.7 | match (sure) | PASS | | |
| i3-3-a3ea2955.0 | match (sure) | FAIL | T4 | Set "Allowing access only from certain places" item i3-3-413e22f2 and "Hiding part of a value from viewers" item i3-3-5cffdf3b. Replace "Limiting who may open each file" (permission restrictions, taught after this card, item null) with "Replacing a value with a stand-in kept in a vault" (item i3-3-4e539371). |
| i3-3-a3ea2955.1 | match (sure) | FAIL | T7 | "How long records must be kept" is not an outcome any reader weighs for segmentation. Replace with "How long a breach goes unnoticed", why: "Spotting a breach is the job of monitoring; segmentation limits how much one breach reaches." |
| i3-3-a3ea2955.2 | match (sure) | PASS | | |
| i3-3-a3ea2955.3 | match (sure) | PASS | | |
| i3-3-a3ea2955.4 | match (sure) | PASS | | |
| i3-3-a3ea2955.5 | match (sure) | PASS | | |
| i3-3-a3ea2955.6 | match (sure) | PASS | | |
| i3-3-a3ea2955.7 | match (sure) | FAIL | T8 | Same deciding fact (card data sitting outside the payment segment) as .6, shown as an artifact. Rewrite the lines: "db-03 / segment: payment / data: card transactions", "fw-11 / allow payment-app -> db-03 tcp/1433", "fw-12 / allow corp any -> db-03 tcp/1433", "fs-04 / segment: hr / data: payroll files"; key Line 3, why: "Any corporate host can reach the card store, so the segment's deny-by-default boundary is gone." |
| i3-3-a3ea2955.8 | match (sure) | FAIL | T5 | The key alone repeats the stem's "moving ... claims data into". Key: "Placing the claims data in a dedicated database". |
| i3-3-a3ea2955.9 | match (sure) | FAIL | T7 | "Its own keys make the segment's backups smaller" is an off-topic outcome. Replace with "Its own keys protect its data while it is processed in memory", why: "Keys protect stored data; data being processed is decrypted in memory whichever key was used." |
| i3-3-00111565.0 | match (sure) | FAIL | T4 | The three decoys paraphrase sibling cards with item null. Set "Keeping sensitive data in separate stores" i3-3-a3ea2955, "Allowing or blocking access by country" i3-3-413e22f2, "Showing part of a value to staff" i3-3-5cffdf3b. |
| i3-3-00111565.1 | match (sure) | FAIL | T7 | "They reset each time the server restarts" is an absurd claim. Replace with "They hide part of each value from viewers" (item i3-3-5cffdf3b), why: "Hiding part of a value is masking; permissions decide whether someone gets in at all." |
| i3-3-00111565.2 | match (sure) | PASS | | |
| i3-3-00111565.3 | match (sure) | FAIL | T2 | Same key (scheduled access reviews / regular access recertification) and deciding fact (rights left over after people move jobs) as 2.1 i2-1-5d300acf.9 (found by grep, not in the 1.4 list). Drop .3; card goes to 9 with the reason "rights left after a job move are asked by the 2.1 bank (i2-1-5d300acf.9)". |
| i3-3-00111565.4 | match (sure) | FAIL | T5 | Three decoys open "The ..." and the key alone opens "Only ...". Key: "The rights are enforced only by the server's running system". |
| i3-3-00111565.5 | match (sure) | PASS | | |
| i3-3-00111565.6 | match (sure) | PASS | | |
| i3-3-00111565.7 | match (sure) | PASS | | |
| i3-3-00111565.8 | match (sure) | PASS | | |
| i3-3-00111565.9 | match (sure) | FAIL | T3, T4 | T3: the ask names "the permission restriction standard", which this stem never introduces (copied from .7); ask: "Which practice meets this?". T4: "File integrity monitoring on the files" is the FIM card (i4-5-4e1f521b, not yet taught) with item null; replace with "Hashing the files each night" (item i3-3-a017f61f), why: "A nightly hash shows whether a file changed; opening a file to read it changes nothing." |

## Short reasons (cards under 10)
| card | count | verdict |
|---|---|---|
| i3-3-ce081e9d | 8 | True as a reason to stop, but the card already asks single-state decisions it says belong to the state cards: .5 (TLS for data in transit) and .6 (threats to data at rest). |
| i3-3-009bbb13 | 6 | True: 1.4 asks stolen-device and encryption-level decisions (75d0df84, 415b3a42 and the level cards) and keeping a key apart from data (bcc5302a.3); e4630a19.5 asks it here. |
| i3-3-c9e2e81c | 7 | Partly true: the 1.4 transport encryption card (bc32a6d5) asks protocol and link choices. There is no 3.2 bank yet, so "belong to the 3.2 cards" is a plan, not a reuse. |
| i3-3-08b20131 | 7 | True (1.4 secure enclave card 75cb4b03 asks the phone enclave). If .5 is dropped (T1), the reason should also name the chapter's point-of-sale scenario. |
| i3-3-413e22f2 | 6 | Partly true: 2.4 i2-4-fb7f69a2 asks impossible travel, and the rented-server bypass is a chapter common confusion. "Location sign in decisions" are not asked by 2.4 (fb7f69a2 is about impossible travel only); they are asked three times on this card (.2, .5, .6). |
| i3-3-e4630a19 | 9 | Citations true (6f2d42bd escrow, bcc5302a.3 key beside data and rotation; 08dbfa2e is the private key card, related but not key handling for data). But the card itself asks the "key beside the data" decision (.5) the reason gives to 1.4, and "nine decisions remain" overstates: .4 and .9 repeat 1.4 e6e8fe7f.4/.9 and each other. |
| i3-3-a017f61f | 4 | Citations true (6f84eadd, 78ec4275, 34d63450, 78a01b95). The reason says fixed length is 1.4's, yet .2 asks it (T2). |
| i3-3-5cffdf3b | 8 | Citations true (95a8f79d .3 test copy, .0 and .7 partial display, .4 stored data). The card still asks two of the decisions it names as 1.4's: .7 (static copy) and .5 (partial display). |
| i3-3-4e539371 | 5 | Mostly true (27320b93 .9 vault target, .7 scope; tap to pay not checked in detail). .6 repeats 27320b93.8, which the reason does not name. |
| i3-3-441adeab | 5 | Mostly true, one wrong cite: Base64 is asked by the 1.4 encryption card (i1-4-e6e8fe7f.7), not a5317701. The card's .0 ("weak on its own") asks the decision the reason assigns to a5317701.5. .5 (a company's own shipped JavaScript) sits close to the chapter's shipped-code scenario, though it asks to read code. |

## Rubric gaps (not in the count)
1. **T1 and generic goal rows.** The rubric counts decision-table rows as listed uses, but a row like "Data crossing the internet must be private: TLS" has no concrete scene. Is a fresh scene that restates the row's goal a retelling? I passed: i3-3-ce081e9d.5 (TLS for a request read on a cafe network), i3-3-08b20131.6 (TEE plus memory limits for data being analysed), i3-3-e4630a19.4/.8, i3-3-00111565.5/.9.
2. **T1 and common confusions stated as rules.** A common confusion such as "data in use is the hardest state" has no situation to keep. I passed questions that apply one to a new case: i3-3-ce081e9d.7, i3-3-413e22f2.1, i3-3-e4630a19.3, i3-3-5cffdf3b.3, i3-3-a3ea2955.4/.5/.6, i3-3-00111565.1/.4.
3. **T1 when the situation is kept but the decision changes.** The rule needs situation AND decision, so these passed: i3-3-08b20131.2 (the chapter's cloud TEE scenario, asking for the state) and i3-3-5cffdf3b.2 (the chapter's last-four call centre, asking who keeps the unmask right).
4. **T2 wording conflict.** The rule paragraph fails "the same deciding property"; the lookup sentence needs "the same key AND the same deciding fact". The two disagree when an earlier bank asks the fix and this one asks the cause on the same fact. I passed these by the lookup sentence: i3-3-5cffdf3b.3 vs i1-4-95a8f79d.6 (filter queries infer masked values), i3-3-e4630a19.5 vs i1-4-bcc5302a.3 (key kept beside the data), i3-3-441adeab.0 vs i1-4-a5317701.5 (obfuscation alone can be undone; the card's own short reason says 1.4 asks it), i3-3-e4630a19.2 vs i1-4-e6e8fe7f.5 (cloud provider staff must not read; owner holds the key), i3-3-e4630a19.8 vs i1-4-a5317701.5 (home-made fixed substitution). Inside the objective: i3-3-ce081e9d.3 vs i3-3-08b20131.2 (a host or provider admin copying a running VM's memory: cause vs state).
5. **T2 for definition questions.** An overlapping card's definition question repeats the earlier card's definition almost by necessity (i3-3-e4630a19.0 vs i1-4-e6e8fe7f.0). I counted it, since the lookup list says a definition's ask is its decision; oversight may want a rule.
6. **T2 outside the lookup list.** The list covers only 1.4. The grep of `bank/2-*.json` found one same-key reuse (i3-3-00111565.3 vs i2-1-5d300acf.9), counted, and near misses on a different key (i3-3-ce081e9d.5 and i3-3-c9e2e81c.5 vs i2-2-14b90d03.3, cafe and hotel Wi-Fi sniffing; i3-3-c9e2e81c.3 vs i2-3-75b00eaa.3, clear text on an internal network), passed. A generated list for the 2.x banks would make this a lookup.
7. **Classification questions built from table rows** (select-two or "which goal fits") are not covered: i3-3-ce081e9d.6, i3-3-e4630a19.7, i3-3-a017f61f.1, i3-3-a3ea2955.8 passed.
8. **T4 with C16 on definition questions.** "Pick a decoy the lesson has taught" removes the natural sibling definitions when the siblings come later in the lesson (i3-3-c9e2e81c.1's data in use option). The rubric does not say whether a definition may wait until its siblings are taught.
9. **T5 "distinctive" is undefined.** Passed: i3-3-c9e2e81c.7 (ask "copy", key "The network copy"), i3-3-08b20131.4 (stem "running", key "runs"), i3-3-e4630a19.5 (artifact "key file", key "key ... file", but a decoy echoes "AES-256" too).
10. **A question that asks what its own card's short reason gives to another bank** is not a rubric type. It overlaps T2 in i3-3-a017f61f.2, i3-3-5cffdf3b.5/.7 (counted there) but not in i3-3-441adeab.0 or i3-3-e4630a19.5 (passed under gap 4).

## Fact notes (not in the count)
None plainly wrong. One judgement call a learner may question: i3-3-c9e2e81c.7 treats tapes in a courier van as data at rest, which matches the chapter's "removable media are data at rest", while some study material calls physically shipped media "in transit". It is consistent with i3-3-c9e2e81c.1 and i3-3-ce081e9d.6.
