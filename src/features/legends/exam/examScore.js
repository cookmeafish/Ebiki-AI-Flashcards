// The score of a submitted mock exam run (plan docs/plans/2026-11-16-exam-format-questions.md, D7.6).
// Pure ES module; the run is never mutated. `run.answers[i]` holds DISPLAY positions; each is mapped
// back through the item's `order` (order[k] = stored index shown at display position k) to grade.
//
// scoreRun(run, { reported } = {}) -> { total, right, wrong, unanswered, flagged, byDomain, byObj, rows, reported }
// `reported` is an optional array or Set of question ids; every item whose q.id is in `reported` is
// left out entirely (not counted anywhere, no row pushed; remaining rows keep their original index),
// and `reported` in the result counts how many items were left out. `total` counts only items NOT left out.
// rows[i] = { index, qid, obj, answered, correct, flagged, picks } with `picks` the stored
// option indexes chosen for that question (integers within 0..options.length-1, ascending).
// byDomain keys are the domain part of `obj` ('2' for '2.1'); byObj keys are the full `obj`.
// Both count only rows whose question carries an obj: { asked, right }.

import { gradeExamAnswer } from './examQuestion.js'
import { isAnswered } from './examRun.js'

export function scoreRun(run, { reported } = {}) {
  const items = Array.isArray(run.items) ? run.items : []
  const reportedIds = reported instanceof Set ? reported : Array.isArray(reported) ? new Set(reported) : null
  const rows = []
  const byDomain = {}
  const byObj = {}
  let right = 0
  let wrong = 0
  let unanswered = 0
  let flagged = 0
  let reportedCount = 0

  for (let i = 0; i < items.length; i++) {
    const item = items[i] || {}
    const q = item.q && typeof item.q === 'object' ? item.q : null
    if (reportedIds && q && q.id !== undefined && q.id !== null && reportedIds.has(q.id)) {
      reportedCount++
      continue
    }
    const options = q && Array.isArray(q.options) ? q.options : []
    const answered = q !== null && isAnswered(run, i)
    const stored = Array.isArray(run.answers?.[i]) ? run.answers[i] : []
    const order = Array.isArray(item.order) ? item.order : []
    const picks = stored
      .map((k) => order[k])
      .filter((s) => Number.isInteger(s) && s >= 0 && s < options.length)
      .sort((a, b) => a - b)
    const correct = answered && gradeExamAnswer(q, picks).correct
    const isFlagged = run.flags?.[i] === true
    const obj = q ? (q.obj ?? null) : null

    rows.push({
      index: i,
      qid: q ? (q.id ?? null) : null,
      obj,
      answered,
      correct,
      flagged: isFlagged,
      picks,
    })

    if (correct) right++
    if (answered && !correct) wrong++
    if (!answered) unanswered++
    if (isFlagged) flagged++

    if (obj !== null) {
      const d = String(obj).split('.')[0]
      if (!byDomain[d]) byDomain[d] = { asked: 0, right: 0 }
      byDomain[d].asked++
      if (correct) byDomain[d].right++
      if (!byObj[obj]) byObj[obj] = { asked: 0, right: 0 }
      byObj[obj].asked++
      if (correct) byObj[obj].right++
    }
  }

  return { total: items.length - reportedCount, right, wrong, unanswered, flagged, byDomain, byObj, rows, reported: reportedCount }
}