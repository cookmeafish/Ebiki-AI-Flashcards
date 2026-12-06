# Bank 2.4: fixes for review B1 (36 FAIL rows: 21 rewrites, 15 recommended drops)

Date: 2026-12-06. File `dev/careers/sources/security-plus-sy0-701/bank/2-4.json`; only the review's FAIL ids were touched
(a script compared every other question line with the file as read: byte-identical, order kept, file not reformatted).
Each changed question's rev went up by exactly one. `bank/short.json`: the review's reasons added for i2-4-0f55604e,
ceb40b27, e1e9db1e, eb10f97f, f3225132, f97f4f0b, and replaced for d1d7e5a4 and ee21df5e (both edited, see below).
Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --package dev/careers/out/next/security-plus-sy0-701.json`
reports no problems. The C10 warnings left on these ids all point at wrong options repeating a stem word; none is a key
tell. No em dashes. Not committed, stamps untouched.
Related: [review B1](bank-2-4-review-b1.md), [fixes A2](bank-2-4-fixes-a2.md), [writer brief 2.4](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Summary: 11 dropped; 25 rewritten (the review's 21 plus 4 recommended drops kept as new questions because dropping them
broke C22: d1d7e5a4.3, d1d7e5a4.6, ee21df5e.6, f3225132.3). Those four are NOT the review's text and need a blind solve
and a review before they ship. Card counts: 0f55604e 8, ceb40b27 8, d1d7e5a4 8, e1e9db1e 9, eb10f97f 9, ee21df5e 8,
f3225132 9, f97f4f0b 8.

| id | result | what changed | departure (why) |
|---|---|---|---|
| i2-4-0f55604e.2 | rewritten | Stem ends "answered with status 200 and 1,204 bytes"; key why as given. | |
| i2-4-0f55604e.6 | dropped | short.json reason as given. | |
| i2-4-0f55604e.7 | dropped | Reason under .6. | |
| i2-4-0f55604e.9 | rewritten | Decoys B to D (shell commands, internal URLs, memory overrun) as given. | |
| i2-4-290bfb08.2 | rewritten | Dental office router scene, "Which router design flaw" ask, options, explain, detail as given; source card keyPoints (GET rule is in the chapter defenses). | Key reads "A setting that changes when a link is just loaded" (review: "... on a simple GET request"): C14 refuses "GET" in a level 1 option. The why and explain still name GET. |
| i2-4-290bfb08.7 | rewritten | Key B reworded so it no longer shares "server" with the ask. | Key reads "Outbound calls from the app to the metadata address" and its why drops the number (review: 169.254.169.254): C17 allows only documentation IPv4 ranges. |
| i2-4-290bfb08.9 | rewritten | "What the two have in common" stem; A and D as given; detail follows the new stem. | |
| i2-4-82e4104a.6 | rewritten | Line 2 now "(signed; on a vendor warning list)"; defense ask, options, explain as given; detail = new line 2; mark [1,2]. | |
| i2-4-a3fe1e40.2 | rewritten | D = Buffer overflow; explain shortened as given. | |
| i2-4-a3fe1e40.3 | rewritten | Bike rental "what must testers obtain" question as given; source card definition. | Option D reads "The key the app signs each request with" (review: "signs requests with"): "request" from the stem sat in the key alone (C10 error). |
| i2-4-a3fe1e40.4 | rewritten | New stem and four replay-family options as given. | Key reads "Application replay: a valid request was resent" (review: "a signed request"): "signed" sat in the key alone (C10). Detail now "came from an unknown address after the buyer logged out" (old detail left the stem). Explain's second sentence reworded to the new stem (no longer claims "nothing new was done in the account"). |
| i2-4-a3fe1e40.5 | rewritten | Decoys A, C, D and explain as given. | |
| i2-4-a3fe1e40.8 | rewritten | Reset link scene, BEST, runner 0 (24-hour expiry, partly), edge and explain as given; detail "after the staff member had already used it to set a new password". | Key reads "Reset tokens that expire after their first use" (review: "... that stop working after one use"): "stop" and "working" echoed the ask (C10, C25). |
| i2-4-ceb40b27.4 | rewritten | Edge as given (no "no benign explanation"). | |
| i2-4-ceb40b27.5 | rewritten | Ask "technical indicators to search for in the logs"; B, D, E and explain as given. | |
| i2-4-ceb40b27.8 | dropped | short.json reason as given. | |
| i2-4-ceb40b27.9 | dropped | Reason under .8. | |
| i2-4-d1d7e5a4.0 | rewritten | B (pass the hash), C (in transit), D (keylogger) as given. C16 run: all three cards come before d1d7e5a4, so items kept. | |
| i2-4-d1d7e5a4.2 | rewritten | One-known-username scene, level 2, options and explain as given. | |
| i2-4-d1d7e5a4.3 | rewritten, not dropped | New level 1 scenario: a trainee files offline cracking of stolen hashes under cryptographic attacks; key "Password attacks: offline brute force", decoys collision, credential replay, keylogger. | NOT DROPPED (review: drop). With .3, .4, .6 dropped and .2 moved to level 2 the card had 0 level 1 scenarios (C22 needs 2). Keeping .2 at level 1 was tried: C16 then requires the spraying option to carry i2-4-eb10f97f, a later card. Needs a blind solve and review. |
| i2-4-d1d7e5a4.4 | dropped | short.json reason (review text, "kept six" changed to "kept eight" with the two new decisions listed). | |
| i2-4-d1d7e5a4.6 | rewritten, not dropped | New level 1 scenario: an attacker guessed a password right but could not open the mailbox; key MFA, decoys lockout, salted hashing, password policy. | NOT DROPPED (review: drop), for C22 as in .3. The lockout decoy reads "Locking out after repeated failures" (C16: "Account lockout" names a later card). Close to .1's defense definition; needs a blind solve and review. |
| i2-4-d1d7e5a4.7 | rewritten | Decoys A (lockout), C (salted slow hashing), E (per-account alert) as given. | |
| i2-4-e1e9db1e.4 | dropped | short.json reason as given. | |
| i2-4-e1e9db1e.9 | rewritten | Decoys A (re-hash) and C (salts from now on) as given. | |
| i2-4-eb10f97f.9 | dropped | short.json reason as given. | |
| i2-4-ee21df5e.5 | dropped | short.json reason (review text; "hash target" added to the kept list). | |
| i2-4-ee21df5e.6 | rewritten, not dropped | New level 1 scenario: a manager says cryptographic attacks do not matter because nothing is encrypted, but updates are signed with an outdated hash; key "The update signatures are a target too". | NOT DROPPED (review: drop). With .5 and .6 dropped the card had 1 level 1 scenario (C22). The hash is not named (C14 refuses "SHA" at level 1). Needs a blind solve and review. |
| i2-4-f3225132.2 | rewritten | A, B, D as given; key keeps its why. | Key reads "A lockout staged so someone can take it over" (review: "... so a caller can get a reset"): "caller" sat in the key alone (C10; "account" in a first retry did too). |
| i2-4-f3225132.3 | rewritten, not dropped | New level 1 scenario (card example): six staff locked out Monday who last used their accounts Friday; key "Someone else tried to sign in as them" (covers guessing and deliberate lockout, so the old contest is gone). | NOT DROPPED (review: drop). With .3 and .4 dropped the card had 1 level 1 scenario (C22). Needs a blind solve and review. |
| i2-4-f3225132.4 | dropped | short.json reason under .3 as given. | |
| i2-4-f3225132.6 | rewritten | Decoys A (limit too low) and D (later sign-ins) as given. | |
| i2-4-f4fdf530.5 | rewritten | A "Feasible: ...", C (MD5 not practical either), D* "Far harder: it needs a second preimage" as given. | |
| i2-4-f97f4f0b.3 | rewritten | Decoys B and D as given. | |
| i2-4-f97f4f0b.8 | dropped | short.json reason as given. | |
| i2-4-f97f4f0b.9 | dropped | Reason under .8. | |

## Still weak
- The four new questions (d1d7e5a4.3, d1d7e5a4.6, ee21df5e.6, f3225132.3) have had no blind solve or review.
- f3225132.3: "last used the account on Friday" lets plain reasoning reach "someone else"; the phone decoy is the only
  benign pull.
- d1d7e5a4.6: a reader who knows two-step sign-in from daily life may pick MFA without the course; it also sits near .1
  (MFA as the listed control).
- ee21df5e.6: the two "Right:" options are easy to rule out once the reader sees the stem's "does sign"; D is the real
  pull.
- f4fdf530.5: MD5 second preimage impracticality still not checked against a primary source (review n/v).
- The short.json reason for f3225132 still explains why no mass-lockout-aim question is asked; it does not name .3.

## Chapter fixes needed
- `dev/careers/out/next/knowledge/d2b.md`, section "Indicators of compromise (IoC) and reading them together", the
  **Scenario:** paragraph (line 758): "Treating it as a VPN false positive fails because the log gap has no benign
  explanation." Over-absolute (admins can clear or lose logs; Microsoft's event 1102 page says to investigate why).
  Suggested: "... fails because a VPN does not explain the log gap on a server the same account touched; the two
  independent indicators together point to compromise." Not edited here (fix in the chapter source and rebuild).
- Review note, not a sentence: the brute force section says offline cracking "leaves no failed logins at all"; the
  review accepts this for the cracking itself but notes that stealing the hashes may leave traces elsewhere.
