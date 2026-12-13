// ONE-TIME migration plan for "each deck owns one teaching record" (2026-12-13). Pure: the app runs it once per data
// folder (marker `deckRecords` in modes/_meta.json), after a backup, online only. Delete this file one release after.
// Rule for a deck shared by several records: the most used record keeps it (chats + notes + a map; a level alone is not
// use; ties keep the oldest id); another record with use gets its own new deck; one with none is removed.

export const MIGRATION_MARK = 'deckRecords'

const lower = (s) => String(s ?? '').toLowerCase()
const num = (id) => Number(id)

export function planDeckMigration(records, { meta, usage, ankiDecks } = {}) {
  const empty = { remove: [], newDecks: [], report: [] }
  if (meta && meta[MIGRATION_MARK]) return { done: true, ...empty }
  if (ankiDecks === null || ankiDecks === undefined) return { done: false, blocked: 'ankiUnknown', ...empty }
  const score = (r) => { const u = (usage && usage[r.id]) || {}; return (u.chats || 0) + (u.knowledge || 0) + (u.map ? 1 : 0) }
  const groups = new Map()
  for (const r of Array.isArray(records) ? records : []) {
    if (!r || !r.ankiDeck) continue
    const k = lower(r.ankiDeck)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(r)
  }
  const taken = new Set((Array.isArray(ankiDecks) ? ankiDecks : []).map(lower))
  const remove = []; const newDecks = []; const report = []
  for (const group of groups.values()) {
    if (group.length < 2) continue
    const keeper = group.slice().sort((a, b) => score(b) - score(a) || num(a.id) - num(b.id))[0]
    report.push(`"${keeper.name}" keeps the deck "${keeper.ankiDeck}".`)
    for (const r of group.filter((x) => x !== keeper).sort((a, b) => num(a.id) - num(b.id))) {
      if (score(r) === 0) {
        remove.push(r.id)
        report.push(`"${r.name}" was removed (it shared "${keeper.ankiDeck}" and held no chats, notes or map).`)
        continue
      }
      let deck = r.name
      for (let n = 2; taken.has(lower(deck)); n++) deck = `${r.name} ${n}`
      taken.add(lower(deck))
      newDecks.push({ recordId: r.id, deck })
      report.push(`"${r.name}" moved to its own new deck "${deck}".`)
    }
  }
  remove.sort((a, b) => num(a) - num(b))
  return { done: false, remove, newDecks, report }
}
