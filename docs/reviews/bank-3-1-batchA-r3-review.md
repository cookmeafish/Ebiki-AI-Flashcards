# Bank 3.1 batch A (cloud and hosting): round 3 review, passes 1, 3 and 4, plus T10

Reviewer: fresh; did not write these questions and did not do rounds 1 or 2. Scope: the 16 ids changed after round 2
plus the short reasons of i3-1-75118be2 and i3-1-73745bd6, each read whole against every other question on its card
(T8), batch B (`wB/src/bank/3-1.json`, T2 inside 3.1) and `decisions-for-3-1.md`. Judged by `bank-review-brief.md`,
`bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD), `bank-writer-brief-3-1.md`. Teaching text: cards in
`public/careers/security-plus-sy0-701.json`, `knowledge/d3.md` section 3.1. Earlier logs:
[round 1](bank-3-1-batchA-review.md), [round 2](bank-3-1-batchA-r2-review.md). Only this file was written.

## Summary
- **MUST fails: 2 of 16 (12.5%)**, just above the 10% target.
  - i3-1-c20a9533.6: T5 (MUST). The key alone restates the stem ("will run only containers" / "built only to run
    containers"), and all three decoys share "server OS" while the key alone lacks it (odd one out).
  - i3-1-73745bd6.3: T5 (MUST) odd one out. All three decoys are "... as a service"; the key alone is not.
- **Pass 1 / pass 4 FAIL: 2** (why or explain lines; keys are right):
  - i3-1-73745bd6.3 explain: "in every cloud model the provider runs the physical layer and the hypervisor" is false
    for a private cloud the organization runs itself (NIST SP 800-145: a private cloud "may be owned, managed, and
    operated by the organization ... and it may exist on or off premises").
  - i3-1-d0a513de.4 decoy A why: "Cloud tools cover cloud resources" is contradicted by Microsoft's Maintenance
    Configurations page (guest scope schedules updates for machines "in on-premises environments ... through Azure
    Arc-enabled servers"). The decoy stays wrong; only its why overstates.
- **SHOULD (not counted): 6**: c5b49b60.6 (T7), 12406f1e.4 (T7, rubric gap 2), 59565207.5 (T5 form), 75118be2.3
  (wording), 75118be2.4 (T7, rubric gap 2), 73745bd6.1 (T5, narrowest-claim frame).
- **T10: 16 of 16 PASS.** Every key and deciding fact is in a card or the 3.1 chapter (quotes in the rows).
- **Round 2 fixes landed correctly** on: 12406f1e.3, 59565207.3, 59565207.5, 75118be2.3, 75118be2.6, d0a513de.3,
  d0a513de.4, bc669c02.1, bc669c02.2, bc669c02.3, 73745bd6.1 (hedge now balanced, see row), c20a9533.6 (the round 2
  fix removed the "minimal" odd one out but left the "server OS" one and the stem echo).
- **Pass p1, p3 and p4 with nothing open (7):** i3-1-12406f1e.3, i3-1-59565207.3, i3-1-75118be2.6,
  i3-1-d0a513de.3, i3-1-bc669c02.1, i3-1-bc669c02.2, i3-1-bc669c02.3.
- **Pass on MUST with a SHOULD open (6):** i3-1-c5b49b60.6, i3-1-12406f1e.4, i3-1-59565207.5, i3-1-75118be2.3,
  i3-1-75118be2.4, i3-1-73745bd6.1.
- **Fail (3):** i3-1-c20a9533.6 (p3), i3-1-73745bd6.3 (p3 and p1), i3-1-d0a513de.4 (p1 only).
- **Short reasons:** both true.

## Sources read this session
- **NIST SP 800-145** (extracted text in the scratch folder): IaaS consumer "does not manage or control the underlying
  cloud infrastructure but has control over operating systems, storage, and deployed applications; and possibly
  limited control of select networking components (e.g., host firewalls)"; private cloud "may be owned, managed, and
  operated by the organization, a third party, or some combination of them, and it may exist on or off premises".
- **NIST SP 800-190** (extracted text): "Use container-specific host OSs instead of general-purpose ones to reduce
  attack surfaces. A container-specific host OS is a minimalist OS explicitly designed to only run containers";
  "Container-specific OSs have a much smaller attack surface than that of general-purpose OSs. For example, they do
  not contain libraries and package managers".
- **AWS Lambda, "Understanding the Lambda execution environment lifecycle"** (fetched): "Lambda maintains the execution
  environment for some time in anticipation of another function invocation. However, Lambda terminates execution
  environments every few hours ... even for functions that are invoked continuously"; "When the function is invoked
  again, Lambda thaws the environment for reuse"; "Cold starts typically occur in under 1% of invocations";
  CloudWatch Logs START, END and REPORT lines per RequestId.
- **Microsoft Learn, "Shared responsibility in the cloud"** (fetched): matrix rows (Applications PaaS Shared; Network
  controls PaaS Shared, SaaS Microsoft; Operating system PaaS Microsoft); "In PaaS, Microsoft provides baseline network
  security, but you configure application-level network controls"; data responsibilities include "encryption
  decisions"; Microsoft manages the "Hypervisor"; unmet on-premises duties: delayed patching, inadequate physical
  security, incomplete network monitoring, outdated hardware.
- **Microsoft Learn, "Overview of Maintenance Configurations for Azure virtual machines"** (fetched): host scope covers
  "dedicated hosts"; "You can set schedules anytime within 35 days. After 35 days, updates are automatically applied";
  guest scope schedules updates "for your Windows Server and Linux machines in Azure, in on-premises environments, and
  in other cloud environments connected through Azure Arc-enabled servers".
- **OWASP Infrastructure as Code Security Cheat Sheet** (fetched): security plug-ins in the IDE; "security checks in
  the CI/CD pipeline enables the analysis of each of the code changes"; static analysis finds "misconfigurations";
  changes tracked in version control. The page does not mention code review.
- Not read this session: NIST SP 800-144 (contract terms, exit); any primary source on centralized versus
  decentralized design or on third-party add-ons. Rows resting on them are WEAK (card and chapter only).

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-1-c5b49b60.6 | PASS | PASS on MUST. Round 2 T7 fixed (C "each fully" is a real misreading). T8 fixed: the key why and explain now use the network row, not .5's application row. **T7 (SHOULD)**: B "The provider owns it, and the customer only reviews it" and D "The customer owns it, and the provider only advises" both give one party the whole row, which the ask's own word "Shared" reads against for a lay reader; the real choice is key vs C. | PASS (Microsoft: "In PaaS, Microsoft provides baseline network security, but you configure application-level network controls"). T10 chapter: "Shared rows are not 'nobody's': each party owns a named part". | Optional (SHOULD): D: "Neither party owns it until the contract names one" (item i3-1-c5b49b60; why: "Shared rows are not nobody's: each party owns a named part from the start, and waiting for someone to claim it is how gaps appear."). |
| i3-1-12406f1e.3 | PASS. B why "the provider clears it" is the provider's duty, fine. | PASS. Decoys are real neighbouring risks (resource reuse, pooling, vendor access) from cards taught earlier; the key describing its own domain (templates) is fair under the "definition describes its own domain" rule. T8 vs .1: .1 decides when to scan, this the risk itself. | PASS (OWASP: static analysis finds "misconfigurations"). T10 card and chapter: one bad template spreads a misconfiguration everywhere. | none |
| i3-1-12406f1e.4 | PASS | PASS on MUST. Line 1 "public_ip_assigned = false" now lures the "any false is bad" reader. **T7 (SHOULD), rubric gap 2:** "disk_encrypted = false" still reads bad to anyone. | PASS (OWASP: checks on each code change before deployment). T10 chapter: scanning looks for "open storage, missing encryption, secrets"; "The file goes through version control and review". | Optional: none needed beyond gap 2. |
| i3-1-59565207.3 | PASS, WEAK (no primary source on centralized design) | PASS. B now a fair decoy (links really are added). C and E are the two advantages inverted, which tests the trade-off; consistent with round 2. | WEAK. T10 chapter table: "Harder: many places to keep in line"; "Management effort ... Higher". | none |
| i3-1-59565207.5 | PASS, WEAK | PASS on MUST. Round 2 T7 fixed: C (per-department logins) and D (move to a provider) are real things a reader weighs; each claims to address exposure. T1: the chapter's store scene keeps selling on a link failure; this is breach exposure (different situation, same decision allowed). T8 vs .2 and .3: their deciding facts appear only as decoys here (allowed). **T5 (SHOULD):** the key alone is a two-part compound ("..., one policy console") and the longest option (55 characters against 36 to 46). | WEAK. T10 card: "a single point of failure and an attractive target"; chapter table "High: one target holds everything". | Key: "Spread the records over several servers" (why: "Splitting the records lowers what each server holds, so one break-in reaches only part."). Keep explain (it still names the central console). |
| i3-1-75118be2.3 | PASS | PASS on MUST. Round 2 T5 and T7 fixed: the key no longer restates "each time it ran", and A and C are weighable logs. **Wording (SHOULD, T7 form):** D "on its network interface": "its" can read as the pharmacy's. D why "the pharmacy cannot tap" is WEAK (no source read). | PASS (AWS: CloudWatch START/END/REPORT per RequestId). T10 chapter: "Log every invocation to the provider's monitoring service, because there is no host log to collect." | D: "A packet capture on the function's network interface"; D why: "The function runs on provider systems, so the pharmacy has no interface of its own to capture on, and traffic alone would not show what each run did." |
| i3-1-75118be2.4 | PASS | PASS on MUST. Line 4 (Write) now has a modifying verb that is needed, so "change data = bad" no longer picks the key alone. **T7 (SHOULD), rubric gap 2:** "Delete" is still the one verb no stem action maps to, which a reader matching stem verbs to lines finds without security knowledge (that mapping is the least-privilege skill itself, so not a MUST). | PASS. T10 chapter: "Give each function only the permissions its job needs". | none required |
| i3-1-75118be2.6 | PASS. Round 2 p1 fail fixed: key why, D why and explain now match AWS ("thaws the environment for reuse", terminated "every few hours"). | PASS. Note for T8: .0's PaaS decoy why ("stays running between requests") is close to this item's deciding fact; allowed (a decoy may be a sibling's point), and only two questions turn on it. | PASS (AWS lifecycle page, quoted above). T10 card: "functions are short-lived (ephemeral)". Teaching-text gap still open: chapter line "then disappears" (rubric gap 4 of round 2). | none |
| i3-1-d0a513de.3 | PASS | PASS. Round 2 T3 fixed: the edge now says "the delay here". Key item i4-4-8fc9b79b (SIEM, 4.4) is allowed at level 2 (C16 limits level 1 only). The export decoy also touches the stressed "two places" fact, so the stem fact is about two options. | PASS (chapter, no external source needed). T10 chapter: "send logs from every environment to one monitoring platform, because each environment has its own native tools and log formats". | none |
| i3-1-d0a513de.4 | **FAIL** (A why only): "Cloud tools cover cloud resources" is contradicted by Microsoft's guest-scope update scheduling for on-premises machines through Azure Arc. The decoy itself stays wrong ("in place of patching"; the duty stays the museum's). | PASS. Round 2 T7 fixed: A, C and D now make three different claims. | FAIL as p1. T10 chapter: "A hybrid design does not reduce responsibility: the on-premises half is still entirely yours." | A why: "A security tool does not replace patching, and even a cloud tool that reaches the building leaves the server's patches the museum's duty." |
| i3-1-bc669c02.1 | PASS | PASS. Round 2 SHOULD taken: "in the vendor's quarterly service report" is a real draft term; term 1 why fixed. | PASS, WEAK (800-144 not re-read this session; the deciding fact is timing, read from the artifact). T10 chapter: "service level agreements (SLAs) for uptime and breach notification". | none |
| i3-1-bc669c02.2 | PASS, WEAK (800-144 not re-read) | PASS. E is now on scene (a handover month is a real temptation). D and E are opposites, so one of them is a key; with select TWO and two other real decoys this does not settle the pair. | WEAK. T10 chapter: "Plan the exit: how data comes back and how access is removed when the relationship ends." | none |
| i3-1-bc669c02.3 | PASS, WEAK (no source on add-ons) | PASS. Round 2 T7 fixed: B (rely on the platform's audit report) is a real trap a knowing reader weighs. T2 vs i2-2-7ed0784b.3: the deciding fact is now that the add-on is its own vendor not covered by the platform's checks (t2 note updated). | WEAK. T10 chapter: "small SaaS add-ons that connect to your email or files carry the same risk". | none |
| i3-1-73745bd6.1 | PASS | PASS on MUST. Hedge balance: A "More secure in most cases" carries a qualifier comparable to the key's "only as secure as", so the T7 hedge line passes; B "by nature" and D "Equally secure" are wrong on substance. The edge no longer says "only the key". **T5 (SHOULD):** "Which reply is MOST accurate" with the key as the one "it depends" answer is the narrowest-claim frame the 2026-12-16 line warns about. | PASS (Microsoft unmet on-premises duties: delayed patching, inadequate physical security, incomplete monitoring, outdated hardware). T10 chapter: "On-premises is not automatically more secure than cloud; it is more controllable." | Optional (SHOULD): ask "Which reply should the security director give?" and keep options; or leave as is. |
| i3-1-73745bd6.3 | **FAIL** (explain): "in every cloud model the provider runs the physical layer and the hypervisor" is false for a self-run private cloud (800-145). B why "at most it lets the customer delay updates for a short window" is an absolute across providers; Azure's 35-day host window supports it but no other provider was read: soften. | **FAIL T5 (MUST), odd one out:** B, C and D all read "... as a service"; the key alone does not, so a reader picks the odd option without knowing why (rubric: fails even when the pattern is the decision itself). | FAIL as p1. T10 card: "Full control over data location, hardware and patching"; chapter: "Hardware lifecycle: buying, patching firmware". | B: "Rented servers on a host reserved for the lab" (item i3-1-d4d98b74; why: "The provider runs and patches that host's firmware and hypervisor; it may let the customer schedule updates within a limited window, but not hold them until a new validation."). C: "A managed platform the lab deploys its test code to" (item i3-1-d4d98b74; why unchanged). Keep D and the key. Explain: "On-premises gives full control over hardware and patch timing; in each service model a provider sells, the provider runs the physical layer and the hypervisor." |
| i3-1-c20a9533.6 | PASS | **FAIL T5 (MUST):** the key "A minimal OS built only to run containers" restates the stem's "will run only containers"; and A, C and D all say "server OS" while the key alone does not (odd one out). | PASS (800-190: "a minimalist OS explicitly designed to only run containers"; "do not contain libraries and package managers"). T10 chapter: "Prefer a minimal, container-specific host operating system". | Stem: "An operations lead at a ride-hailing firm picks the host operating system for a new container cluster." Key: "A minimal OS made just for hosting containers". A: "A general-purpose OS with every update applied". C: "A minimal install of a general-purpose OS" (why unchanged). Keep D. Set runner to C (the closest partly true option; the edge already covers "trimming"). |

## Short reasons (`wA/short31.json`)
| card | true? | fix |
|---|---|---|
| i3-1-75118be2 | True. Matches the six questions (.0, .1, .2, .3, .4, .6) and now names the cost card as the owner of pay-per-use, as round 2 asked. Small imprecision: .6 asks the short-lived environment, not the event-run trigger, though its PaaS decoy touches it. | Optional: "an event-run choice repeats .0, and pay-per-use cost belongs to the cost card, so neither is asked again." |
| i3-1-73745bd6 | True. .0 to .4 described correctly; i3-1-d4d98b74.2 asks private cloud off premises; the appended batch C ownership line is in. | none |

## Rubric gaps (not counted)
1. **Phrase echo under the 5-letter rule.** c20a9533.6's echo is the phrase "only ... run containers": "only" is a stop
   word and "containers" is the card's own name, so the T5 word rule exempts both, yet a lay reader matches the phrase.
   Judged a MUST fail by the first question ("could a reader who knows no security pick the key?"); the rubric should
   say whether a phrase built from exempt words counts.
2. **Find-the-bad-line artifacts** (12406f1e.4, 75118be2.4, carried from round 2): no worked example of how plain the
   harmless lines may be when the key line carries a word anyone distrusts ("= false" on encryption, "Delete").
3. **Plain-meaning definitions with single-owner decoys** (c5b49b60.6): when the key is the plain meaning of the
   term ("Shared"), decoys that contradict that plain meaning are hard to avoid; the rubric's NOT-a-fail line covers
   the key but not whether such decoys are T7.
4. **Teaching text** still says a serverless environment "then disappears" (chapter 3.1, serverless list item 2)
   while the corrected whys say it is often reused for many runs; worth aligning the chapter.
