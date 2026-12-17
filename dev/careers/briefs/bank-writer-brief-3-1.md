# Writer brief: Security+ question bank, objective 3.1 (architecture models)

Everything in `bank-writer-brief.md`, `bank-writer-brief-2-3.md`, `bank-writer-brief-2-4.md`,
`bank-writer-brief-3-3.md` and `bank-writer-brief-3-4.md` applies: read them fully first, and
`bank-clarity-rubric.md` (tiers MUST and SHOULD, T1 to T10). The 3.4 lessons (decoys from the key's own area, no odd
opening, decoy notes, the stem facts step, the scope rule) all apply here. This file says what differs for 3.1.
Plan: three batches of about 12 cards; each batch is judged by one fresh reviewer (both tiers AND the fact pass), and
rewrite rounds go on until MUST fails are about 10% or less, then two blind solvers, then the oversight read.

## Batches (card ids; the briefing card `i3-1-7703dc34` gets no questions)
- **A. Cloud and hosting:** `i3-1-4b64ee9c` Architecture and infrastructure concepts (overview), `i3-1-d4d98b74`
  Cloud, `i3-1-c5b49b60` Responsibility matrix, `i3-1-d0a513de` Hybrid cloud considerations, `i3-1-bc669c02`
  Third-party vendors, `i3-1-12406f1e` IaC, `i3-1-75118be2` Serverless, `i3-1-228f9bbd` Microservices,
  `i3-1-73745bd6` On-premises, `i3-1-59565207` Centralized vs decentralized, `i3-1-c20a9533` Containerization,
  `i3-1-19342eec` Virtualization.
- **B. Networks and specialized systems:** `i3-1-db898bcf` Network infrastructure, `i3-1-c06713e4` Physical
  isolation, `i3-1-ef2db9e6` Air-gapped network, `i3-1-80f0f7b9` Logical segmentation, `i3-1-d26e9140` SDN,
  `i3-1-dc07a854` IoT, `i3-1-e8980629` ICS/SCADA, `i3-1-d1864274` RTOS, `i3-1-d111e6ae` Embedded systems,
  `i3-1-e1913e3f` Patch availability, `i3-1-199c531a` Inability to patch.
- **C. Architecture considerations:** `i3-1-ed0f0cd2` High availability, `i3-1-17ca7779` Architecture considerations
  (overview), `i3-1-72170fc6` Availability, `i3-1-f0fa565c` Resilience, `i3-1-8d1baaea` Cost, `i3-1-daf6e87f`
  Responsiveness, `i3-1-3c8bd353` Scalability, `i3-1-3c464e9d` Ease of deployment, `i3-1-c846fcfa` Risk
  transference, `i3-1-9d816ccd` Ease of recovery, `i3-1-27b1cde0` Power, `i3-1-32c73a1a` Compute.

Who owns a shared decision (so two batches never ask it):
- Compensating controls for a system that cannot be patched (segment it, monitor it, restrict access): the patch cards
  in B. The IoT, ICS, RTOS and embedded cards key on what sets each system apart (deterministic timing, physical and
  safety consequences, one dedicated function, default credentials at scale), never on "it can't be patched, so
  compensate".
- A small device too weak or battery-bound to run encryption or an agent: the power and compute cards in C. B may use
  it only as a scene fact, never as the deciding fact.
- IaC as a fast rebuild or quick rollout: ease of recovery and ease of deployment in C. The IaC card in A keys on what
  IaC itself brings or risks (one template, drift, hard-coded secrets, scanning templates, review in version control).
- Elastic cloud capacity and pay as you go: scalability and cost in C. The cloud card in A keys on service and
  deployment models and misconfiguration.
- Batch C is written after A and B: read both drafts and do not repeat their deciding facts (T2 inside 3.1).

## What differs
- Course text: package `public/careers/security-plus-sy0-701.json` (equal to `dev/careers/out/next`), chapter
  `public/careers/security-plus-sy0-701/knowledge/d3.md`, section 3.1 (from "## 3.1" up to "## 3.2"). Write
  `<your src>/bank/3-1.json`, `obj` "3.1", format by example `bank/3-4.json`, cardSig from that package. Check with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src> --phrases
  /data/projects/Ebiki-AI-Flashcards/dev/careers/private/forbidden-phrases.json` (run from the worktree root; copy the
  main checkout's `dev/careers/sources/security-plus-sy0-701/outline.md` into your src).
- 3.1 is "compare and contrast security implications": most questions put the learner in a scene where a need
  (who must patch what, what must keep working when a part fails, how fast it must grow, how much control or cost is
  acceptable, what a device can run) decides which model, system type or consideration fits, or what security
  implication follows from a choice already made. Artifacts fit: a responsibility table excerpt, an IaC template
  excerpt, a container or VM listing, a VLAN or ACL listing, an SDN controller log line, a device spec sheet line, a
  vendor support notice, an uptime report. An artifact shows the evidence, never the verdict.
- Earlier banks: read `decisions-for-3-1.md` (1.1 compensating control, 1.2 Zero Trust control and data planes,
  1.3 legacy applications, dependencies and downtime, 1.4 secure enclave, 2.2 unsupported systems, open ports,
  default credentials and supply chain vendors and MSPs, 2.3 virtualization, VM escape, resource reuse, cloud-specific
  vulnerabilities, misconfiguration, firmware, end of life and legacy hardware, 3.3 data segmentation, 3.4 high
  availability, load balancing and clustering, fault tolerance, multi-cloud, platform diversity, capacity, power,
  generators and UPS) and ask only decisions not in it (T2). Bank 2.5 (mitigation: segmentation, isolation, patching,
  hardening) is being written at the same time; grep `bank/2-5.json` if it exists in your copy.
- **Every question carries a t2 note** in `<your src>/bank/t2/3-1.json`, the object form
  `{ "<qid>": { "t2": "closest: <row or none close>; differs: <one sentence>", "facts": [...], "decoys": { "<option
  text>": "a learner who confuses X with Y picks this" } } }`. No real difference = no question. Never a field on the
  question (the build refuses it).

## Don't retell the 3.1 chapter's worked scenarios (T1)
Each section of 3.1 ends with a **Scenario:** paragraph; keep none of these situations with its decision: own web
code without patching any OS (PaaS); a former employee's live SaaS account (customer's duty); intrusion alerts that
cover only the data center after a half move (central logging); an MSP's remote tool pushing ransomware (least
privilege monitored vendor access); test and production drift from hand tuning (both as code from one template); an
image-resizing function that reads every customer database (least privilege for the function); a payment service
crash while catalog and search work (microservices); a design network that must never be reachable even with a
wrong firewall rule (air gap); infusion pumps kept from workstations without a second cabling plant (VLAN); quarantine
across 400 switches in seconds (SDN); safety system unplugged and printers in a VLAN (isolation vs segmentation); a
regulator's physical custody with own keys (on-premises); stores that keep selling when the head office link fails
(decentralized with central policy); a public web front end and a payroll engine as containers (separate hosts by
sensitivity); 60 unowned VMs (VM sprawl); an old accounting program needing its own old OS (a VM); lobby cameras
calling overseas (isolate and change defaults); PLCs the vendor must certify (compensating controls); a braking
controller with a fixed millisecond limit (RTOS); infusion pump firmware that needs recertification (compensating
controls); a robotic arm's time window (RTOS over embedded); a web shop surviving one server loss (HA behind a load
balancer); ordering that survives a failed recommendation feature (resilience); a weekly one-hour ticket rush
(elastic capacity); a move to a provider with uptime terms plus cyber insurance (risk transference); an imaging
system on an unsupported OS (compensating controls); battery sensors that can't encrypt (an encrypting gateway); a
three-engineer startup needing email and files in a week (SaaS). Also the decision tables and "how to reason" lists
of each section. The cards' own examples (a Terraform template in Git, a thumbnail function, a store split into
inventory, payment and shipping, guest VLAN 50 and the finance VLAN, a car's anti-lock brakes, a ticket site adding
servers for a concert sale) are worked examples too.

## Never restate these card wordings as absolutes (write the safe form)
- Containers share the host kernel in the usual (Linux) case; some platforms can give a container its own kernel in a
  light VM. Never "a container can never bring its own kernel" in a why.
- An air gap protects against network attacks; it is crossed by removable media, insiders and mis-cabled links. Never
  "cannot be reached" or "immune".
- Physical isolation is stronger than logical segmentation against VLAN hopping and misconfiguration; it does not stop
  removable media or insiders.
- End of life means the vendor publishes no more routine patches; some vendors sell paid extended support. Never
  "will never get a fix" in a why.
- The responsibility split differs by provider and service: say "in IaaS the customer usually patches the guest OS",
  and keep "data, accounts and access stay the customer's" (the card's teaching).
- Serverless removes OS patching from the customer; it does not remove the customer's code, permissions and data.
- High availability means a brief interruption is possible (failover); fault tolerance aims at none. Never "never goes
  down".
- Risk transference shifts impact (cost, operations) to another party; accountability for the data stays.
- Microservices "usually" increase resilience; they add APIs to secure. Never "always more secure".
- No real incidents, groups, products or companies in a stem (no Stuxnet, no Mirai, no real cloud provider or tool
  name): invent them, or describe the tool generically ("a template file in version control").

## CONTESTED in 3.1: these overlap, and every stem must carry the detail that settles which
- IaaS vs PaaS vs SaaS (who patches the OS, who controls the runtime, who manages only users and data); PaaS vs
  serverless (an always-on platform the team deploys to vs event-run functions billed per run); containers vs VMs vs
  serverless (shared kernel vs own OS vs no server at all).
- An air gap IS physical isolation (its most extreme form): when the key is physical isolation, "air gap" is not a
  wrong option unless the stem shows a link the air gap would not allow (for example a shared management cable or a
  connection to another isolated network), and the other way round.
- Logical segmentation vs SDN (SDN often enforces segmentation; the deciding detail is central programmable control
  across many devices vs the separation itself); SDN planes vs Zero Trust planes (1.2: the policy decision vs traffic
  path in an access model). Never use a Zero Trust plane as an SDN decoy without its own card id and a stem that
  settles the context.
- IoT vs embedded vs ICS/SCADA vs RTOS: an IoT device is usually an embedded system, and an RTOS usually runs inside
  one. The deciding detail is the defining trait (connected everyday device, one dedicated built-in function, control
  of a physical industrial process, guaranteed timing). A decoy that also fits the stem is a T9 fail.
- On-premises vs private cloud vs hybrid; centralized vs decentralized (a central policy server with local processing
  is both: ask about one layer).
- Availability vs resilience vs high availability vs ease of recovery (uptime result vs keep working and bounce back
  vs redundancy design vs restore speed); scalability vs responsiveness (capacity change vs reaction speed); patch
  availability vs inability to patch (no fix exists vs a fix exists but can't be applied); risk transference vs the
  other risk responses (avoid, accept, mitigate: 5.2 cards, so check C16 before naming them).
- Facts the card does not settle are checked against primary sources (NIST SP 800-145 for cloud models, SP 800-125
  for virtualization, SP 800-190 for containers, SP 800-82 Rev. 3 for ICS and OT, NIST IR 8259r1 for IoT devices (8259 was withdrawn in 2026),
  provider shared responsibility pages), never exam-prep sites. Every key and deciding fact is TAUGHT by the card or
  its chapter (T10); sources confirm, they never stand in.

## Short cards and shared cards
About 6 sound questions per card is the norm in domain 3; a card with fewer than 10 gets a reason in
`bank/short.json` (one sentence of 15+ characters naming, by full id, the questions that already ask its other
decisions, or why no further distinct decision exists); never pad. An overview card (4b64ee9c, 17ca7779) may go to 3
with the overview reason, every named id on a card under it. `bank/shared.json` only when an EARLIER objective's
card (1.x or 2.x) really tests THIS card's concept.

## Where you write
A private source copy in your scratch folder (copy the worktree's `dev/careers/sources/security-plus-sy0-701`). Write
ONLY `<your src>/bank/3-1.json`, `<your src>/bank/t2/3-1.json` and your short or shared lines (in your report). Never
edit the repo. Ignore C21 (stamps). Clear every C10, C26, C27, C29 and C30 warning on your questions before handing
back, or say in the t2 note why it is not a tell. Return the count per card, short cards with reasons, and every
fact you were unsure of with the source you checked.
