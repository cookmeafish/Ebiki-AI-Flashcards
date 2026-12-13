// Each Anki deck owns one teaching record (what used to be a separate "mode"). Pure rules, no app imports, so the
// header picker, the lazy record on first pick, the server and the migration all read them the same way.
// A record is the existing mode config: { id, name (internal key, never shown), ankiDeck (the deck), ... }.

const num = (id) => Number(id)
const byId = (a, b) => num(a.id) - num(b.id)
const lower = (s) => String(s ?? '').toLowerCase()

function onDeck(records, deck) {
  const exact = records.filter((r) => r && r.ankiDeck === deck)
  if (exact.length) return { chosen: exact.slice().sort(byId)[0], all: records.filter((r) => r && lower(r.ankiDeck) === lower(deck)) }
  const loose = records.filter((r) => r && lower(r.ankiDeck) === lower(deck))
  return { chosen: loose.slice().sort(byId)[0] || null, all: loose }
}

// The deck's record: exact name first (oldest id), else a case-insensitive match. null when none.
export function recordForDeck(records, deck) {
  if (!Array.isArray(records) || !deck) return null
  return onDeck(records, deck).chosen || null
}

// Every other record on the same deck (an older build can make a second one), oldest first.
export function duplicateRecords(records, deck) {
  if (!Array.isArray(records) || !deck) return []
  const { chosen, all } = onDeck(records, deck)
  return all.filter((r) => r !== chosen).sort(byId)
}

// "A::B::C" looks at "A::B", then "A". Used once, to seed a new subdeck's record; never a live inheritance.
export function nearestAncestorRecord(records, deck) {
  const parts = String(deck || '').split('::')
  for (let i = parts.length - 1; i > 0; i--) {
    const r = recordForDeck(records, parts.slice(0, i).join('::'))
    if (r) return r
  }
  return null
}

// A new record for a deck that has none: a one-time copy of its parent deck's record, else the defaults.
export function seedRecord(records, deck, { id, defaults } = {}) {
  const list = Array.isArray(records) ? records : []
  const base = structuredClone(nearestAncestorRecord(list, deck) || defaults || {})
  const taken = new Set(list.map((r) => lower(r?.name)))
  let name = deck
  for (let n = 2; taken.has(lower(name)); n++) name = `${deck} ${n}`
  delete base.id; delete base.ankiDeck; delete base.name
  return { ...base, id, ankiDeck: deck, name }
}

// The deck list the app shows: Anki's decks with their record, then records whose deck Anki no longer has
// (`missing`), then records linked to no deck (`unlinked`). An unknown Anki list (null) never marks anything missing.
export function deckEntries(records, ankiDecks) {
  const list = Array.isArray(records) ? records : []
  const entry = (deck) => {
    const r = recordForDeck(list, deck)
    return { deck, recordId: r ? r.id : null, duplicates: duplicateRecords(list, deck).length }
  }
  const out = []
  if (Array.isArray(ankiDecks)) {
    for (const d of ankiDecks) out.push(entry(d))
    const known = new Set(ankiDecks.map(lower))
    const seen = new Set()
    for (const r of list) {
      if (!r?.ankiDeck || known.has(lower(r.ankiDeck)) || seen.has(lower(r.ankiDeck))) continue
      if (recordForDeck(list, r.ankiDeck) !== r) continue
      seen.add(lower(r.ankiDeck))
      out.push({ ...entry(r.ankiDeck), missing: true })
    }
  } else {
    const seen = new Set()
    // Name order, like Anki's own list (record order read as random in the picker).
    const byName = list.filter((r) => r?.ankiDeck).sort((a, b) => String(a.ankiDeck).localeCompare(String(b.ankiDeck), undefined, { sensitivity: 'base' }))
    for (const r of byName) {
      if (!r?.ankiDeck || seen.has(lower(r.ankiDeck))) continue
      seen.add(lower(r.ankiDeck))
      out.push({ ...entry(r.ankiDeck), unknown: true })
    }
  }
  for (const r of list) if (r && !r.ankiDeck) out.push({ deck: '', recordId: r.id, duplicates: 0, unlinked: true })
  return out
}
