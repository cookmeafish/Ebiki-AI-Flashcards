// The pure half of the smoke run (scripts/smoke.mjs): arguments, which browser events are failures, and the verdict.
// Tested in smokePlan.test.js; no browser, server or file system here.

export const OWNER_PORT = 3000 // the owner's own app: the smoke run never uses it

// `--port N` (a free port is picked when absent), `--tree DIR` (smoke another copy of the app; default: this one),
// `--shots DIR` (keep screenshots), `--keep` (leave the scratch folder for a look).
export function parseSmokeArgs(argv) {
  const out = { port: null, tree: null, shots: null, keep: false, errors: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const val = () => { const v = argv[i + 1]; i++; return v }
    if (a === '--port') {
      const v = val()
      const n = Number(v)
      if (!Number.isInteger(n) || n < 1 || n > 65535) out.errors.push(`--port needs a port number, got "${v ?? ''}"`)
      else if (n === OWNER_PORT) out.errors.push(`--port ${OWNER_PORT} is the owner's own app: pick another port`)
      else out.port = n
    } else if (a === '--tree') out.tree = val() ?? null
    else if (a === '--shots') out.shots = val() ?? null
    else if (a === '--keep') out.keep = true
    else out.errors.push(`unknown argument "${a}"`)
  }
  if (argv.includes('--tree') && !out.tree) out.errors.push('--tree needs a folder')
  return out
}

// Is this browser event a failure of the screen it happened on? Every console error, page error and failed request
// counts: nothing is whitelisted except the browser's own favicon probe. A failed module import is named as such.
export function classifyEvent(ev) {
  if (!ev) return null
  if (ev.kind === 'console') {
    if (ev.type !== 'error') return null
    if (/Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(ev.text)) return `module import failed: ${ev.text}`
    return `console error: ${ev.text}`
  }
  if (ev.kind === 'pageerror') {
    if (/dynamically imported module|does not provide an export named|is not exported by/i.test(ev.text)) return `module import failed: ${ev.text}`
    return `page error: ${ev.text}`
  }
  if (ev.kind === 'response') {
    if (ev.status < 400 || /\/favicon\.ico(\?|$)/.test(ev.url)) return null
    return `${isModuleUrl(ev.url) ? 'module import failed' : 'request failed'}: ${ev.status} ${ev.url}`
  }
  if (ev.kind === 'requestfailed') {
    if (/\/favicon\.ico(\?|$)/.test(ev.url)) return null
    // a navigation away cancels requests still in flight: not a failure of the app
    if (/ERR_ABORTED/.test(ev.text || '')) return null
    return `${isModuleUrl(ev.url) ? 'module import failed' : 'request failed'}: ${ev.url} (${ev.text})`
  }
  if (ev.kind === 'crash') return `crash screen shown: ${ev.text}`
  if (ev.kind === 'blank') return `nothing rendered: ${ev.text}`
  return null
}

const isModuleUrl = (url) => /\.(m?jsx?|tsx?|css)(\?|$)/.test(url) || /\/_app\//.test(url)

// One screen's result from its failures.
export function screenResult(name, failures) {
  const list = [...new Set((failures || []).filter(Boolean))]
  return { name, ok: list.length === 0, failures: list }
}

// The whole run: PASS only when there was at least one screen and every screen passed.
export function smokeVerdict(results) {
  const failed = results.filter((r) => !r.ok).map((r) => r.name)
  return { ok: results.length > 0 && failed.length === 0, failed }
}

export function formatResults(results) {
  const lines = []
  for (const r of results) {
    lines.push(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`)
    for (const f of r.failures.slice(0, 8)) lines.push(`        ${f.length > 400 ? f.slice(0, 400) + '...' : f}`)
    if (r.failures.length > 8) lines.push(`        ... and ${r.failures.length - 8} more`)
  }
  const v = smokeVerdict(results)
  lines.push(v.ok ? 'SMOKE PASS' : `SMOKE FAIL (${v.failed.join(', ') || 'no screen ran'})`)
  return lines.join('\n')
}

// A tiny stand-in for AnkiConnect (the smoke run has no Anki): one empty deck, a Basic note type, no cards. Every
// /api/anki request is answered from here, so a closed Anki never shows up as a console error.
export const FAKE_DECK = 'Smoke Deck'
export function fakeAnki(action, params = {}) {
  switch (action) {
    case 'version': return 6
    case 'requestPermission': return { permission: 'granted', requireApikey: false, version: 6 }
    case 'deckNames': return [FAKE_DECK]
    case 'deckNamesAndIds': return { [FAKE_DECK]: 1 }
    case 'modelNames': return ['Basic']
    case 'modelNamesAndIds': return { Basic: 1 }
    case 'modelFieldNames': return ['Front', 'Back']
    case 'findCards': case 'findNotes': case 'cardsInfo': case 'notesInfo': case 'getNumCardsReviewedByDay':
    case 'cardsModTime': case 'notesModTime': case 'getTags': return []
    case 'getDeckStats': return {}
    case 'getCollectionStatsHTML': return ''
    case 'cardReviews': case 'getReviewsOfCards': return {}
    case 'getNumCardsReviewedToday': return 0
    case 'retrieveMediaFile': return false
    case 'multi': return (params.actions || []).map((a) => ({ result: fakeAnki(a.action, a.params), error: null }))
    default: return null
  }
}
