# Bank 3.4 batch 1: final independent review of 7 questions

Reviewer: a fresh agent that did not write these questions. Rubric: `dev/careers/briefs/bank-clarity-rubric.md`.
Policy: a question that fails a MUST is dropped, not fixed. For each question I solved it blind and judged it before
reading its writer notes (`src34/bank/t2/3-4.json`). Machine-readable copy: `scratchpad/p34/final.json`.

Result: 3 PASS, 4 FAIL. All 4 fails are MUST failures. 61e60577.7, 09c1e446.7 and 381665e2.7 each fail T7 because one
of their decoys is ruled out by the stem's own text; 09c1e446.6 fails both T8 and T7. Every key and why passed the
fact check.

| id | blind pick (confidence) | verdict | MUST | SHOULD |
|---|---|---|---|---|
| i3-4-61e60577.7 | Load balancing the web servers, clustering the database (high) | FAIL | T7: the decoy "Scaling each tier up to one larger server" is ruled out by the stem's "losing any one server keeps orders flowing" (one server per tier is lost entirely when it fails) | none |
| i3-4-09c1e446.6 | Hours to days (high) | FAIL | T8: the warm site definition restaged as a scene. The stem is nearly the card's Example line, the deciding fact is .0's (equipment in place, data restored from backups), and the decoys are the same siblings in time form. T7: "Weeks, while servers are bought and installed" is contradicted by "Servers and network gear are installed there" | T1: retells the card example with its own decision |
| i3-4-09c1e446.7 (BEST) | Nightly backups (high; replication meets the loss limit but loses on cost, so no second defensible best) | FAIL | T7: "Monthly full backups" is ruled out by "Losing up to a day ... is acceptable", and with replication fenced by "cost as little as possible", the stem wording alone yields the key | T7: the snapshot option says it stays on the main site's storage, so it barely reads as a feed to the warm site |
| i3-4-381665e2.7 | Laws limiting which countries hold the records (high) | FAIL | T7: "Losing more than a day of records" is contradicted by the stem's nightly copy (its own why says so) | T7: "Each record update waiting ..." is close to ruled out by the same "each night" |
| i3-4-9f5839a4.7 | Essential functions, in order of priority (high) | PASS | none | none |
| i3-4-9f5839a4.8 | An order of succession (high) | PASS | none | T7: "The list of essential functions" is plainly not about who leads |
| i3-4-9f5839a4.9 | A delegation of authority (high) | PASS | none | Rubric gap, T6-like: "The chief executive stays in charge of the company." exists only to rule out succession. T7: alternate facility and return to normal are off scene |

## T8 notes
- 61e60577.7 against .2: no repeat. .2 decides "stateless servers, so load balancing"; .7 also needs "shared orders, so
  clustering the database", and its load-balance-both decoy tests that half. This half is asked nowhere else on the card.
- 09c1e446.7 against cd363a96.4 (hot site feed): these are opposite requirements (minutes vs a day at low cost), so
  they are different decisions. That pair passes T2 and T8; the question fails only on T7.
- 381665e2.7 against .3: .3's deciding point (write-by-write delay) appears here as a decoy, which is allowed. No
  sovereignty-key question was found in the 3.3 bank, so no T2 repeat.
- 9f5839a4.7 against .0 and .4: the key repeats .0's wording "essential functions", but the decision is about scope
  (essential vs everything vs IT only). That is a different deciding fact (the ruling's "correct a misconception" case).
- 9f5839a4.8 and .9 are opposite cases (a whole post vs one specific power). This is allowed, like the rubric's
  single-use vs multi-use token example.

## Decoy notes (writer's map, read after judging)
- 61e60577.7: the swap and load-balance-both decoys are real confusions. The scale-up decoy names a real confusion
  (scalability vs availability), but the stem contradicts it.
- 09c1e446.6: "Minutes, since the servers are already there" is real. "Weeks ..." is excluded by the stem text.
  "Seconds" is weak, because the stem says backups are restored first.
- 09c1e446.7: replication is real. Snapshots are real per the chapter, but the option's own wording gives them away.
  "Monthly" names a real confusion that the stem's number rules out.
- 381665e2.7: the hot-site decoy is real, and the write-delay decoy is real but weakly placed. "More than a day" has no
  plausible confusion once the stem says nightly.
- 9f5839a4.7, .8, .9: OK. The off-scene decoys are listed under SHOULD.

## Fact pass (p1/p4)
- Site types (09c1e446.6/.7): NIST SP 800-34 Rev. 1, 3.4.3 says "Recovery to a warm site can take several hours to
  several days, depending on system complexity and the amount of data to be restored". It says a cold site "could take
  several days to weeks", that warm site equipment "is not loaded with the software or data", and that mirrored sites
  are "fully redundant facilities with automated real-time information mirroring". The keys, whys and explains agree.
- COOP (9f5839a4.7): NIST SP 800-34 Rev. 1 says COOP restores "mission essential functions (MEF) at an alternate
  site" for "up to 30 days", and that the BIA helps "identify and prioritize". These agree.
- Succession and delegation (9f5839a4.8/.9): FEMA Federal Continuity Directive 1 (January 2017). Sec. C: orders of
  succession identify "key personnel to assume leadership positions in the event that regularly appointed personnel
  are unavailable". Annex D: a delegation of authority "will generally specify a particular function that an
  individual is authorized to perform". Both keys and every why agree.
- No FAIL found.

## Rubric gaps (for oversight, not counted)
1. T6 covers only negated sentences. A positively phrased sentence whose only job is to exclude a decoy (9f5839a4.9,
   "stays in charge") is not covered.
2. Already-stamped cd363a96.4 has the same pattern I failed in 09c1e446.7: "weekly tapes" beside a few-minutes loss
   limit. If oversight judges that pattern acceptable, 09c1e446.7 should be re-judged the same way.
3. The chapter text (d3.md, hot/warm/cold section) says NIST "gives resume times only as short, medium and long". The
   prose of SP 800-34 Rev. 1 gives hours-to-days for warm and days-to-weeks for cold. This is outside this batch, but
   it is a chapter accuracy issue.

Sources read: the rubric; cards i3-4-61e60577, 09c1e446, 381665e2, 9f5839a4, f4565630, i3-3-d95f8fa0,
i3-1-3c8bd353 (`dev/careers/out/next/security-plus-sy0-701.json`); `d3.md` 3.4 sections; the sibling questions in
`src34/bank/3-4.json`; the 3.3 bank; NIST SP 800-34 Rev. 1
(nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf); FEMA FCD 1, January 2017
(fema.gov/sites/default/files/2020-07/January2017FCD1.pdf).
