# Bank 2.4: review A1, round 2 (the 47 rewritten questions)

Date: 2026-12-06. Reviewer: independent (did not write or fix these). File read: `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`, no edits to the bank, stamps or any other file.
Related: [review A1](bank-2-4-review-a1.md), [fixes A1](bank-2-4-fixes-a1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md), [review brief](../../dev/careers/briefs/bank-review-brief.md), [calibration](2026-11-26-giveaway-calibration.md).

Facts checked against the course text `dev/careers/out/next/knowledge/d2b.md` section 2.4 and the cards in `dev/careers/out/next/security-plus-sy0-701.json` (i2-4-7f6b3bb0, i2-4-0e97f8b5, i2-4-cb64fc0e, i2-2-867735a5), plus the other banks for reuse (1-2, 2-2, 2-4). No new web sources were read this round; the UAC fact (S5) and the Secure Boot fact (S6) come from review A1's source list.

## Totals
- Checked: 47. PASS both p1 and p3: 30. FAIL: 17 (p1 only: 4; p3 only: 13; both: 0).
- Tell standard: the calibration line. STRONG (a non-knower lands on the key alone) = FAIL; WEAK (narrows to two) or INHERENT (the key is the plain meaning of the term or object tested) passes with the reason written.

## Hash check
Each id was rev 2 at start and at end, and the sha256 of each question object (first 12 hex) was unchanged between the start and the end of this review (start and end lists identical; file sha256 `02c5fa1e9142aac7...` at start).

## Verdicts

| id | rev | p1 | p3 | reason |
|---|---|---|---|---|
| i2-4-0e97f8b5.5 | 2 | PASS | PASS | Line 4 shows the condition trigger; other lines are evidence of ransomware, worm, rootkit. Artifact shows evidence, all lines marked. |
| i2-4-0e97f8b5.6 | 2 | PASS | FAIL | STRONG: the key is the only hedged option ("can"); A is an absolute, C and D are odd rules. A non-knower lands on it (solver flag). Fix 1. |
| i2-4-0e97f8b5.9 | 2 | PASS | PASS | Chapter table: virus and worm by spreading. INHERENT: "spread" is the plain meaning of virus and worm to a lay reader; Trojan is the real near decoy. |
| i2-4-cf13f8ad.1 | 2 | PASS | PASS | Chapter: availability first. Confidentiality and Integrity are real rivals; Accountability is filler but the set narrows only to two or three. |
| i2-4-cf13f8ad.6 | 2 | PASS | PASS | vssadmin shadow deletion is the listed step; line 2 is a fair rival. WEAK ("delete" hints). |
| i2-4-cf13f8ad.7 | 2 | PASS | FAIL | STRONG (pattern 1): all three decoys are contradicted by the stem's own "restores every file ... from tested offline backups" (solver flag). Fix 2. |
| i2-4-cf13f8ad.8 | 2 | FAIL | PASS | Why of "Secure Boot on every PC" says "ransomware runs after startup as a normal program": some known ransomware strains overwrite the disk's boot record and act at the next startup (reviewer's general knowledge, not re-read from a source this round), so the general claim is risky; the fix makes the why true without that claim. Options themselves are fine. Fix 3. |
| i2-4-96a9b23a.5 | 2 | PASS | PASS | Lines 3 and 4 are the listed indicators; line 5 is a fair benign decoy. |
| i2-4-96a9b23a.7 | 2 | PASS | FAIL | STRONG (pattern 2): the key "The same rights the user gave it" restates "approved its prompt to run as administrator", and that detail also names option B away (solver flag). Fix 4. |
| i2-4-96a9b23a.9 | 2 | PASS | FAIL | STRONG (pattern 2): the key "Standard user rights for daily work" is the direct inverse of the stem's "administrator accounts every day" (solver and writer flag). Fix 5. |
| i2-4-2b3c7b1d.4 | 2 | PASS | PASS | Line 1 mirrors the chapter's mini example, which rewards having learned it; it is evidence, not a verdict, and lines 3 and 4 are real rivals (beacon, exfiltration). INHERENT for a non-knower ("worm" = many hosts). |
| i2-4-2b3c7b1d.5 | 2 | PASS | PASS | Chapter: worm traffic can degrade availability. Stem rules out only B; C (outside flood) and D stay open to a non-knower. WEAK. |
| i2-4-2b3c7b1d.7 | 2 | PASS | PASS | Chapter steps 2: flaw or default password. Decoys need knowledge (that a worm needs no user) to rule out. |
| i2-4-2b3c7b1d.9 | 2 | PASS | PASS | Line 3 is the only infection with no user action; the contrast is the evidence the course teaches. INHERENT. |
| i2-4-dae45351.3 | 2 | FAIL | PASS | CONTESTED inside this bank: decoy A "Preinstalled by the PC maker as extras" (why: "not spying") is contradicted by dae45351.8, whose key calls a preinstalled shopping assistant spyware. Also a hotel front desk PC repeats bfab7689.5. Fix 6. |
| i2-4-dae45351.6 | 2 | FAIL | PASS | CONTESTED: hourly posts of 2 to 3 KB to one address are "tiny and regular", the chapter's own cue for C2 beaconing (botnet section scenario); only the contrived urls=/forms= fields lean to spyware (solver not confident). Fix 7. |
| i2-4-2110785a.0 | 2 | PASS | PASS | INHERENT: "bloatware" means unneeded software to a lay reader; decoys are real neighbors. |
| i2-4-2110785a.2 | 2 | PASS | PASS | Chapter fix is removal; the rebuild contest from A1 is gone. INHERENT ("nobody uses" leads to remove, the plain meaning of the fix). Optional: the key (29 characters) is shorter than the 40-character decoys; "Uninstall the programs on every laptop" (38) would even it. |
| i2-4-2110785a.6 | 2 | PASS | PASS | Chapter: rarely patched because nobody knows it is there. Stem rules out only A; C and D stay open. WEAK. |
| i2-4-2110785a.8 | 2 | PASS | PASS | Bundled extras = bloatware; Trojan is a real rival. The search toolbar contest from A1 is gone. |
| i2-4-2110785a.9 | 2 | PASS | FAIL | The stem's role is "An attacker", not a defender's role, and the scene sits at a print shop like c096651a.8, c096651a.5 and three other 2.x questions (writer's own weak list). Fix 8. |
| i2-4-c096651a.6 | 2 | PASS | PASS | The log shows other files infected after one opened: virus. "Macro" now sits only in the detection name, which is evidence. INHERENT. |
| i2-4-c096651a.8 | 2 | PASS | PASS | Chapter's defense list. Firewall and FDE are plausible to a non-knower. Print shop is only an industry repeat here, decision differs. |
| i2-4-bfab7689.5 | 2 | PASS | FAIL | STRONG (pattern 1): "reimaged" names the extensions away, "wired" names the Wi-Fi option away, "at that PC" names DNS away (solver flag). Fix 9. |
| i2-4-bfab7689.6 | 2 | PASS | PASS | The hook call is the course's listed indicator; "KEYBOARD" in it is real evidence, INHERENT to a keylogger. The API name is real (A1 S4). |
| i2-4-bfab7689.7 | 2 | PASS | PASS | Chapter: software hook or hardware device. Keys are a little longer (44, 40) but D is 39; decoys are real look-alikes. WEAK. |
| i2-4-65272121.4 | 2 | PASS | PASS | Chapter: custom code usually has no signature. Only D is ruled out by the stem; memory-only and kernel stay open to a non-knower. |
| i2-4-65272121.5 | 2 | PASS | PASS | BEST is justified: Trojan partly true, edge names the stressed feature (chapter "Common confusions"). |
| i2-4-65272121.6 | 2 | PASS | PASS | Line 41 condition plus wipe; decoys need knowledge. |
| i2-4-65272121.7 | 2 | PASS | FAIL | The key (53) is the longest option, the most complete-sounding (solver flag); with C ruled out by the stem, length decides. Fix 10. |
| i2-4-65272121.8 | 2 | PASS | FAIL | "Before a planned round of layoffs" points a non-knower straight to the account-disabled key, which is also the longest option (56). Stem also close to 65272121.3 (scripts and scheduled jobs before it can trigger). Fix 11. |
| i2-4-1cc7ed5a.3 | 2 | PASS | PASS | Chapter mini example. A non-knower may well pick the installed antivirus; C (firewall capture) is a fair rival. WEAK. |
| i2-4-1cc7ed5a.4 | 2 | PASS | PASS | "Firmware, not disk" rules out only B; antivirus and Secure Boot stay open. INHERENT (reflashing is the plain cleanup of firmware). S6. |
| i2-4-1cc7ed5a.8 | 2 | PASS | PASS | Two listed indicators; decoys are real neighbors' indicators. |
| i2-4-1cc7ed5a.9 | 2 | PASS | FAIL | The key (48) is the longest by five characters and the odd list out (solver flag). That it is the only system-layer list is INHERENT to "rootkit"; the length is not. Fix 12. |
| i2-4-7f6b3bb0.1 | 2 | PASS | FAIL | STRONG (pattern 3): every decoy downplays physical risk ("mostly need an insider", "mainly availability", "make badge risks minor") beside one serious key (solver flag). Fix 13. |
| i2-4-7f6b3bb0.2 | 2 | PASS | PASS | Needs the three attacks; C and D both mix families, so form narrows only to two. |
| i2-4-7f6b3bb0.3 | 2 | PASS | PASS | B and C are "any" rules, but A (ownership) stays a plausible rival, so it narrows to two. WEAK. |
| i2-4-7f6b3bb0.5 | 2 | FAIL | PASS | CONTESTED: decoy "A visitor followed staff through a door" (tailgating) is a physical attack in much general prep; the question holds only by the course's own grouping (solver not confident). Fix 14. |
| i2-4-7f6b3bb0.8 | 2 | PASS | PASS | Lines 3 and 4 together are the chapter's indicator ("camera footage that does not match the badge holder"). A borrowed or stolen badge also fits line 4, but no option offers it and "point to" asks for indicators, not proof; the answer holds either way. |
| i2-4-7f6b3bb0.9 | 2 | PASS | FAIL | No role in the stem; the ask "Which label does the course give" leans on the course's grouping (solver not confident). The set itself holds either way (no option fits better), so the fix only adds a role and an ask that does not depend on the course's wording. Fix 15. |
| i2-4-cd6298dd.3 | 2 | PASS | FAIL | STRONG (pattern 1): every decoy acts at the curb, the front door or on badges, which "forcing the door" and "that last step" rule out; the key alone shares "rack" with the stem (solver flag). Fix 16. |
| i2-4-cd6298dd.5 | 2 | PASS | PASS | Glass break plus no badge read = force; 07:30 badge read keeps cloning a fair rival. INHERENT. |
| i2-4-cd6298dd.6 | 2 | PASS | FAIL | STRONG (pattern 1): "forced entry" names both badge options away, temperature is off topic, and "nothing missing" leads to "something added" (solver flag). Fix 17. |
| i2-4-e8724fb2.3 | 2 | PASS | PASS | Anti-passback and log review are real cloning defenses the course lists, so the knower must pick the one that acts at the read. INHERENT for a non-knower ("shielded"). |
| i2-4-e8724fb2.4 | 2 | PASS | PASS | Chapter "frequency alone does not decide it"; D is the real trap, so form narrows to two. |
| i2-4-e8724fb2.7 | 2 | PASS | PASS | Two listed defenses; photos and logs are real controls that act later. WEAK. |

## Fixes (exact text; options at most 60 characters, no dashes, no new acronyms in options)

### Fix 1: i2-4-0e97f8b5.6
- kind "scenario", level 2, pick 1, word "", runner null, edge null.
- stem: "Two malware analysts at a tile maker label the same sample. One calls it a Trojan because it came inside a free label printing tool; the other calls it a rootkit because it hides its files from the system."
- ask: "Which statement matches the course?"
- options:
  - "Both fit; each names a different feature" (ok, item i2-4-0e97f8b5), why: "Malware is often blended: the disguised tool is the Trojan part and the hiding is the rootkit part, so each label names a real feature."
  - "Trojan, because delivery decides the type" (item i2-4-96a9b23a), why: "Delivery names the Trojan part only; the hiding it does is a rootkit's feature too."
  - "Rootkit, because stealth decides the type" (item i2-4-1cc7ed5a), why: "Stealth names the rootkit part only; arriving inside a wanted tool is a Trojan's feature too."
  - "Neither; the payload decides the type" (item null), why: "Payload names types such as ransomware and spyware; the features shown here are disguise and stealth."
- detail: "came inside a free label printing tool"
- explain: "Real malware is often blended: a Trojan can install a rootkit. The Trojan names the delivery and the rootkit the hiding, so answer with the feature the question stresses."

### Fix 2: i2-4-cf13f8ad.7
- stem: "A furniture store hit by double extortion ransomware restores every file the same day from tested offline backups. The owner asks the store's IT contractor where things stand."
- ask: "Which statement matches the course?"
- options:
  - "The gang still holds a copy it can leak" (ok, item i2-4-cf13f8ad), why: "In double extortion the gang copies data out before encrypting; backups bring files back but cannot take that copy back."
  - "Paying now would get the gang's copy deleted" (item null), why: "Nothing forces the gang to delete the data it stole, whether or not the store pays."
  - "The restore also ends the breach costs and duties" (item null), why: "Stolen data adds breach costs and legal duties that restoring files does not remove."
  - "The files were encrypted twice, once per demand" (item null), why: "Double extortion means two threats, locked files and a leak of stolen data, not two rounds of encryption."
- detail: "double extortion ransomware" (unchanged).
- explain: "In double extortion the gang steals data, then encrypts. Offline backups fix availability, but the stolen copy can still be leaked, and paying does not force the gang to delete it."

### Fix 3: i2-4-cf13f8ad.8
- Option "Secure Boot on every PC", new why: "Secure Boot checks code at startup; it does not stop ransomware getting in or spreading between running PCs." Nothing else changes.

### Fix 4: i2-4-96a9b23a.7
- stem: "An IT lead at an accounting firm finds that the same tax calculator, with a Trojan hidden inside, was run on two PCs: by a partner who approved its prompt to run as administrator, and by a clerk with a standard account."
- ask: "Which statement about the hidden code matches the course?"
- options:
  - "It could reach more on the partner's PC" (ok, item i2-4-96a9b23a), why: "A Trojan runs with the rights of the user who runs it, so the partner's approval gave it administrator access the clerk's account could not."
  - "It had the same reach on both PCs" (item null), why: "The hidden code inherits each user's rights, so the partner's administrator approval gave it more."
  - "It got kernel rights on both from the installer" (item null), why: "Kernel-level access is what a rootkit seeks; nothing here gives the code more than each user's rights."
  - "It needed a flaw before it could do anything" (item null), why: "A Trojan the user runs starts with that user's rights at once; no flaw is needed."
- detail: "by a partner who approved its prompt to run as administrator, and by a clerk with a standard account"
- explain: "A Trojan runs with the rights its user gives it. The partner's approval handed it administrator access; on the clerk's PC it had only standard rights."

### Fix 5: i2-4-96a9b23a.9
- stem: "A CISO at a tour operator wants to limit the damage a Trojan can do once a staff member runs one."
- ask, options, whys, explain: unchanged.
- detail: "limit the damage a Trojan can do once a staff member runs one"

### Fix 6: i2-4-dae45351.3
- stem: "A help desk lead at a car rental firm traces spyware on counter PCs back to how it arrived."
- Option A (was "Preinstalled by the PC maker as extras") becomes "A login with the PC's default password" (item null), why: "Guessing default passwords is how some worms and botnets reach devices; the course does not give it as a way spyware arrives."
- detail: "traces spyware on counter PCs back to how it arrived"
- Everything else unchanged.

### Fix 7: i2-4-dae45351.6
- artifact lines (type log, mark [0,1,2,3]):
  - "09:00:12 host=sales-ws07 POST 203.0.113.50/c urls=31 forms=2 14 KB"
  - "10:00:11 host=sales-ws07 POST 203.0.113.50/c urls=24 forms=0 9 KB"
  - "10:14:40 host=sales-ws07 GET intranet.example/home 40 KB"
  - "11:00:13 host=sales-ws07 POST 203.0.113.50/c urls=40 forms=5 18 KB"
- Option A "Spyware" why: "Each post carries the pages visited and the forms filled in since the last one, and grows with them: covert collection and reporting."
- Option B "Botnet beaconing" why: "A beacon is a tiny, regular check-in for orders; these posts grow with the pages and forms they carry."
- detail: "urls=31 forms=2 14 KB"
- explain: "Spyware sends what it collects out periodically, often over normal web traffic so it blends in. These posts grow with the pages visited and the forms filled in, which is collection; a beacon is a tiny, regular check-in for orders."
- Stem, ask, options C and D unchanged.

### Fix 8: i2-4-2110785a.9
- stem: "A vulnerability analyst at a sign maker learns that an intruder gained system rights through a flaw in a vendor support tool. The tool came preinstalled on the company's PCs and was never used."
- detail: "came preinstalled on the company's PCs and was never used"
- Ask, options, whys, explain unchanged.

### Fix 9: i2-4-bfab7689.5
- stem: "A security analyst at a hotel reimaged the front desk PC after guests' passwords typed there leaked. A week later, passwords typed at that PC are leaking again."
- ask: "What should the analyst check NEXT?" (word "NEXT")
- options:
  - "Any device on the keyboard cable" (ok, item i2-4-bfab7689), why unchanged: "A hardware keylogger needs no software and survives reimaging, so a physical inspection is the next step."
  - "The antivirus signature version on the PC" (item null), why: "Antivirus scans software; a device between keyboard and PC puts nothing on the PC for it to find."
  - "The strength of the guests' passwords" (item null), why: "A keylogger captures the password as typed, so a stronger one leaks the same way."
  - "The hotel's public DNS records" (item null), why: "Changed DNS records would redirect every visitor, not capture what is typed at one PC."
- detail: "A week later, passwords typed at that PC are leaking again" (unchanged); explain unchanged.

### Fix 10: i2-4-65272121.7
- Key option text: "Remove the code and check his other jobs" (was "Remove the code and review his other scripts and jobs"), why: "Removing the code stops it firing, and his other scripts and jobs may hold more planted code."
- edge: "A backup softens the blow, but only removing the code, and checking his other jobs, keeps it from firing."
- Everything else unchanged.

### Fix 11: i2-4-65272121.8
- stem: "A threat hunter at a shipping firm writes the search list for a hunt for planted code."
- Key option A text: "Tasks that check whether accounts are disabled" (was "Scheduled tasks that check whether accounts are disabled"), why unchanged.
- detail: "a hunt for planted code"
- Ask, other options, whys, explain unchanged.

### Fix 12: i2-4-1cc7ed5a.9
- Key option text: "Kernel, hypervisor, firmware or boot" (was "User space, kernel, hypervisor, firmware or boot"), why: "The course lists the kernel, a hypervisor, firmware and the boot process (a bootkit), as well as user space."
- Everything else unchanged.

### Fix 13: i2-4-7f6b3bb0.1
- ask unchanged: "Which statement about physical attacks matches the course?"
- options:
  - "Physical access can undo firewalls and passwords" (ok, item i2-4-7f6b3bb0), why unchanged.
  - "Physical attacks are defined by the use of force" (item null), why: "RFID cloning and environmental attacks use no force; the group covers attacks on physical security."
  - "Physical attacks need the attacker on site" (item null), why: "An environmental attack can come through a network login to a building controller, with nobody on site."
  - "Badge logs reveal cloned badges at a glance" (item null), why: "A cloned badge logs as a valid, known badge, so the log hides the breach behind a trusted identity."
- explain: "Physical access often defeats digital controls: a stolen unencrypted drive or a device in an open switch port undoes firewalls and passwords. Not every physical attack uses force or needs the attacker on site, and a cloned badge logs as a valid one."

### Fix 14: i2-4-7f6b3bb0.5
- Option D (was "A visitor followed staff through a door") becomes "A caller posing as the help desk got a reset" (item i2-2-867735a5), why: "A phone call that tricks staff is social engineering, not one of the physical attacks."
- explain: "The course lists three physical attacks: physical brute force, RFID cloning and environmental attacks. Password guessing, a phone impersonation and ransomware fall under other headings."
- Everything else unchanged.

### Fix 15: i2-4-7f6b3bb0.9
- stem: "A security officer at a records warehouse sees one valid badge read at the loading door at 07:02, while the camera shows two people entering on it. The second person never badged."
- ask: "Which of these labels fits the second person's entry?"
- Option "Social engineering" why: "Slipping in behind someone who badged, tailgating, works on a person opening the door rather than on force or a copied badge, which is why it is grouped with social engineering."
- detail: "The second person never badged"
- explain: "Tailgating, following someone through a door, works on people rather than on the lock or the badge, so it is grouped with social engineering. None of the three physical attacks fits: nothing was forced, no badge was copied and no building system was touched."
- Other options and whys unchanged.

### Fix 16: i2-4-cd6298dd.3
- stem and ask unchanged.
- options:
  - "Locked cages and racks" (ok, item i2-4-cd6298dd), why: "A locked rack is one more barrier the intruder must force once inside, which costs time."
  - "Encryption on the drives in the rack" (item null), why: "Encryption keeps the data unreadable after theft; it does not slow anyone pulling the drives."
  - "A camera aimed at the rack" (item null), why: "A camera records who took the drives; it puts nothing in the way."
  - "Asset tags on every drive" (item null), why: "Tags help track hardware later; they do not slow its removal."
- explain: "Defenses against physical brute force: reinforced doors, bollards against vehicles, locked racks, alarms and cameras, plus encrypted drives so stolen hardware yields no data. Of these, the locked rack is the barrier that costs the intruder time."
- detail unchanged ("pulled two drives from a rack"). Remaining tell is INHERENT (a lock is the plain meaning of slowing).

### Fix 17: i2-4-cd6298dd.6
- stem: "After a forced entry overnight at a radio station, IT checks the inventory: no equipment is missing, and the door is repaired."
- ask unchanged: "What should IT check NEXT?" (word "NEXT")
- options:
  - "Search racks and ports for added devices" (ok, item i2-4-cd6298dd), why: "Once inside, an intruder may plant devices or reach consoles, so a sweep for added hardware comes next."
  - "Close the incident, since nothing was taken" (item null), why: "Nothing missing does not mean nothing happened: an intruder can plant devices or use consoles."
  - "Change the badge codes for that door" (item null), why: "The door was forced, not opened with a badge, so new badge codes do not address what the intruder may have left."
  - "Restore the station's servers from backup" (item null), why: "Nothing yet shows the servers were changed; first find out what the intruder touched or left."
- detail: "no equipment is missing"
- explain unchanged.

## Still weak after these fixes (not FAIL)
- cd6298dd.3 (Fix 16) and 7f6b3bb0.5 (Fix 14) keep INHERENT tells: a lock slows, and the two physical-sounding reports are physical. Any non-contested decoy set keeps that.
- 7f6b3bb0.8: a camera mismatch also fits a borrowed badge; passes because no option offers that reading.
- dae45351.6 (Fix 7): the urls=/forms= fields are not what a real proxy logs; read as decoded post content. If the build or a later reader objects, replace them with a body summary such as "body: 31 visited URLs, 2 form entries".
- The writer must rerun `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json` after applying: item ids marked null above were chosen to avoid C16 level problems, but C10/C25 warnings on the new texts were not run by this reviewer.
