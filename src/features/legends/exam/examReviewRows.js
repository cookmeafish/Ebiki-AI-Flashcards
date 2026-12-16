// Review entries for a finished mock exam run (plan docs/plans/2026-11-16-exam-format-questions.md, D7.7).
// Pure ES module: no browser APIs, inputs never mutated. `run.answers[i]` and `run.struck[i]` hold DISPLAY
// positions; each option is mapped to its stored index through the item's `order` (order[k] = stored index
// shown at display letter k), and grading goes through `gradeExamAnswer` by code.
//
// reviewEntry(run, i) -> null when `i` is not an integer within `run.items`; else one entry with the
// question's fields, its options in display order (letters A, B, C, ...), the right and picked letters,
// `answered`, `correct`, `flagged` and `status` ('unanswered' | 'right' | 'wrong').
// reviewIndexes(run, { show, domain }) -> indexes in question order under a filter and an optional domain.
// reviewCounts(run) -> { all, missed, unanswered, flagged, byDomain }.

import { gradeExamAnswer } from './examQuestion.js'
import { isAnswered } from './examRun.js'

export const REVIEW_FILTERS = ['all', 'missed', 'unanswered', 'flagged']

const LETTERS = 'ABCDEFG'

// One run entry -> a review entry, or null when `i` is not an integer within `run.items`.
export function reviewEntry(run, i) {
  const items = Array.isArray(run?.items) ? run.items : []
  if (!Number.isInteger(i) || i < 0 || i >= items.length) return null

  const item = items[i] || {}
  const q = item.q && typeof item.q === 'object' ? item.q : {}
  const options = Array.isArray(q.options) ? q.options : []
  const order = Array.isArray(item.order) ? item.order : []
  const answers = Array.isArray(run.answers?.[i]) ? run.answers[i] : []
  const struck = Array.isArray(run.struck?.[i]) ? run.struck[i] : []
  const obj = q.obj ?? null
  const domain = obj === null ? null : String(obj).split('.')[0]
  // isAnswered reads run.answers directly; a run without that map is answered nowhere.
  const answered = !!run.answers && isAnswered(run, i)

  // One option per DISPLAY position k: what the learner saw at that letter, picked and struck or not.
  const opts = order.map((stored, k) => {
    const o = options[stored] && typeof options[stored] === 'object' ? options[stored] : {}
    return {
      letter: LETTERS[k] ?? String(k),
      stored,
      t: o.t ?? '',
      ok: !!o.ok,
      why: o.why ?? null,
      item: o.item ?? null,
      picked: answers.includes(k),
      struck: struck.includes(k),
    }
  })

  // Display picks mapped back to stored indexes, graded by code (the same mapping scoreRun uses).
  const picks = order
    .map((stored, k) => (answers.includes(k) ? stored : -1))
    .filter((s) => Number.isInteger(s) && s >= 0 && s < options.length)
    .sort((a, b) => a - b)
  const correct = answered && gradeExamAnswer(q, picks).correct

  return {
    index: i,
    qid: q.id ?? null,
    obj,
    domain,
    kind: q.kind ?? null,
    stem: q.stem ?? '',
    bullets: Array.isArray(q.bullets) ? q.bullets : [],
    ask: q.ask ?? '',
    artifact: q.artifact ?? null,
    neg: !!q.neg,
    word: q.word ?? '',
    pick: Math.max(1, q.pick || 1),
    explain: q.explain ?? '',
    detail: q.detail ?? null,
    runner: q.runner ?? null,
    edge: q.edge ?? null,
    options: opts,
    rightLetters: opts.filter((o) => o.ok).map((o) => o.letter),
    pickedLetters: opts.filter((o) => o.picked).map((o) => o.letter),
    answered,
    correct,
    flagged: run.flags?.[i] === true,
    status: !answered ? 'unanswered' : correct ? 'right' : 'wrong',
  }
}

// The indexes of `run.items` in question order that pass `show` and, when non-empty, `domain`.
// show: 'missed' = status 'wrong', 'unanswered' = status 'unanswered', 'flagged' = flagged;
// anything else (including 'all') = every question.
export function reviewIndexes(run, { show = 'all', domain = '' } = {}) {
  const items = Array.isArray(run?.items) ? run.items : []
  const out = []
  for (let i = 0; i < items.length; i++) {
    const entry = reviewEntry(run, i)
    if (show === 'missed' && entry.status !== 'wrong') continue
    if (show === 'unanswered' && entry.status !== 'unanswered') continue
    if (show === 'flagged' && !entry.flagged) continue
    if (String(domain) !== '' && entry.domain !== String(domain)) continue
    out.push(i)
  }
  return out
}

// { all, missed, unanswered, flagged, byDomain } over every question. byDomain keys are the domain part
// of each question's `obj`; entries with a null domain are not in byDomain.
export function reviewCounts(run) {
  const items = Array.isArray(run?.items) ? run.items : []
  const counts = { all: 0, missed: 0, unanswered: 0, flagged: 0, byDomain: {} }
  for (let i = 0; i < items.length; i++) {
    const entry = reviewEntry(run, i)
    counts.all++
    if (entry.status === 'wrong') counts.missed++
    if (entry.status === 'unanswered') counts.unanswered++
    if (entry.flagged) counts.flagged++
    if (entry.domain !== null) {
      counts.byDomain[entry.domain] = (counts.byDomain[entry.domain] || 0) + 1
    }
  }
  return counts
}