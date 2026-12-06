# Bank 1.4: fixes for retold course scenarios

The copy sweep (docs/reviews/bank-1-x-scenario-copy-sweep.md) listed 56 questions in bank/1-4.json whose scene retold a
chapter Scenario, Example or common confusion with only names changed. Each was judged again against the chapter
(dev/careers/out/next/knowledge/d1.md, section 1.4). All 56 were judged COPY: in each, the setting, actor and deciding
clue matched the chapter passage, including the 13 the sweep marked borderline (the deciding clue was the chapter's own).
None was kept as CLOSE. Each rewrite tests the same card and the same kind of decision in a different setting, actor,
system and clue form. Level, kind, pick, key position, card (`item`), and runner, partly and edge for the BEST questions
stay as they were; `rev` is bumped by apply-fixes.

Proof: the fixes were applied to a fresh copy of dev/careers/sources/security-plus-sy0-701 with
`.scratch/bank-2-4/apply-fixes.mjs`, and `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short
--src <copy> --package dev/careers/out/next/security-plus-sy0-701.json` printed "no problems" (2375 questions; no C10
or C25 flag on a rewritten key; the private phrase list passes). New scenes were scanned for word overlap with every
question in bank/1-1.json to 2-4.json; the highest remaining overlaps share only generic words and ask different
decisions. The preview was then rebuilt from the repo source ("no problems"). The fixes file sits outside the repo
(scratchpad cw3/fixes-1-4.mjs) and has not been applied to the repo bank.

| id | verdict | chapter passage it retold | new situation | departure |
|---|---|---|---|---|
| i1-4-a61cad69.2 | COPY | chapter scene "every laptop, server and employee ... issue and revoke centrally" | a records office drafting the rules and roles and ordering the signer. | none |
| i1-4-0208d295.2 | COPY (sweep: borderline) | chapter "Dana wants only Omar to be able to read a file she sends" | sealed bids from many firms to one county roads department. | none |
| i1-4-6f2d42bd.2 | COPY (sweep: borderline) | chapter "employee left ... files must still be opened" | a grain trading firm under a court order; the trader refuses to unlock his files. | none |
| i1-4-6f2d42bd.4 | COPY | chapter "departed employee, revocation does not decrypt" | lost smart card, same-day reissue. | none |
| i1-4-6f2d42bd.8 | COPY | chapter escrow log (user, serial, two approvers, recovery agent, reason) | an investigation ticket. | none |
| i1-4-e6e8fe7f.7 | COPY | chapter "API passwords in a configuration file as Base64 and called them encrypted" | data leaving by mail past a filter, with the sender's claim. | none |
| i1-4-415b3a42.9 | COPY | chapter "stolen backup must be useless ... card number field unreadable to support staff who query" | two past incidents (copied data and log files; a borrowed reporting login). | none |
| i1-4-75d0df84.4 | COPY | chapter "sales staff laptops ... users would have to remember to encrypt each file" | untrained volunteers and an app that saves data where it chooses. | none |
| i1-4-75d0df84.8 | COPY | chapter build standard (OS drive, TPM plus PIN, recovery key in directory) | a macOS status output. | none |
| i1-4-959d0133.8 | COPY (sweep: borderline) | chapter disk layout (Disk 0 clear partitions, encrypted data partition, a spanned volume) | a pulled disk; asks what another PC can read. | none |
| i1-4-c5a77381.2 | COPY | chapter "several staff share one workstation, only the HR officer may open the salary spreadsheet" | a handful of files on an otherwise unencrypted drive. | none |
| i1-4-6b4f11cb.2 | COPY | chapter "four disks presented as a single drive letter" | a data drive being extended onto a second disk. | none |
| i1-4-79e80afb.6 | COPY | chapter "backup tapes stolen ... no application changes" (blind solve miss vs FDE) | log backups shipped to a hosting company's standby site, vendor app. | Stem centres on backup files shipped off the server to another company's storage, which disk encryption on the sending server cannot cover; this settles it against full-disk encryption (the blind solver had picked FDE). |
| i1-4-79e80afb.8 | COPY | chapter CREATE DATABASE ENCRYPTION KEY / ALTER DATABASE statements | status output with an external key manager. | none |
| i1-4-b7ab40d7.2 | COPY | chapter "only the SSN column ... names and cities stay searchable" | home addresses on trips; other columns sorted for reports. | none |
| i1-4-b7ab40d7.8 | COPY | chapter "table as seen by a DBA" with one ciphertext column | the app's view beside the DBA's view. | none |
| i1-4-bc32a6d5.2 | COPY | chapter "coffee shops ... attacker on the same Wi-Fi" | dosage orders over a cellular link. | none |
| i1-4-f0f88c9f.2 | COPY | chapter "two companies with no prior contact ... without sending a shared secret by courier" | a meter that must set up an encrypted link on first power-up with no secret loaded. | none |
| i1-4-ebd23241.2 | COPY | chapter "several terabytes every night as quickly as possible" | live video recorded without delay. | none |
| i1-4-ebd23241.8 | COPY (sweep: borderline) | chapter "AES-256 key K encrypts a backup file; the same K ... decrypts it during a restore" | a drone and its ground station loaded with one key. | none |
| i1-4-75941be9.2 | COPY (sweep: borderline) | chapter "two branch firewalls ... agree on a session key without ever transmitting that key" | two phones of reporters. | none |
| i1-4-75941be9.8 | COPY (sweep: borderline) | chapter handshake summary line for line | an IPsec negotiation log with key exchange payloads. | none |
| i1-4-1cd176a8.2 | COPY | chapter "a vendor claims its product is secure because its encryption algorithm is a company secret" | a custom cipher broken once a former employee published how it works. | none |
| i1-4-1cd176a8.8 | COPY | chapter "VPN profile uses 3DES and MD5: replace with AES-256 and SHA-256" | a TLS cipher list from the payment server behind parking meters (RC4 and 3DES suites accepted). | none |
| i1-4-17771215.4 | COPY | chapter "RSA-3072 strength with the smallest possible keys: ECC 256" | AES-192 strength for firmware signatures over a slow radio link (ECC 384). | none |
| i1-4-9c84aaa9.6 | COPY | chapter "every database encryption key rotated automatically each quarter ... answering only TPM fails" | buying an HSM appliance for each field laptop's disk key. | Tool pair moved from KMS vs TPM to HSM vs TPM, so the learner judges a different wrong fit. |
| i1-4-2c8a9b3f.2 | COPY | chapter "disk key released at startup only if boot files not altered, useless if the drive is moved" (near verbatim) | kiosks unlocking with no one typing, refusing a swapped boot loader. | none |
| i1-4-ca308a3c.3 | COPY | chapter "a certificate authority must keep its root private key in tamper-resistant hardware" | a plug-in card in one draw server that four applications ask to generate, store and use their keys. | none |
| i1-4-ca308a3c.5 | COPY (sweep: borderline) | chapter "An HSM alone ... does not provide lifecycle rotation, per-service policy and central audit" | where a key service's master keys should live. | Uses the chapter's HSM vs KMS confusion line (master keys in an HSM) for a different decision: where the keys live, not what an HSM lacks. |
| i1-4-bcc5302a.2 | COPY | chapter "dozens of keys ... rotate yearly, restrict which services can use each, and audit every use" | issuing keys to department apps with expiry and central retirement. | none |
| i1-4-75cb4b03.2 | COPY | chapter "a phone must store fingerprint data and payment keys ... even malware with kernel access" | a car head unit holding a digital car key. | none |
| i1-4-75cb4b03.8 | COPY | chapter unlock flow (match or no match) | a forensic memory dump that lacks the enclave's secrets. | none |
| i1-4-7f91bf9e.8 | COPY | chapter "two copies of beach.png look identical yet differ in size or hash" and "vacation photos emailed" | an image tool's output on a logo a contractor posted. | none |
| i1-4-27320b93.5 | COPY (sweep: borderline) | chapter "online store ... cards on file ... without storing card numbers" | sample labels for an outside lab, tracing back for safety. | none |
| i1-4-95a8f79d.5 | COPY | chapter "call center agents ... last four digits ... billing uses the full number" | a waiting room screen showing pickup names. | none |
| i1-4-95a8f79d.6 | COPY (sweep: borderline) | chapter confusion "users who can run their own queries may infer masked values (filtering on a salary range)" | an incident with a licence prefix; asks the fix. | Decision moved from explaining the leak to picking the fix (access control beside masking). |
| i1-4-6f84eadd.2 | COPY | chapter and card "firmware/installer downloaded ... compare with the vendor's published hash" | a batch record whose digest was kept elsewhere at approval. | none |
| i1-4-78ec4275.2 | COPY | chapter "300 users with the same password all have different stored hashes" | the reverse finding, many accounts sharing one stored hash. | none |
| i1-4-34d63450.2 | COPY | chapter "each password guess against a stolen hash database ... longer, even though already salted" | graphics cards testing billions of guesses against single-round hashes. | none |
| i1-4-ad6185df.5 | COPY | chapter "competing shipping companies ... shared record ... none can secretly alter ... no single company controls" | rival airlines and a past silent edit at a shared hangar. | none |
| i1-4-6739a71b.2 | COPY (sweep: borderline) | chapter "any person can download the complete transaction history ... confirm a given payment" | running a full node and holding the record. | none |
| i1-4-4b849629.2 | COPY | chapter "limit the damage if the CA that issues its user certificates is ever compromised: offline root with online intermediates" | what to do with a new root after it signs two issuing CAs. | none |
| i1-4-f292beae.3 | COPY | chapter "a browser must learn immediately ... without downloading a large list" and the satellite link | door readers refusing a revoked badge a minute later, with little storage. | none |
| i1-4-126fb5a6.2 | COPY | chapter "public online store and customers must not see certificate warnings" | residents' own phones calling a city web service. | none |
| i1-4-84899d00.2 | COPY | chapter "a browser accepts a site's certificate because it chains up to a certificate already in the OS trusted store" | validators trusting one certificate burned into firmware. | none |
| i1-4-84899d00.3 | COPY (sweep: borderline) | chapter example "Boot ROM (root of trust) verifies boot loader, which verifies the OS kernel" | the motherboard chip as the start of proving how each PC booted. | none |
| i1-4-a0b65131.2 | COPY | chapter "certificate for a new web server ... private key never leaves that server" | a remote access gateway under a rule that only public information goes to the CA. | none |
| i1-4-a0b65131.4 | COPY (sweep: borderline) | chapter "Having the CA generate the keys and email a bundle is the wrong approach" | a contractor making the keys on his laptop and carrying the private key over on a USB stick. | none |
| i1-4-956c9c37.5 | COPY | chapter "keeps adding customer portals one level under portal.example.com ... without reissuing" | short-lived preview sites per code change. | none |
| i1-4-78a01b95.5 | COPY (sweep: borderline) | chapter "a server and a client app share a secret; each API request must prove it was not modified and came from the app" | a discount value in a browser cookie that customers might edit. | none |
| i1-4-78a01b95.8 | COPY | chapter "X-Signature: HMAC-SHA256(...) = 4f8a...c2; the server recomputes it and rejects" | a matching webhook tag later disputed; asks what the match can prove. | none |
| i1-4-79529e36.2 | COPY | chapter and card "captured a year of traffic, then stole the server's private key, could not decrypt" | a rule set before any theft. | none |
| i1-4-0efce9eb.2 | COPY | chapter "one certificate must secure example.com, www.example.com and example.net, and nothing else" | a merger with one load balancer for two companies' sites. | none |
| i1-4-4487277e.2 | COPY | chapter "the help desk confirms each employee's identity against HR records before a smart card certificate is issued by the central system" | a hosting reseller checking domain control. | none |
| i1-4-4487277e.8 | COPY | chapter workflow log "request #882 ... RA check (badge + HR record) approved by helpdesk-03; forwarded to Issuing CA 2; serial issued" | a device request queue with an ownership check and a rejection. | none |
| i1-4-87d6f423.2 | COPY | chapter "two identical files encrypted with the same AES key produce identical ciphertext" | repeated status messages an eavesdropper can spot. | none |
