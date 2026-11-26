# Giveaway sweep by code (C24 widened, C25 added), Security+ bank 1.1 to 2.2

Date: 2026-11-26. Run: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` (1,671
questions, build result "no problems"; C24 and C25 only warn). Rules: `askGiveaway` and `formTells` in
`src/features/legends/exam/examChecks.js`, documented in docs/plans/2026-11-16-exam-format-questions.md (C24, C25).
Standard: docs/reviews/bank-2-2-oversight-recheck-c.md and -d.md (a tell lets a reader who knows NO security pick the
key; a stem detail only a knowing reader maps to the key is required and is not a tell). Related:
[C24 review](2026-11-25-giveaway-asks.md), [hand sweep 1.1 to 1.3](2026-11-26-giveaway-sweep-1-1-to-1-3.md),
[hand sweep 1.4 and 2.1](2026-11-26-giveaway-sweep-1-4-and-2-1.md), [calibration](2026-11-26-giveaway-calibration.md).

No question and no stamp was edited.

**Result: 88 hits on 82 questions. Judged 74 REAL, 14 FALSE ALARM.**

| objective | hits | REAL | FALSE ALARM |
|---|---|---|---|
| 1.1 | 1 | 1 | 0 |
| 1.2 | 10 | 9 | 1 |
| 1.3 | 18 | 15 | 3 |
| 1.4 | 28 | 19 | 9 |
| 2.1 | 5 | 5 | 0 |
| 2.2 | 26 | 25 | 1 |

| detector | hits | REAL | FALSE ALARM |
|---|---|---|---|
| C24 (card, group, list, gloss) | 3 | 3 | 0 |
| C25 b shared word | 19 | 15 | 4 |
| C25 b2 overlap ratio | 22 | 19 | 3 |
| C25 c form (length, bare term, lead, ending) | 13 | 11 | 2 |
| C25 c only hedged | 20 | 17 | 3 |
| C25 d absolutes beside a hedged key | 11 | 9 | 2 |

## Against the two hand sweeps (1.1 to 2.1, 1,341 questions, 325 real tells)

The hand sweeps read every question; their verdicts are the yardstick for 1.1 to 2.1 (2.2 was not in them).

| detector | hits in 1.1 to 2.1 | sweep real | sweep rejected | sweep silent |
|---|---|---|---|---|
| b2 overlap ratio | 14 | 12 | 0 | 2 |
| hedge (only hedged, or absolutes beside a hedge) | 24 | 16 | 2 | 6 |
| all C24 and C25 | 57 | 38 | 3 | 16 |

- Recall is low by design: the overlap detector finds 10 of the 158 sweep tells of kind b or f, the hedge detectors 11
  of the 93 of kind c or d, all detectors together 38 of 325. Most real tells are paraphrase (f), wrong options ruled
  out by everyday wording (e) or obvious bad practice (d): meaning, not word or form, and no word list sees them. Two
  measured attempts to reach them lexically are in "Tuning".
- Where the sweep was silent, I judged 9 of the 16 REAL (each says why it differs from the sweep) and 7 FALSE ALARM.

## Tuning (false alarms removed)
| Round | Hits | What was wrong | Change |
|---|---|---|---|
| 1 | 239 | "can"/"could" read as hedges ("users can reach data"); 4-letter shared words ("data", "list", "step"); compounds as near forms ("recover"/"cover", "workplace"/"place", "breach"/"reach"); definition asks matched against the tested card's own definition (gloss) | "can"/"could" count only beside absolutes; a 4-letter word counts only beside a second shared word; near forms are same stem or a negating prefix ("unsupported"/"support"); gloss words the tested card or key card uses are skipped |
| 2 | 112 | An option set where three options share a WORD ("certificate", "decoy", "user") and the key does not: about half were false alarms, a family of decoys reads that way | Shared-word odd-one-out dropped; kept for lead words and endings only |
| 3 | 105 | A single short key ("Key escrow", "OCSP stapling") among longer names; acronym and code keys; select-two with only one odd key | Length tell only for select 2+, never acronym or code keys or term lists; bare term only among 5+ word phrases; lead word only when every key lacks it (an ending may be one key of two, the recheck D case) |
| 4 | 88 | Overlap ratio by counts barely separated real from not (tested with counts, ratios and 4 to 6 letter prefixes: best 1 in 3 precise); the answer of a definition echoing the term under test (sweep rejected those); an absolute key ("Anyone can read it") counted as hedged | Overlap measured as a share of each option's own words (key 25%+, every wrong 34% or less; 12 of 14 sweep-real); the tested card's name is never an echo; "anyone", "nothing", "no" make a key absolute |

## Old 2.2 forms (fixtures, `dev/careers/fixtures/giveaway-tells.json`)
| id (old form) | tell | caught by |
|---|---|---|
| i2-2-3508513c.1 (rev 1) | "one tied to web addresses", only URL hijacking | C24 gloss (the package glosses URL as "the web address") |
| i2-2-de32c64f.3 (rev 1) | key alone shares "MSP" and "sign in" with the stem | C25 b |
| i2-2-de32c64f.3 (rev 2) | stem "the control the MSP card names" | C24 card in the stem, via the acronym |
| i2-2-7ed0784b.3 (rev 2) | "Assess ... first" among after-the-fact options | C25 timing |
| i2-2-65e2fa17.2 (rev 2) | stem "she must follow the supplier card" | C24 card in the stem |
| i2-2-65e2fa17.7 (rev 1, rev 3) | ask "the supplier card"; later the NOT key the only after-installation item | C24; C25 timing |
| i2-2-127e20b6.5 (rev 2) | keys "Patching", "Web filtering" far shorter | C25 length |
| i2-2-27f7e27b.5 (rev 1, and the aligned set recheck D described) | ask "the drive-by card"; one key without "on real sites" | C24; C25 ending |

Every current (fixed) form of these 7 questions fires nothing. Not caught, kept as documented limits: i2-2-7ed0784b.3
rev 3 (the key paraphrases the stem's concern) and rev 1 (other cards' controls under a bare "the card").

The invented beekeeping test fixture (`dev/careers/fixtures/beekeeping-fixture/`) also gets two C25 warnings, both
real tells in its own text (the log and the key both say "bent"; "all season" and "only" beside the key's "can").
The fixture was left as it is and `dev/careers/bank-build.test.js` names the two.

## Known limits
- Paraphrase (f), plain-wording rule-outs (e) and absurd or bad-practice decoys (d without absolute words) need
  meaning; they stay with the reviewer passes.
- Gloss and list groups come only from the package (acronym definitions, "N things: a, b, c" lines); other wordings
  ("actor type" when no card counts them out) are not seen.
- The overlap thresholds were tuned on 1.1 to 2.1 sweep verdicts; 2.2 was judged by me alone.

## The hits
`detector` names the rule; evidence is the warning text. The verdict is mine, from reading the question; "Sweep:"
gives the hand sweep's verdict where there is one.

| id | detector | evidence | verdict | reason |
|---|---|---|---|---|
| i1-1-e28fd41b.9 | hedge+absolutes | wrong options "It is any cheaper control chosen to save money" and "It only tells staff what they should do" are absolutes beside a hedged answer | REAL | The two wrong options carry "any" and "only"; a key says "often". Matches the sweep. |
| i1-2-dddf60a9.3 | shared-word | the answer alone shares "server" with the stem or ask | REAL | Stem "one web server fails"; only "Redundant servers" is about servers among hashing, encryption and signatures. Sweep did not list it; I disagree: no security is needed to pick it. |
| i1-2-b6050128.1 | form | "Either key holder could have made the output" alone lacks the lead word "symmetric" that the others share | REAL | Three wrong options open "Symmetric keys"; the key alone does not. Sweep: real (c). |
| i1-2-b6050128.1 | hedge+absolutes | wrong options "Symmetric keys cannot detect any changes" and "Symmetric keys only protect stored data" are absolutes beside a hedged answer | REAL | Wrong "cannot detect any changes", "only protect stored data" beside the key's "could". Sweep: real. |
| i1-2-bcae1bd8.3 | form | "Device certificates from the CA" alone lacks the ending "every user" that the others share | REAL | Three wrong options end "for every user"; the only device option follows "personal laptops". Sweep: real. |
| i1-2-ffabbe55.7 | overlap | "Risk assessment" echoes the stem or ask (50% of its words), no wrong option over 0% | REAL | Stem "A risk analyst ... rates each likely threat"; key "Risk assessment". Sweep: real (b). |
| i1-2-b241c9e1.5 | form | "The account and the laptop together" alone lacks the lead word "only" that the others share | REAL | Three wrong options lead with "Only"; the stem already says checking only one is not enough. Sweep: real. |
| i1-2-4464ac34.5 | form | "Fixed bollards with one that can be lowered" alone lacks the ending "whole plaza" that the others share | REAL | Three wrong options end "whole plaza"; the stem's van must still reach the door. Sweep: real. |
| i1-2-4464ac34.8 | only-hedged | "They may not hold against a heavy truck" the only hedged option | REAL | Untested posts "may not hold" is the plain reading of "untested". Sweep: real (f). |
| i1-2-b1e0e898.6 | shared-word | the answer alone shares "mount" with the stem or ask | FALSE ALARM | The verb "mount" is the scene's own action and every option re-places the detector; the echo does not decide. Sweep did not list it. |
| i1-2-1227072e.6 | overlap | "Conceal the mat so no bump shows" echoes the stem or ask (50% of its words), no wrong option over 0% | REAL | Stem "a raised bump"; key "Conceal the mat so no bump shows". Sweep: real (f). |
| i1-3-33e7c006.1 | only-hedged | "It still gets approval, sometimes afterward" the only hedged option | REAL | "sometimes afterward" beside "needs no approval at all". Sweep: real. |
| i1-3-d1b328e1.1 | hedge+absolutes | wrong options "Only the owner counts as a stakeholder" and "They are told only after the change" and "They must all hold technical roles" are absolutes beside a hedged answer | REAL | Wrong "Only the owner", "only after", "must all". Sweep: real. |
| i1-3-d3624c41.8 | shared-word | the answer alone shares "print" with the stem or ask | REAL | The log line "Receipt print ... FAIL" names the key's "printing"; plain reading. Sweep: real. |
| i1-3-f9c862ac.1 | only-hedged | "It usually depends on good backups" the only hedged option | REAL | "usually depends" beside "Only large changes", "unnecessary". Sweep: real. |
| i1-3-8e31ede5.6 | only-hedged | "It may go outside the window if recorded" the only hedged option | REAL | "may go outside the window" beside "must wait", "cancels all". Sweep: real. |
| i1-3-8e31ede5.6 | hedge+absolutes | wrong options "It must wait for the next window" and "It cancels all future windows" are absolutes beside a hedged answer | REAL | Same question, the absolutes half. Sweep: real. |
| i1-3-ba3703a5.1 | hedge+absolutes | wrong options "Only hardware changes have side effects" and "They are checked only after the change is live" and "Restarts never interrupt anyone" are absolutes beside a hedged answer | REAL | Wrong "Only hardware", "only after", "never". Sweep: real. |
| i1-3-b51cf78e.6 | overlap | "Confirming its security settings were kept" echoes the stem or ask (25% of its words), no wrong option over 0% | REAL | Stem "The setting had reverted"; key "security settings were kept". Sweep: real (f). |
| i1-3-734d6e30.0 | only-hedged | "A program that is old, fragile and often unsupported" the only hedged option | FALSE ALARM | Definition of a legacy application: "old" is the plain meaning of the term under test. Sweep: rejected. |
| i1-3-734d6e30.0 | hedge+absolutes | wrong options "A program that must be closed and reopened to update" and "A program that runs only if it is on an approved list" are absolutes beside a hedged answer | FALSE ALARM | Same question. Sweep: rejected. |
| i1-3-734d6e30.1 | only-hedged | "It may be fragile, undocumented and unsupported" the only hedged option | REAL | "may be fragile" beside "always runs", "must stay". Sweep: real. |
| i1-3-734d6e30.1 | hedge+absolutes | wrong options "It always runs as a background daemon" and "It must stay on the deny list" are absolutes beside a hedged answer | REAL | Same question. Sweep: real. |
| i1-3-734d6e30.4 | overlap | "Known flaws stay open with no fix" echoes the stem or ask (25% of its words), no wrong option over 0% | REAL | Key "Known flaws stay open" restates the stem's plan. Sweep: real (b). |
| i1-3-734d6e30.8 | only-hedged | "Higher risk, since the old program may break" the only hedged option | REAL | "may break" beside flat claims; plain sense of an old program on a shared server. Sweep: real. |
| i1-3-49f9d06c.1 | overlap | "As a step of the change itself" echoes the stem or ask (100% of its words), no wrong option over 0% | REAL | Ask "written steps ... for a change"; key "As a step of the change itself". Sweep: real. |
| i1-3-49f9d06c.7 | shared-word | the answer alone shares "record" with the stem or ask | FALSE ALARM | The "record" echo is the close-out record the reader must read. Sweep: rejected. |
| i1-3-49f9d06c.8 | overlap | "Other records would no longer match the network" echoes the stem or ask (67% of its words), no wrong option over 33% | REAL | Key echoes "records" and "network" from the stem. Sweep: real. |
| i1-3-a44608df.9 | shared-word | the answer alone shares "data", "flow" with the stem or ask | REAL | Stem "where shipment data flows"; key "data flow drawings". Sweep: real (f). |
| i1-4-0208d295.5 | overlap | "Sending it inside a CA-signed certificate" echoes the stem or ask (25% of its words), no wrong option over 0% | FALSE ALARM | Only the verb "send" is echoed; a certificate needs knowledge. Sweep did not list it. |
| i1-4-415b3a42.3 | shared-word | the answer alone shares "data", "protect" with the stem or ask | FALSE ALARM | The key echoes "data" and "protect", but the wrong options echo "encryption" and "full-disk" as much. Sweep did not list it. |
| i1-4-959d0133.3 | hedge+absolutes | wrong options "BitLocker can encrypt only whole drives" and "A partition can be encrypted only on a removable drive" are absolutes beside a hedged answer | REAL | Two wrong options carry "only" beside the key's plain "can". Sweep did not list it; I disagree: it is the classic cue. |
| i1-4-959d0133.9 | overlap | "Partition encryption for the data section" and "An encrypted container file for the bundle" echo the stem or ask (50%, 75% of its words), no wrong option over 33% | FALSE ALARM | Select two: the stem names two needs and each key answers one; the second key needs knowledge. Sweep did not list it. |
| i1-4-959d0133.9 | form | "Partition encryption for the data section" alone lacks the ending "the bundle" that the others share | FALSE ALARM | Same question: one key of two differs, the other ends like the decoys. |
| i1-4-6b4f11cb.0 | only-hedged | "Encrypting a logical unit that may span disks" the only hedged option | FALSE ALARM | "may span disks" is part of the definition; no wrong option is absolute. Sweep did not list it. |
| i1-4-6b4f11cb.4 | hedge+absolutes | wrong options "Only storage that spans disks counts as a volume" and "A single partition is always full-disk encryption" are absolutes beside a hedged answer | FALSE ALARM | The colleague's own claim is absolute, so the correction is too. Sweep: rejected. |
| i1-4-b7ab40d7.5 | shared-word | the answer alone shares "encrypt", "search" with the stem or ask | REAL | Stem "encrypts ... range searches"; key "Encrypted fields cannot easily be searched". Sweep: real (f). |
| i1-4-1cd176a8.1 | form | "The key" a bare term among longer phrases | FALSE ALARM | "The key" among phrases: knowing what stays secret is the tested principle. Sweep did not list it. |
| i1-4-9c84aaa9.1 | only-hedged | "They differ in scale and are often combined" the only hedged option | REAL | The only measured statement ("often combined") beside three flat claims. Sweep did not list it; I disagree. |
| i1-4-75cb4b03.6 | overlap | "The enclave keeps a math template, not a picture" echoes the stem or ask (40% of its words), no wrong option over 33% | REAL | Key restates the stem's template wording. Sweep: real (f). |
| i1-4-a5317701.6 | overlap | "It hides that the file exists" echoes the stem or ask (67% of its words), no wrong option over 33% | REAL | Key restates the stem. Sweep: real (f, d). |
| i1-4-a5317701.7 | shared-word | the answer alone shares "substitute" with the stem or ask | REAL | Stem "a substitute held in a vault"; key "its substitutes". Sweep: real (f). |
| i1-4-27320b93.7 | hedge+absolutes | wrong options "Correct, tokens end all compliance duties" and "Only masking can reduce compliance scope" are absolutes beside a hedged answer | REAL | Wrong "end all", "Only masking" beside "can shrink". Sweep: real. |
| i1-4-95a8f79d.6 | only-hedged | "Recruiters may infer salaries by filtering ranges" the only hedged option | REAL | "may infer" beside flat claims. Sweep: real. |
| i1-4-95a8f79d.8 | only-hedged | "Each address in a partly hidden form" the only hedged option | REAL | "partly hidden" is plain reading of masking. Sweep: real. |
| i1-4-4aba3000.7 | only-hedged | "Do not trust it; others may hold the key" the only hedged option | REAL | "others may hold the key" restates "revoked for key compromise". Sweep: real. |
| i1-4-34d63450.4 | shared-word | the answer alone shares "login" with the stem or ask | REAL | Stem "login servers"; key "Slower logins". Sweep: real. |
| i1-4-6739a71b.0 | C24 | the ask names the group "blockchain" and only the answer belongs to it | REAL | Only one blockchain term; "publicly" echoes "public ledger". Sweep: real (a). Already in the 2026-11-25 C24 review. |
| i1-4-4b849629.1 | shared-word | the answer alone shares "trust" with the stem or ask | FALSE ALARM | "chain of trust" answered with "trusted root": the plain meaning of the term under test. Sweep did not list it. |
| i1-4-4b849629.8 | overlap | "A root CA at the top, signed by itself" echoes the stem or ask (67% of its words), no wrong option over 33% | REAL | The artifact line is read off ("signed by itself"). Sweep: real (e). |
| i1-4-82dc7dfc.2 | only-hedged | "Its entry may be dropped after expiry" the only hedged option | FALSE ALARM | The hedge is the honest wording of a CA practice and no wrong option is absolute. Sweep did not list it. |
| i1-4-82dc7dfc.3 | overlap | "The laptop's cached CRL was out of date" echoes the stem or ask (50% of its words), no wrong option over 25% | REAL | Key restates the stem. Sweep: real (b, f). |
| i1-4-a0b65131.5 | overlap | "Generate a new key pair and a new CSR" echoes the stem or ask (33% of its words), no wrong option over 0% | REAL | Key echoes the stem's "new key pair". Sweep: real (b). |
| i1-4-79529e36.5 | form | "ECDHE key exchange with AES-GCM" alone lacks the lead word "static" that the others share | REAL | Three options lead "Static"; the odd one is the key. Sweep did not list it; by the stated standard (only option without the shared lead word) it is a tell. |
| i1-4-0efce9eb.7 | overlap | "The SAN key exposes only the six listed names" echoes the stem or ask (50% of its words), no wrong option over 33% | REAL | Key echoes the stem's six listed names. Sweep: real (b). |
| i1-4-0efce9eb.9 | hedge+absolutes | wrong options "It covers any new subdomain automatically" and "It can list only IP addresses" are absolutes beside a hedged answer | REAL | Wrong "any new subdomain automatically", "only IP addresses" beside a key with "can". Sweep did not list it; I disagree. |
| i1-4-4487277e.7 | only-hedged | "The CA may issue a certificate to the wrong person" the only hedged option | REAL | "may issue to the wrong person" is the plain consequence of the stem. Sweep: real (f). |
| i2-1-595d0ac6.4 | C24 | the ask names the group "actor type" (a card's list) and only the answer belongs to it | REAL | Stem lists five actor types and asks the sixth; the wrong options (phishing, ransomware, zero-day) are attacks, not actors. Sweep did not list it; I disagree, borderline. |
| i2-1-34d297c4.6 | form | "Record it as a motive, not an attribute" alone lacks the lead word "move" that the others share | REAL | Three options lead "Move it to"; the key alone says "Record it as a motive, not an attribute". Sweep did not list it. |
| i2-1-8023de74.6 | only-hedged | "Funding often drives capability" the only hedged option | REAL | "often drives" beside "decides", "lack". Sweep: real. |
| i2-1-67047160.5 | only-hedged | "A nation may attack another as an act of war" and "Some hacking is done to help the owner" the only hedged options | REAL | Both keys hedged ("may", "Some") beside "only", "mainly". Sweep did not list it; I disagree. |
| i2-1-065ea13c.5 | form | "It is carried out by or for a nation-state" and "It serves a conflict with another nation" far longer than every wrong option (42, 40 characters, wrong 22 to 24) | REAL | Both keys far longer, and they echo "war" as nation and conflict. Sweep: real. |
| i2-2-a91a6faa.3 | overlap | "Voice call" echoes the stem or ask (50% of its words), no wrong option over 0% | REAL | Stem "voicemail ... call back"; key "Voice call". |
| i2-2-c4741f77.1 | only-hedged | "It often gives an attacker the first way in" the only hedged option | REAL | "often gives the first way in" beside three flat wrong claims. |
| i2-2-c4741f77.7 | overlap | "Link rewriting" echoes the stem or ask (50% of its words), no wrong option over 0% | REAL | Stem "each link"; only "Link rewriting" names links. |
| i2-2-1c5ae044.1 | only-hedged | "Its lures often bypass the company mail filter" the only hedged option | REAL | "often bypass" beside flat wrong claims. |
| i2-2-1c5ae044.2 | shared-word | the answer alone shares "phone", "screen" with the stem or ask | REAL | Stem "on their phones ... desktop screen"; key "Phone screens". |
| i2-2-1c5ae044.2 | form | "Phone screens can hide the full link address" alone lacks the lead word "texts" that the others share | REAL | Three wrong options lead "Texts"; same question. |
| i2-2-1c5ae044.3 | overlap | "The sender name on a text can be faked" echoes the stem or ask (50% of its words), no wrong option over 25% | REAL | Ask "the sender line does not prove"; key "The sender name ... can be faked". |
| i2-2-8b495cdb.5 | form | "A live chat lets the attacker build rapport and retry" alone lacks the lead word "chat" that the others share | REAL | Three wrong options lead "Chat"; the stem's two-day chat is the key's rapport. |
| i2-2-691ab9ea.7 | shared-word | the answer alone shares "svg" with the stem or ask | REAL | Stem says the filter treats SVGs like photos; key "Handle SVGs as active content". |
| i2-2-8b31aa6a.2 | overlap | "Client-based: the flaw sits on every laptop" echoes the stem or ask (50% of its words), no wrong option over 25% | REAL | Stem "installed on all 900 laptops ... each laptop"; key "the flaw sits on every laptop". |
| i2-2-307fa1c4.4 | form | "Wi-Fi encryption covers the radio hop alone" alone lacks the lead word "wpa3" that the others share | REAL | Three wrong options lead "WPA3"; the key alone does not. |
| i2-2-3daafe07.5 | shared-word | the answer alone shares "device" with the stem or ask | REAL | Stem "unfamiliar device"; key "unknown devices". |
| i2-2-d05d1d80.6 | shared-word | only the answers share "password" with the stem or ask | REAL | Stem "same factory password"; only the two keys name passwords. |
| i2-2-de32c64f.1 | shared-word | the answer alone shares "breach" with the stem or ask | REAL | Ask "a breached MSP"; key "One breach can reach many". |
| i2-2-de32c64f.9 | shared-word | the answer alone shares "msp" with the stem or ask | REAL | Stem "an attacker using the MSP"; key "The MSP's remote access accounts". |
| i2-2-7ed0784b.4 | overlap | "Segment the vendor's controllers and login" echoes the stem or ask (50% of its words), no wrong option over 25% | FALSE ALARM | The wrong options echo "login" and "controllers" too; the key scores higher only because it is shorter. "Flat network" to segmentation needs knowledge. |
| i2-2-9587385b.0 | only-hedged | "Fake messages, usually email, posing as trusted" the only hedged option | REAL | "usually email" is the only measured definition. |
| i2-2-9587385b.4 | overlap | "Mismatched link destination" echoes the stem or ask (33% of its words), no wrong option over 0% | REAL | The artifact shows the shown text and the real target differ; key "Mismatched link destination" is read off. |
| i2-2-9587385b.5 | C24 | the stem names the "phishing" card and only the answer comes from it | REAL | The stem sends the reader to "the phishing card"; the keys are the two everyday red flags. Heads-up: "A link shortened to hide it" is arguably a third sign, a separate defect. |
| i2-2-57f77aca.3 | overlap | "His work accounts are on that phone" echoes the stem or ask (67% of its words), no wrong option over 25% | REAL | Stem "The same phone holds his work email"; key "His work accounts are on that phone". |
| i2-2-04f1fe75.7 | shared-word | the answer alone shares "visitor" with the stem or ask | REAL | Stem "visitors"; key "Visitor badges". |
| i2-2-56057007.8 | shared-word | only the answers share "story" with the stem or ask | REAL | Ask "an invented story"; the two keys are the two "story" incidents. |
| i2-2-56057007.9 | form | "A made-up story can be told in any channel" alone lacks the lead word "pretexting" that the others share | REAL | Three wrong options lead "Pretexting" and carry "only"; the key alone does not. |
| i2-2-7c218a79.3 | only-hedged | "The download may carry malware" the only hedged option | REAL | "may carry malware" from a fake page offering an installer. |
| i2-2-7c218a79.6 | overlap | "Requesting takedowns of fakes" and "Monitoring for fake domains and apps" echo the stem or ask (33%, 25% of its words), no wrong option over 0% | REAL | Stem "fake shops and accounts"; keys "takedowns of fakes", "fake domains and apps". |
| i2-2-27f7e27b.3 | shared-word | the answer alone shares "browser" with the stem or ask | REAL | Stem "a browser version two years old"; key "Update the browsers". |
