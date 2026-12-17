# Bank 3.1 batch A (cloud and hosting): round 2 review, passes 1, 3 and 4, plus T10

Reviewer: fresh; did not write these questions and did not do round 1. Scope: the 27 ids changed after round 1 plus
the why line of i3-1-19342eec.0 (28 items), read whole against every other question on the same card (T8), the rest
of batch A, batch B (`wB/src/bank/3-1.json`, T2 inside 3.1), `decisions-for-3-1.md` and the earlier banks
(`dev/careers/sources/security-plus-sy0-701/bank/[0-9]-*.json`). Also the batch's short reasons (`wA/short31.json`).
Judged by `bank-review-brief.md`, `bank-clarity-rubric.md` (T1 to T10, MUST and SHOULD), `bank-writer-brief-3-1.md`
and `decisions-for-3-1.md`. Teaching text: cards `i3-1-*` in `public/careers/security-plus-sy0-701.json` and
`knowledge/d3.md` section 3.1. Round 1 log: [batch A review](bank-3-1-batchA-review.md). Only this file was written.

## Summary
- **MUST fails: 9 of 28 (32%)**, above the 10% target. By type:
  - T7 (MUST) 7: c5b49b60.6, 12406f1e.3, 59565207.3, 59565207.5, 75118be2.3 (also T5), 73745bd6.1 (also T3),
    d0a513de.4, bc669c02.3.
  - T5 (MUST, odd-one-out) 1: c20a9533.6.
  - Counted once each: 9 ids.
- **Pass 1 / pass 4 FAIL: 2** (75118be2.6, 73745bd6.3), both a why or explain line that a primary source contradicts;
  keys are right. WEAK (no primary source read; card and chapter only): 59565207.3, .4, .5 (centralized and
  decentralized design), d0a513de.1 (hybrid link encryption), 75118be2.2 (input validation), d4d98b74.6 option D
  (colocation).
- **SHOULD: 5** (12406f1e.4 T7, 75118be2.4 T7, bc669c02.1 T7, bc669c02.2 T7, c5b49b60.6 T8 shared example with .5).
- **T10: 28 of 28 PASS.** Every key and deciding fact is in the card or the 3.1 chapter (quotes in the rows).
- **Outside the 28, found while reading the batch:** i3-1-d0a513de.3 (unchanged) has an edge that says "the stem's
  delay": **T3 (MUST)**. Fix in the last section.
- **Short reasons: 12 of 12 true.** Two are true but leave out a key point (73745bd6, 75118be2); additions below.
  bc669c02's "its decisions are asked by" reason is true and, under the build's rule (`shortNeed` = 4, level 1 mix of
  1 and 1), it needs no further level 1 definition.
- **Pass both (17):** c5b49b60.2, c5b49b60.5, 12406f1e.1, 12406f1e.4 (SHOULD open), 59565207.4, 75118be2.2,
  75118be2.4 (SHOULD open), 228f9bbd.5, 228f9bbd.6, d4d98b74.4, d4d98b74.6, d0a513de.1, d0a513de.5, bc669c02.1
  (SHOULD open), bc669c02.2 (SHOULD open), c20a9533.5, 19342eec.0. Pass 3 but pass 1 FAIL: 75118be2.6, 73745bd6.3.

## Sources read this session
- **NIST SP 800-145** (text extracted from the PDF copy in the scratch folder, read this session): IaaS "control over
  operating systems, storage, and deployed applications; and possibly limited control of select networking components
  (e.g., host firewalls)"; PaaS "does not manage or control the underlying cloud infrastructure including network,
  servers, operating systems, or storage, but has control over the deployed applications"; private "may be owned,
  managed, and operated by the organization, a third party ... and it may exist on or off premises"; hybrid "a
  composition of two or more distinct cloud infrastructures (private, community, or public)"; resource pooling
  "multi-tenant model".
- **Microsoft Learn, "Shared responsibility in the cloud"** (fetched this session): matrix Applications
  Customer/Customer/Shared/Shared, Network controls Customer/Customer/Shared/Microsoft, Operating system
  Customer/Customer/Microsoft/Microsoft, Physical hosts Customer/Microsoft/Microsoft/Microsoft; "Data ... encryption
  decisions"; "In PaaS and SaaS, Microsoft manages parts of the application stack, but you're responsible for
  application configuration, code security, and access controls"; "In IaaS, you configure all network security
  including firewalls"; "It is illustrative guidance"; Azure Functions listed under PaaS; unmet on-premises duties
  (delayed patching, inadequate physical security, outdated hardware).
- **AWS Lambda, "Understanding the Lambda execution environment lifecycle"** (fetched this session): "Lambda maintains
  the execution environment for some time in anticipation of another function invocation. However, Lambda terminates
  execution environments every few hours ... even for functions that are invoked continuously"; "When the function is
  invoked again, Lambda thaws the environment for reuse"; "Cold starts typically occur in under 1% of invocations";
  CloudWatch Logs START, END and REPORT lines per request id.
- **Microsoft Learn, "Maintenance Configurations for Azure virtual machines"** (fetched this session): host scope
  covers "dedicated hosts"; "You can set schedules anytime within 35 days. After 35 days, updates are automatically
  applied."
- **Microsoft Learn, "What is Nested Virtualization for Hyper-V?"** (fetched this session): "Nested virtualization is
  a feature that lets you run Hyper-V inside a Hyper-V virtual machine"; "a guest virtual machine can install its own
  hypervisor and run its own guest VMs".
- **NIST SP 800-125** (extracted text): bare metal "runs directly on the underlying hardware, without a host OS";
  snapshot "a record of the state of a running image".
- **NIST SP 800-190** (extracted text): "Use container-specific host OSs instead of general-purpose ones to reduce
  attack surfaces"; container-specific OSs "do not contain libraries and package managers"; "Organizations that
  cannot use a container-specific OS should follow the guidance in NIST SP 800-123 ... to reduce the attack surface";
  "Use of base layers from trusted sources only".
- **NIST SP 800-204** (PDF fetched and extracted this session): API gateway "a single entry point for all clients";
  gateway "Used for controlling north-south and east-west traffic"; service mesh "Deployed for purely east-west
  traffic"; circuit breaker "cut off proxying requests to that instance ... avoids the possibility of a cascaded
  failure"; rate limiting "The rate of requests coming into a microservice must be limited".
- **NIST SP 800-204A** (abstract, CSRC page fetched this session): the service mesh can be "effectively implemented
  without making changes to individual microservice code".
- **NIST SP 800-144** (PDF fetched and extracted this session): "the service agreement could include the right to audit
  controls via a third party ... aspects that are not otherwise accessible or assessable by the consumer"; negotiated
  terms include "well-defined data ownership and exit rights", "breach notification"; agreements set "conditions for
  termination, and disposition of data ... upon termination"; browser add-ons "notorious for their security problems".
- **OWASP Infrastructure as Code Security Cheat Sheet** (fetched this session): security checks in the IDE and "in
  the CI/CD pipeline" to analyze each code change; static analysis finds "misconfigurations".
- Not read: any primary source on centralized versus decentralized design, on encrypting hybrid links, or on
  serverless input validation. Rows resting on those are WEAK.

## Rows
Columns: id | p1 | p3 (type, tier) | p4 + T10 quote | exact fix.

| id | p1 | p3 | p4 + T10 | fix |
|---|---|---|---|---|
| i3-1-c5b49b60.2 | PASS. C why and the explain now say "In a typical matrix". | PASS. Three options name Larkspan and the key names the agency, but openings differ and "Both the agency and Larkspan" also names the agency (see Rubric gap 1). | PASS (Microsoft network row; "In IaaS, you configure all network security including firewalls"; 800-145 host firewalls). T10 chapter: "plus some network pieces such as host firewalls". | none |
| i3-1-c5b49b60.5 | PASS. Row 2 is wrong under any provider: 800-145 gives the PaaS consumer "control over the deployed applications". | PASS. Decoy row 3 is .1's deciding fact, clearly wrong here (allowed). T2: the physical layer is no longer this item's decision. | PASS (Microsoft Applications PaaS = Shared; "you're responsible for application configuration, code security"). T10 chapter table: "Applications ... Shared" (PaaS). | none (see .6 for the SHOULD on the shared example) |
| i3-1-c5b49b60.6 | PASS | **FAIL T7 (MUST)**: C "Whoever notices a problem first owns that layer" and D "The customer owns it until the provider is told otherwise" are claims no one would weigh; a reader with no security knowledge drops both and picks the only sensible split. **T8 (SHOULD)**: the key why and the explain use the PaaS application platform example, which is .5's deciding fact. | PASS (Microsoft "Shared responsibilities explained"). T10 chapter: "Shared rows are not 'nobody's': each party owns a named part". | C: "Both parties secure the whole layer, each fully" (item i3-1-c5b49b60; why: "Shared means split: each side owns a named part, not a full copy of the duty, and assuming the other covers it all is how gaps appear."). D: "The customer owns it, and the provider only advises" (item i3-1-c5b49b60; why: "The provider has real duties in a shared row too, such as its part of the network controls."). Key why: "Shared means split, such as the provider giving baseline network protection while the customer sets its own application network rules." Explain: "Shared rows are not nobody's: each party owns a named part, such as baseline network protection from the provider and application network rules from the customer." |
| i3-1-12406f1e.1 | PASS | PASS. All four are process changes; D (staged rollout) and B (scan after) are real practices a knowing reader weighs. T2 vs i2-3-ad6a05c1.5 and i2-3-01cada93.6 (live checks): this decides when the check runs. | PASS (OWASP: checks in the IDE and CI/CD on each change). T10 chapter: "Automated scanning checks the file ... before deployment. Scanning after deployment is the common wrong order". | none |
| i3-1-12406f1e.3 | PASS | **FAIL T7 (MUST)**: B "Every environment needs its own hand-built setup" and C "Rebuilding a destroyed environment takes longer than by hand" contradict the term's own words (infrastructure as CODE), so a reader drops them without knowing IaC; D (no author or history) is the same kind of inversion. | PASS (OWASP: static analysis finds misconfigurations in IaC). T10 card: "one bad template spreads a misconfiguration everywhere". | Keep the key. B: "Memory one tenant used is handed to the next" (item i2-3-f980ec9a; why: "That is resource reuse in shared hosting; the provider clears it, and a template file does not cause it."). C: "Another customer's workload shares the same host" (item i3-1-d4d98b74; why: "That is resource pooling, isolated by the provider; a template decides what is built, not who shares the hardware."). D: "An outside provider's access opens a path inward" (item i3-1-bc669c02; why: "That is vendor risk, which comes from a third party's access, not from defining infrastructure in files."). |
| i3-1-12406f1e.4 | PASS | PASS on MUST. **T7 (SHOULD)**: lines 1 and 4 read harmless to anyone, and line 2 says "= false" on encryption, so the line a lay reader distrusts is the key (Rubric gap 2). | PASS (OWASP: pre-merge checks and review). T10 chapter: scanning looks for "open storage, missing encryption, secrets"; "The file goes through version control and review". | Line 1: `public_ip_assigned = false` (why: "No public address keeps the admin servers off the internet; that is the safe setting."). Line 4: `backup_retention_days = 7` (why: "A week of backups is a business choice; it opens nothing."). |
| i3-1-59565207.3 | PASS, WEAK | **FAIL T7 (MUST)**: B "One central server whose loss stops every site" describes a centralized design, so the ask's own word "decentralized" rules it out. C and E now pass. | WEAK (card and chapter only). T10 chapter table: "Visibility and consistent policy ... Harder: many places to keep in line"; "Management effort ... Higher". | B: "Weaker encryption on the links between nodes" (item i3-1-59565207; why: "Encryption strength is a separate choice; spreading out adds links to protect but does not weaken them."). |
| i3-1-59565207.4 | PASS, WEAK | PASS. New scene (cinema sign-in), not the chapter's offline store sales; line 4 tests the chapter confusion "central management does not require centralized execution". The key is the only line with no central element, which is the plain meaning of the term (not a tell). | WEAK. T10 chapter: "Centralized management does not require centralized execution". | none |
| i3-1-59565207.5 | PASS, WEAK | **FAIL T7 (MUST)**: the ask "reduces what one break-in could expose" can be met only by the key; the firewall lowers the chance of a break-in, the standby keeps availability and local rules change policy, so none even claims to change exposure. | WEAK. T10 card: "Centralized: ... a single point of failure and an attractive target". | Keep the key and A (standby, runner, edge unchanged). C: "Give each department its own login to that server" (item i3-1-59565207; why: "Separate logins limit what each user sees, but a break-in on the server itself still reaches every record."). D: "Move that server to a provider's data center" (item i3-1-d4d98b74; why: "A new location still keeps every record in one place, so one break-in reaches all of them."). |
| i3-1-75118be2.2 | PASS, WEAK | PASS. B (encryption at rest) and C (provider filtering) are weighable; D (credential rotation) is possible though weak. Not .1's decision (who can trigger). | WEAK (chapter only). T10 chapter: "Validate every input inside the function, since events can carry attacker-controlled data." | none |
| i3-1-75118be2.3 | PASS (AWS: CloudWatch Logs START/END/REPORT per request). | **FAIL T5 (MUST)**: the key "the provider's logging of each invocation" restates the stem's need "a record of each time it ran". **T7 (MUST)**: A ("the function's server") and C ("the host operating system's event log") clash with "serverless" for any reader, so only D needs weighing. | PASS (AWS lifecycle page, CloudWatch log lines). T10 chapter: "Log every invocation to the provider's monitoring service, because there is no host log to collect." | Key: "The provider's monitoring service" (why unchanged). A: "The web server log in front of the shop" (item null; why: "The web log shows requests reaching the shop, not each run of the function or what it did."). C: "The payment processor's daily refund report" (item null; why: "A daily report lists refunds after the fact; it does not record each run of the function."). Keep D. Explain unchanged. |
| i3-1-75118be2.4 | PASS | PASS on MUST. T1 now passes (a permission list, not the chapter's abused resizing function). **T7 (SHOULD)**: "Delete" is the only destructive verb, so a reader with no security picks it; nothing else needs weighing. | PASS. T10 card: "security focus moves to function permissions (least privilege)". | Stem: "...reviews the permissions of a function that emails order receipts and marks each order as receipted." Line 4: "orders:Write on orders-table" (why: "Marking each order as receipted needs write access to the order."). Keep line 3 as the key. |
| i3-1-75118be2.6 | **FAIL**: the key why "one may serve a few runs" and the explain "sometimes reused for a few runs" understate reuse (AWS: warm reuse is the norm, "Cold starts typically occur in under 1% of invocations", environments kept up to "every few hours"); D's why "each run gets an environment that goes away" is false (AWS "thaws the environment for reuse"). | PASS | FAIL (AWS lifecycle page). Key itself true. T10 card: "functions are short-lived (ephemeral)". | Key why: "Functions run in short-lived environments the provider manages; one is often reused for many runs and then removed, so nothing long-running is left to patch." D why: "The provider keeps an environment only for a while and then removes it, even for a busy function, so nothing stays loaded for good." Explain: replace "sometimes reused for a few runs," with "often reused for many runs before the provider removes it,". |
| i3-1-228f9bbd.5 | PASS | PASS. Openings now "The design leaves", "requires", "requires", "is itself": no odd one. | PASS (800-204: a mesh "can also be used in situations where microservices are housed in VMs or application servers", so the design does not fix the hosting). T10 chapter: "Microservices describe application design; containers and serverless describe where the services run." | none |
| i3-1-228f9bbd.6 | PASS | PASS. Every decoy is a real microservices feature of the same card. T8 vs .3: .3 picks the gateway for outside clients with the mesh as decoy; here the mesh is defined with the gateway as decoy (the allowed decoy-is-a-sibling's-point case). | PASS (800-204: mesh "for purely east-west traffic"; gateway "single entry point for all clients"; circuit breaker; rate limiting; 800-204A "without making changes to individual microservice code"). T10 chapter: "A service mesh can add encryption and access policy between services without changing each service's code." | none |
| i3-1-d4d98b74.4 | PASS | PASS. Two by two (team or provider, settings or view); C is now a real trap. | PASS (800-145 pooling; 800-144 audit rights "to validate control aspects that are not otherwise accessible or assessable by the consumer"). T10 chapter: "isolation between tenants is a provider duty you cannot inspect directly". | none |
| i3-1-d4d98b74.6 | PASS, WEAK on D's why (colocation, no source read) | PASS. D (colocation) has no card, so `item: null` is right. See Rubric gap 3. | PASS (800-145 PaaS). T10 chapter: PaaS "the customer deploys its own code onto a platform the provider runs". | none |
| i3-1-d0a513de.1 | PASS, WEAK | PASS. B is now a fair runner; edge and runner agree. | WEAK (no primary source on link encryption). T10 chapter: "a private dedicated circuit that is itself encrypted". | none |
| i3-1-d0a513de.4 | PASS | **FAIL T7 (MUST)**: A "The provider patches it once it links to the cloud" and C "The provider patches it under the shared duty split" make the same claim (the provider patches it) with different reasons, so a reader drops both together. | PASS (Microsoft: on-premises "you own the whole stack"). T10 chapter: "A hybrid design does not reduce responsibility: the on-premises half is still entirely yours." | A: "Cloud security tools now cover it in place of patching" (item i3-1-d0a513de; why: "Cloud tools cover cloud resources; a server in the building still needs the museum's own patches."). Keep C and D. |
| i3-1-d0a513de.5 | PASS, see Rubric gap 4 (two hybrid definitions in the course) | PASS. Key is the plain meaning of "hybrid" (not a tell). No many-provider option, so no T2 with i3-4-08d9118e.5. T4 fixed (items set). | PASS (800-145 hybrid; card wording). T10 card: "Security issues when combining on-premises systems with one or more clouds". | none |
| i3-1-bc669c02.1 | PASS. Term 1 why "not a missing security term" reads as if uptime were not security; the term is present, only its level is a choice. | PASS on MUST. **T7 (SHOULD)**: "at the vendor's discretion" is the only line that reads weak to a lay reader (Rubric gap 2). | PASS (800-144 "breach notification" among negotiated terms). T10 chapter: "service level agreements (SLAs) for uptime and breach notification". | Line 2: "Breach notice: in the vendor's quarterly service report" (key why: "A quarterly report can come months after a breach; the contract should set a short notification deadline."). Term 1 why: "The uptime term is there; how high to set it is a business choice." |
| i3-1-bc669c02.2 | PASS | PASS on MUST. **T7 (SHOULD)**: E "Copying the backups to a second region at the old vendor" is off scene for a company leaving that vendor. T2 vs i2-2-7ed0784b.9 (unused vendor account) passes: this is exit, not idle access. | PASS (800-144 "exit rights", "disposition of data ... upon termination"). T10 chapter: "Plan the exit: how data comes back and how access is removed". | E: "Keeping the old vendor's access open for a handover month" (item i3-1-bc669c02; why: "Open access after the contract is exactly what the exit plan removes; the handover runs on exported data, not live accounts."). |
| i3-1-bc669c02.3 | PASS, WEAK (800-144 speaks of browser add-ons only) | **FAIL T7 (MUST)**: B "Review it after a month of use, then decide" differs from the key only in timing, which every reader settles (review first); C and D are "Approve/Allow it, since ..." shortcuts a cautious lay reader distrusts. Also a **T2 lean**: with the timing pair, the deciding fact becomes "assess before connecting", the key of i2-2-7ed0784b.3. | PASS, WEAK. T10 chapter: "small SaaS add-ons that connect to your email or files carry the same risk". | B: "Rely on the ticket provider's audit report instead" (item i3-1-bc669c02; why: "The provider's report covers the ticket system, not the add-on maker, a separate vendor that reads the tickets."). D: "Allow it, since the tickets hold no payment data" (item i3-1-bc669c02; why: "Tickets can hold names, addresses and problem details; anything that reads all of them is a vendor to review."). Keep the key and C. t2 note: "differs: the deciding fact is that the add-on is its own vendor, not covered by the platform's checks or by what it lacks." |
| i3-1-73745bd6.1 | PASS | **FAIL T7 (MUST)**: the key alone is qualified ("only as secure as its duties are met") beside three definite claims, so the moderate option is guessable. **T3 (MUST)**: the edge says "which only the key says". | PASS (Microsoft unmet on-premises duties). T10 chapter: "On-premises is not automatically more secure than cloud; it is more controllable." | A: "More secure in most cases, since outsiders cannot reach the hardware" (why: "Physical custody is one layer; unpatched systems and weak monitoring stay open whoever holds the hardware, so custody alone does not make it more secure."). Edge: "Holding the hardware is real control, but more security depends on meeting every duty that control brings." |
| i3-1-73745bd6.3 | **FAIL**: B's why "The provider still runs and patches the host's firmware and hypervisor on its own schedule" is absolute; a dedicated host can let the customer schedule host updates within a window (Azure: "anytime within 35 days. After 35 days, updates are automatically applied"). The key still holds: only on-premises lets the lab wait for a new validation however long it takes. | PASS. Not the chapter's custody Scenario (different decision); T2 vs batch B patch cards differs (who controls timing, not whether a fix exists). | FAIL as p1. T10 card: "Full control over data location, hardware and patching"; chapter on-premises list "patching firmware". | B why: "The provider runs and patches the host's firmware and hypervisor; at most it lets the customer delay updates for a short window, not until a new validation." Explain: "On-premises gives full control over hardware and patch timing; in every cloud model the provider runs the physical layer and the hypervisor." |
| i3-1-c20a9533.5 | PASS | PASS. D now touches the stressed fact (who posted it), so the stem fact is about two options. | PASS (800-190 "base layers from trusted sources only"). T10 chapter: "Use images from trusted sources and scan them". | none |
| i3-1-c20a9533.6 | PASS | **FAIL T5 (MUST)** odd-one-out: all three decoys are a general-purpose or full server OS and the key alone is "minimal ... only to run containers", so a reader who knows only that "less is a smaller attack surface" picks it. | PASS (800-190 container-specific host OSs; "Organizations that cannot use a container-specific OS should follow ... 800-123"). T10 chapter: "Prefer a minimal, container-specific host operating system". | C: "A minimal install of a general-purpose server OS" (item i3-1-c20a9533; why: "A trimmed general-purpose install still carries package managers and libraries that a container-specific OS leaves out."). Keep A (runner), D and the edge. |
| i3-1-19342eec.0 | PASS (Microsoft nested virtualization page). | PASS. See Rubric gap 3 (decoy D is not a course term). | PASS (800-125 bare metal; Microsoft nested page). T10 card: "Type 1 hypervisors run on bare metal". | none |

## Short reasons (`wA/short31.json`)
| card | true? | fix |
|---|---|---|
| i3-1-4b64ee9c | True. Every named id is on a card under the overview (d4d98b74, c5b49b60 under Cloud, 73745bd6, 75118be2, c20a9533, 19342eec), and each asks its model's own decision. | none |
| i3-1-d4d98b74 | True (.0 to .6 as named; i2-3-01cada93.0, .1, .6 ask misconfiguration). | none |
| i3-1-c5b49b60 | True for the current six (.0, .1, .2, .3, .5, .6); i2-3-01cada93.2 and i3-1-73745bd6.2 ask what they are credited with. | none |
| i3-1-d0a513de | True (i3-4-08d9118e.4 keys one federated identity source). | none |
| i3-1-bc669c02 | True: i2-2-7ed0784b.3 (assess a vendor before connecting), i2-2-7ed0784b.5 (least privilege and monitoring of vendor accounts) and i2-2-de32c64f.3 (monitoring MSP sessions) ask the card's "vet vendors" and "limit and monitor vendor access" points. With "its decisions are asked by" and known ids, the build (`shortNeed`, examChecks.js) asks 4 questions and a level 1 mix of 1 definition and 1 scenario, so 5 questions with 1 and 1 meet it; the rubric allows 4 or 5. **No further level 1 definition is needed**: the card's remaining points (contract terms, exit) are asked at level 2, and another definition would restate .4. The C22 lines in the old build.log came from a run without this reason. | Optional: also name i2-2-7ed0784b.6 (monitor vendor sign-in) and i2-2-de32c64f.4 (scope MSP access), which ask the same points. |
| i3-1-12406f1e | True (.3 is now the template that spreads one flaw; i2-3-01cada93.7 and .9 ask secrets and templates). | none |
| i3-1-75118be2 | True in substance, but pay-per-use is not asked by .0 or .6; it is owned by the cost card in batch C (writer brief ownership). | Replace "an event-run, pay-per-use choice repeats .0 and .6, so it is left out" with "an event-run choice repeats .0 and .6, and pay-per-use cost belongs to the cost card, so neither is asked again". |
| i3-1-228f9bbd | True (.0, .2 to .6 as named; the failure-isolation scene is the card's and chapter's own example). | none |
| i3-1-73745bd6 | True (i3-1-d4d98b74.2 asks private cloud off premises), but it leaves out the card's "scaling and recovery are slower" and "high upfront cost", which belong to batch C. | Append: "slower scaling and recovery and the upfront cost belong to the scalability, ease of recovery and cost cards." |
| i3-1-59565207 | True. | none |
| i3-1-c20a9533 | True (i2-3-01cada93.7 asks secrets kept out of code; hosts by sensitivity is the chapter Scenario). | none |
| i3-1-19342eec | True (i2-3-751d05b0.0 and .3 escape, i2-3-f980ec9a.0 and .1 resource reuse, i2-3-d7ef2ed9.3 sprawl and hypervisor patching). | none |

## Outside the 28
- **i3-1-d0a513de.3 (unchanged), T3 (MUST):** the edge says "the stem's delay comes from two separate tools and
  formats". Fix: "Retention helps only if the logs still exist; the delay here comes from two separate tools and
  formats, which only one shared platform removes."

## Rubric gaps (not counted)
1. **Party-name splits.** In "who is responsible" questions (c5b49b60.1, .2) the options are parties, so the
   provider's name repeats across decoys and the customer's appears in the key. The odd-one-out line (T5) is about a
   shared opening; it does not say whether a shared party name in most decoys counts. Judged PASS here because the
   openings differ and the split is the decision.
2. **Find-the-bad-line artifacts** (12406f1e.4, bc669c02.1, 75118be2.4). The key line reads bad to a lay reader
   ("= false" on encryption, "at the vendor's discretion", a "Delete" right). Judged T7 SHOULD; the rubric has no
   worked example for how plain the harmless lines may be or whether the key line may carry a word anyone distrusts.
3. **Decoys outside the course.** d4d98b74.6 (colocation) and 19342eec.0 (nested virtualization) use real terms that
   no card teaches. T7 asks for "a real neighboring course term or control"; T4 lets an option with no card keep
   `item: null`. The rubric does not say whether an untaught real term is a SHOULD fail. Not counted.
4. **The course defines hybrid two ways** (carried from round 1): d4d98b74.0, .2 and .3 say "two or more distinct
   cloud types" (800-145), d0a513de.5 and i3-4-08d9118e.5 say on-premises plus cloud (the card). No question has both
   as options, so no T9, but the teaching text should settle one wording. Also teaching text: the serverless section
   says the environment runs "then disappears", which is the claim corrected in 75118be2.6.
5. **Questions that turn on one boundary across cards.** "The operating system is the customer's in IaaS and the
   provider's in PaaS" decides d4d98b74.1, c5b49b60.1, 4b64ee9c.0 and is a decoy in many more. T8's "no more than 2"
   line is per card; nothing caps it across sibling cards of one objective.
