// The learner's reported course questions (the dispute path that needs no AI;
// plan docs/plans/2026-11-16-exam-format-questions.md D2.6). Pure ES module:
// no imports, no browser APIs. Inputs are never mutated: every accepted change
// returns a NEW object, and a refused action returns the SAME object it was
// given.
//
// Stored shape (to `xq-report-<mode>`, D8.3): { '<question id>': { reason,
// at, rev } } where `reason` is one of REPORT_REASONS, `at` the report time in
// ms (a finite number) and `rev` the question revision the report was made
// against (an integer). A reported question is not picked again for this
// learner while its `rev` is unchanged.

export const REPORT_REASONS = ['wrong-key', 'two-fit', 'unclear', 'other']

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isKnownReason(reason) {
  return REPORT_REASONS.includes(reason)
}

// A stored entry is well-formed when it is a plain object whose `reason` is
// known, `at` a finite number and `rev` an integer.
function isWellFormedEntry(entry) {
  return (
    isPlainObject(entry) &&
    isKnownReason(entry.reason) &&
    Number.isFinite(entry.at) &&
    Number.isInteger(entry.rev)
  )
}

// The revision a question's report is made against: `q.rev` when it is an
// integer, 0 otherwise (a question without a revision still records reports).
function reportRev(q) {
  return Number.isInteger(q.rev) ? q.rev : 0
}

// A new object with only the well-formed entries of `value`, each reduced to
// exactly { reason, at, rev } (extra fields dropped). Anything that is not a
// plain object shapes to {}.
export function shapeReports(value) {
  const result = {}
  if (!isPlainObject(value)) return result
  for (const id of Object.keys(value)) {
    if (!id) continue
    const entry = value[id]
    if (!isWellFormedEntry(entry)) continue
    result[id] = { reason: entry.reason, at: entry.at, rev: entry.rev }
  }
  return result
}

// A NEW object with `reports[q.id]` set to { reason, at, rev }, `rev` taken
// from the question (0 when `q.rev` is not an integer). The SAME `reports`
// object comes back unchanged when the report is refused: a missing question,
// an id that is not a non-empty string, an unknown reason or an `at` that is
// not a finite number.
export function addReport(reports, q, reason, at) {
  if (!isPlainObject(q) || typeof q.id !== 'string' || !q.id) return reports
  if (!isKnownReason(reason)) return reports
  if (!Number.isFinite(at)) return reports
  const base = shapeReports(reports)
  base[q.id] = { reason, at, rev: reportRev(q) }
  return base
}

// True only when `reports` is a plain object holding a well-formed entry for
// `q.id` whose `rev` is still the question's revision (0 when `q.rev` is not
// an integer): the question has not changed since the report, so it stays out
// of the picks. A real boolean, never undefined.
export function isReported(reports, q) {
  if (!isPlainObject(reports) || !isPlainObject(q)) return false
  if (typeof q.id !== 'string' || !q.id) return false
  if (!Object.hasOwn(reports, q.id)) return false
  const entry = reports[q.id]
  if (!isWellFormedEntry(entry)) return false
  return entry.rev === reportRev(q)
}

// Which of two entries for the same id wins: the larger `at`. Ties break by
// the larger `rev`, then the larger `reason`, so the result never depends on
// the argument order.
function wins(x, y) {
  if (x.at !== y.at) return x.at > y.at
  if (x.rev !== y.rev) return x.rev > y.rev
  return x.reason > y.reason
}

// The union of two report objects, both shaped first; for an id in both, the
// entry with the larger `at` wins. mergeReports(a, b) and mergeReports(b, a)
// always give the same result.
export function mergeReports(a, b) {
  const result = shapeReports(a)
  const right = shapeReports(b)
  for (const id of Object.keys(right)) {
    if (!id) continue
    const mine = result[id]
    const theirs = right[id]
    if (!mine || wins(theirs, mine)) result[id] = theirs
  }
  return result
}

// How many questions the learner has reported: the well-formed entries.
export function reportedCount(reports) {
  if (!isPlainObject(reports)) return 0
  return Object.keys(reports).filter((id) => id && isWellFormedEntry(reports[id])).length
}