// Each Anki deck owns one teaching record (what used to be a separate "mode"). Pure rules, no app imports, so the
// header picker, the lazy record on first pick, the server and the migration all read them the same way.
// A record is the existing mode config: { id, name (internal key, never shown), ankiDeck (the deck), ... }.
import { descriptionChangePatch } from './teachStyle.js' // pure too (it imports only dashes.js)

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

// Switching a deck between a language and a subject by hand (no key): the patch for its record. The card layout
// and question prompt follow the type only while they are still the OTHER type's defaults (a hand edit stays).
// `language` / `general` = each type's defaults ({ fields, frontTemplate, backTemplate, tagRules, studyRules }).
export function deckTypePatch(record, type, { language, general } = {}) {
  if (!record || !language || !general || (record.type || 'general') === type) return null
  const [from, to] = type === 'language' ? [general, language] : [language, general]
  // Each part on its own: front + back are one layout (they share placeholders); the field choices follow the layout
  // only while they too are the defaults (they name its placeholders); tag rules and the prompt each on their own.
  const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '')
  // Layout and field choices move as ONE pair: either edited keeps both (edited fields beside a new layout mismatched).
  const sameLayout = same(record.frontTemplate, from.frontTemplate) && same(record.backTemplate, from.backTemplate)
    && (record.fields == null || same(record.fields, from.fields))
  const sameFields = sameLayout
  const sameTags = record.tagRules == null || same(record.tagRules, from.tagRules)
  const rules = record.studyRules || from.studyRules || {}
  const samePrompt = same(rules.questionPrompt, from.studyRules?.questionPrompt)
  return {
    type,
    ...(sameLayout ? { frontTemplate: to.frontTemplate, backTemplate: to.backTemplate } : {}),
    ...(sameFields ? { fields: to.fields } : {}),
    ...(sameTags ? { tagRules: to.tagRules } : {}),
    studyRules: { ...rules, ...(samePrompt ? { questionPrompt: to.studyRules?.questionPrompt } : {}) },
  }
}

// The record a deck MADE in the app gets (the header's "New deck" and the Deck browser's "+ Add Deck" both end here,
// so both give the same settings): the seed, with a typed purpose as its description (it names THIS deck, so it wins
// over a description copied from the parent).
export function newDeckRecord(records, deck, { id, defaults, description } = {}) {
  const rec = seedRecord(records, deck, { id, defaults })
  const about = String(description || '').trim()
  // A typed purpose names THIS deck: a style Ebi picked for the parent's description is dropped so this one gets its
  // own pick (the learner's or a course's own pick stays, like a description edit).
  return about ? { ...rec, description: about, ...(descriptionChangePatch(rec) || {}) } : rec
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

// FIRST RUN WITH NO DECK AT ALL (the owner, 2026-12-13: "it should default to having a deck with 0 cards"): when no
// record names a deck, the active record gets a default deck (`name`, in the app language). App.jsx saves it in the
// record; "every chosen deck exists" then makes it in Anki, empty. null = nothing to do: any record already has a deck
// (a name another computer saved is never re-derived), no records (the placeholder before a real read), no active
// record, no name.
export function defaultDeckPlan(records, activeId, name) {
  if (!Array.isArray(records) || !records.length) return null
  if (records.some((r) => r && String(r.ankiDeck || '').trim())) return null
  const active = records.find((r) => r && String(r.id) === String(activeId))
  const deck = String(name || '').trim()
  if (!active || !deck) return null
  return { recordId: active.id, deck }
}
