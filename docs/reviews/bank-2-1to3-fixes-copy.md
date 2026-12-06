# Bank 2.1 to 2.3: scenario copy fixes

What this is: the fix log for the questions in objectives 2.1, 2.2 and 2.3 that the sweep in
[bank-2-1to3-scenario-copy-sweep.md](bank-2-1to3-scenario-copy-sweep.md) flagged as retelling a chapter scenario,
worked example or common confusion from `dev/careers/out/next/knowledge/d2a.md`. Same format as
[bank-2-4-fixes-copy.md](bank-2-4-fixes-copy.md).

Each question was judged again against the chapter before any change. A COPY was rewritten so it tests the same card
and the same kind of decision in a different setting, actor, system and clue form. A CLOSE was kept unchanged.
In every rewrite, `id`, `item`, `level`, `kind`, `pick`, `word`, and runner/edge/partly agree. Level 1 decoys keep
their original card ids.

The rewrites are three fix modules, kept outside the repo and applied only to a private copy of the source:
- `<scratchpad>/cw4/fixes-2-1.mjs`: 19 ids
- `<scratchpad>/cw4/fixes-2-2.mjs`: 25 ids
- `<scratchpad>/cw4/fixes-2-3.mjs`: 19 ids

## Rewritten (63)

The 59 flagged ids, the two table-row questions (judged COPY), and two of the five extra 2.3 artifact questions.

| id | verdict | chapter passage it retold | new situation | departure |
|---|---|---|---|---|
| i2-1-765d31b4.8 | COPY | the APT and espionage scenes (defense contractor, two years, custom tools, no demands, designs taken) | a mobile carrier's core network, nothing taken, hidden access kept ready to cut service (prepositioning) | none |
| i2-1-75573ecf.8 | COPY | the worked example (identical requests, one tool user agent) | an IDS view of a public exploit fired unchanged, with its sample placeholder, at a product the site does not run | none |
| i2-1-b0dd9537.8 | COPY | (borderline) the city ransomware note | a police summary of a seized card-selling server: payroll of 30, price list, profit split | none |
| i2-1-2cf358a6.2 | COPY | the sales team spreadsheet linked to personal accounts | hearing aid clinic audiologists put their own storage box on the network because the approved share fills up | none |
| i2-1-34d297c4.3 | COPY | the clerk who copied payroll a skilled outside group failed to reach | a water park ticket office supervisor copies the pass holder list with his own login while perimeter tools log nothing | ask now: which attribute explains why the perimeter tools never came into play (key unchanged: internal or external position) |
| i2-1-34d297c4.8 | COPY | rebuilt the comparison table's shadow IT row word for word | a property firm's register entry: payroll staff, a survey service paid on a manager's card, sign-up skill only | none |
| i2-1-f924dd16.8 | COPY | restated the comparison table's resources column | a register of concrete resource lines; the wrong one gives an unskilled attacker multi-year rented relay servers | none |
| i2-1-be91575f.2 | COPY | the worked example's few megabytes a day, gigabytes overnight | a printer's scan-to-email feature | none |
| i2-1-7441fae3.2 | COPY | (borderline): the defense contractor intruder hidden two years deleting logs | audio from a mayor's office | none |
| i2-1-aacde5b1.2 | COPY | the board messages posted unless paid | a letter threatening to report records to a regulator | none |
| i2-1-aacde5b1.5 | COPY | keyed the chapter's rebuttal of espionage | engineering school grade records copied Monday, the dean offered deletion for a fee Thursday | ask now: which event turned the theft into blackmail |
| i2-1-aacde5b1.6 | COPY | (borderline): "Pay us, or we sell it and tell the press" with the chapter's answer pair | an outsider outside the bug bounty program threatening to publish a flaw unless paid a "research fee" | none |
| i2-1-aacde5b1.4 | COPY | (borderline): the city ransom note's leak threat | a leak site listing, no encryption | none |
| i2-1-32e687a4.4 | COPY | the bank site flooded with a manifesto | files locked to force a policy change, no money asked; runner is now blackmail (the pressure method) instead of service disruption | runner is now Blackmail (partly) instead of service disruption |
| i2-1-a602bca1.2 | COPY | two days after a firing, a still-active account deletes files | a freelancer whose invoice was refused replaces a page with a personal accusation | none |
| i2-1-a602bca1.4 | COPY | the termination, VPN login and deletion as a log | a dismissed editor's forum post leaking payroll | none |
| i2-1-065ea13c.2 | COPY | power grid malware during a conflict traced to the military | a naval blockade, the blockading navy claims a port outage itself | none |
| i2-1-065ea13c.3 | COPY | Turned the chapter's one-line confusion (a criminal outage of a power company) into the scene | students flooding a tax site for fun during a border conflict | none |
| i2-1-065ea13c.4 | COPY | the chapter scene as a government advisory | an incident timeline at a satellite ground station firm | none |
| i2-2-8b495cdb.6 | COPY | a coworker's chat account sends a "shared budget file" link | an old thread hijacked late at night, with the account's password changed from a new device | none |
| i2-2-691ab9ea.6 | COPY | an emailed invoice SVG opens a sign-in page | an SVG profile picture on a company intranet running script in every viewer's browser | none |
| i2-2-ca2f801f.6 | COPY | a "service desk" caller gets a push prompt approved | a cloned executive voice gets a transfer released | none |
| i2-2-5e6ce1db.7 | COPY | malware on a factory (here water plant) network with no internet connection | a tally computer with its network ports disabled, files moved by hand | none |
| i2-2-8b31aa6a.2 | COPY | a chat program on 3,000 laptops, patch pushed to each | a driver fixed on one server while the flaw stays on each packing PC | ask reworded for a driver |
| i2-2-52b7c44c.2 | COPY | near word for word: an old OS on a lab workstation, vendor says no fix | a scanner finding on a database whose maker's advisory lists fixes only for newer versions | none |
| i2-2-3daafe07.6 | COPY | a small device behind a printer on an active wall jack | a mini computer on the spare network port of a desk phone in an empty office | none |
| i2-2-e2b7ce9e.3 | COPY | a manager's contacts appear on a stranger's laptop after a train journey, never paired | a phone left discoverable by a street window; a scammer later quotes its contacts and texts | none |
| i2-2-0ea4ef17.9 | COPY | with the chapter's rebuttal built in: an internet scan shows a remote admin service nobody uses from outside | a configuration review finds a leftover port forward to an internal database | none |
| i2-2-d05d1d80.2 | COPY | (borderline) with the chapter's rebuttal: current devices still on their factory login | a vendor manual found online opens every car wash kiosk | none |
| i2-2-de32c64f.2 | COPY | forty businesses on one IT support company's remote tool | one clinic finds the MSP's technician account creating admin accounts at night, and the MSP confirms a breach | none |
| i2-2-867735a5.2 | COPY | (borderline): a caller posing as a senior manager pressing for action "before the board meeting" | a voicemail from a self-named state inspector with a one-hour deadline | none |
| i2-2-867735a5.6 | COPY | Restated the chapter's rebuttal ("no system flaw was used") over its voice scene | a stranger at a trade fair borrows an unlocked laptop | dropped the stem's "no software flaw" rule-out |
| i2-2-9587385b.2 | COPY | one person gets an email naming her real work item and a sign-in page (the finance director's audit) | four dispatchers each named with their own route, asked to confirm a timesheet login | none |
| i2-2-9587385b.4 | COPY | the worked example (trusted name buried at the start of a longer domain) | link text and target on two unrelated domains | none |
| i2-2-9587385b.8 | COPY | the chief executive and her real board vote (the chapter's whaling aside) | an architecture firm's managing partner and yesterday's stadium bid | none |
| i2-2-ae80dcbc.7 | COPY | a spoofed fraud desk call to stop a charge, a code read aloud | an automated shutoff call that takes a card number by keypad | none |
| i2-2-57f77aca.4 | COPY | the toll notice text and the worked example's short link | a carrier loyalty reward text | none |
| i2-2-57f77aca.8 | COPY | (borderline): the two keyed lures were the chapter's toll and parcel texts | other text lures | none |
| i2-2-95ceb31a.2 | COPY | new accounts post one claim with a lab report that does not exist | a rival's account posts a fake breach "sample" of invented card numbers | none |
| i2-2-04f1fe75.2 | COPY | (borderline): a uniformed courier talks past the front desk (the chapter's utility vest scene) | a man in a hotel uniform asks the night clerk for a master key card | none |
| i2-2-127e20b6.2 | COPY | several firms' staff infected from a real trade association site | a café ordering site next to a government agency, serving code only to the agency's network | none |
| i2-2-127e20b6.4 | COPY | (borderline): engineers at parts makers infected from their professional site | a weather briefing site used by agricultural pilots | none |
| i2-2-7c218a79.2 | COPY | an email with a streaming service's logo and a failed payment | QR stickers with a parking app's logo | none |
| i2-2-3508513c.8 | COPY | (borderline): one letter doubled, a page with the vendor's logo (the chapter's confusion) | customers on phones with two letters swapped, reported to a support desk | none |
| i2-3-61f00942.5 | COPY | one program writes into another's memory and starts a thread; the target then talks out | a scan of a running signed helper finds code backed by no file inside a signed helper whose own file is unchanged | none |
| i2-3-703cc06a.2 | COPY | the chapter's 64 byte name copied with no length check | an electric bike display copying a paired phone's name into a 32 character field | none |
| i2-3-703cc06a.5 | COPY | the worked example (instruction pointer 0x41414141) | a crash record giving buffer size, bytes copied and which input bytes landed in the return address | none |
| i2-3-5fd5cff8.4 | COPY | the worked example (temporary file swapped for a link after the access check) | a gift card balance spent between a kiosk's check and its charge | options reworded for the card balance |
| i2-3-5e42802a.5 | COPY | near word for word: a signed update to a monitoring tool calls an unknown domain at many companies | only machines on one signed version open a hidden connection | none |
| i2-3-1e85c350.6 | COPY | a vendor kernel flaw with a released fix, classified and patched after testing | a font handling flaw in the OS reached through any document | none |
| i2-3-ffadd305.9 | COPY | the chapter's product review carrying a script tag | a script placed in a profile nickname that other users see | none |
| i2-3-974dbcd5.4 | COPY | the worked example (encoded quote, then UNION SELECT from a users table) | an always-true condition in a tracking field returning thousands of rows | none |
| i2-3-974dbcd5.9 | COPY | the chapter's ' OR 1=1 -- login | a search whose comment marker drops a "published" filter | ask now names the published check |
| i2-3-5aa8abf4.3 | COPY | the worked example (search results page echoing a script) | a not-found page echoing the address | none |
| i2-3-5aa8abf4.5 | COPY | near word for word: a script tag calling alert(1) typed into a search, then a pop-up | harmless markup in a booking form reaching the page as markup | the test string is harmless bold markup, not a script |
| i2-3-8784cc77.2 | COPY | the chapter's management controller flaw surviving an OS reinstall | malware that loads before the OS even after the drive is replaced | none |
| i2-3-01cada93.3 | COPY | the chapter's storage container set to public and found by a search engine | a hosted function that answers without sign-in because the developer turned sign-in off | none |
| i2-3-9e632540.3 | COPY | near word for word: the open-source component nobody can find in 300 applications | a buyer requiring the list of libraries before purchase | ask now: which record should she require |
| i2-3-75b00eaa.6 | COPY | TLS 1.0 plus MD5 with misconfiguration as the partly right answer | RC4 and 512 bit keys chosen in a settings file on vehicle units | none |
| i2-3-7e2a523e.6 | COPY | the chapter's Android phone sending contacts after an app from a forum link | a warehouse tablet with an app from a third-party store capturing typed passwords | none |
| i2-3-602a2706.2 | COPY | the chapter's executive iPhone failing its integrity check in the MDM console | a help desk tech finds a tweak installer and browsable system files | none |
| i2-3-a57c6062.6 | COPY | the chapter's two withdrawals of 100 that both read a balance of 100 | the last kayak promised to two customers | ask names the booking code |
| i2-3-e5f1bb9c.3 | COPY | the card's and chapter's example (a privileged program writing to a path swapped for a link to the password file) | a port gate lifting on a booking check made before the booking was cancelled | ask names the gate system; the change between check and use is a legitimate cancellation, not an attacker |

## Judged and kept as CLOSE (3)

| id | why it is not a copy |
|---|---|
| i2-3-61f00942.6 | The chapter lists the injection steps in prose and gives one scenario that asks for the type. This question is a sensor log with different processes, and it asks which step makes the written code run, a decision the chapter never poses. Borderline: the log follows the chapter's step order. |
| i2-3-5fd5cff8.5 | The clue form is a system call trace with a rename, not the worked example's link to a protected file. The decision is to find the attacker's move among the check, a harmless read, the swap and the use. The chapter names the flaw; it never asks which event is the attack. |
| i2-3-5e42802a.8 | The chapter says a signature proves who released an update, not that the build was clean. This question asks what a matching hash rules out (tampering in transit) and what it cannot (a backdoored build, later behavior). The decision and the scene are both new. |

The two other extra artifact questions were COPY and are in the table above: i2-3-a57c6062.6 (the chapter's two
withdrawals unchanged) and i2-3-e5f1bb9c.3 (the card's and chapter's link to the password file).

## Proof

- A fresh copy of `dev/careers/sources/security-plus-sy0-701`, with all three modules applied by
  `.scratch/bank-2-4/apply-fixes.mjs` (19, 25 and 19 applied), built with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json`:
  **no problems**. The only warnings on these ids are C10 words shared with a wrong option (allowed). No C24/C25
  tells.
- The preview was then rebuilt from the real repo source: no problems. The repo's bank files are unchanged.
- Reuse: every stem setting was searched across bank 1-1 to 2-4, and a word overlap scan compared each new stem and
  artifact with every other question. No scene and decision pair is reused. One clash found that way (a dismissed
  worker's revoked badge at a door, already used in 1.4) was rewritten as a gate booking.
- Not done: no blind solve, no independent review, and no check in the app.

## Still weak

- i2-2-691ab9ea.6: a script inside an SVG avatar that runs in viewers' browsers could also be read as stored XSS.
  The key stays the image-based vector because the ask is which log line marks the image attack. A reviewer should
  confirm the card's text supports it.
- i2-3-e5f1bb9c.3: the change between check and use is a legitimate cancellation, not an attacker. The card's
  definition ("if things changed after the check") supports it, but it is a step away from the attack framing.
- i2-3-5aa8abf4.5: harmless bold markup shows that encoding is missing. The learner must infer the XSS risk, which
  the key option's explanation states.
- i2-3-703cc06a.5: the crash record says outright that input bytes landed in the return address. It is easier than
  the old 0x41414141 decoding, but still level 2 because the learner must map it to the type.
- Borderline sweep items judged COPY anyway (marked "borderline" above) got full rewrites. Each is a safe change,
  but it changed more than the minimum.
- i2-3-61f00942.6 and i2-3-5fd5cff8.5 are kept as CLOSE but are close to the line. If a reviewer disagrees, they
  are the next to rewrite.

## Round 2

A blind solve found that 54 of the 63 rewrites kept their old `ask`, and it reported some tells. Every one of the 54
asks was checked against its new stem and artifact. The other 38 asks still fit and are unchanged. Fix modules:
`<scratchpad>/cw4/fix2-2-1.mjs`, `fix2-2-2.mjs`, `fix2-2-3.mjs` (7, 9 and 6 ids).

| id | change | why |
|---|---|---|
| i2-1-b0dd9537.8 | ask | It asked who "wrote this note"; the artifact is a police summary. |
| i2-1-34d297c4.8 | ask | It said "profile"; the artifact is a register entry. |
| i2-1-aacde5b1.2 | ask | It said "email"; the stem is a letter. |
| i2-1-a602bca1.4 | ask | It said "these entries"; the artifact is one forum post. |
| i2-1-065ea13c.4 | ask | It said "advisory"; the artifact is a timeline. |
| i2-1-be91575f.2 | option D | "A routine backup job" was absurd. It is now "Files locked for ransom" (an act that did not happen). |
| i2-1-aacde5b1.5 | stem, options, detail | The key echoed the stem's demand while the decoys were steps of the theft. The stem is now a four-day timeline, and each option names one event. |
| i2-2-8b495cdb.6 | ask | It said "log"; the artifact is a chat thread. |
| i2-2-d05d1d80.2 | ask | It said "sensors"; the stem is about payment kiosks. |
| i2-2-ae80dcbc.7 | ask | It said "this entry"; the artifact is a multi-line record. |
| i2-2-95ceb31a.2 | ask | It said "posts from these accounts"; the stem has one thread from one account. |
| i2-2-7c218a79.2 | ask | It said "the email"; the lure is stickers on parking meters. |
| i2-2-3508513c.8 | ask | It said "the staff"; customers reached the page. |
| i2-2-5e6ce1db.7 | stem, ask, options, detail, explain | The stem ruled out every decoy, and the ask said "network" for a computer with none. Now the clue is timing (the malware is dated the night memory cards were loaded), and the decoys are suppliers, unsupported systems and default credentials. |
| i2-2-57f77aca.4 | ask, options | The key was the only option about the link. Now every option names a part of the link. |
| i2-2-127e20b6.4 | ask, options' why, edge | Not confident: watering hole or drive-by. The ask now asks how the attackers chose the site, which only the watering hole answers. The drive-by stays the partly right runner. |
| i2-3-703cc06a.5 | ask | It said "crash report"; the artifact is a crash record. |
| i2-3-5aa8abf4.3 | option D | SQL injection was off topic among the XSS types. It is now cross-site request forgery, the chapter's own confusion. |
| i2-3-5aa8abf4.5 | options | The decoys were unrelated vulnerability types. Now each option is a reading of the same result (encoded, filtered, a browser display choice). |
| i2-3-7e2a523e.6 | options | Mild: "not rooted" ruled out the only close decoy. Resource reuse was replaced by malicious update, which only the source line rules out. |
| i2-3-01cada93.3 | stem, options' why, detail, explain | Not confident: cloud-specific or web-based. The scene is now an access key in the hosting account with every permission when the app needs to read one folder, which is a cloud permission setting with no web input. |
| i2-3-75b00eaa.6 | stem, ask, options, detail, edge | Not confident: cryptographic or misconfiguration. The reviewer now decrypts captured traffic within days, and the ask names the weakness demonstrated. Misconfiguration (defaults left unchanged) stays the partly right runner. |

Proof: a fresh copy of the repo source (with the round 1 rewrites) was patched with the three round 2 modules (7, 9
and 6 applied), and the preview build printed **no problems**. The preview was then rebuilt from the repo source:
no problems. No blind solve was rerun on the round 2 changes.
