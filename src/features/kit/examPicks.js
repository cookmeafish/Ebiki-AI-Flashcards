// Pure helpers for exam-style option picking (no React, no browser APIs).

export const EXAM_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G']

// The letter for a 0-based option index, or '' outside 0..6.
export function letterOf(i) {
  return Number.isInteger(i) && i >= 0 && i < EXAM_LETTERS.length ? EXAM_LETTERS[i] : ''
}

// Apply a pick to the chosen list. Never mutates `value`; always returns a new array.
// An invalid index (not a non-negative integer) leaves the list untouched.
// need === 1: the result is [index] (picking the chosen one again keeps it).
// need > 1: an already-chosen index is removed; otherwise it is appended while fewer than need are chosen;
// a pick past N is refused (never replaces an earlier pick).
export function togglePick(value, index, need) {
  const list = Array.isArray(value) ? value : []
  if (!Number.isInteger(index) || index < 0) return { value: [...list], refused: false }
  const n = Number.isInteger(need) && need > 0 ? need : 1
  if (n === 1) return { value: [index], refused: false }
  const at = list.indexOf(index)
  if (at !== -1) return { value: list.filter((_, i) => i !== at), refused: false }
  if (list.length < n) return { value: [...list, index], refused: false }
  return { value: [...list], refused: true }
}

// Where a pick selection stands: how many are chosen, how many more are needed, and whether it is ready.
// Missing value counts as []; missing or invalid need counts as 1.
export function pickStatus(value, need) {
  const list = Array.isArray(value) ? value : []
  const n = Number.isInteger(need) && need > 0 ? need : 1
  const count = list.length
  return { count, need: n, more: Math.max(0, n - count), ready: count === n }
}