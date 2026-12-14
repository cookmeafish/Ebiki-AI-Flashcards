# Writer brief: Security+ question bank, objective 3.3 pilot (data states and methods to secure data)

Everything in `dev/careers/briefs/bank-writer-brief.md` (written for 2.2), `bank-writer-brief-2-3.md` and
`bank-writer-brief-2-4.md` applies: read all three fully first. This file only says what differs for the 3.3 pilot,
the first objective of domain 3.

## What differs
- The pilot is 12 cards of 3.3, ten questions each (120): the four data-state cards and the eight methods.
  `i3-3-ce081e9d` Data states, `i3-3-009bbb13` at rest, `i3-3-c9e2e81c` in transit, `i3-3-08b20131` in use,
  `i3-3-413e22f2` geographic restrictions, `i3-3-e4630a19` encryption, `i3-3-a017f61f` hashing, `i3-3-5cffdf3b`
  masking, `i3-3-4e539371` tokenization, `i3-3-441adeab` obfuscation, `i3-3-a3ea2955` segmentation, `i3-3-00111565`
  permission restrictions. No other 3.3 card gets questions in this round.
- Course text: package `dev/careers/out/next/security-plus-sy0-701.json` (its 3.3 cards equal the shipped ones) and the
  chapter `dev/careers/out/next/knowledge/d3.md`, section 3.3 (from "### Data states" to the end of 3.3). cardSig from
  that package. Check with `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src>
  --package dev/careers/out/next/security-plus-sy0-701.json`. Write `<your src>/bank/3-3.json`, `obj` "3.3", format by
  example `bank/2-4.json`.
- 3.3 is "compare and contrast": most questions put the learner in a scene where a goal (keep it readable later, never
  recover it, show only part, keep the real value out of the app, limit who can open it, keep it in one country) or a
  data state decides which method or state fits. Artifacts fit well: a storage or column listing, a config excerpt, a
  receipt line, a packet capture summary, a permissions listing. An artifact shows the evidence, never the verdict.
- Scenes from domains 1 and 2 must not be reused: hashing and encryption already appear in the 1.4 bank (cryptography).
  Read `bank/1-4.json` and do not repeat its decisions; here the decision is about PROTECTING DATA (which method for a
  goal, which state the data is in), not about how a cipher or a certificate works.

## Never restate these card wordings as absolutes (the cards are being swept; write the safe form)
- TLS on public Wi-Fi makes logins hard to read for an eavesdropper; it does not make them impossible to sniff
  (a forged certificate the user accepts, a compromised endpoint).
- Full-disk encryption protects a lost device that is OFF or locked before boot; a running, unlocked laptop or a
  recovery key stored beside it gives no such protection. Never "a stolen laptop does not expose its files".
- Encrypted data is useless to a thief only while the key stays safe; never "useless" without that condition.
- Salting makes precomputed (rainbow) tables impractical; it does not stop guessing one password at a time.
- Tokenization keeps the real card number out of the merchant's systems, so a merchant breach exposes tokens instead
  of card numbers; never "exposes no data at all". Payment tokens: the device token is reused, the code per
  transaction changes (the card says so); never call the token itself one-time.
- Obfuscation slows a reader down; it is not strong protection on its own. Masking does not protect the stored original.
- Geographic restrictions can be bypassed (VPNs, proxies), so they are one layer.
- Data in use is USUALLY decrypted in memory; secure enclaves and confidential computing exist. Never "always".

## CONTESTED is the big risk in 3.3: these overlap
- Masking vs tokenization vs encryption vs hashing vs obfuscation (the course calls obfuscation the umbrella that
  includes masking and tokenization, so an "obfuscation" option is also TRUE for a masking or tokenization scene: when
  the key is masking or tokenization, obfuscation must not be a wrong option unless the stem's detail rules it out,
  for example "the real value must be retrievable by the payment system" or "the value must keep its format").
- Segmentation (data) vs permission restrictions (both limit who reaches data: segmentation separates WHERE it lives,
  permissions decide WHO may open it); segmentation of data vs network segmentation (3.1).
- Geographic restrictions vs geolocation vs data sovereignty (the method that enforces a location rule vs finding
  where something is vs the law that applies). Geolocation and sovereignty are not in this pilot: use them only as
  wrong options, each with its own card id, when the stem rules them out.
- Data in transit vs data in use when data is "being sent by an app" (the moment the stem pins down decides). A backup
  copy and removable media are data at rest even while carried around.
Every stem carries the detail that settles WHICH one, and no wrong option may also fit that detail.

## The five don'ts (round 1 failed clarity on 47 of 95 for these; full text in bank-writer-brief.md)
Don't retell the 3.3 chapter's worked scenarios (list them first: the disk-encrypted server whose memory is read, the
cloud trusted execution case, blocking countries with no staff, the hospital campus geofence, the shipped app that is
obfuscated, the ACL example, among others). Don't reuse a 1.4 scene or decision (grep `bank/1-4.json` first). No
negation tells. No absurd or absolute decoys. Every scenario names a role. Also: at most 2 plain definition questions
per card, and a MOST or BEST question always has a partly true runner and an edge.

## Short cards
A card with fewer than 10 sound questions (the topic is narrow, or every further decision would repeat one) is
allowed with a reason. Give each one as a line for `bank/short.json` (card id: one sentence, at least 15 characters,
saying why), in your report, and never pad.

## Where you write
A private source copy in your scratch folder (copy `dev/careers/sources/security-plus-sy0-701` there). Write ONLY
`<your src>/bank/3-3.json`. Never edit anything in the repo. Ignore C21 lines (stamps come later). Return the path,
the count per card, short cards with reasons, and every fact you were unsure of with the source you checked.

**Before writing on a card an earlier bank covers, read its decision list (`decisions-<earlier>-for-<this>.md`, for 3.3: `decisions-1-4-for-3-3.md`) and ask only decisions that are not in it (rubric T2).**

