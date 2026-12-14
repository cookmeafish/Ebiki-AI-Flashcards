// The running mock exam's state (plan docs/plans/2026-11-16-exam-format-questions.md,
// D7.3, D7.5, D7.9). Pure ES module: no imports, no browser APIs. Inputs are
// never mutated: every accepted change returns a NEW object, and a refused
// action returns the SAME object it was given.
//
// Run shape: { v: 2, id, course, mapCreatedAt, kind, opts,
//   items: [{ q, order }], answers: { <index>: [option, ...] },
//   struck: { <index>: [option, ...] }, flags: { <index>: true },
//   current, startedAt, at, clock }.
// A question's `q.options` is an array; `q.pick` is the number of answers the
// question wants (1 when missing). `at` is the last change time; `startedAt`
// the run's start (both in ms). `clock` is the D7.4 exam clock state, opaque here.

export const RUN_VERSION = 2
export const STALE_DAYS = 14

const DAY_MS = 86400000

// A fresh run: empty answers, strikes and flags, on question 0. `at` starts at
// `startedAt`, so a run is as old as it is at the moment it starts.
export function newRun({ id, course, mapCreatedAt, kind, opts, items, startedAt, clock }) {
  return {
    v: RUN_VERSION,
    id,
    course,
    mapCreatedAt,
    kind,
    opts,
    items,
    answers: {},
    struck: {},
    flags: {},
    current: 0,
    startedAt,
    at: startedAt,
    clock,
  }
}

// `index` is an integer within `run.items`, `option` an integer within the
// question's options. A missing question or its options array refuses.
function hasIndex(run, index) {
  return Number.isInteger(index) && index >= 0 && index < run.items.length
}

function hasOption(run, index, option) {
  const item = run.items[index]
  const q = item && item.q
  if (!q || !Array.isArray(q.options)) return false
  return Number.isInteger(option) && option >= 0 && option < q.options.length
}

// The number of answers a question wants: `q.pick` when a positive integer, 1 otherwise.
function pickCount(q) {
  return Number.isInteger(q.pick) && q.pick >= 1 ? q.pick : 1
}

function byAscending(a, b) {
  return a - b
}

// runReducer: one action -> the next run. Accepted actions also set `at: now`.
// A null, non-object or unknown-type action returns `run` itself; so does any
// action whose `index` is not an integer within `items`, or whose `option` is
// not an integer within that question's options.
// - pick: 1 answer replaces it; N > 1 toggles the option (removing the last
//   one deletes the key; adding past N is refused), kept sorted ascending.
// - clear: deletes the answer.
// - strike: toggles the option in `struck`, sorted ascending, empty list
//   deletes the key. Struck options can still be picked; picking never changes
//   `struck`.
// - flag: toggles `flags[index] = true`.
// - go: a number (else `run` itself), truncated, clamped to 0..items.length-1.
// - next / prev: `current` by one, clamped to the ends.
export function runReducer(run, action, now) {
  if (!run || typeof run !== 'object' || !Array.isArray(run.items)) return run
  if (!action || typeof action !== 'object') return run
  switch (action.type) {
    case 'pick': {
      if (!hasIndex(run, action.index)) return run
      if (!hasOption(run, action.index, action.option)) return run
      const q = run.items[action.index].q
      const answers = { ...run.answers }
      if (pickCount(q) === 1) {
        answers[action.index] = [action.option]
        return { ...run, answers, at: now }
      }
      const prev = Array.isArray(answers[action.index]) ? answers[action.index] : []
      if (prev.includes(action.option)) {
        const next = prev.filter((o) => o !== action.option)
        if (next.length === 0) delete answers[action.index]
        else answers[action.index] = next
      } else {
        const next = [...prev, action.option].sort(byAscending)
        if (next.length > pickCount(q)) return run // adding past N is refused
        answers[action.index] = next
      }
      return { ...run, answers, at: now }
    }
    case 'clear': {
      if (!hasIndex(run, action.index)) return run
      const answers = { ...run.answers }
      delete answers[action.index]
      return { ...run, answers, at: now }
    }
    case 'strike': {
      if (!hasIndex(run, action.index)) return run
      if (!hasOption(run, action.index, action.option)) return run
      const prev = Array.isArray(run.struck[action.index]) ? run.struck[action.index] : []
      const next = prev.includes(action.option)
        ? prev.filter((o) => o !== action.option)
        : [...prev, action.option].sort(byAscending)
      const struck = { ...run.struck }
      if (next.length === 0) delete struck[action.index]
      else struck[action.index] = next
      return { ...run, struck, at: now }
    }
    case 'flag': {
      if (!hasIndex(run, action.index)) return run
      const flags = { ...run.flags }
      if (flags[action.index]) delete flags[action.index]
      else flags[action.index] = true
      return { ...run, flags, at: now }
    }
    case 'go': {
      if (typeof action.index !== 'number' || Number.isNaN(action.index)) return run
      const current = Math.max(0, Math.min(run.items.length - 1, Math.trunc(action.index)))
      return { ...run, current, at: now }
    }
    case 'next': {
      const current = Math.max(0, Math.min(run.items.length - 1, run.current + 1))
      return { ...run, current, at: now }
    }
    case 'prev': {
      const current = Math.max(0, Math.min(run.items.length - 1, run.current - 1))
      return { ...run, current, at: now }
    }
    default:
      return run
  }
}

// `i` is answered when its answer count equals the question's pick (1 when missing).
export function isAnswered(run, i) {
  const item = run.items[i]
  const q = item && item.q
  const ans = run.answers[i]
  const count = Array.isArray(ans) ? ans.length : 0
  return count === pickCount(q || {})
}

// { total, answered, unanswered, flagged }; flagged counts the keys in `flags`
// whose value is `true` and whose key is an integer within `items`.
export function runSummary(run) {
  const total = run.items.length
  let answered = 0
  for (let i = 0; i < total; i++) if (isAnswered(run, i)) answered++
  const flags = run.flags || {}
  let flagged = 0
  for (const k of Object.keys(flags)) if (flags[k] === true && hasIndex(run, Number(k))) flagged++
  return { total, answered, unanswered: total - answered, flagged }
}

// A stored raw value -> { ok: true, run } or { ok: false, reason }.
// - not an object, `v` not an integer, or `items` not an array -> 'damaged'
// - `v` > RUN_VERSION -> 'newer'
// - any other v (not 1 or 2) -> 'damaged'
// For v 1 or 2:
// - startedAt: raw.startedAt when a finite number, else raw.at; if neither is
//   finite -> 'damaged'
// - answers, struck, flags: kept when a plain object (non-null, not an array),
//   else {}
// - current: v1 always 0; v2 clamped 0..items.length-1 when an integer, else 0
// - v2 with nothing to change -> the SAME object; otherwise a NEW object:
//   raw without modeId, plus v: 2 and the fields above. raw is never mutated.
function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

export function upgradeRun(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, reason: 'damaged' }
  if (!Number.isInteger(raw.v) || !Array.isArray(raw.items)) return { ok: false, reason: 'damaged' }
  if (raw.v > RUN_VERSION) return { ok: false, reason: 'newer' }
  if (raw.v !== 1 && raw.v !== RUN_VERSION) return { ok: false, reason: 'damaged' }
  const startedAt = Number.isFinite(raw.startedAt) ? raw.startedAt : raw.at
  if (!Number.isFinite(startedAt)) return { ok: false, reason: 'damaged' }
  const answers = isPlainObject(raw.answers) ? raw.answers : {}
  const struck = isPlainObject(raw.struck) ? raw.struck : {}
  const flags = isPlainObject(raw.flags) ? raw.flags : {}
  let current = 0
  let currentInRange = true
  if (raw.v === RUN_VERSION) {
    if (Number.isInteger(raw.current)) {
      current = Math.max(0, Math.min(raw.items.length - 1, raw.current))
      currentInRange = raw.current >= 0 && raw.current < raw.items.length
    } else {
      currentInRange = false
    }
    if (answers === raw.answers && struck === raw.struck && flags === raw.flags && currentInRange && startedAt === raw.startedAt) {
      return { ok: true, run: raw } // nothing had to change
    }
  }
  const { modeId, ...rest } = raw
  return { ok: true, run: { ...rest, v: RUN_VERSION, answers, struck, flags, current, startedAt } }
}

// Whole days since the run started, never negative; 0 when `now` is not finite.
export function runAgeDays(run, now) {
  if (!Number.isFinite(now)) return 0
  return Math.max(0, Math.floor((now - run.startedAt) / DAY_MS))
}

// A run is stale when `now` is finite and its age reached STALE_DAYS.
export function isStale(run, now) {
  return Number.isFinite(now) && runAgeDays(run, now) >= STALE_DAYS
}