// ONE-TIME migration plan for "each deck owns one teaching record" (2026-12-13). Pure: the app runs it once per data
// folder (the server's marker modes/.deck-records.json; `meta` here only for tests), after a backup, online only.
// Delete this file one release after.
// Rule for a deck shared by several records: the most used record keeps it (chats + notes + a map + a parked course or
// adventure; a level alone is not use; ties keep the oldest id); another record with use gets its own new deck, named
// clear of every deck Anki has AND every deck a record points at; one with none is removed, and its name-keyed stores
// (memory hooks, grammar notes, Discover history: same deck, same cards) are merged into the keeper's (`merges`).

export const MIGRATION_MARK = 'deckRecords'

const lower = (s) => String(s ?? '').normalize('NFC').trim().toLowerCase()
// A new deck's name from the record's name: trimmed, NFC, no "::" (Anki reads it as a subdeck), never empty.
const deckBase = (r) => String(r.name ?? '').normalize('NFC').replace(/::/g, ' ').replace(/\s+/g, ' ').trim() || `Deck ${r.id}`
const num = (id) => Number(id)

// `unsure` (the server could not read every chat): nothing is removed this run; a record that would have been removed
// gets its own deck instead. Planning again over a partly applied move gives the rest of the same move (convergent).
// The settings a learner chose for a record (what removing it would lose). AI-made extras (chat chips, Discover kinds)
// and identity (id, name, deck) are not compared.
const TEACHING_KEYS = ['type', 'description', 'questionPrompt', 'studyRules', 'fields', 'frontTemplate', 'backTemplate', 'tagRules', 'mnemonicHints', 'noteType', 'cardTemplate']
const stable = (v) => (v === undefined || v === null || v === '' ? '' : JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((key) => [key, x[key]])) : x)))
export const sameTeaching = (a, b) => TEACHING_KEYS.every((k) => stable(a?.[k]) === stable(b?.[k]))

// Review fixes (2026-12-13): a record is REMOVED only when it is provably an unused, identical copy: the server read
// its use (an id missing from `usage` = unknown = kept), it holds nothing (chats, notes, map, parked course, any
// feature file keyed by its id: raids, Mistake Gym, practice log...), it is not the active record (the active one
// always keeps the deck: it is what the learner studies now) and its teaching settings equal the keeper's. Anything
// else gets its own new deck (`from` = the deck its cards stay in).
export function planDeckMigration(records, { meta, usage, ankiDecks, unsure = false, activeId = null } = {}) {
  const empty = { remove: [], newDecks: [], merges: [], report: [] }
  if (meta && meta[MIGRATION_MARK]) return { done: true, ...empty }
  if (ankiDecks === null || ankiDecks === undefined) return { done: false, blocked: 'ankiUnknown', ...empty }
  const known = (r) => !!(usage && Object.prototype.hasOwnProperty.call(usage, String(r.id)))
  const score = (r) => { const u = (usage && usage[r.id]) || {}; return (u.chats || 0) + (u.knowledge || 0) + (u.map ? 1 : 0) + (u.parked ? 1 : 0) + (u.stores || 0) }
  const isActive = (r) => activeId !== null && activeId !== undefined && String(r.id) === String(activeId)
  const groups = new Map()
  for (const r of Array.isArray(records) ? records : []) {
    if (!r || !r.ankiDeck) continue
    const k = lower(r.ankiDeck)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(r)
  }
  const taken = new Set([...(Array.isArray(ankiDecks) ? ankiDecks : []), ...[...groups.keys()]].map(lower))
  const remove = []; const newDecks = []; const merges = []; const report = []
  for (const group of groups.values()) {
    if (group.length < 2) continue
    const keeper = group.slice().sort((a, b) => (isActive(b) - isActive(a)) || score(b) - score(a) || num(a.id) - num(b.id))[0]
    report.push(`"${keeper.name}" keeps the deck "${keeper.ankiDeck}".`)
    for (const r of group.filter((x) => x !== keeper).sort((a, b) => num(a.id) - num(b.id))) {
      if (score(r) === 0 && !unsure && known(r) && !isActive(r) && sameTeaching(r, keeper)) {
        remove.push(r.id)
        merges.push({ from: r.id, to: keeper.id })
        report.push(`"${r.name}" was removed (it shared "${keeper.ankiDeck}" and held no chats, notes or map).`)
        continue
      }
      const base = deckBase(r)
      let deck = base
      for (let n = 2; taken.has(lower(deck)); n++) deck = `${base} ${n}`
      taken.add(lower(deck))
      newDecks.push({ recordId: r.id, deck, from: String(r.ankiDeck) })
      report.push(`"${r.name}" moved to its own new deck "${deck}".`)
    }
  }
  remove.sort((a, b) => num(a) - num(b))
  return { done: false, remove, newDecks, merges, report }
}
