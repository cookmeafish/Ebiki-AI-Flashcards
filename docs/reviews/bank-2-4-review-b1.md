# Bank 2.4 review B1 (13 cards, 128 questions)

Reviewer B1, 2026-12-06. Brief: [bank-review-brief](../../dev/careers/briefs/bank-review-brief.md) applied to 2.4, pass 4
as in [bank-1-3-pass4](bank-1-3-pass4.md). Related: [review A1](bank-2-4-review-a1.md), [review A2](bank-2-4-review-a2.md),
[2.4 sweep sources](2026-11-29-sweep-2-4-sources.md), [writer brief](../../dev/careers/briefs/bank-writer-brief-2-4.md).

Cards: i2-4-a3fe1e40, 82e4104a, 290bfb08, 0f55604e, ee21df5e (9), 3bd9a87b, f4fdf530, f97f4f0b, d1d7e5a4 (9),
eb10f97f, e1e9db1e, ceb40b27, f3225132. Bank, short.json and stamps were not edited. Hash of my 128 question lines
(grep of the 13 ids, sorted, sha1) at the start and the end of this run: `89d23c1b5c6397408d23b501f9b0383e29a38eee`
(unchanged).

## Method
- p1: every key, `why`, explain and edge read against the corrected course text (`out/next/security-plus-sy0-701.json`,
  `out/next/knowledge/d2b.md` 2.4 sections: replay, escalation, forgery, traversal, downgrade, collision, birthday,
  crypto comparison, spraying, brute force, password comparison, IoC, lockout).
- p3 (a reader who knows no security): stems, asks, artifacts, option `item`s; decoys the stem or plain reasoning rules
  out, keys that restate the stem, lone hedged keys, shared word tells, mirrored pairs; scene and decision reuse
  searched in bank/1-1.json to 2-4.json.
- p4: web tools worked. Read this run: NIST SP 800-63B-4 (100 consecutive failures cap, lower allowed); Microsoft Learn
  event pages 4740, 4625, 1102; RFC 7507 (TLS_FALLBACK_SCSV, inappropriate_fallback); RFC 6797 (HSTS bootstrap on first
  visit, preload, rewrite only for known hosts); OWASP CSRF cheat sheet (no state change on GET, XSS defeats CSRF
  defenses, SameSite Strict); AWS IMDSv2 (session token, defense in depth against SSRF); POODLE (Google paper via
  OpenSSL, CISA TA14-290A: SSL 3.0 CBC padding, fallback forced on path, cookies decrypted, disable SSL 3.0); NIST hash
  functions page (collision strength = half the output size); the 2008 MD5 rogue CA (marc-stevens.nl: RapidSSL signed
  certificate, 25C3); SHAttered 2017 (CWI, two PDFs same SHA-1); Mirai (CISA TA16-288A: 62 default credentials,
  cameras, DVRs, routers); Entra smart lockout and password spray detection (same bad password hash across many
  accounts). `n/a` = nothing outside the course text to check.
- Unverified (n/v): pass the hash details on NTLM from a Microsoft primary page (only a secondary source read);
  BYOVD as a named technique (82e4104a.6); MD5 second preimage still impractical (f4fdf530.5); RFC 8996 (TLS 1.0 and
  1.1 deprecated) not opened.

## Totals
- p1: 126 pass, 2 fail (ceb40b27.4 over-absolute edge; f3225132.3 contested key).
- p3: 92 pass, 36 fail (21 with a rewrite, 15 recommended drops).
- p4: 0 fail on a fact; ceb40b27.4 fails on the same absolute as p1. 3 cells n/v.
- PASS p1 and p3: 92 ids (list at the end). All 92 pass p4 or have nothing to check beyond the course text.
- Drops: 0f55604e.6, .7; ceb40b27.8, .9; d1d7e5a4.3, .4, .6; e1e9db1e.4; eb10f97f.9; ee21df5e.5, .6; f3225132.3, .4;
  f97f4f0b.8, .9. Card counts after drops: 0f55604e 8, ceb40b27 8, d1d7e5a4 6, e1e9db1e 9, eb10f97f 9, ee21df5e 7,
  f3225132 8, f97f4f0b 8. Every card keeps at least 3 level 1 questions.
- Every replacement option is 60 characters or fewer, has no dash and names no untaught acronym. Run examChecks.js
  (C16 order) on each rewrite before it is stamped.

## Flag verdicts (writer doubts)
- Rainbow tables leave "no trace": ACCEPTED for the offline step (a lookup touches no live system); nothing in my
  cards claims more.
- Session hijacking vs MFA: ACCEPTED as written where it appears (MFA does not stop a stolen live session); no fail.
- Event 1102 "always": not claimed in my cards; ceb40b27.4's "no benign explanation" is the same over-absolute and
  fails (Microsoft's 1102 page asks to investigate why, admins can clear logs). The chapter's IoC scenario carries the
  same line and should get the same fix.
- Downgrade "requires on-path": ACCEPTED (chapter states it; RFC 7507 and POODLE both describe an attacker on the
  path forcing fallback). 3bd9a87b.1 passes; ee21df5e.5 is dropped only for repeating it.
- Offline cracking "no failed logins": ACCEPTED for the cracking itself (hashes are tried against a copy); e1e9db1e
  keys hold. Note for the chapter: stealing the hashes may leave traces elsewhere.

## Table
| id | p1 | p3 | p4 | problem | exact fix text |
|---|---|---|---|---|---|
| i2-4-0f55604e.0 | PASS | PASS | n/a | | |
| i2-4-0f55604e.1 | PASS | PASS | n/a | | |
| i2-4-0f55604e.2 | PASS | FAIL | n/a | The stem's second sentence ("answered with a file kept outside the site's folder") states the definition the key names, so a non-knower maps folder to directory. | Stem: "A web administrator at a dance studio finds the request /schedule?file=%2e%2e%2f%2e%2e%2fsecrets.txt in the server log, answered with status 200 and 1,204 bytes." Key B why: "Encoded ../ sequences in a file parameter, answered with content, are directory traversal." Keep ask, options, explain, detail. |
| i2-4-0f55604e.3 | PASS | PASS | n/a | | |
| i2-4-0f55604e.4 | PASS | PASS | n/a | | |
| i2-4-0f55604e.5 | PASS | PASS | n/a | | |
| i2-4-0f55604e.6 | PASS | FAIL | n/a | Same decision as .1 (pick the traversal log line) with two of the same decoys (quote or 1=1, repeated characters); its absolute-path angle is .8. | DROP. short.json i2-4-0f55604e: "Reading dot-dot-slash in logs is asked by .1 and .2, absolute paths by .8 and the failed string filter by .3; a select-two over log lines and a second filter-replacement question would repeat those decisions." |
| i2-4-0f55604e.7 | PASS | FAIL | n/a | Same decision as .3 (string filtering of ../ fails, replace it with path resolution or ID mapping); only the named replacement differs. | DROP (reason above; card keeps 8). |
| i2-4-0f55604e.8 | PASS | PASS | n/a | | |
| i2-4-0f55604e.9 | PASS | FAIL | n/a | Decoys B to D are absurd (paths overrun memory, replay tickets, forge orders), so the key wins by plain reasoning. | Keep stem, ask, key A. B (i2-4-65592187): "Full paths let input run as shell commands"; why: "Knowing a path does not make input run as a command; that needs an injection flaw." C (i2-4-290bfb08): "Full paths let the server fetch internal URLs"; why: "Making a server fetch addresses is request forgery and needs a URL feature, not a known path." D (i2-4-3a55667f): "Full paths let long input overrun memory"; why: "An overflow comes from unchecked input length; knowing a path changes nothing about it." |
| i2-4-290bfb08.0 | PASS | PASS | n/a | | |
| i2-4-290bfb08.1 | PASS | PASS | n/a | | |
| i2-4-290bfb08.2 | PASS | FAIL | pass | Decision reused: identify CSRF from another site's page making a signed-in browser change state is i2-3-5aa8abf4.8 (key CSRF) and this card's .6. Scene also names no role ("A user"). | New decision, level 1, same scene. Stem: "A network technician at a dental office stays signed in to the office router's admin page while reading a web forum. An image tag in one post points at the router's address for changing its name server, and the router's settings change though she clicked nothing." Ask: "Which router design flaw let a plain image make the change?" A* (i2-4-290bfb08): "A setting that changes on a simple GET request"; why: "A browser fetches an image with GET and adds the session cookie; never changing state with GET is a listed CSRF defense." B (null): "An admin page served without HTTPS"; why: "Encryption hides the traffic; the forged request would carry the cookie over HTTPS just the same." C (null): "No limit on failed admin logins"; why: "No login was attempted; the browser was already signed in." D (null): "A default admin password left in place"; why: "The browser was already signed in, so no password was used or guessed." Explain: "The forum image made the signed-in browser send a GET request with its cookie, and the router changed a setting on it. That is cross-site request forgery, made easy because state changed on GET." Detail: "An image tag in one post points at the router's address". Source: OWASP CSRF cheat sheet, "Do not use GET requests for state changing operations." |
| i2-4-290bfb08.3 | PASS | PASS | n/a | | |
| i2-4-290bfb08.4 | PASS | PASS | pass | | |
| i2-4-290bfb08.5 | PASS | PASS | pass | | |
| i2-4-290bfb08.6 | PASS | PASS | n/a | | |
| i2-4-290bfb08.7 | PASS | FAIL | n/a | Key B alone shares "server" with the ask ("server-side request forgery"), a word tell for one of the two keys. | B text: "Outbound calls from the app to 169.254.169.254"; why: "The app calling the cloud metadata address, 169.254.169.254, is a listed sign of server-side request forgery." Keep the rest. |
| i2-4-290bfb08.8 | PASS | PASS | pass | | |
| i2-4-290bfb08.9 | PASS | FAIL | n/a | A and D are a mirrored pair (50/50 for a non-knower) and D echoes the names ("server-side, a server"); the decision repeats .0 (what SSRF vs CSRF abuses). | Stem: "A trainer at a credit bureau prepares one line for a slide on what the two kinds of request forgery have in common." Ask: "Which line is accurate?" A (i2-4-290bfb08): "Both are stopped by anti-CSRF tokens on forms"; why: "Tokens stop the cross-site kind; the server-side kind needs allow lists of destinations." B (i2-3-5aa8abf4) and C (null): keep. D* (i2-4-290bfb08): "Both ride on a party the target already trusts"; why: "Cross-site forgery rides on the site's trust in the browser; server-side forgery on the network's trust in the server." Explain: keep. |
| i2-4-3bd9a87b.0 | PASS | PASS | n/a | | |
| i2-4-3bd9a87b.1 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.2 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.3 | PASS | PASS | n/a | | |
| i2-4-3bd9a87b.4 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.5 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.6 | PASS | PASS | n/a | | |
| i2-4-3bd9a87b.7 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.8 | PASS | PASS | pass | | |
| i2-4-3bd9a87b.9 | PASS | PASS | pass | | |
| i2-4-82e4104a.0 | PASS | PASS | n/a | | |
| i2-4-82e4104a.1 | PASS | PASS | n/a | | |
| i2-4-82e4104a.2 | PASS | PASS | n/a | | |
| i2-4-82e4104a.3 | PASS | PASS | n/a | | |
| i2-4-82e4104a.4 | PASS | PASS | n/a | | |
| i2-4-82e4104a.5 | PASS | PASS | n/a | | |
| i2-4-82e4104a.6 | PASS | FAIL | n/v | Same decision as .2 (name vertical escalation from a low-rights account turning admin); the key maps from "Administrators" by plain meaning. | Keep stem and the four artifact lines but change line 2 to "14:02:40 kernel driver loaded: rtkdrv.sys (signed; on a vendor warning list)". Ask: "Which defense from the course targets the 14:02:40 step?" A (i2-4-82e4104a): "Alerts on Administrators group changes"; why: "This reports the 14:03:05 result after it happens; the driver still loads." B* (i2-4-82e4104a): "Blocking signed drivers with known flaws"; why: "The course lists blocking known vulnerable drivers; a blocked driver cannot hand the account kernel access." C (null): "Allowing only signed drivers to load"; why: "The driver was already signed; a signature shows who made it, not that it is safe." D (i2-4-82e4104a): "Object-level authorization checks"; why: "These stop horizontal escalation in applications; no one read another user's records." Explain: "A signed driver with a known flaw gave the standard account kernel access, and it then made itself an administrator. Blocking known vulnerable drivers stops that step; group-change alerts only report the result." Detail: the new line 2. Mark [1,2]. |
| i2-4-82e4104a.7 | PASS | PASS | n/a | | |
| i2-4-82e4104a.8 | PASS | PASS | n/a | | |
| i2-4-82e4104a.9 | PASS | PASS | n/a | | |
| i2-4-a3fe1e40.0 | PASS | PASS | n/a | | |
| i2-4-a3fe1e40.1 | PASS | PASS | n/a | | |
| i2-4-a3fe1e40.2 | PASS | FAIL | n/a | Decoy D (on-path, why "relays live") asks the same capture-then-later decision as .7, where on-path is the runner. | D (i2-4-3a55667f): "Buffer overflow"; why: "The message was a normal valid size, sent again as an exact copy." Explain: "The server accepted a recorded transaction a second time, which is replay." |
| i2-4-a3fe1e40.3 | PASS | FAIL | n/a | Scene reuses i2-4-b842e26b.8 (parking app, recorded valid request resent); decision (add a nonce and timestamp) repeats .1, .5 and i1-4-4aba3000.3. | New decision, level 1. Stem: "A developer at a bike rental company is told that testers will try a replay attack on the app's unlock request next week." Ask: "What must the testers obtain first?" A (null): "The rider's account password"; why: "Replay sends a captured valid request again; it does not need the password." B (null): "Admin rights on the unlock server"; why: "The copy is sent like any other request; no rights on the server are needed." C* (i2-4-a3fe1e40): "A valid unlock request the app has sent"; why: "Replay starts by capturing a valid request, which is then sent again to repeat the action." D (null): "The key the app signs requests with"; why: "A captured request already carries a valid signature, so the key is not needed." Explain: "Replay needs one thing: a valid message to send again. Passwords, server rights and signing keys are not needed, which is why freshness checks are the defense." Detail: "try a replay attack on the app's unlock request". |
| i2-4-a3fe1e40.4 | PASS | FAIL | n/a | Every decoy is ruled out in plain words by the stem ("logged out before" vs relayed live, "no new actions" vs logins, guessed passwords), and the key restates "identical to the original". | Stem: "A fraud analyst at an online ticket seller finds one signed seat purchase processed three times in an hour. Each copy carries the same order number and signature as the buyer's original and came from an unknown address after the buyer logged out. A trainee labels it session hijacking." Ask: keep. A* (i2-4-a3fe1e40): "Application replay: a signed request was resent"; why: "The same valid purchase request processed again, with no session taken over, is application replay." B (i2-4-347bdabe): "Credential replay: a password hash was reused"; why: "No sign-in appears; the copies needed no credential, only the signed request." C (i2-4-347bdabe): "Token replay: a stolen token opened a session"; why: "No new session or sign-in appears under the account; only the purchase request repeats." D (i2-4-290bfb08): "Request forgery: the buyer's browser sent them"; why: "The copies came from an unknown address after logout, not from the buyer's signed-in browser." Explain: keep. |
| i2-4-a3fe1e40.5 | PASS | FAIL | n/a | The artifact rules out A and C in plain reading (tls=1.3 and sig=valid already present) and D (one request from the second address), leaving B. | Keep stem, artifact, ask, key B. A (null): "Encrypting each order body end to end"; why: "A copy is sent as it is; the attacker does not need to read the encrypted body." C (null): "Signing each order with a longer key"; why: "The 09:44 copy carries the original valid signature; a longer key would be copied the same way." D (null): "Blocking addresses outside the buyer's country"; why: "A copy can be sent from any address, including one inside the country." Explain: "The 09:44 request reuses the nonce and signature of the 09:02 order. Only a server that remembers used nonces and refuses a repeat rejects the copy." |
| i2-4-a3fe1e40.6 | PASS | PASS | n/a | | |
| i2-4-a3fe1e40.7 | PASS | PASS | n/a | | |
| i2-4-a3fe1e40.8 | PASS | FAIL | n/a | Decision reused: cleartext capture on a network fixed by HTTPS is i1-4-bc32a6d5.8 (TLS on the sign-in page) and i2-4-f9828ba1.8. | New decision, BEST, runner 0. Stem: "A web lead at a used car marketplace learns that a password reset link, taken from a forwarded email, was opened by someone else after the staff member had already used it to set a new password." Ask: "Which change BEST stops a used link from working again?" A~ (null, partly): "Reset links that expire after 24 hours"; why: "A time limit shortens the window, but a link reused within it still works." B (null): "Reset links sent only by encrypted email"; why: "Encryption protects the email in transit; the link was taken from a forwarded copy." C* (i2-4-a3fe1e40): "Reset tokens that stop working after one use"; why: "A token tied to one use fails the moment it is presented again, so the copy is refused." D (i2-4-f3225132): "Lockout after failed reset attempts"; why: "The reused link succeeded; there were no failures to count." Edge: "The link was reused after its first use. A one-use token fails then; a 24-hour limit still allows reuse until it ends." Explain: "The card lists tokens tied to one use among replay defenses. A used reset token should never work again; an expiry time is a second layer." |
| i2-4-a3fe1e40.9 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.0 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.1 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.2 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.3 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.4 | FAIL | PASS | FAIL | Edge says "The cleared log has no benign explanation": over-absolute. Microsoft's event 1102 page says to investigate why the log was cleared; admins can clear it. (The chapter scenario in d2b 2.4 IoC section has the same line and needs the same fix.) | Edge: "A VPN could explain the travel alone, but not a security log cleared on a server the same account touched; the two independent indicators together point to compromise." Keep the rest. |
| i2-4-ceb40b27.5 | PASS | FAIL | n/a | Decoys are the company's own data (its sign-in hours, load, change window), which an outside feed plainly cannot know; a non-knower gets both keys. | Ask: "Which items are technical indicators to search for in the logs? (Select TWO)" Keep A* and C*. B (null): "The attacking group's suspected motive"; why: "Motive is context for the report; it cannot be matched against log entries." D (null): "The industries the group has targeted"; why: "Target sectors help judge relevance; they are not artifacts that appear in logs." E (null): "The date the group was first reported"; why: "A report date is background, not something the company's logs record." Explain: "Feeds also carry context such as motive and targets, but the technical IoCs checked against logs are artifacts such as hashes, domains and addresses." |
| i2-4-ceb40b27.6 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.7 | PASS | PASS | n/a | | |
| i2-4-ceb40b27.8 | PASS | FAIL | n/a | Key restates the stem ("backup job scheduled 01:00 to 03:00" vs "benign cause matching planned work") and is the lone non-attack among attacks; decision repeats .7 (baseline and benign causes first). | DROP. short.json i2-4-ceb40b27: "Benign causes, baselines and 'one indicator is evidence, not proof' are asked by .1, .4 and .7 and by the impossible travel and published cards; further questions repeat them." |
| i2-4-ceb40b27.9 | PASS | FAIL | n/a | Decision repeats .1 and .4 (one indicator is evidence, not proof), i2-4-29c672b8.5 ("a strong clue, not proof") and i2-4-fb7f69a2.1 (VPN false positives). | DROP (reason above; card keeps 8). |
| i2-4-d1d7e5a4.0 | PASS | FAIL | n/a | Only the key mentions passwords; the ask is "password attacks", so the key wins on the shared word. | Keep ask and key A. B (i2-4-347bdabe): "Attempts to log on with a captured password hash"; why: "Logging on with a captured hash, uncracked, is credential replay (pass the hash)." C (i2-4-f9828ba1): "Attempts to read passwords as they cross a network"; why: "Reading passwords in transit is interception from an on-path position." D (i2-4-bfab7689): "Attempts to record passwords as users type them"; why: "Recording keystrokes is what a keylogger does." Run C16: if any of these cards is taught after this level 1 card, keep the text and set its item to null. |
| i2-4-d1d7e5a4.1 | PASS | PASS | n/a | | |
| i2-4-d1d7e5a4.2 | PASS | FAIL | n/a | Decision repeats i2-4-eb10f97f.1 and .8 and this card's .4 (spraying avoids lockout). | New decision; set level 2. Stem: "A red team lead at a city library plans an approved test of the staff webmail login. The only username the team has is the director's." Ask: "Which listed password attack fits what the team has?" A (i2-4-eb10f97f): "Password spraying"; why: "Spraying spreads a few guesses over many usernames; the team has one." B* (i2-4-d1d7e5a4): "Brute force"; why: "With one known account, the listed attack is many guesses against that account." C (i2-4-dde8a1a9): "Credential stuffing"; why: "Stuffing needs leaked username and password pairs, which the team does not have." D (i2-4-347bdabe): "Credential replay"; why: "Replay needs captured login material such as a hash or token; the team has none." Explain: "Spraying needs many accounts and stuffing needs leaked pairs. One known username leaves brute force against that account, which can trigger lockout online." Detail: "The only username the team has is the director's". |
| i2-4-d1d7e5a4.3 | PASS | FAIL | n/a | Repeats i2-4-e1e9db1e.1, .3 and .9 (offline cracking meets no lockout). | DROP. short.json i2-4-d1d7e5a4 (replace): "The overview card's decisions on spraying, online and offline brute force and lockout are each asked on the spraying, brute force and lockout cards; the kept six ask the umbrella's own decisions (definition, defenses, which attack fits, the online and offline pairing, controls for both, labeling two incidents)." |
| i2-4-d1d7e5a4.4 | PASS | FAIL | n/a | Repeats i2-4-eb10f97f.8 and .1 (no lockouts because spraying stays under the limit). | DROP (reason above). |
| i2-4-d1d7e5a4.5 | PASS | PASS | n/a | | |
| i2-4-d1d7e5a4.6 | PASS | FAIL | n/a | Key "Many accounts with one or two failures each" is the same decision and nearly the same text as i2-4-eb10f97f.6 A and .3. | DROP (reason above; card keeps 6). |
| i2-4-d1d7e5a4.7 | PASS | FAIL | n/a | Three decoys are off-family (HSTS, nonces, path allow lists), so the two password controls are picked by plain reasoning. | Keep stem, ask, B* and D*. A (i2-4-f3225132): "Account lockout after a few failures"; why: "Lockout slows online brute force, but spraying stays under the limit." C (null): "Slow, salted password hashing"; why: "Salted slow hashing slows cracking of stolen hashes; it does not touch live guesses." E (null): "Alerts on one account's failure count"; why: "A per-account count catches brute force; spraying keeps each account to one or two failures." |
| i2-4-d1d7e5a4.8 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.0 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.1 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.2 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.3 | PASS | PASS | pass | | |
| i2-4-e1e9db1e.4 | PASS | FAIL | n/a | Same decision as .1 (what slows offline cracking) and i1-4-34d63450.2 / i1-4-78ec4275.6 (stretching and salts against cracking). | DROP. short.json i2-4-e1e9db1e: "What slows offline cracking is asked by .1 here, by the password attacks overview and by key stretching in objective 1.4; a select-two on storage would repeat it." |
| i2-4-e1e9db1e.5 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.6 | PASS | PASS | n/a | | |
| i2-4-e1e9db1e.7 | PASS | PASS | pass | | |
| i2-4-e1e9db1e.8 | PASS | PASS | pass (secondary) | | |
| i2-4-e1e9db1e.9 | PASS | FAIL | n/a | Decoys plainly fail (wait for failures, lockout, HSTS), so resetting is the only sensible option. | Keep stem, ask, B and D*. A (null): "Re-hash the stolen hashes with a stronger algorithm"; why: "The attackers' copy keeps its old hashes; only new passwords make it useless." C (null): "Add salts to stored hashes from now on"; why: "New salts protect future storage; the copy already taken is unchanged." |
| i2-4-eb10f97f.0 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.1 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.2 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.3 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.4 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.5 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.6 | PASS | PASS | pass | | |
| i2-4-eb10f97f.7 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.8 | PASS | PASS | n/a | | |
| i2-4-eb10f97f.9 | PASS | FAIL | pass | Same question form and identical option set (4624, 4740, 1102, 4625) as i2-4-f3225132.9; the two are mirror images. | DROP. short.json i2-4-eb10f97f: "Windows event IDs are asked once, on the account lockout card; a second ID question with the same options would repeat it." |
| i2-4-ee21df5e.0 | PASS | PASS | n/a | | |
| i2-4-ee21df5e.1 | PASS | PASS | n/a | | |
| i2-4-ee21df5e.2 | PASS | PASS | n/a | | |
| i2-4-ee21df5e.3 | PASS | PASS | n/a | | |
| i2-4-ee21df5e.4 | PASS | PASS | pass | | |
| i2-4-ee21df5e.5 | PASS | FAIL | pass | Same fact and decision as i2-4-3bd9a87b.1 (a downgrade needs an on-path position). | DROP. short.json i2-4-ee21df5e (replace): "The on-path need is asked on the downgrade card and the fix for SSL 3.0 in objective 1.4; the overview keeps its definition, defense, category, sorting, pairing, findings and misconception questions." |
| i2-4-ee21df5e.6 | PASS | FAIL | n/a | Decision reused from i1-4-bc32a6d5.5 (SSL 3.0 still accepted, allow only current TLS); same three-finding auditor scene as .7; key repeats .1. | DROP (reason above; card keeps 7). |
| i2-4-ee21df5e.7 | PASS | PASS | pass | | |
| i2-4-ee21df5e.8 | PASS | PASS | n/a | | |
| i2-4-f3225132.0 | PASS | PASS | n/a | | |
| i2-4-f3225132.1 | PASS | PASS | n/a | | |
| i2-4-f3225132.2 | PASS | FAIL | n/a | Decoys B (spraying) and D (replaying a token) have nothing to do with a phone call, leaving the key and the benign A. | Keep stem, ask, C* (reword to "A lockout staged so a caller can get a reset", keep why). A (null): "The CFO mistyped and is calling for help"; why: "A caller pressing for a phone reset right after the lockout matches the lock-then-call trick; verify before resetting." B (i2-4-f3225132): "A phone with the old password locked it"; why: "A device with an old password can lock an account, but it does not explain a caller pressing for a new one." D (i2-4-f3225132): "A lockout staged to keep the CFO out of work"; why: "Locking the account denies access for a while, but the call for a new password shows the aim is to take the account over." |
| i2-4-f3225132.3 | FAIL | FAIL | n/a | Contested: ten failures per account from one outside address, stopping at the limit, is also what guessing stopped by lockout looks like (the chapter itself says "brute force (or deliberate lockout)"); the explain's "rather than to guess" overclaims. Decoys A and C are ruled out in plain words, B by the stem. | DROP. short.json i2-4-f3225132: "The deliberate lockout aim is asked by .7 and .8 and the one-account brute force pattern by the brute force card; a mass lockout at the limit fits guessing as well as denial of service, so it cannot carry one answer." |
| i2-4-f3225132.4 | PASS | FAIL | pass | Same decision as i2-4-e1e9db1e.2 and .6 and i2-4-d1d7e5a4.8 (one account, many failures from one source = online brute force). | DROP (reason above; card keeps 8). Event IDs 4625 and 4740 verified (Microsoft Learn). |
| i2-4-f3225132.5 | PASS | PASS | n/a | | |
| i2-4-f3225132.6 | PASS | FAIL | n/a | Decoys A, B, D are other indicators (published data, log gaps, CPU) that plainly do not explain lockouts. | Keep stem, ask, C* and B. A (null): "Whether the lockout limit is set too low"; why: "The limit can be reviewed later; first the source tells guessing from benign causes." D (null): "Whether any of the twelve later signed in"; why: "Later successes matter, but the course's first step is where the failures came from." |
| i2-4-f3225132.7 | PASS | PASS | n/a | | |
| i2-4-f3225132.8 | PASS | PASS | pass | | |
| i2-4-f3225132.9 | PASS | PASS | pass | | |
| i2-4-f4fdf530.0 | PASS | PASS | n/a | | |
| i2-4-f4fdf530.1 | PASS | PASS | n/a | | |
| i2-4-f4fdf530.2 | PASS | PASS | n/a | | |
| i2-4-f4fdf530.3 | PASS | PASS | pass | | |
| i2-4-f4fdf530.4 | PASS | PASS | n/a | | |
| i2-4-f4fdf530.5 | PASS | FAIL | n/v | Only the key is hedged ("much harder") among "Easy" and "impossible" decoys. | Keep stem, ask, B. A (null): "Feasible: a SHA-1 collision does exactly this" (keep why). C (null): "Feasible for MD5 files, though not for SHA-1"; why: "Matching an existing file is not practical for MD5 either; only collisions are." D* (i2-4-f4fdf530): "Far harder: it needs a second preimage" (keep why). p4: MD5 second preimage impracticality not read this session. |
| i2-4-f4fdf530.6 | PASS | PASS | pass | | |
| i2-4-f4fdf530.7 | PASS | PASS | n/a | | |
| i2-4-f4fdf530.8 | PASS | PASS | pass | | |
| i2-4-f4fdf530.9 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.0 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.1 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.2 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.3 | PASS | FAIL | n/a | Decoys B (short passwords) and D (old protocols) are off-topic, so the key, which restates the example, wins by plain reasoning. | Keep stem, ask, A, C*. B (null): "One given hash is easy to match by guessing"; why: "Matching one specific hash is the hard case; the example is about any pair." D (null): "Longer hashes collide sooner than short ones"; why: "This reverses it: a longer output pushes collisions further away." |
| i2-4-f97f4f0b.4 | PASS | PASS | pass | | |
| i2-4-f97f4f0b.5 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.6 | PASS | PASS | pass | | |
| i2-4-f97f4f0b.7 | PASS | PASS | n/a | | |
| i2-4-f97f4f0b.8 | PASS | FAIL | n/a | Same decision as i2-4-f4fdf530.7 and this card's .7 A (birthday is the method, collision the result); A and D are a mirrored pair. | DROP. short.json i2-4-f97f4f0b: "Half-the-output arithmetic is asked by .4 and .6, and method versus result by the collision card's .7 and line A of .7 here; further questions repeat them." |
| i2-4-f97f4f0b.9 | PASS | FAIL | pass | Inverse of .4 (128-bit output gives 64; 128 needs 256): the same half-the-output decision a third time with .6. | DROP (reason above; card keeps 8). NIST hash page verified: collision strength is half the output size. |

## PASS p1 and p3 (92)
i2-4-0f55604e.0 i2-4-0f55604e.1 i2-4-0f55604e.3 i2-4-0f55604e.4 i2-4-0f55604e.5 i2-4-0f55604e.8 i2-4-290bfb08.0 
i2-4-290bfb08.1 i2-4-290bfb08.3 i2-4-290bfb08.4 i2-4-290bfb08.5 i2-4-290bfb08.6 i2-4-290bfb08.8 i2-4-3bd9a87b.0 
i2-4-3bd9a87b.1 i2-4-3bd9a87b.2 i2-4-3bd9a87b.3 i2-4-3bd9a87b.4 i2-4-3bd9a87b.5 i2-4-3bd9a87b.6 i2-4-3bd9a87b.7 
i2-4-3bd9a87b.8 i2-4-3bd9a87b.9 i2-4-82e4104a.0 i2-4-82e4104a.1 i2-4-82e4104a.2 i2-4-82e4104a.3 i2-4-82e4104a.4 
i2-4-82e4104a.5 i2-4-82e4104a.7 i2-4-82e4104a.8 i2-4-82e4104a.9 i2-4-a3fe1e40.0 i2-4-a3fe1e40.1 i2-4-a3fe1e40.6 
i2-4-a3fe1e40.7 i2-4-a3fe1e40.9 i2-4-ceb40b27.0 i2-4-ceb40b27.1 i2-4-ceb40b27.2 i2-4-ceb40b27.3 i2-4-ceb40b27.6 
i2-4-ceb40b27.7 i2-4-d1d7e5a4.1 i2-4-d1d7e5a4.5 i2-4-d1d7e5a4.8 i2-4-e1e9db1e.0 i2-4-e1e9db1e.1 i2-4-e1e9db1e.2 
i2-4-e1e9db1e.3 i2-4-e1e9db1e.5 i2-4-e1e9db1e.6 i2-4-e1e9db1e.7 i2-4-e1e9db1e.8 i2-4-eb10f97f.0 i2-4-eb10f97f.1 
i2-4-eb10f97f.2 i2-4-eb10f97f.3 i2-4-eb10f97f.4 i2-4-eb10f97f.5 i2-4-eb10f97f.6 i2-4-eb10f97f.7 i2-4-eb10f97f.8 
i2-4-ee21df5e.0 i2-4-ee21df5e.1 i2-4-ee21df5e.2 i2-4-ee21df5e.3 i2-4-ee21df5e.4 i2-4-ee21df5e.7 i2-4-ee21df5e.8 
i2-4-f3225132.0 i2-4-f3225132.1 i2-4-f3225132.5 i2-4-f3225132.7 i2-4-f3225132.8 i2-4-f3225132.9 i2-4-f4fdf530.0 
i2-4-f4fdf530.1 i2-4-f4fdf530.2 i2-4-f4fdf530.3 i2-4-f4fdf530.4 i2-4-f4fdf530.6 i2-4-f4fdf530.7 i2-4-f4fdf530.8 
i2-4-f4fdf530.9 i2-4-f97f4f0b.0 i2-4-f97f4f0b.1 i2-4-f97f4f0b.2 i2-4-f97f4f0b.4 i2-4-f97f4f0b.5 i2-4-f97f4f0b.6 
i2-4-f97f4f0b.7
