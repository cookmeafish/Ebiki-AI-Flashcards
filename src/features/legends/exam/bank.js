// THE QUESTION-BANK SLOT PICKER (pure, tested; docs/plans/2026-11-16-exam-format-questions.md D3.3/D3.4): which bank
// slots a card offers (`parseSlots`, `eligibleSlots`), which one a quiz gets without repeating too early (`pickSlot`,
// `pickSpare`) and how the per-card pick order is kept (`notePicked`). No imports, no browser APIs: one character
// per slot in the order string, oldest first, each slot at most once. Inputs are never mutated.
//
// A card code is two characters per slot, slot i at positions 2i..2i+1. First character: d = definition, s =
// scenario, a = artifact; lower case = level 1, upper case = level 2. Second character: '1', '2', '3' = pick count;
// 'n' = pick 1 with a negative stem. '--' (not shipped) or an unknown pair is a null entry.

// Slot number 0..15 -> its character: 0-9 as-is, 10-15 as 'a'..'f'. Outside 0..15 (or not an integer): null.
export function slotChar(n) {
  if (!Number.isInteger(n) || n < 0 || n > 15) return null
  return n.toString(16)
}

// The inverse of `slotChar`: one character '0'-'9' or 'a'-'f' -> its slot number, -1 for anything else (upper case,
// a longer string, a non-string).
export function slotOf(c) {
  if (typeof c !== 'string' || c.length !== 1) return -1
  const idx = '0123456789abcdef'.indexOf(c)
  return idx
}

// The card code as one entry per full pair, in slot order: { slot, kind, level, pick, neg }, or null when the pair
// is '--' (not shipped) or unknown. An odd trailing character is ignored; a non-string code is [].
export function parseSlots(code) {
  if (typeof code !== 'string') return []
  const KINDS = { d: 'definition', s: 'scenario', a: 'artifact' }
  const out = []
  for (let i = 0; i + 1 < code.length; i += 2) {
    const kind = KINDS[code[i]] ?? KINDS[code[i].toLowerCase()]
    const second = code[i + 1]
    if (kind === undefined) {
      out.push(null)
      continue
    }
    if (second === 'n') out.push({ slot: i / 2, kind, level: code[i] === code[i].toLowerCase() ? 1 : 2, pick: 1, neg: true })
    else if (second === '1' || second === '2' || second === '3')
      out.push({ slot: i / 2, kind, level: code[i] === code[i].toLowerCase() ? 1 : 2, pick: Number(second), neg: false })
    else out.push(null)
  }
  return out
}

// Ascending slot numbers of the card's slots that are not null, not in `reported`, and fit `want`:
// `kinds` (array of kind names; missing = every kind), `level` (1 or 2; null/undefined = any level),
// `neg` (default false: negative stems are excluded; true: allowed), `pick` (max pick count allowed, default 1).
// No slot appears twice: `parseSlots` yields one entry per slot number, so the result is duplicate-free by construction.
export function eligibleSlots(code, want = {}, { reported = [] } = {}) {
  const w = want || {}
  const seen = Array.isArray(reported) ? reported : []
  const maxPick = w.pick == null ? 1 : w.pick
  return parseSlots(code)
    .filter((entry) =>
      entry !== null
      && !seen.includes(entry.slot)
      && (!w.kinds || w.kinds.includes(entry.kind))
      && (w.level == null || entry.level === w.level)
      && (w.neg || !entry.neg)
      && entry.pick <= maxPick)
    .map((entry) => entry.slot)
    .sort((a, b) => a - b)
}

// The slot a card gets next (D3.3): (1) a random eligible slot never asked (not in `order`); when there is none,
// (2) a random eligible slot outside the 3 most recently asked of the card (outside the last 1 when 3 or fewer are
// eligible; one eligible slot is returned as it is). Candidates stay in `eligible`'s order, de-duplicated first, and
// the index is clamped to the last candidate (rand() returning exactly 1 still picks it). Empty eligible: null.
export function pickSlot(eligible, order, rand) {
  const slots = Array.isArray(eligible) ? [...new Set(eligible)] : []
  if (slots.length === 0) return null
  const o = typeof order === 'string' ? order.toLowerCase() : ''
  const at = (s) => {
    const c = slotChar(s)
    return c === null ? -1 : o.indexOf(c)
  }
  const never = slots.filter((s) => at(s) === -1)
  if (never.length > 0) return never[Math.min(never.length - 1, Math.floor(rand() * never.length))]
  // Recency counts only ELIGIBLE slots on purpose: a slot another step kind asked (outside this want) cannot fill
  // the window and let this step repeat its own most recent slot.
  // Every eligible slot was asked: rank them by their positions in `order` (only eligible slots count) and drop
  // the 3 most recent (the most recent 1 when there are 3 or fewer eligible slots).
  const byRecency = slots
    .map((s) => ({ s, at: at(s) }))
    .sort((a, b) => a.at - b.at)
    .map((x) => x.s)
  const drop = slots.length <= 3 ? 1 : 3
  const rest = byRecency.slice(0, byRecency.length - drop)
  if (rest.length === 0) return slots[0]
  const keep = slots.filter((s) => rest.includes(s))
  return keep[Math.min(keep.length - 1, Math.floor(rand() * keep.length))]
}

// The spare slot for a planned quiz: `pickSlot` over the eligible slots without `planned`; null when there is
// nothing else.
export function pickSpare(eligible, order, planned, rand) {
  const rest = (Array.isArray(eligible) ? eligible : []).filter((s) => s !== planned)
  if (rest.length === 0) return null
  return pickSlot(rest, order, rand)
}

// A new order string where each valid slot (integer 0..15) of `slots`, in sequence, is removed from where it was
// and appended at the end. Invalid entries (null, -1, 99, ...) are ignored; an undefined `order` counts as ''.
export function notePicked(order, slots) {
  let o = typeof order === 'string' ? order : ''
  if (!Array.isArray(slots)) return o
  for (const s of slots) {
    const c = slotChar(s)
    if (c === null) continue
    o = o.split(c).join('') + c
  }
  return o
}