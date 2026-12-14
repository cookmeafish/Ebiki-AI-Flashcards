// THE MOCK EXAM CLOCK (pure; docs/plans/2026-11-16-exam-format-questions.md D7.4). No imports, no browser APIs, no
// Date: the caller passes `now`, a performance.now() value from the same page life, so the wall clock (system time,
// time zones) never adds or removes time. A `now` that is not a finite number changes nothing (never endless time,
// never all of it gone). Every function that changes something returns a NEW object; with nothing to change it
// returns the same object.
// - `budgetMs: null` is an UNTIMED exam: used time is still counted, time is never up, no warnings.
// - `pauseClock(c, now)` is the learner away (hidden page): it counts a pause and the time until the next start goes
//   to `awayMs`. `pauseClock(c, now, { away: false })` stops the clock for a loading or error state without either.
// - SAVING: tick first (`tickClock(c, now)`) so the running span is in `usedMs`. `restoreClock` takes a clock saved
//   by another page life (D7.5 resume): it comes back stopped, sanitized (untrusted storage), and a pause that was in
//   progress when the page went away is not added to `awayMs` (the old page's timeline cannot be compared).

export const WARN_MINUTES = [30, 10, 5, 1]

const finite = (v) => typeof v === 'number' && Number.isFinite(v)
const budgetOf = (v) => (v === null ? null : finite(v) && v > 0 ? v : 0)
const capped = (c, used) => (c.budgetMs === null ? used : Math.min(c.budgetMs, used))

export function createExamClock(budgetMs) {
  return { budgetMs: budgetOf(budgetMs), usedMs: 0, runningSince: null, pausedSince: null, pauses: 0, awayMs: 0,
    warned: [] }
}

// Start, or resume after a pause (the paused span counts as away time, not used time). Running: the same object.
export function startClock(c, now) {
  if (c.runningSince !== null || !finite(now)) return c
  const awayMs = c.pausedSince !== null ? c.awayMs + Math.max(0, now - c.pausedSince) : c.awayMs
  return { ...c, runningSince: now, pausedSince: null, awayMs }
}

// Add the running span up to `now` to usedMs (capped at a set budget) and re-anchor at `now`. Stopped: same object.
export function tickClock(c, now) {
  if (c.runningSince === null || !finite(now)) return c
  return { ...c, usedMs: capped(c, c.usedMs + Math.max(0, now - c.runningSince)), runningSince: now }
}

// Stop: bank the running span. The learner away (default) counts a pause and remembers when; `{ away: false }`
// (loading, an error) does neither. Stopped: same object.
export function pauseClock(c, now, { away = true } = {}) {
  if (c.runningSince === null || !finite(now)) return c
  const t = tickClock(c, now)
  return away ? { ...t, runningSince: null, pausedSince: now, pauses: c.pauses + 1 }
    : { ...t, runningSince: null, pausedSince: null }
}

// Time left as if ticked at `now`, never below 0; Infinity for an untimed clock.
export function timeLeft(c, now) {
  if (c.budgetMs === null) return Infinity
  const running = c.runningSince !== null && finite(now) ? Math.max(0, now - c.runningSince) : 0
  return Math.max(0, c.budgetMs - Math.min(c.budgetMs, c.usedMs + running))
}

export function isTimeUp(c, now) {
  return timeLeft(c, now) <= 0
}

// The marks: 'half' at budgetMs/2 left and each of WARN_MINUTES at that many minutes left, only those strictly
// below the budget. Every mark crossed since the last look is marked warned; only the most urgent (smallest time)
// is said, and at a tie with half time 'half' is said. Untimed: none.
export function dueWarnings(c, now) {
  if (c.budgetMs === null) return { clock: c, warnings: [] }
  const prior = Array.isArray(c.warned) ? c.warned : []
  const halfMs = c.budgetMs / 2
  const marks = [{ key: 'half', ms: halfMs }, ...WARN_MINUTES.map((m) => ({ key: String(m), ms: m * 60_000 }))]
    .filter((mk) => mk.ms < c.budgetMs)
  const left = timeLeft(c, now)
  const crossed = marks.filter((mk) => left <= mk.ms && !prior.includes(mk.key))
  if (crossed.length === 0) return { clock: c, warnings: [] }
  const minMs = Math.min(...crossed.map((mk) => mk.ms))
  const key = minMs === halfMs ? 'half' : crossed.find((mk) => mk.ms === minMs).key
  return { clock: { ...c, warned: [...prior, ...crossed.map((mk) => mk.key)] }, warnings: [key] }
}

// A saved clock from another page life, stopped and sanitized: budget null (untimed) or finite and >= 0, else 0;
// usedMs clamped to 0..budget, non-finite means 0; pauses and awayMs finite and >= 0, else 0; warned keeps the
// string entries of an array, else [].
export function restoreClock(saved) {
  const s = saved && typeof saved === 'object' ? saved : {}
  const budgetMs = s.budgetMs === null ? null : finite(s.budgetMs) ? Math.max(0, s.budgetMs) : 0
  const used = finite(s.usedMs) ? Math.max(0, s.usedMs) : 0
  return {
    budgetMs,
    usedMs: budgetMs === null ? used : Math.min(budgetMs, used),
    runningSince: null,
    pausedSince: null,
    pauses: finite(s.pauses) && s.pauses >= 0 ? s.pauses : 0,
    awayMs: finite(s.awayMs) && s.awayMs >= 0 ? s.awayMs : 0,
    warned: Array.isArray(s.warned) ? s.warned.filter((k) => typeof k === 'string') : [],
  }
}
