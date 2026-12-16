// The contract's structured card query as Anki search syntax. Pure: shared by the page backend (index.js) and the
// server's outbox drain (record.js through the drain), so both always search the same way.

export const deckTerm = (deck) => `deck:"${String(deck || '').replace(/[\\"*_]/g, (c) => '\\' + c)}"`

const STATE_TERM = { due: 'is:due', new: 'is:new', dueOrNew: '(is:due OR is:new)' }
// The contract's structured Query as Anki search syntax. Term order is fixed (deck, note, card, text,
// state, exclusions) so the same query always compiles to the same string.
export function compileQuery(q) {
  if (!q || typeof q !== 'object') throw new Error('card query must be an object')
  const terms = []
  if (q.deck) terms.push(deckTerm(q.deck))
  if (q.noteId != null) terms.push(`nid:${Number(q.noteId)}`)
  if (q.cardId != null) terms.push(`cid:${Number(q.cardId)}`)
  if (q.text != null) {
    // Search operators ESCAPED, never deleted (deleting turned "dog_house" into a search for "doghouse" and
    // missed the card that exists): inside quotes `_`/`*` are wildcards, `:` starts a field search, `\` and
    // `"` end or escape the term. Parens and a leading `-` are literal inside quotes (negation and grouping
    // are parsed outside them).
    const raw = String(q.text).trim()
    if (!raw) throw new Error('card query text is empty')
    const safe = raw.replace(/[\\"*_:]/g, (c) => '\\' + c)
    // nc: = Anki's accent-insensitive search.
    terms.push(q.ignoreAccents ? `"nc:${safe}"` : `"${safe}"`)
  }
  if (q.state) {
    if (!STATE_TERM[q.state]) throw new Error(`unknown card state "${q.state}"`)
    terms.push(STATE_TERM[q.state])
  }
  if (q.excludeSuspended) terms.push('-is:suspended')
  if (q.excludeBuried) terms.push('-is:buried')
  // Never "everything": an empty query is a caller bug, and a whole-collection hit fed to a writer is a disaster.
  if (!terms.length) throw new Error('empty card query')
  return terms.join(' ')
}
