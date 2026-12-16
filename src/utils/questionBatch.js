// questionBatch: sends up to 3 look-ahead flashcard question calls as ONE AI call. Why: 85 to 90% of
// each question call is the same text (system + shared instructions); only the transport changes, so a
// batched call costs one request instead of three. A missing part in the reply makes that card fall
// back to its own call. Pure: no I/O, no React.

import { parseAiJson } from './aiJson'

// Several prompts, one call. Lines that appear in EVERY prompt are the shared instructions: written once,
// up front. Each card then gets a section with only its own lines (a line in only some prompts is listed
// in each of those cards' sections). The reply format changes from one JSON array to one JSON object
// keyed by card number.
export function combinePrompts(users) {
  if (users.length < 2) return users[0] ?? ''
  const lists = users.map((u) => String(u).split('\n'))
  const sets = lists.map((ls) => new Set(ls))
  const shared = new Set()
  const sharedLines = []
  for (const line of lists[0]) {
    if (shared.has(line)) continue
    if (sets.every((s) => s.has(line))) { shared.add(line); sharedLines.push(line) }
  }
  const out = ["The instructions below apply to each card together with that card's own lines: the shared instructions come first, then each card's section lists only what is specific to it."]
  out.push(...sharedLines)
  lists.forEach((lines, i) => {
    out.push(`=== CARD ${i + 1} ===`)
    out.push(...lines.filter((l) => !shared.has(l) && l.trim() !== ''))
  })
  const keys = lists.map((_, i) => `"${i + 1}"`).join(', ')
  out.push(`RETURN FORMAT: this replaces the single JSON array asked for above. Reply with ONE JSON object whose keys are the card numbers in quotes (${keys}), one key per card, and whose value for each key is the JSON array that card's lines ask for. Output only the raw JSON object, with no prose and no code fences.`)
  return out.join('\n')
}

// The reply of a batched call, split per card. Each of the n results is the JSON TEXT of that card's
// array, or null when the reply holds no usable part for it. Accepts an object keyed by card number
// ("1", "card1", "card 2": the first run of digits in the key) or an array of exactly n entries; a
// single-object value becomes a one-item array; an empty array, a missing key or a non-object value is null.
export function splitReply(text, n) {
  const out = Array(n).fill(null)
  const parsed = parseAiJson(text)
  if (!parsed || typeof parsed !== 'object') return out
  const asArray = (v) => {
    if (Array.isArray(v)) return v.length ? v : null
    if (v && typeof v === 'object') return [v]
    return null
  }
  const part = (v) => { const a = asArray(v); return a ? JSON.stringify(a) : null }
  if (Array.isArray(parsed)) {
    if (parsed.length !== n) return out
    return parsed.map(part)
  }
  for (const key of Object.keys(parsed)) {
    const m = key.match(/\d+/)
    if (!m) continue
    const k = parseInt(m[0], 10)
    if (k >= 1 && k <= n && out[k - 1] === null) out[k - 1] = part(parsed[key])
  }
  return out
}

// ask(system, user) -> Promise of the reply text. Asks with the SAME system string are grouped and sent
// together: a group goes out when waitMs has passed since its first ask, or at once when it reaches max
// asks (later asks start a new group). A group of one is sent as its own call; a bigger group is ONE call
// with combinePrompts, and each ask resolves with its split part — an ask whose part is null rejects with
// Error('batch-miss') so its card can fall back to its own call. Different system strings never share a call.
export function createBatcher({ call, waitMs = 120, max = 3 }) {
  const open = new Map() // system string -> { users, settles, timer }
  function flush(system) {
    const g = open.get(system)
    if (!g) return
    open.delete(system)
    clearTimeout(g.timer)
    const failAll = (err) => g.settles.forEach((s) => s.reject(err))
    try {
      if (g.users.length === 1) {
        Promise.resolve(call(system, g.users[0], {})).then((text) => g.settles[0].resolve(text), failAll)
        return
      }
      const reply = call(system, combinePrompts(g.users), { batch: g.users.length })
      Promise.resolve(reply).then((text) => {
        const parts = splitReply(text, g.users.length)
        parts.forEach((part, i) => (part === null ? g.settles[i].reject(new Error('batch-miss')) : g.settles[i].resolve(part)))
      }, failAll)
    } catch (err) { failAll(err) }
  }
  return {
    ask(system, user) {
      return new Promise((resolve, reject) => {
        let g = open.get(system)
        if (!g) {
          g = { users: [], settles: [], timer: setTimeout(() => flush(system), waitMs) }
          open.set(system, g)
        }
        g.users.push(user)
        g.settles.push({ resolve, reject })
        if (g.users.length >= max) flush(system)
      })
    },
  }
}