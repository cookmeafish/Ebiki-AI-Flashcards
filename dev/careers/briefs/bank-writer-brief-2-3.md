# Writer brief: Security+ question bank, objective 2.3 (types of vulnerabilities)

Everything in `dev/careers/briefs/bank-writer-brief.md` (written for 2.2) applies: read it fully first. This file only
says what differs for 2.3. Read both before writing a single question.

## What differs
- **The course text is the CORRECTED one, not yet shipped.** Use the package `dev/careers/out/next/security-plus-sy0-701.json`
  and the chapter `dev/careers/out/next/knowledge/d2a.md` section 2.3 (built from cards `d2-cards.r15.json` and chapter
  `d2a-knowledge.r21.md`). Compute `cardSig` on the card object from THAT package. Check with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src> --package dev/careers/out/next/security-plus-sy0-701.json`.
- Format by example: `bank/2-2.json` (one question object per line); `obj` "2.3"; write `<your src>/bank/2-3.json`.
- The overview card `i2-3-a3e72355` is a briefing: no questions.
- What reviewers and the fact checks caught most recently: the giveaway sweep logs (docs/reviews/2026-11-2[67]-giveaway-*.md)
  and the 2.2 review logs (docs/reviews/bank-2-2-*.md). The C24/C25 tell checks now FAIL the build: a question that
  raises one does not ship.

## Never restate what the 2.3 source sweep corrected (docs/reviews/2026-11-29-sweep-2-3-*.md)
- After support ends, flaws are NORMALLY no longer fixed: paid extended updates and rare emergency patches exist (an
  old ransomware outbreak got a patch even for long unsupported systems). Never "never patched", "no fix will ever come".
- Isolation and compensating controls limit who can reach a flaw; they do not remove it.
- Firmware fixes TYPICALLY come from the device or component manufacturer, not "only".
- A logging-library flaw affected only certain versions of one component, and only where an attacker could control
  logged text, never "every application that includes it".
- A provider breach can reach MANY OR ALL of its clients, never "every client" as a certainty.
- A zero-day has no patch and often no signature yet, so signature tools MAY miss it.
- Jailbreaking/rooting gives the user full control and lets apps get around platform limits; no "apps granted root".
- Cloud: misconfiguration is RATED the most common cloud weakness (a US agency's guidance); it does not count breaches.
- Mobile device management CAN detect and block jailbroken devices, not always.

## CONTESTED is the big risk in 2.3: these neighbors overlap
Buffer overflow vs memory injection (an overflow can be the way code is injected); time-of-check vs time-of-use (one race,
two moments: ask about the moment the stem pins); malicious update vs software provider (supply chain) vs supply chain in
general; end of life vs legacy (legacy can still be supported); VM escape vs resource reuse; cloud-specific vs
misconfiguration; side loading vs jailbreaking (side loading installs outside apps, jailbreaking removes OS limits); zero-day
vs unpatched vs end of life; SQL injection vs XSS (where the input lands: the database vs another user's browser);
hardware vs firmware vs supply chain (hardware provider). Every stem carries the detail that settles WHICH one, and no wrong
option may also fit that detail. Ask about the one layer the stem pins down.

## Splitting the work
Two writers, each in a private `--src` copy (copy `dev/careers/sources/security-plus-sy0-701` into your scratch folder),
each writing ONLY its own cards into `<your src>/bank/2-3.json`; the coordinator merges. Check the other writer's cards
are not reused in scene or decision only after merge (the coordinator runs the build on the merged file).
