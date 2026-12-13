// Pure helpers for the "is this card's example concrete?" read. Built-ins only, no network, no packages.

// Keep, per stem, the "<stem>.r<N>.json" with the highest N (numeric), sorted by stem.
// Names that are not shaped like that (README.md, notes.r2.txt, ...) are ignored.
export function latestCardFiles(names) {
  const best = new Map() // stem -> { rev: number, name: string }
  for (const name of names) {
    if (typeof name !== 'string') continue
    const m = /^(.+)\.r(\d+)\.json$/.exec(name)
    if (!m) continue
    const stem = m[1]
    const rev = Number(m[2])
    const held = best.get(stem)
    if (!held || rev > held.rev) best.set(stem, { rev, name, stem })
  }
  return [...best.values()].sort((a, b) => (a.stem < b.stem ? -1 : a.stem > b.stem ? 1 : 0)).map((h) => h.name)
}

// Lay a card out for the model: only term, definition and example, one per line; '' for a missing field.
export function exampleInput(card) {
  const c = card || {}
  const field = (v) => (v == null ? '' : String(v))
  return `Term: ${field(c.term)}\nDefinition: ${field(c.definition)}\nExample: ${field(c.example)}`
}

// First JSON object in the text (plain or inside prose), as { abstract, reason }.
// abstract is 'YES' or 'NO' (input case-insensitive); '' for both when the JSON is unreadable,
// abstract is missing or holds any other value. Never throws.
export function parseExampleVerdict(text) {
  const empty = { abstract: '', reason: '' }
  let s
  try {
    s = text == null ? '' : String(text)
  } catch {
    return empty
  }
  const obj = firstJsonObject(s)
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return empty
  const abstract = obj.abstract == null ? '' : String(obj.abstract).trim().toUpperCase()
  if (abstract !== 'YES' && abstract !== 'NO') return empty
  const reason = obj.reason == null ? '' : String(obj.reason)
  return { abstract, reason }
}

// Scans for the first '{' that yields a parseable object (respecting strings), returning the
// parsed value, or null when nothing parses.
function firstJsonObject(s) {
  let start = -1
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') { start = i; break }
  }
  while (start !== -1) {
    let depth = 0
    let inString = false
    let escaped = false
    for (let i = start; i < s.length; i++) {
      const ch = s[i]
      if (inString) {
        if (escaped) escaped = false
        else if (ch === '\\') escaped = true
        else if (ch === '"') inString = false
        continue
      }
      if (ch === '"') inString = true
      else if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) {
          try {
            return JSON.parse(s.slice(start, i + 1))
          } catch {
            break // not a valid object here; try the next '{'
          }
        }
      }
    }
    start = s.indexOf('{', start + 1)
    if (start === -1) break
  }
  return null
}