// ONE-TIME migration plan for "each deck owns one teaching record" (2026-12-13). Pure: the app runs it once per data
// folder (the server's marker modes/.deck-records.json; `meta` here only for tests), after a backup, online only.
// Delete this file one release after.
// Rule for a deck shared by several records: the most used record keeps it (chats + notes + a map + a parked course or
// adventure + per-record feature files; a level alone is not use; the active record first; ties keep the oldest id).
// Every other record of that deck, in this order (the owner, 2026-12-13: never clutter Anki with empty decks):
//   1. an Anki deck with the record's own name that no record holds yet: the record links to it (`links`);
//   2. holding nothing (a level alone counts as nothing), its use read, not the active one: removed (the backup keeps
//      it), its name-keyed stores (memory hooks, grammar notes, Discover history) merged into the keeper's (`merges`);
//   3. anything else (it holds chats, notes, a map...): a deck under its OWN name exactly, never "name 2" (`links`,
//      `made: true`; App's "every chosen deck exists" rule makes it in Anki, empty); only when that name is held by
//      another record or empty does it keep no deck (`unlink`, shown as "No deck chosen").
//   The move itself never creates a deck, and never one for a record it removes or merges.

export const MIGRATION_MARK = 'deckRecords'

const lower = (s) => String(s ?? '').normalize('NFC').trim().toLowerCase()
// The deck name a record's own name would have: trimmed, NFC, no "::" (Anki reads it as a subdeck). Only used to FIND an
// existing Anki deck of that name; the move never makes one.
const deckBase = (r) => String(r.name ?? '').normalize('NFC').replace(/::/g, ' ').replace(/\s+/g, ' ').trim()
const num = (id) => Number(id)

// `unsure` (the server could not read every chat): nothing is removed this run (would-be removals keep no deck
// instead). A record is removed only when the server READ its use (an id missing from `usage` = unknown = kept), it
// holds nothing (chats, notes, map, parked course, any feature file keyed by its id; a learner level alone is nothing)
// and it is not the active record. Planning again over a partly applied move gives the rest of the same move
// (convergent): a linked record owns its deck, an unlinked one has none, a removed one is gone.
export function planDeckMigration(records, { meta, usage, ankiDecks, unsure = false, activeId = null } = {}) {
  const empty = { remove: [], links: [], unlink: [], merges: [], report: [] }
  if (meta && meta[MIGRATION_MARK]) return { done: true, ...empty }
  if (ankiDecks === null || ankiDecks === undefined) return { done: false, blocked: 'ankiUnknown', ...empty }
  const known = (r) => !!(usage && Object.prototype.hasOwnProperty.call(usage, String(r.id)))
  const score = (r) => { const u = (usage && usage[r.id]) || {}; return (u.chats || 0) + (u.knowledge || 0) + (u.map ? 1 : 0) + (u.parked ? 1 : 0) + (u.stores || 0) }
  const isActive = (r) => activeId !== null && activeId !== undefined && String(r.id) === String(activeId)
  const groups = new Map()
  for (const r of Array.isArray(records) ? records : []) {
    if (!r || !r.ankiDeck || typeof r.ankiDeck !== 'string') continue
    const k = lower(r.ankiDeck)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(r)
  }
  // Anki's decks by their folded name; a deck some record already points at is held (never a second record's).
  const anki = new Map((Array.isArray(ankiDecks) ? ankiDecks : []).filter((d) => typeof d === 'string').map((d) => [lower(d), d]))
  const held = new Set(groups.keys())
  const remove = []; const links = []; const unlink = []; const merges = []; const report = []
  for (const group of groups.values()) {
    if (group.length < 2) continue
    const keeper = group.slice().sort((a, b) => (isActive(b) - isActive(a)) || score(b) - score(a) || num(a.id) - num(b.id))[0]
    report.push(`"${keeper.name}" keeps the deck "${keeper.ankiDeck}".`)
    for (const r of group.filter((x) => x !== keeper).sort((a, b) => num(a.id) - num(b.id))) {
      const own = lower(deckBase(r))
      if (own && anki.has(own) && !held.has(own)) {
        held.add(own)
        links.push({ recordId: r.id, deck: anki.get(own), from: String(r.ankiDeck) })
        report.push(`"${r.name}" now teaches its own deck "${anki.get(own)}".`)
        continue
      }
      if (score(r) === 0 && !unsure && known(r) && !isActive(r)) {
        remove.push(r.id)
        merges.push({ from: r.id, to: keeper.id })
        report.push(`"${r.name}" was removed (it shared "${keeper.ankiDeck}" and held no chats, notes or map).`)
        continue
      }
      const name = deckBase(r)
      if (own && !held.has(own)) {
        held.add(own)
        links.push({ recordId: r.id, deck: name, from: String(r.ankiDeck), made: true })
        report.push(`"${r.name}" now teaches its own deck "${name}".`)
        continue
      }
      unlink.push(r.id)
      report.push(`"${r.name}" keeps its chats and notes with no deck chosen (it shared "${keeper.ankiDeck}").`)
    }
  }
  remove.sort((a, b) => num(a) - num(b))
  unlink.sort((a, b) => num(a) - num(b))
  return { done: false, remove, links, unlink, merges, report }
}
