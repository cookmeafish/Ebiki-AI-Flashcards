# Giveaway fixes: objective 2.2 (2026-11-27)

Writer pass on the 29 STRONG ids of [the 2.2 re-judge](2026-11-27-giveaway-rejudge-2-2.md), following
`dev/careers/briefs/giveaway-rewrite-brief.md` and [the calibration](2026-11-26-giveaway-calibration.md). File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Related: [oversight recheck D](bank-2-2-oversight-recheck-d.md),
[fact check A](2026-11-25-oversight-2-2-factcheck-A.md).

Result: 29 rewritten, 0 kept. Each `rev` raised by 1. Key slot, kind, level, pick, word and card kept on every id.
Build preview (`--preview --allow-short`): no problems, no C24 or C25 on these ids, C10 warnings only on wrong options.

Fact-check clauses kept (history grepped per id): 1c5ae044.2 decoy why "not proven to the reader, so it can be faked";
1c5ae044.3 key meaning (the sender sets the name); 691ab9ea.7 key why "catches much of"; d05d1d80.6 firmware decoy
"on its own it usually leaves"; 04f1fe75.8 explain "most likely"; 7c218a79.3 explain "In this case". No answer turns
on the supplier, vendor or MSP boundary (the tampered-router decoy in 56057007.8 was removed). The DMARC decoys
(c4741f77.1, 7c218a79.6) state the corrected chapter line: sender records do not cover lookalike domains.

| id | result | tell | what changed |
|---|---|---|---|
| i2-2-a91a6faa.3 | rewritten | key shared "voice"/"call" with "voicemail ... call back" | stem: a recorded message left in staff desk phone mailboxes, no "call back"; "phone" now pulls to SMS, "mailbox" to email |
| i2-2-c4741f77.1 | rewritten | only key hedged, decoys absolutes or absurd | three decoys are real misconceptions (hacked mailbox fails sender checks, sender records stop lookalikes, vector and technique swapped), one hedged |
| i2-2-c4741f77.7 | rewritten | key alone shared "link" with the stem | stem describes a click on a web address checked at click time; SPF and DKIM replaced by spam filtering and attachment sandboxing |
| i2-2-1c5ae044.1 | rewritten | only key hedged | decoys: text phishing called vishing, usually needs malware, sender verified by carrier (two hedged) |
| i2-2-1c5ae044.2 | rewritten | key alone named phone screens and lacked "texts" | all options open with "Phone"; stem no longer says "desktop screen"; sender decoy and its why kept |
| i2-2-1c5ae044.3 | rewritten | key restated the ask, mark on the named line | ask now "which statement about the sender line"; key "Whoever sent it chose the name it shows"; decoys plausible (name from link, carrier confirmed, saved contacts); mark sender and link lines |
| i2-2-8b495cdb.5 | rewritten | key restated "two days ... second link"; decoys absurd | decoys are true IM features this thread does not show (outside mail filter, hacked colleague, files); key "Chat lets a lure continue after it fails" |
| i2-2-691ab9ea.6 | rewritten | mark on the key line only | mark now the three browser lines (open, script, sign-in page) |
| i2-2-691ab9ea.7 | rewritten | key alone named SVGs and active content | all options say "these files"; decoy "strip the metadata"; stem no longer uses the key's verb |
| i2-2-8b31aa6a.2 | rewritten | key restated the stem, decoys contradicted it | stem drops "IT must push the fix"; decoys "vendor's fix covers every copy", vendor server, laptops only display |
| i2-2-307fa1c4.4 | rewritten | decoys fell by reading, key alone lacked "WPA3" | all options start "WPA3"; decoys: end to end with 802.1X, with a strong passphrase, radio link readable |
| i2-2-14b90d03.7 | rewritten | mark on the key line; stem ruled out the rest | stem: staff network uses enterprise sign-in (only a knower maps it to 802.1X); mark both Harbor-Staff lines; options name entries by security; "same security" decoy |
| i2-2-3daafe07.5 | rewritten | key restated "unfamiliar device"; decoys unrelated | all options are monitoring; decoys "unknown wireless networks", "unknown Bluetooth devices", mail; stem "nobody registered ... plugged into an office switch" |
| i2-2-d05d1d80.6 | rewritten | only keys shared "password" | USB and email decoys replaced by password ones: store in a vault, share only with installers |
| i2-2-5e68d194.5 | rewritten | mark on the key line; other lines printed verdicts | lines show evidence (password and authenticator code, sessions recorded); mark all four control lines; key "Limit provider accounts to least privilege" |
| i2-2-de32c64f.1 | rewritten | key alone hedged and echoed "breach" | ask is "which statement ... is accurate"; decoys: firewalls usually flag it, only the MSP at risk, safe if it stores no data |
| i2-2-de32c64f.9 | rewritten | key alone named the MSP | every option is an MSP account (remote management, billing portal, staff personal email, support chat) |
| i2-2-7ed0784b.7 | rewritten | mark on the key line only | mark both allow rules |
| i2-2-9587385b.4 | rewritten | mark on real target only; key alone about a link | mark both lines; decoys all link signs (shortened, unencrypted, misspelled lookalike) |
| i2-2-9587385b.5 | rewritten | "while the zoo uses" and "today ... now" flagged keys; C24 "phishing card" | stem drops the card mention and states the zoo's domain plainly; decoy "address that names HR" in place of the absent link; key "A deadline meant to rush staff" |
| i2-2-57f77aca.3 | rewritten | key restated the stem; decoys absurd | stem says he uses the phone for company email and codes; key "His phone can unlock his work accounts"; decoys hedged and plausible |
| i2-2-04f1fe75.7 | rewritten | key alone shared "visitor" and answered "walk the halls alone" | stem: visits confirmed through a known channel, then a signed-in contractor photographed racks on a floor he had no work on; decoys are call-back, verification, vestibule |
| i2-2-04f1fe75.8 | rewritten | mark on "identity check: none", which the key restated | line shows blank ID and host fields; mark three lines; decoys refuted by log lines (skipped sign-in, stolen badge, tailgating) |
| i2-2-56057007.7 | rewritten | mark on the key line only | mark the story and request lines |
| i2-2-56057007.8 | rewritten | both keys carried "story" from the ask | summaries reworded (keys "problem raised", "errand given"); the fake page now also "claimed" something; tampered router replaced by a spoofed caller ID |
| i2-2-56057007.9 | rewritten | key alone non-restrictive and lacked "Pretexting" | all options start "Pretexting"; decoys email called phishing, in person called tailgating |
| i2-2-7c218a79.3 | rewritten | key alone tied to "free installer", only key hedged | stem "offers the app for free"; all options hedged; decoys real servers breached, search engine hacked |
| i2-2-7c218a79.6 | rewritten | both keys repeated "fake" | stem "copycat"; keys "takedown requests to hosts", "monitoring for new domains and apps"; decoys watermarking, DMARC blocking lookalikes, hiding the logo |
| i2-2-27f7e27b.3 | rewritten | key alone named browsers | decoys are the other drive-by controls (sandbox, script and ad blocking, exploit protection), which reduce but do not close the flaws |

## Still weak (for the next blind solve)
- i2-2-04f1fe75.8, i2-2-9587385b.5, i2-2-56057007.7: the key is close to the plain meaning of the evidence line (blank
  ID fields, a mismatched domain and a deadline, the story line); judged INHERENT by me after the mark fix.
- i2-2-7ed0784b.7: the "# payroll database" comment still lets everyday sense pick the rule; only the mark was fixed.
- i2-2-27f7e27b.3: "closes the flaws" still leans to updating for a reader who knows updates fix bugs.
- New decoys were checked against d2a.md 2.2 only, not against a fresh primary source; they need pass 1 and pass 4.
