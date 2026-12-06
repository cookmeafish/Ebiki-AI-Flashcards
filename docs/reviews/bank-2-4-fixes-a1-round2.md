# Bank 2.4: fixes for review A1, round 2

Date: 2026-12-06. File changed: `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`, only the 17 FAIL ids of
[review A1 round 2](bank-2-4-review-a1-round2.md), each rev 2 to rev 3. Every other line is byte-identical (line diff:
17 lines changed, file not reformatted, end of file unchanged). No stamps touched, nothing committed.
Related: [fixes A1](bank-2-4-fixes-a1.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Build: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json`
reports `no problems`. Remaining C10 warnings on these ids name stem words found only in a WRONG option (not tells).

Key positions: where the review listed the key first, the key keeps the letter it had at rev 2 (0e97f8b5.6 B,
96a9b23a.7 D, bfab7689.5 D, cd6298dd.6 B) so the card's letter spread is unchanged.

## Per id
- i2-4-0e97f8b5.6: Fix 1 applied (kind now scenario). Departure: key text "Both fit; each names a different feature" became "Both fit; no one feature decides the type" because C25 failed (the key alone lacked the ending "the type" the three decoys share). Why and explain unchanged from the review and still match.
- i2-4-cf13f8ad.7: Fix 2 applied as written.
- i2-4-cf13f8ad.8: Fix 3 applied (Secure Boot why only).
- i2-4-96a9b23a.7: Fix 4 applied with two departures. C10 + C25 failed: "partner" appeared only in the key, which echoed the stem 50% with no decoy over 0%. Decoy "It needed a flaw before it could do anything" became "It could reach more on the clerk's PC" (why: the clerk's standard account gave the hidden code less, not more), and decoy "It got kernel rights on both from the installer" became "It got kernel rights on the partner's PC" (why: kernel access is what a rootkit seeks; approving the prompt gave administrator rights, not kernel rights).
- i2-4-96a9b23a.9: Fix 5 applied (stem and detail only).
- i2-4-dae45351.3: Fix 6 applied (car rental scene, default password decoy, item null).
- i2-4-dae45351.6: Fix 7 applied (growing post sizes, new whys, detail, explain).
- i2-4-2110785a.9: Fix 8 applied (analyst role, sign maker).
- i2-4-bfab7689.5: Fix 9 applied (new stem, ask, three new decoys; key why unchanged).
- i2-4-65272121.7: Fix 10 applied (shorter key, new why, edge).
- i2-4-65272121.8: Fix 11 applied (neutral stem, shorter key text, detail).
- i2-4-1cc7ed5a.9: Fix 12 applied (key without "User space", why lists it).
- i2-4-7f6b3bb0.1: Fix 13 applied (three new decoys, explain). Whys checked against d2b.md: building controller logins from unusual places (environmental indicators) and a cloned badge producing a valid read.
- i2-4-7f6b3bb0.5: Fix 14 applied (phone impersonation decoy, explain).
- i2-4-7f6b3bb0.9: Fix 15 applied (role, neutral ask, why, detail, explain).
- i2-4-cd6298dd.3: Fix 16 applied (three new decoys, explain). Encrypted drives as a defense is in the d2b.md defense list.
- i2-4-cd6298dd.6: Fix 17 applied (new stem, four new options, detail).

## Still weak (re-read as a careful candidate; not FAIL)
- 0e97f8b5.6: "Both fit" is the compromise option a test-wise reader favors when two labels are argued; the decoys ("delivery decides", "stealth decides") are each half right, so a non-knower may still split the difference onto the key.
- 96a9b23a.7: the two "could reach more" options mirror each other, so a non-knower narrows to two (WEAK); picking between them needs the rule that a Trojan inherits its user's rights.
- 96a9b23a.9: with the admin detail gone, "Standard user rights for daily work" still matches "limit the damage" in plain meaning (INHERENT to least privilege).
- dae45351.6: the urls=/forms= fields are not what a real proxy logs (review's note stands); the growth of post size with activity is the discriminator, and a reader might still argue a bot could exfiltrate on its beacon.
- 7f6b3bb0.9: a careful candidate may call tailgating a physical security breach; it holds because the course groups it with social engineering and none of the three physical attacks fits.
- cd6298dd.3: a lock is the plain meaning of "slowed" (INHERENT); the camera decoy is a listed brute force defense that deters rather than slows.
- bfab7689.5: the key is the only physical check among software or network ones (INHERENT to a hardware keylogger that survives reimaging).
