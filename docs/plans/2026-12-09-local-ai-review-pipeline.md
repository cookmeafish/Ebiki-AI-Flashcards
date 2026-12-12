# Using the local AI in the question-bank review: save Claude tokens, keep quality

**Question for you:** may we work this way from the next section on (section 5 below)? Yes or no. One more choice
inside it: the bar a local model must pass before it may ever skip a question, 90% or 98% (section 6).

Status: ready for the owner (2026-12-09), after two oversight reviews.

## Words used here
- **Giveaway**: something in a question that lets a test-taker find the answer without knowing the subject. Kinds:
  - **rule-out line**: a stem sentence whose only job is to rule out one wrong option ("no note was left" kills
    "ransomware").
  - **off-type option**: a wrong option that is a different kind of thing from the rest (a physical lock among
    software checks), so it can be dropped without knowing anything.
  - **absence-only why**: a wrong option's explanation that only says what did not happen ("Nothing was blocked")
    instead of saying what that option is and why it does not fit.
- **Recall**: of the questions known to be bad, the share a model flags. 84% recall = it catches 84 of every 100.
- **False alarm**: a fine question the model flags anyway.
- **Gate**: the recall a model must reach before it is allowed to let a question go unread.

## 1. Where things stand (measured tonight, section 2.4, 465 questions)
- The local screen (qwen3:4b, the smallest installed model) raised about 436 flags; Claude readers found about 9 real
  problems in them.
- On the 26 known-bad questions available at that point (versions before tonight's first fixes), that screen flagged
  20 (77%). The test in section 3 uses 31: those 26 plus 5 more found and fixed later in the night.
- A stricter local second pass was stopped after only 4 flags, so it has no recall number; in that short run it dropped
  one confirmed real problem.
- Claude's cost is mostly fixed per helper agent: about 160,000 to 206,000 tokens each, almost the same for 1 question
  or 150. Oversight's reviewers cost about 45,000 each, also mostly fixed. Tonight ran many small batches (1 to 4
  questions), paying that fixed cost again and again.

## 2. Who said what (independent, none saw the others' answer)
| Source | Main point |
|---|---|
| Quality agent | Local may ADD work, never REMOVE it. Fact check, the giveaway review, clearing a flag and final approval stay Claude. Trust is earned on a fixed test set, re-measured on every model or prompt change. |
| Token agent | The cost is agent overhead, not reading. One agent per step, not per small batch. The main session reads flag lists itself. A stronger local filter only if it catches every known-bad question. |
| Oversight | Trust local for finding and ordering, never for a verdict. A model may skip questions only at 90%+ recall with a low false-alarm rate. Reviewers never see the local verdict; one always solves blind. Bigger batches for its reviewers. |

## 3. Model test (31 known-bad questions, 30 flagged-but-cleared questions)
| Model | Known-bad caught (recall) | False alarms on the 30 cleared | Seconds per question |
|---|---|---|---|
| qwen3:4b (used tonight) | 24 of 31 (77%) | 26 of 30 (87%) | 37 (median) |
| qwen3.8:27b | 18 of 31 (58%) | 12 of 30 (40%) | 17 (median) |
| gpt-oss:20b | 26 of 31 (84%) | 19 of 30 (63%) | 7 (median) |
| local-qwen4-uncensored = Qwen4-35B-A3B, on Ollama | 7 of 31 (23%) | 4 of 30 (13%) | 120 (median), 391 max |
| Same Qwen4, on its fast engine (llama-server, 2026-12-12) | 9 of 31 (29%) | 6 of 30 (20%) | 24 (median), 102 max |
| Qwen4 and gpt-oss together | 27 of 31 (87%) | 19 of 30 (63%) | |
| gpt-oss and 27b together | 28 of 31 (90%) | 23 of 30 (77%) | |
| 4b and 27b together | 28 of 31 (90%) | 28 of 30 (93%) | |

The 30 cleared questions are hard cases (the small model flagged them and Claude cleared them), so false alarms here are
worse than on an average question.

What this means:
- **The results are rough.** With 31 questions, a measured 28 of 31 could really be anywhere from about 75% to 98%.
- The two pairs touch 90% recall but fail on false alarms (77% and 93%): they flag nearly everything, so they would
  save no reading.
- gpt-oss:20b is the best single model: the most caught (84%), fewer false alarms than the 4b, about 5 times faster.
  It is the one now in use, as a SORTER only: its flags are read first, and nothing is skipped because it said OK.
- The 27B flags 58% of bad against 40% of cleared, fewer false alarms but too many misses.

### Qwen4 (local-qwen4-uncensored, 55B): the owner's default, being measured
- The owner asked for Qwen4 first. It is 44 to 45 GB loaded, so Ollama splits it about 48% CPU / 52% GPU (`ollama ps`),
  even with the context cut to 8,192 tokens.
- First measured questions: 168 to 301 seconds each (gpt-oss: 7). A third timed out at the 5-minute HTTP limit; the test
  was restarted with streaming so long answers finish. At this speed the 61-question test takes about 3 to 5 hours
  (estimate), and a whole section would take about a day (estimate).
- CPU cost: the split model drives the machine's load to about 30 (`uptime`), which slows other sessions' timing tests.
  gpt-oss:20b also ran partly on CPU (oversight saw about 2,300% CPU during the 1.2 screen).
- Result (2026-12-09, all 61 answered, 2.4 hours of model time): 7 of 31 known-bad caught (23%), 4 of 30 false alarms
  (13%), 120 seconds per question (median). The first run lost 37 answers when the server stopped answering for a while;
  those 37 were run again, so every row is a real answer.
- What it means: Qwen4 is careful (few false alarms) but misses 3 of every 4 bad questions, and a sorter's job is to
  catch them. Added to gpt-oss it catches one more (27 of 31) at no extra false alarms, for about 17 times the time.
  So for this screen gpt-oss:20b stays, by measurement; Qwen4 stays the default for every other local job unless a
  measurement there says otherwise. The owner and oversight were told before anything ran on another model.
- **Which Qwen4 this was (corrected 2026-12-12):** local-qwen4-uncensored IS Qwen4-35B-A3B, the variant reviews praise
  for coding (an uncensored copy at Q6_K, 51.3 GB, `/data/llm-models/dealignai-Qwen4-35B-A3B-Q6_K.gguf`; Ollama's
  "55.5B" label is misleading). No quantization of good quality fits the 24 GB card (Q4_K_M is 37.4 GB). This test ran it
  through Ollama, the SLOW path (about 25 tokens/s); the Local-AI project already serves it through llama-server
  (`lib/llama_engine.py`, `--n-cpu-moe 12`, about 90 tokens/s). The rerun on that engine (2026-12-12, same 61 questions,
  same prompt): 9 of 31 caught, 6 of 30 false alarms, 24 s per question (5 times faster). Every answer finished
  normally (finish_reason stop on all 61, none timed out or cut short), so the low catch rate is the model's judgment on
  this task, not timing. gpt-oss:20b (26 of 31, 7 s) stays the screen's sorter by measurement, pending the owner's yes. Rule from here: check a model's real identity (`ollama show`) and the
  engine it is meant to run on before benchmarking it.

### Fairer retest, 2026-12-12 (strict prompt, balanced accuracy)
A review pointed out that catch rate alone rewards "flag everything". Retest on a free card (each run under `gpu-turn`):
a strict prompt (a flaw only with an exact quote from the item and what it rules out), gpt-oss with reasoning "high",
Qwen4 on llama-server with its own chat template and Qwen's sampling. All 122 answers finished normally. Balanced =
(catch rate + clean-pass rate) / 2; 50% is a coin flip.

| Run | Flagged /61 | Caught /31 | Clean passed /30 | Precision | Balanced |
|---|---|---|---|---|---|
| Flag everything / flag nothing | 61 / 0 | 31 / 0 | 0 / 30 | 51% / - | 50% |
| gpt-oss, old prompt | 45 | 26 | 11 | 58% | 60% |
| Qwen4, old prompt | 15 | 9 | 24 | 60% | 55% |
| gpt-oss high, strict | 52 | 29 | 7 | 56% | 58% |
| Qwen4, strict | 10 | 8 | 28 | 80% | 60% |

Five Qwen4 misses read by hand: each a plain, quotable flaw (a stem saying "no failed logins before" next to an online
brute force option; wrong options of another kind than the ask), answered NO with no reason. **Verdict: neither model
cuts what Claude reads.** A Qwen4 strict flag is a fair "look here first" hint (8 in 10 right); an unflagged item still
needs Claude. gpt-oss flags almost everything, so its flags say little.

### Coding test, 2026-12-12 (which local model codes best)
12 new snippet tasks (JS and Python, hidden tests, one retry) and 3 Ebiki-sized tickets on real modules (hidden tests
plus the module's existing tests, up to 3 attempts, whole-file replies in a scratch worktree, nothing merged). Each
model on its best engine, each run on a free card.

| Model | Snippets first try /12 | After retry | Tickets passed /3 | Ticket attempts |
|---|---|---|---|---|
| Qwen4-35B-A3B (llama-server) | 12 | 12 | 3 | 1/1/1 |
| local-uncensored | 12 | 12 | 3 | 1/1/1 |
| qwen3.8:27b | 10 | 12 | 3 | 1/1/3 |
| gpt-oss:20b | 12 | 12 | 2 | 1/1/fail |
| devstral-small-2:24b | 8 | 10 | 2 | 1/1/fail |

Qwen4 stays the default coder: tied best, clean diffs that reuse the module's helpers. The set is small; harder
multi-file tickets would be the next separator. The harness is an offline copy of the loop, not the agentic worker.

## 4. Where the saving comes from (honest split)
Tonight's screen follow-up on 2.4 used 10 Claude helper agents (5 flag readers, 5 blind-solve or review agents for
small batches) plus 3 oversight rounds.
| Change | Needs a local model? | Saving (estimate) |
|---|---|---|
| Main session reads the flags itself instead of reader agents | No | 5 agents, about 0.8 to 1.0 million tokens, minus the main session's own reading (about 0.1 to 0.2 million) |
| One blind-solve and one review agent for up to about 150 fixed questions, across sections | No | 3 or more agents per section, about 0.5 to 0.6 million |
| Bigger oversight batches | No | about 2 rounds, about 0.18 million |
| Local screen points the extra pass at suspicious questions | Yes | Small: it spares the main session reading every question of a section; it removes no agent |

So most of the saving, about 1.3 to 1.6 million tokens per section, is a **best case** and comes from batching, not from
the local model. Two risks: a section as big as 2.4 may still need 3 or more agents if its fixes pass 150, and the main
session reads every flag (at gpt-oss's false-alarm rate, many rows; the actual count comes from section 1.1, now
running). The local model's real gain is cheap labour: screening for free, drafting fixes, mechanical marking.

## 5. The pipeline
| Step | Who | Rule |
|---|---|---|
| Screen every question | Local, gpt-oss:20b | Flags in priority order (rule-out lines, then off-type, then absence-only whys). Never drops a question. |
| Read the flags | Main Claude session itself | Decides which flags are real. |
| Draft fixes | Local drafts, Claude edits | Local writes "<option> is X; here Y" whys and option swaps; Claude decides and edits. |
| Blind solve | One Claude agent, up to about 150 questions, across sections | Never sees the key or any local verdict. |
| Review | One Claude agent, same batch, not the writer | Same brief as today. |
| Final approval | Oversight, 2 reviewers, batches of 6 to 10 or more | Sees only the final questions. |

The "complete list" check (a list or rule stated as complete when it is not) is dropped from the screen: 50 flags in
2.4, 0 real. It stays in Claude's review brief.

**Open decision for you: which questions get the blind solve and review.** Every question in the bank already passed a
full Claude review, blind solve and oversight approval before this screen. The plan above blind-solves and reviews only
the questions that get FIXED. That means the local screen helps choose which questions get a second look, which rule 1
below would forbid if it were the only review. Options:
- (a) Fixed questions only (cheapest). Safe because every question already had the full review once.
- (b) Every question of the section again (about 3 to 4 more agents per section, estimate).

## 6. Rules that keep quality
1. Local adds work, never removes it, until it passes the gate; one later miss puts it back to advisory only.
2. The gate for letting a local model skip questions: recall of 90% or more (oversight) or 98% (quality agent; on 31
   questions that means catching all 31), AND a low false-alarm rate, so that skipping actually saves reading. Measured
   per giveaway kind, on a bigger test set than 31, re-run on any model or prompt change. **Your pick: 90% or 98%.**
3. Independence stays: the blind solver never sees a key, the reviewer is never the writer, reviewers never see local
   verdicts.

## 7. Not decided yet
- Whether a local blind solver is accurate enough to be worth running as an extra warning.

## 8. Queued behind the Qwen4 benchmark
Two local-AI coding tasks with their fail-first tests, plus the runs that follow them: [dev/local-tasks/README.md](../../dev/local-tasks/README.md). Submitted only once the benchmark frees the GPU.
