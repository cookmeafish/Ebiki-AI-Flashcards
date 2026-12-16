// A small FAKE AnkiConnect (legacy API, version 6) for checks: invented decks and notes held in memory, answered on
// http://127.0.0.1:<port>/ the way AnkiConnect answers. Point the dev server at it with EBIKI_ANKI_PORT=<port>.
//   node dev/fake-anki/server.mjs --port 8799        (or import { startFakeAnki } and call it)
// Answer shapes follow AnkiConnect's API_LEGACY.md. Answering a card moves its interval, due, reps and `mod`, so a
// mirror of this collection has real changes to catch. Searches understand the terms the app and the mirror send:
// deck:"X" (subdecks too), deck:*, cid:, nid:, is:due, is:new, is:review, is:suspended, is:buried, edited:N, rated:N,
// quoted text (nc: = accents ignored), OR, a leading "-" and parentheses. Nothing here is real data.
import http from 'node:http'
import { pathToFileURL } from 'node:url'

const DAY_MS = 86400000

// Invented content: a language deck with a subdeck, and a second deck. [front, back, state]
const SEED = {
  'Shadow Spanish': [
    ['farol', 'Traducción: lantern', 'due'], ['brújula', 'Traducción: compass', 'due'], ['velero', 'Traducción: sailboat', 'new'],
    ['ancla', 'Traducción: anchor', 'new'], ['muelle', 'Traducción: pier', 'new'], ['marea', 'Traducción: tide', 'review'],
    ['puerto', 'Traducción: harbor', 'today'],
  ],
  'Shadow Spanish::Harbor': [['gaviota', 'Traducción: seagull', 'new'], ['red', 'Traducción: net', 'review']],
  'Star Charts': [['Polaris', 'The north star', 'new'], ['Orion', 'A winter constellation', 'due']],
}

export function createFakeAnki({ now = () => Date.now(), profile = 'Invented Profile' } = {}) {
  const crt = Math.floor((now() - 40 * DAY_MS) / DAY_MS) * DAY_MS // the collection's creation day
  const today = () => Math.floor((now() - crt) / DAY_MS)
  const secs = () => Math.floor(now() / 1000)
  const decks = new Map() // name -> id
  const notes = new Map() // noteId -> { noteId, modelName, tags, fields: {Front, Back}, mod }
  const cards = new Map() // cardId -> { cardId, note, deckName, ord, type, queue, due, interval, factor, reps, lapses, left, mod }
  const revlog = [] // [id, cid, usn, ease, ivl, lastIvl, factor, time, type]
  const media = new Map()
  let lastId = Math.floor(now() - 30 * DAY_MS) // ids are ms timestamps; seeded rows look 30 days old
  const nextId = () => { lastId = Math.max(lastId + 1, Math.floor(now())); return lastId }
  const deckId = (name) => { if (!decks.has(name)) decks.set(name, 1000 + decks.size); return decks.get(name) }
  deckId('Default')
  const oldMod = Math.floor((now() - 20 * DAY_MS) / 1000)
  for (const [deck, rows] of Object.entries(SEED)) {
    deckId(deck)
    for (const [front, back, state] of rows) {
      const noteId = ++lastId
      const cardId = ++lastId
      notes.set(noteId, { noteId, modelName: 'Basic', tags: ['invented'], fields: { Front: front, Back: back }, mod: oldMod })
      const c = { cardId, note: noteId, deckName: deck, ord: 0, type: 0, queue: 0, due: noteId % 1000, interval: 0, factor: 0, reps: 0, lapses: 0, left: 0, mod: oldMod }
      if (state !== 'new') Object.assign(c, { type: 2, queue: 2, interval: 8, factor: 2500, reps: 4, due: state === 'due' ? today() - 1 : state === 'today' ? today() : today() + 6 })
      cards.set(cardId, c)
    }
  }

  const fieldsOf = (n) => ({ Front: { value: n.fields.Front, order: 0 }, Back: { value: n.fields.Back, order: 1 } })
  const isDue = (c) => (c.queue === 2 && c.due <= today()) || c.queue === 1 || c.queue === 3
  const cardInfo = (c) => {
    const n = notes.get(c.note)
    return {
      answer: `${n.fields.Front}<hr id=answer>${n.fields.Back}`, question: n.fields.Front, deckName: c.deckName, modelName: n.modelName,
      fieldOrder: 0, fields: fieldsOf(n), css: '.card {}', cardId: c.cardId, interval: c.interval, note: c.note, ord: c.ord,
      type: c.type, queue: c.queue, due: c.due, reps: c.reps, lapses: c.lapses, left: c.left, mod: c.mod, factor: c.factor,
      nextReviews: ['<1m', '<10m', '1d', '4d'], flags: 0,
    }
  }
  const noteInfo = (n) => ({ noteId: n.noteId, profile, modelName: n.modelName, tags: [...n.tags], fields: fieldsOf(n), mod: n.mod, cards: [...cards.values()].filter((c) => c.note === n.noteId).map((c) => c.cardId) })

  // ── search ────────────────────────────────────────────────────────────────────────────────────────────────────────
  function tokens(q) {
    const out = []
    let i = 0
    const s = String(q || '')
    while (i < s.length) {
      const ch = s[i]
      if (/\s/.test(ch)) { i++; continue }
      if (ch === '(' || ch === ')') { out.push(ch); i++; continue }
      let tok = ''
      let quoted = false
      while (i < s.length && !/\s/.test(s[i]) && s[i] !== '(' && s[i] !== ')') {
        if (s[i] === '"') { // a quoted part runs to the next unescaped quote
          quoted = true
          i++
          while (i < s.length && s[i] !== '"') { if (s[i] === '\\' && i + 1 < s.length) { tok += s[i] + s[i + 1]; i += 2 } else tok += s[i++] }
          i++
        } else tok += s[i++]
      }
      out.push({ t: tok, quoted })
    }
    return out
  }
  const unescape = (s) => s.replace(/\\(.)/g, '$1')
  const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  function termTest(raw) {
    let neg = false
    let t = raw.t
    if (t.startsWith('-')) { neg = true; t = t.slice(1) }
    let f
    const m = /^([a-z]+):(.*)$/i.exec(t)
    const key = m && !(raw.quoted && t.startsWith('nc:')) ? m[1].toLowerCase() : null
    const val = key ? m[2] : t
    if (key === 'deck') {
      const name = unescape(val)
      f = name === '*' ? () => true : (c) => c.deckName.toLowerCase() === name.toLowerCase() || c.deckName.toLowerCase().startsWith(`${name.toLowerCase()}::`)
    } else if (key === 'cid') { const ids = val.split(',').map(Number); f = (c) => ids.includes(c.cardId) }
    else if (key === 'nid') { const ids = val.split(',').map(Number); f = (c) => ids.includes(c.note) }
    else if (key === 'is') {
      f = { due: isDue, new: (c) => c.queue === 0, review: (c) => c.type === 2, learn: (c) => c.queue === 1 || c.queue === 3, suspended: (c) => c.queue === -1, buried: (c) => c.queue === -2 || c.queue === -3 }[val.toLowerCase()]
      if (!f) throw new Error(`fake Anki: unknown search term is:${val}`)
    } else if (key === 'edited') { // Anki: the NOTE text was added or edited in the last n days (note mod)
      const since = Math.floor((crt + (today() - Number(val) + 1) * DAY_MS) / 1000)
      f = (c) => notes.get(c.note).mod >= since
    } else if (key === 'rated') { // answered in the last n days (any review-log row)
      const since = crt + (today() - Number(val) + 1) * DAY_MS
      f = (c) => revlog.some((r) => r[1] === c.cardId && r[0] >= since)
    } else if (key === 'prop') { // prop:due=N / due<=N / due<N / due>=N / due>N: review cards' due day relative to today
      const pm = /^due(<=|>=|=|<|>)(-?\d+)$/.exec(val)
      if (!pm) throw new Error(`fake Anki: unknown search term prop:${val}`)
      const n = Number(pm[2])
      const cmp = { '=': (d) => d === n, '<=': (d) => d <= n, '>=': (d) => d >= n, '<': (d) => d < n, '>': (d) => d > n }[pm[1]]
      f = (c) => (c.queue === 2 || c.queue === 3) && cmp(c.due - today())
    } else if (key === 'tag') { const tag = unescape(val).toLowerCase(); f = (c) => notes.get(c.note).tags.some((x) => x.toLowerCase() === tag) }
    else {
      let text = unescape(val)
      let nc = false
      if (text.startsWith('nc:')) { nc = true; text = text.slice(3) }
      const want = nc ? fold(text) : text.toLowerCase()
      f = (c) => { const n = notes.get(c.note); const hay = `${n.fields.Front} ${n.fields.Back}`; return (nc ? fold(hay) : hay.toLowerCase()).includes(want) }
    }
    return neg ? (c) => !f(c) : f
  }
  // expr := and ('OR' and)* ; and := atom+ ; atom := '(' expr ')' | term
  function parse(toks) {
    let i = 0
    const atom = () => {
      const tk = toks[i]
      if (tk === '(') { i++; const e = expr(); if (toks[i] === ')') i++; return e }
      i++
      return termTest(tk)
    }
    const and = () => {
      const fs = []
      while (i < toks.length && toks[i] !== ')' && !(typeof toks[i] === 'object' && !toks[i].quoted && toks[i].t === 'OR')) fs.push(atom())
      return (c) => fs.every((f) => f(c))
    }
    const expr = () => {
      const ors = [and()]
      while (i < toks.length && typeof toks[i] === 'object' && toks[i].t === 'OR') { i++; ors.push(and()) }
      return (c) => ors.some((f) => f(c))
    }
    return expr()
  }
  const search = (q) => { const f = parse(tokens(q)); return [...cards.values()].filter((c) => f(c)) }

  // ── scheduling ───────────────────────────────────────────────────────────────────────────────────────────────────
  function answer(c, ease) {
    const last = c.interval
    const wasNew = c.type === 0
    if (ease === 1) { if (c.type === 2) c.lapses++; c.interval = 1 } else c.interval = Math.max(1, Math.round((c.interval || 1) * (ease === 2 ? 1.2 : ease === 3 ? 2.5 : 3.5)))
    if (!c.factor) c.factor = 2500
    c.type = 2; c.queue = 2; c.due = today() + c.interval; c.reps++; c.left = 0; c.mod = secs()
    revlog.push([nextId(), c.cardId, -1, ease, c.interval, last, c.factor, 6000, wasNew ? 0 : 1])
    return true
  }
  const reviewer = { active: false, deck: null }
  const reviewQueue = () => {
    if (!reviewer.active) return []
    const inDeck = search(`deck:"${reviewer.deck.replace(/"/g, '\\"')}"`)
    return [...inDeck.filter((c) => c.queue === 2 && isDue(c)), ...inDeck.filter((c) => c.queue === 0)]
  }

  function act(action, p = {}) {
    switch (action) {
      case 'version': return 6
      case 'multi': return (p.actions || []).map((a) => { try { return { result: act(a.action, a.params || {}), error: null } } catch (e) { return { result: null, error: e.message } } })
      case 'getActiveProfile': return profile
      case 'deckNames': return [...decks.keys()]
      case 'deckNamesAndIds': return Object.fromEntries(decks)
      case 'createDeck': return deckId(p.deck)
      case 'modelNames': return ['Basic']
      case 'modelNamesAndIds': return { Basic: 1500000000000 }
      case 'modelFieldNames': return p.modelName === 'Basic' ? ['Front', 'Back'] : []
      case 'findCards': return search(p.query).map((c) => c.cardId)
      case 'findNotes': return [...new Set(search(p.query).map((c) => c.note))]
      case 'cardsInfo': return (p.cards || []).map((id) => { const c = cards.get(Number(id)); return c ? cardInfo(c) : {} })
      case 'notesInfo': return (p.notes || []).map((id) => { const n = notes.get(Number(id)); return n ? noteInfo(n) : {} })
      case 'cardsModTime': return (p.cards || []).map((id) => cards.get(Number(id))).filter(Boolean).map((c) => ({ cardId: c.cardId, mod: c.mod }))
      case 'notesModTime': return (p.notes || []).map((id) => notes.get(Number(id))).filter(Boolean).map((n) => ({ noteId: n.noteId, mod: n.mod }))
      case 'canAddNotes': return (p.notes || []).map((n) => !!n?.fields?.Front && ![...notes.values()].some((x) => x.fields.Front === n.fields.Front && [...cards.values()].some((c) => c.note === x.noteId && c.deckName === n.deckName)))
      case 'addNote': {
        const n = p.note || {}
        if (!n.fields?.Front) throw new Error('cannot create note because it is empty')
        deckId(n.deckName)
        const noteId = nextId()
        const cardId = nextId()
        notes.set(noteId, { noteId, modelName: n.modelName || 'Basic', tags: [...(n.tags || [])], fields: { Front: n.fields.Front, Back: n.fields.Back || '' }, mod: secs() })
        cards.set(cardId, { cardId, note: noteId, deckName: n.deckName, ord: 0, type: 0, queue: 0, due: noteId % 100000, interval: 0, factor: 0, reps: 0, lapses: 0, left: 0, mod: secs() })
        return noteId
      }
      case 'updateNoteFields': {
        const n = notes.get(Number(p.note?.id))
        if (!n) throw new Error('note was not found')
        for (const [k, v] of Object.entries(p.note.fields || {})) if (k in n.fields) n.fields[k] = String(v)
        n.mod = secs()
        return null
      }
      case 'addTags': case 'removeTags': {
        const words = String(p.tags || '').split(/\s+/).filter(Boolean)
        for (const id of p.notes || []) {
          const n = notes.get(Number(id)); if (!n) continue
          n.tags = action === 'addTags' ? [...new Set([...n.tags, ...words])] : n.tags.filter((t) => !words.some((w) => w.toLowerCase() === t.toLowerCase()))
          n.mod = secs()
        }
        return null
      }
      case 'changeDeck': for (const id of p.cards || []) { const c = cards.get(Number(id)); if (c) { deckId(p.deck); c.deckName = p.deck; c.mod = secs() } } return null
      case 'deleteNotes': for (const id of p.notes || []) { notes.delete(Number(id)); for (const c of [...cards.values()]) if (c.note === Number(id)) cards.delete(c.cardId) } return null
      case 'forgetCards': for (const id of p.cards || []) { const c = cards.get(Number(id)); if (c) Object.assign(c, { type: 0, queue: 0, interval: 0, reps: 0, lapses: 0, mod: secs() }) } return null
      case 'unsuspend': for (const id of p.cards || []) { const c = cards.get(Number(id)); if (c && c.queue === -1) { c.queue = c.type; c.mod = secs() } } return true
      case 'areSuspended': return (p.cards || []).map((id) => { const c = cards.get(Number(id)); return c ? c.queue === -1 : null })
      case 'areDue': return (p.cards || []).map((id) => { const c = cards.get(Number(id)); return !!c && isDue(c) })
      case 'getDeckStats': {
        const out = {}
        for (const d of p.decks || []) {
          const id = deckId(d)
          const all = search(`deck:"${d.replace(/"/g, '\\"')}"`)
          out[String(id)] = { deck_id: id, name: d.split('::').pop(), new_count: Math.min(20, all.filter((c) => c.queue === 0).length), learn_count: 0, review_count: all.filter((c) => c.queue === 2 && isDue(c)).length, total_in_deck: all.filter((c) => c.deckName === d).length }
        }
        return out
      }
      case 'getNumCardsReviewedToday': return revlog.filter((r) => r[0] >= crt + today() * DAY_MS && r[3] >= 1).length
      case 'getNumCardsReviewedByDay': {
        const by = new Map()
        for (const r of revlog) { const d = new Date(r[0]).toISOString().slice(0, 10); by.set(d, (by.get(d) || 0) + 1) }
        return [...by].sort((a, b) => (a[0] < b[0] ? 1 : -1))
      }
      case 'cardReviews': { const inDeck = new Set(search(`deck:"${String(p.deck).replace(/"/g, '\\"')}"`).map((c) => c.cardId)); return revlog.filter((r) => inDeck.has(r[1]) && r[0] > Number(p.startID || 0)) }
      case 'getReviewsOfCards': return Object.fromEntries((p.cards || []).map((id) => [String(id), revlog.filter((r) => r[1] === Number(id)).map((r) => ({ id: r[0], usn: r[2], ease: r[3], ivl: r[4], lastIvl: r[5], factor: r[6], time: r[7], type: r[8] }))]))
      case 'insertReviews': for (const r of p.reviews || []) revlog.push([...r]); return null // history only: no card change
      case 'setDueDate': {
        const spec = String(p.days || '0')
        const n = Number(spec.replace(/!$/, '').split('-')[0]) || 0
        for (const id of p.cards || []) {
          const c = cards.get(Number(id)); if (!c) continue
          if (c.type === 0) { c.type = 2; c.factor = c.factor || 2500 }
          c.queue = 2; c.due = today() + n
          if (spec.endsWith('!')) c.interval = Math.max(1, n)
          c.mod = secs()
        }
        return true
      }
      case 'answerCards': return (p.answers || []).map((a) => { const c = cards.get(Number(a.cardId)); return c ? answer(c, Number(a.ease)) : false })
      case 'sync': return null
      case 'guiDeckReview': reviewer.active = true; reviewer.deck = p.name; return true
      case 'guiDeckBrowser': reviewer.active = false; return true
      case 'guiCurrentCard': {
        const c = reviewQueue()[0]
        if (!c) return null
        const info = cardInfo(c)
        return { answer: info.answer, question: info.question, deckName: c.deckName, modelName: info.modelName, fieldOrder: 0, fields: info.fields, template: 'Card 1', cardId: c.cardId, buttons: c.type === 0 ? [1, 2, 3] : [1, 2, 3, 4], nextReviews: info.nextReviews }
      }
      case 'guiShowAnswer': case 'guiShowQuestion': return reviewer.active
      case 'guiAnswerCard': { const c = reviewQueue()[0]; if (!c) return false; return answer(c, Number(p.ease)) }
      case 'storeMediaFile': media.set(p.filename, p.data || ''); return p.filename
      case 'retrieveMediaFile': return media.has(p.filename) ? media.get(p.filename) : false
      default: throw new Error(`unsupported action (fake Anki): ${action}`)
    }
  }
  return { act, cards, notes, revlog, today }
}

// `anki`: an existing collection to serve again (Anki closed and reopened keeps its cards and review log).
export function startFakeAnki({ port, host = '127.0.0.1', log = null, anki = createFakeAnki() } = {}) {
  const server = http.createServer((req, res) => {
    let body = ''
    req.setEncoding('utf8')
    req.on('data', (c) => { body += c })
    req.on('end', () => {
      let reply
      try {
        const { action, params } = JSON.parse(body || '{}')
        if (log) log(action)
        reply = { result: anki.act(action, params || {}), error: null }
      } catch (e) { reply = { result: null, error: String(e?.message || e) } }
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(reply))
    })
  })
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, host, () => resolve({ server, anki, port: server.address().port, close: () => new Promise((r) => { server.close(() => r()); server.closeAllConnections?.() }) }))
  })
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const i = process.argv.indexOf('--port')
  const port = i > 0 ? Number(process.argv[i + 1]) : 8799
  const s = await startFakeAnki({ port })
  console.log(`fake AnkiConnect on http://127.0.0.1:${s.port}/ (${s.anki.cards.size} invented cards)`)
}
