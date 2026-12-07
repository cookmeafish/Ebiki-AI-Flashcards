# Bank 2.1 to 2.3: review of the scenario copy rewrites (63 questions)

Scope: the 63 ids rewritten in [bank-2-1to3-fixes-copy.md](bank-2-1to3-fixes-copy.md) (rounds 1 and 2) because the
[sweep](bank-2-1to3-scenario-copy-sweep.md) found they retold chapter scenarios. Each was read whole (stem, artifact,
ask, every option and why, detail, edge, explain) and compared with every **Scenario:**, worked example, decision path
and common confusion of `dev/careers/out/next/knowledge/d2a.md` sections 2.1 to 2.3 (the task named `d2.md`; the 2.1 to
2.3 chapter is `d2a.md`), with the other questions of its card, and by distinctive scene words with bank/1-1.json to
2-4.json. Blind solve notes weighed: [2.1](bank-2-1-copy-blind-solve.json), [2.1 r2](bank-2-1-copy2-blind-solve.json),
[2.2](bank-2-2-copy-blind-solve.json), [2.2 r2](bank-2-2-copy2-blind-solve.json), [2.3](bank-2-3-copy-blind-solve.json),
[2.3 r2](bank-2-3-copy2-blind-solve.json).

## Totals
- Reviewed 63. Pass p1, p3 and p4 as they stand: 50. Fixed: 8. Dropped: 5.
- FAIL by pass: p1 1 (7e2a523e.6), p3 11, p4 1 (974dbcd5.9, engine portability).
- Dropped (decision asked elsewhere on the card, C22 kept: every drop is level 2): i2-2-3daafe07.6, i2-3-703cc06a.5,
  i2-3-e5f1bb9c.3, i2-3-5aa8abf4.5, i2-3-75b00eaa.6. One short.json reason per card; e5f1bb9c's reason is merged with
  its existing one.
- Fixes: `/tmp/claude-1000/s/787807346055/scratchpad/rv2x/fixes-2-1.mjs` (1), `fixes-2-2.mjs` (1 fix, 1 drop),
  `fixes-2-3.mjs` (6 fixes, 4 drops); reasons in `short-add.json` there.
- Proof: a fresh copy of the repo source (taken after commit ba22c14) with all three files applied by
  `.scratch/bank-2-4/apply-fixes.mjs`, the drops removed and the reasons merged, built with
  `build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json`:
  "2349 questions ... no problems". C10 warnings on fixed ids fall only on wrong options. The preview was then rebuilt
  from the repo source: "2354 questions ... no problems". No repo bank file was edited.
- Blind solve flags settled: 127e20b6.4 and 01cada93.3 (not confident in round 1) are resolved by the round 2 text and
  pass; 75b00eaa.6 (not confident) is dropped; the 5aa8abf4.3 CSRF decoy (not an XSS type) only narrows to three, kept;
  57f77aca.4's mild tell was fixed in round 2 (every option now names a part of the link).

## Primary sources read (p4)
- CISA advisory AA24-038A: state actors "pre-position themselves on IT networks for disruptive or destructive
  cyberattacks", "not consistent with traditional cyber espionage", communications among the sectors, footholds held
  "for at least five years". Supports 765d31b4.8.
- MITRE ATT&CK T1189 (Drive-by Compromise): watering holes target "a specific user or set of users based on a shared
  interest", one group served exploits to "victims within a specific IP range", scripts run on visit. Supports
  127e20b6.2 and .4.
- ESET LoJax research: firmware persistence that "will not only survive an OS reinstall, but also a hard disk
  replacement", run during boot. Supports 8784cc77.2.
- MySQL 8.0 manual, Comments: `--` starts a comment only when followed by whitespace (standard SQL does not need it).
  Led to the 974dbcd5.9 fix.
- Android developer docs (alternative distribution): on Android 8.0+ users grant "Install unknown apps" to a
  particular source. Supports the 7e2a523e.6 artifact and the rooting fix.
- SVG script (691ab9ea.6): secondary write-ups only (FortiGuard, PentesterLab, Securitum; no OWASP page found): script
  in an SVG runs when it is rendered inline or opened, not inside an `<img>` tag. The log states the script ran in the
  page, so the scene holds; no primary source read.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-1-765d31b4.8 | PASS | PASS | PASS | none; prepositioning matches AA24-038A | none |
| i2-1-75573ecf.8 | PASS | PASS | n/a | none; unedited exploit for the wrong platform is new evidence, not the worked example's identical requests | none |
| i2-1-b0dd9537.8 | PASS | PASS | n/a | WEAK: "Contacts with any government: none found" rules out the nation-state decoy, but a staffed business is the plain meaning of the term | none |
| i2-1-2cf358a6.2 | PASS | FAIL | n/a | repeats .7's decision and scene (staff plug their own hardware into the network, named among attacker types); every decoy is an attacker for a scene with no attack, so a non-knower lands on the key | stem: "A network technician at a hearing aid clinic finds a free audio editing program on the audiologists' PCs. They downloaded it from its maker's site to trim patient test recordings, a task the approved software cannot do, and never asked for approval." Option "Organized crime" replaced by "Insider threat" (i2-1-5d300acf; why: "The audiologists are internal, but they misused no granted access to cause harm; they added an unapproved program for convenience."). Key why: "Staff adding software for their work without approval, because the approved tool falls short, is shadow IT." detail: "never asked for approval". explain: "Shadow IT is hardware, software or cloud services staff use without approval, usually for convenience. Unlike an insider threat, nobody misuses granted access to cause harm; the risk is technology IT cannot patch, back up or monitor." Other whys: "only staff choosing a convenient program", "an unapproved program". |
| i2-1-34d297c4.3 | PASS | PASS | n/a | WEAK: same decision as the chapter's clerk scenario (position), but the skilled outsider contrast is gone and the clue is the silent perimeter tools; "perimeter" in the ask leans toward position | none |
| i2-1-34d297c4.8 | PASS | PASS | n/a | WEAK: the register has the comparison table's columns, but each is a concrete fact; reading attributes is the card's evidence | none |
| i2-1-f924dd16.8 | PASS | PASS | n/a | none | none |
| i2-1-be91575f.2 | PASS | PASS | n/a | INHERENT: data leaving is the plain meaning of exfiltration; round 2 removed the absurd decoy | none |
| i2-1-7441fae3.2 | PASS | PASS | n/a | INHERENT: secret collection is the plain meaning of espionage | none |
| i2-1-aacde5b1.2 | PASS | PASS | n/a | none | none |
| i2-1-aacde5b1.4 | PASS | PASS | n/a | none; marked lines are evidence, the verdict is not printed | none |
| i2-1-aacde5b1.5 | PASS | PASS | n/a | INHERENT: the threat note is the plain meaning of blackmail; decoys are real later and earlier events | none |
| i2-1-aacde5b1.6 | PASS | PASS | n/a | none | none |
| i2-1-32e687a4.4 | PASS | PASS | n/a | none; the course says blackmail can demand an action, so the runner is fairly partly true | none |
| i2-1-a602bca1.2 | PASS | PASS | n/a | none | none |
| i2-1-a602bca1.4 | PASS | PASS | n/a | none | none |
| i2-1-065ea13c.2 | PASS | PASS | n/a | WEAK: .4 also identifies war from a state attack on infrastructure, but .2 is the compare-with-neighbor decision (service disruption runner) and .4 reads a timeline | none |
| i2-1-065ea13c.3 | PASS | PASS | n/a | WEAK: tests the chapter's one-line confusion (war needs a state), but in a new scene inside a conflict; the decision is the card's definition | none |
| i2-1-065ea13c.4 | PASS | PASS | n/a | none | none |
| i2-2-8b495cdb.6 | PASS | PASS | n/a | WEAK: the channel decoys are excluded by the chat thread (inherent for a channel card); the real decision is compromised vs new account | none |
| i2-2-691ab9ea.6 | PASS | PASS | PASS | WEAK: could read as stored XSS, but the ask presupposes the image vector and asks which line is its sign (writer's still-weak note settled) | none |
| i2-2-ca2f801f.6 | PASS | PASS | n/a | INHERENT: the call is the channel the card names | none |
| i2-2-5e6ce1db.7 | PASS | PASS | n/a | none; the clue is now the timing, not only isolation, and the decoys need knowledge | none |
| i2-2-8b31aa6a.2 | PASS | PASS | n/a | none | none |
| i2-2-52b7c44c.2 | PASS | PASS | n/a | INHERENT: "stopped receiving updates" is the plain meaning of unsupported | none |
| i2-2-3daafe07.6 | PASS | FAIL | n/a | retells the chapter's wired scenario (a hidden device on a live network port found through its logs, printer swapped for a desk phone); identifying the wired vector is already asked by .2 | DROP; short.json "i2-2-3daafe07": "Identifying the wired vector from a device on a live port is asked by .2 and its sign by .7; a hidden device found on a network port by its logs retold the chapter's wired scenario." |
| i2-2-e2b7ce9e.3 | PASS | PASS | n/a | WEAK: same decision as the chapter's train scenario, but the clue is indirect (a scammer quoting contacts and texts) | none |
| i2-2-0ea4ef17.9 | PASS | PASS | n/a | none | none |
| i2-2-d05d1d80.2 | PASS | PASS | n/a | INHERENT | none |
| i2-2-de32c64f.2 | PASS | PASS | n/a | none | none |
| i2-2-867735a5.2 | PASS | FAIL | n/a | authority plus urgency from a self-styled official with a deadline retells the chapter's social engineering scenario (senior caller, "before the board meeting") | stem: "A nursing supervisor at a care home takes a call from a man who says he is standing in today for Dana, the pharmacy rep she has dealt with for years. He says his laptop has crashed and asks whether she could read him the residents' medication list so he can finish the next delivery order." Options: "Fear" (null; "Nothing threatens her with a penalty or a loss; he asks a favor."), "Urgency" (null; "He sets no deadline; he only asks a favor."), "Authority" (null; "He claims no senior or official role, only that he stands in for a sales rep."), KEY "Familiarity" (867735a5; "Naming a rep she has dealt with for years borrows the trust she has in that contact."), KEY "Helpfulness" (867735a5; "A stranger whose laptop has crashed asking for a small favor counts on her wish to help."). detail: "standing in today for Dana, the pharmacy rep she has dealt with for years". explain: "Borrowing the name of a trusted contact pulls familiarity and trust, and asking a favor after a mishap pulls helpfulness. Calling the known rep back on a number already on file checks the claim." |
| i2-2-867735a5.6 | PASS | PASS | n/a | INHERENT: a person talked into acting is the plain meaning of a human vector | none |
| i2-2-9587385b.2 | PASS | PASS | n/a | none | none |
| i2-2-9587385b.4 | PASS | PASS | n/a | WEAK: the mismatch is visible to anyone, the card's own warning sign; the lookalike decoy needs knowledge | none |
| i2-2-9587385b.8 | PASS | PASS | n/a | WEAK: a lone senior target is the canonical whaling scene; the bid and official are new | none |
| i2-2-ae80dcbc.7 | PASS | PASS | n/a | none | none |
| i2-2-57f77aca.4 | PASS | PASS | n/a | WEAK: the short link is the worked example's clue, in a new lure; the domain stays visible, but the code path hides where it leads | none |
| i2-2-57f77aca.8 | PASS | PASS | n/a | none | none |
| i2-2-95ceb31a.2 | PASS | PASS | n/a | none | none |
| i2-2-04f1fe75.2 | PASS | PASS | n/a | INHERENT; pretexting (also true) is not offered | none |
| i2-2-127e20b6.2 | PASS | PASS | PASS | WEAK: serving code only to one network echoes the chapter's "other industries see nothing"; a café used for lunch is a new kind of watering hole | none |
| i2-2-127e20b6.4 | PASS | PASS | PASS | blind "not confident" settled by the round 2 ask (how the site was chosen) | none |
| i2-2-7c218a79.2 | PASS | PASS | n/a | INHERENT | none |
| i2-2-3508513c.8 | PASS | PASS | n/a | WEAK: tests the chapter's typosquatting vs brand confusion as a MOST question; the scene is new | none |
| i2-3-61f00942.5 | PASS | PASS | n/a | WEAK: an office program opening another process echoes the chapter scenario; the clue (code in memory backed by no file, clean file on disk) is new | none |
| i2-3-703cc06a.2 | PASS | FAIL | n/a | the chapter's own exploitation example (a fixed-size name copied with no length check, 64 bytes) with the number changed; the key echoed "length" | stem: "A firmware reviewer at an electric bike maker reads how the display unit takes ride data from a paired phone. Each message starts with a number giving its size, and the unit copies that many bytes into a 48-byte area set aside for it." Options: KEY "Comparing each message with the space reserved for it" (703cc06a; "With no bounds check, a message that claims and sends more than 48 bytes is copied anyway and overwrites the memory next to the area."), "Confirming the message came from the paired phone" (null; "Pairing shows who sent the message; a paired phone, or one taken over, can still send too much."), "Confirming the display firmware is signed" (null; "A signature shows who released the firmware; it does not stop an oversized message."), "Removing script tags before the data is shown" (null; "Filtering script tags guards browsers against XSS; the risk here is copying too much into memory."). detail: "the unit copies that many bytes into a 48-byte area". explain: "The cause of an overflow is missing bounds or length checking. Here the unit trusts the size the sender states, so a message larger than the area spills into the memory next to it." |
| i2-3-703cc06a.5 | PASS | FAIL | n/a | retells the chapter's login service scenario (crash on long input, the input in the return address) and line 2 prints the verdict (room for 128, 900 copied) | DROP; short.json "i2-3-703cc06a": "Identifying an overflow is asked by .6 and its signs by .7; a crash record with the input's own bytes in the return address retold the chapter's login service scenario and printed the verdict." |
| i2-3-a57c6062.6 | PASS | PASS | n/a | WEAK: the double booking has the shape of the chapter's two withdrawals, but the decision is the fix, which the scene does not give away | none |
| i2-3-5fd5cff8.4 | PASS | FAIL | n/a | the key was the only option left: two decoys were unrelated types and "the balance check, which read the wrong balance" contradicted the stem | ask: "Which part of this sequence was the weakness the holder took advantage of?" Options: KEY unchanged; "The kiosk checking the balance before charging" (null; "Checking first is right, and the card really held 60 then; the weakness is that the charge came later as a separate step."); "The food stand sale made after the kiosk's check" (null; "That sale was valid, since the card held 60; it is the holder's move in the gap, which the kiosk's separate charge let count twice."); "Code injected into the kiosk program" unchanged |
| i2-3-e5f1bb9c.3 | PASS | FAIL | n/a | every wrong option is refuted by the stem's own timestamps (before the check, refused booking, the cancel moment), so a non-knower lands on the key; also a step from the attack framing (writer's still-weak note) | DROP; short.json "i2-3-e5f1bb9c" (merged): "The card holds only the definition and the atomic or locking fix, and the fixes are tested on the race condition and time-of-check cards; more would give the answer away in the stem. A use acting on a check made stale in between is asked by .0, .2, .4 and .6; a gate log version gave it away through its timestamps." |
| i2-3-5e42802a.5 | PASS | PASS | n/a | WEAK: the stem describes an update, and the key names one; the decoys need knowledge | none |
| i2-3-1e85c350.6 | PASS | PASS | n/a | none; "whichever program opens it" decides OS against application | none |
| i2-3-ffadd305.9 | PASS | PASS | n/a | none | none |
| i2-3-974dbcd5.4 | PASS | PASS | n/a | WEAK: the always-true OR is the chapter's payload, in a new clue form (row counts in a log) | none |
| i2-3-974dbcd5.9 | PASS | PASS | FAIL | MySQL needs a space after `--` for a comment (MySQL 8.0 manual, Comments); as written the query works only on some engines | artifact line 2 and detail: "SELECT title FROM recipes WHERE name LIKE '%soup%' -- %' AND published = 1" |
| i2-3-5aa8abf4.3 | PASS | PASS | n/a | WEAK: "repeats back" is the plain meaning of reflected; CSRF decoy only narrows to three | none |
| i2-3-5aa8abf4.5 | PASS | FAIL | n/a | retells the chapter's worked example (a test string typed in, shown as markup, concluded "placed without encoding") with the string changed; the key is the chapter's wording | DROP; short.json "i2-3-5aa8abf4": "Identifying XSS is asked by .2 and output encoding as the fix by .6; a test string coming back as markup retold the chapter's worked example." |
| i2-3-8784cc77.2 | PASS | PASS | PASS | none; LoJax shows firmware malware surviving a drive replacement | none |
| i2-3-01cada93.3 | PASS | PASS | n/a | blind "not confident" settled by round 2 (an over-wide access key in the account, no web input) | none |
| i2-3-9e632540.3 | PASS | FAIL | n/a | the stem defined the key ("a record listing every third-party library inside the product") | stem: "A procurement lead at a city transit agency is buying the program that runs its fare machines. Before signing, she wants a record from the vendor that will let her team tell at once whether the product is affected each time a flaw is announced in a widely used code library." detail: "tell at once whether the product is affected each time a flaw is announced in a widely used code library" |
| i2-3-75b00eaa.6 | PASS | FAIL | n/a | retells the chapter's audit scenario (weak cipher and keys; cryptographic beats misconfiguration as more precise), the explain in the chapter's words; blind solve not confident | DROP; short.json "i2-3-75b00eaa": "Naming weak algorithms and keys as cryptographic is asked by .2; the cryptographic versus misconfiguration contrast retold the chapter's audit scenario in every version." |
| i2-3-7e2a523e.6 | FAIL | PASS | PASS | the device is Android (root check, install permission granted to a store), and the course names that rooting, not jailbreaking | option A: "Rooting" (602a2706; why unchanged: "The root check passes, so the OS restrictions are still in place.") |
| i2-3-602a2706.2 | PASS | FAIL | n/a | the tweak installer and the refusing banking app were the chapter's package manager and failed integrity check | stem: "A help desk tech at a notary office looks at a clerk's iPhone. A file app on it can browse system files that iOS normally hides from apps." detail: "can browse system files that iOS normally hides from apps" |

## Still weak (for the next blind solve)
- The 8 fixed questions have had no blind solve: 2cf358a6.2 (insider threat is now a real neighbor; a source treating
  unapproved software as negligent insider behavior would make it contested, the course separates them), 867735a5.2
  (lever names are plain words), 703cc06a.2, 5fd5cff8.4 (narrows to the key and "the check"), 974dbcd5.9, 9e632540.3,
  7e2a523e.6, 602a2706.2 (one clue now carries it).
- WEAK passes listed above; 34d297c4.3 and 127e20b6.2 are the closest to their chapter scenarios and the next to
  rewrite if a later reader disagrees.
- Five cards lose one question each; 5aa8abf4 and 703cc06a lose their artifact question.

## Round 2

A blind solve of the 8 fixes ([2.1](bank-2-1-copy3-blind-solve.json), [2.2](bank-2-2-copy3-blind-solve.json),
[2.3](bank-2-3-copy3-blind-solve.json)) passed 5 cleanly. The other 3 were fixed with the smallest change, from the repo
files as committed in dd74e0e. Fix modules: `/tmp/claude-1000/s/787807346055/scratchpad/rv2x/fix2-2-2.mjs` (1) and
`fix2-2-3.mjs` (2); no drops.

| id | problem | change |
|---|---|---|
| i2-2-867735a5.2 | p1: "today" and "finish the next delivery order" read as time pressure, so urgency was a defensible third lever (solver not confident) | stem: "...says he is standing in for Dana, the pharmacy rep she has dealt with for years. He says his laptop has crashed and asks whether she would mind reading him the residents' medication list, adding that any time this week is fine." Urgency why: "He sets no deadline and says any time this week is fine." detail: "standing in for Dana, the pharmacy rep she has dealt with for years". The levers keep the course's names: they are the terms tested. |
| i2-3-703cc06a.2 | p3 STRONG: pairing, signing and XSS were off topic, so the key was the only check about memory | options: KEY "Comparing the stated size with the space reserved"; "Comparing the stated size with the bytes actually sent" (null; "A size that matches the bytes sent can still be more than 48; only a comparison with the reserved space stops the overflow."); "Confirming the ride data holds only digits" (null; "A content check says what the bytes are, not how many; 200 valid digits still overflow a 48-byte area."); "Locking the area while a message is copied" (null; "A lock stops two copies at once, a timing problem; one message that is too big still overflows."). The key no longer alone shares "stated size" with the stem. |
| i2-3-7e2a523e.6 | p3 STRONG: the report ruled out every decoy | artifact: "Device: TAB-0417 (warehouse scanner, company owned)", "Root check: not rooted", "Security patch level: 14 months old", "App \"QuickScan Pro\" source: a third-party store, not the official store", "Connections to the unknown server: made by QuickScan Pro"; mark lines 2 to 5. Option "Zero-day" replaced by "OS-based vulnerability" (1e85c350; "The tablet is behind on patches, but the connections come from the app installed from a third-party store, not from a flaw in the OS."). Key why: "The connections come from an app installed from a third-party store on a tablet whose OS limits are intact: side loading." The old patch level keeps an OS flaw plausible until the connection line is weighed. |

Proof: a fresh copy of the repo source with both modules applied built with `--preview --allow-short --src <copy>
--package dev/careers/out/next/security-plus-sy0-701.json`: "2349 questions ... no problems" (C10 warnings on these ids
fall only on wrong options). The preview was then rebuilt from the repo source: no problems. Not done: no blind solve
of these 3 changes.
