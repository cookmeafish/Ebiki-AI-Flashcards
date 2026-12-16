// Desktop file adapter for the Anki mirror (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task B). The
// mirror lives in this computer's `.ebiki-store/host-<key>/anki-mirror/` (machine-local, gitignored, never on the share): one
// folder per collection key, `current.json` naming the one in use. A phone build adds its own adapter with the same
// functions. `fs`, `readUtf8` and `writeFileAtomic` are passed in.
// The three files of a mirror carry one GENERATION token: a crash between their writes leaves files of two
// generations, which load as damaged (never as a valid mix of old and new rows).
import path from 'path'
import crypto from 'crypto'
import { MIRROR_FORMAT } from '../mirrorPlan.js'

export const MIRROR_DIR = 'anki-mirror'
export const PARKED_KEEP = 2 // damaged mirrors set aside, newest kept
export const KEYS_KEEP = 3 // mirror folders kept (the current one plus the most recently read others)
const FILES = { meta: 'meta.json', cards: 'cards.json', notes: 'notes.json' }

// A collection key ("Profile|<oldest note id>") as a folder name every OS accepts: unsafe characters become "_", and
// a short hash keeps two keys that clean to the same text apart.
export function keyDirName(key) {
  const clean = String(key).replace(/[^A-Za-z0-9._-]/g, '_').replace(/^\.+/, '_').slice(0, 60)
  return `${clean}-${crypto.createHash('sha1').update(String(key)).digest('hex').slice(0, 8)}`
}
export const mirrorRoot = (storeDir) => path.join(storeDir, MIRROR_DIR)
export const mirrorDir = (storeDir, key) => path.join(mirrorRoot(storeDir), keyDirName(key))
const currentFile = (storeDir) => path.join(mirrorRoot(storeDir), 'current.json')
const parkedDir = (storeDir) => path.join(mirrorRoot(storeDir), '.parked')
// Error text never quotes file contents (a JSON parse error does: it would carry card text into the server log).
const readJson = (file, readUtf8, what) => {
  let text
  try { text = readUtf8(file) } catch (e) { throw new Error(`${what} could not be read (${e?.code || 'error'})`) }
  try { return JSON.parse(text) } catch { throw new Error(`${what} is not valid JSON`) }
}

// Which collection the mirror last held: { ok: true, key } (key null = none yet) or { ok: false, error }.
export function readCurrentKey({ storeDir, fs, readUtf8 }) {
  const file = currentFile(storeDir)
  try {
    if (!fs.existsSync(file)) return { ok: true, key: null }
    const v = readJson(file, readUtf8, 'current.json')
    return typeof v?.key === 'string' && v.key ? { ok: true, key: v.key } : { ok: false, error: 'current.json has no key' }
  } catch (e) {
    return { ok: false, error: e.message }
  }
}

// The meta of the mirror for `key` only (small): { ok, meta|null } or { ok: false, error }.
export function loadMeta({ storeDir, key, fs, readUtf8 }) {
  const dir = mirrorDir(storeDir, key)
  if (!fs.existsSync(dir)) return { ok: true, meta: null }
  try { return { ok: true, meta: readJson(path.join(dir, FILES.meta), readUtf8, FILES.meta) } } catch (e) { return { ok: false, error: e.message } }
}

// The mirror for `key`: { ok: true, mirror } (mirror null = none on disk) or { ok: false, error } when any of its
// files is missing, unreadable, of another format or of another generation. A failed load is never "no mirror".
export function loadMirror({ storeDir, key, fs, readUtf8 }) {
  const dir = mirrorDir(storeDir, key)
  if (!fs.existsSync(dir)) return { ok: true, mirror: null }
  try {
    const meta = readJson(path.join(dir, FILES.meta), readUtf8, FILES.meta)
    const cards = readJson(path.join(dir, FILES.cards), readUtf8, FILES.cards)
    const notes = readJson(path.join(dir, FILES.notes), readUtf8, FILES.notes)
    if (meta?.format !== MIRROR_FORMAT || meta.key !== key) return { ok: false, error: `meta.json is not format ${MIRROR_FORMAT} for this key` }
    const okFile = (f) => f && typeof f === 'object' && f.gen === meta.gen && f.rows && typeof f.rows === 'object'
    if (!meta.gen || !okFile(cards) || !okFile(notes)) return { ok: false, error: 'mirror files are of different generations (an interrupted save)' }
    return { ok: true, mirror: { ...meta, cards: cards.rows, notes: notes.rows } }
  } catch (e) {
    return { ok: false, error: `mirror unreadable: ${e.message}` }
  }
}

// Writes the whole mirror under a NEW generation: cards and notes first, meta last, then the current-key pointer.
export function saveMirror({ storeDir, mirror, fs, writeFileAtomic, gen = crypto.randomBytes(6).toString('hex') }) {
  const dir = mirrorDir(storeDir, mirror.key)
  fs.mkdirSync(dir, { recursive: true })
  const { cards, notes, ...meta } = mirror
  writeFileAtomic(path.join(dir, FILES.cards), JSON.stringify({ gen, rows: cards }))
  writeFileAtomic(path.join(dir, FILES.notes), JSON.stringify({ gen, rows: notes }))
  writeFileAtomic(path.join(dir, FILES.meta), JSON.stringify({ ...meta, format: MIRROR_FORMAT, gen, counts: { cards: Object.keys(cards).length, notes: Object.keys(notes).length } }))
  writeFileAtomic(currentFile(storeDir), JSON.stringify({ key: mirror.key }))
  return gen
}

// A refresh that changed no row rewrites only meta.json (same generation, new readAt): never the big files.
export function saveMeta({ storeDir, mirror, fs, writeFileAtomic }) {
  const dir = mirrorDir(storeDir, mirror.key)
  const { cards, notes, ...meta } = mirror
  if (!meta.gen || !fs.existsSync(dir)) return saveMirror({ storeDir, mirror, fs, writeFileAtomic })
  writeFileAtomic(path.join(dir, FILES.meta), JSON.stringify({ ...meta, format: MIRROR_FORMAT, counts: { cards: Object.keys(cards).length, notes: Object.keys(notes).length } }))
  writeFileAtomic(currentFile(storeDir), JSON.stringify({ key: mirror.key }))
  return meta.gen
}

// Moves a DAMAGED mirror aside (only after a whole new read succeeded); the newest PARKED_KEEP stay.
export function parkMirror({ storeDir, key, why = 'parked', fs, now = () => Date.now() }) {
  const dir = mirrorDir(storeDir, key)
  if (!fs.existsSync(dir)) return null
  fs.mkdirSync(parkedDir(storeDir), { recursive: true })
  const to = path.join(parkedDir(storeDir), `${keyDirName(key)}-${why}-${now()}`)
  fs.renameSync(dir, to)
  return to
}

// Keeps the mirror store small: the newest PARKED_KEEP parked copies, and the current mirror plus the KEYS_KEEP - 1
// most recently read others (a mirror is a copy of Anki: a removed one is rebuilt by the next read of that profile).
// Best effort, never throws. Returns the removed folder names.
export function pruneMirrors({ storeDir, keepKey, fs }) {
  const removed = []
  const byAge = (dir, names) => names.map((n) => { let t = 0; try { t = fs.statSync(path.join(dir, n)).mtimeMs } catch { /* gone */ } return { n, t } }).sort((a, b) => b.t - a.t)
  try {
    const pd = parkedDir(storeDir)
    if (fs.existsSync(pd)) for (const { n } of byAge(pd, fs.readdirSync(pd)).slice(PARKED_KEEP)) { fs.rmSync(path.join(pd, n), { recursive: true, force: true }); removed.push(`.parked/${n}`) }
    const root = mirrorRoot(storeDir)
    const keepDir = keepKey ? keyDirName(keepKey) : null
    const others = fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== keepDir).map((e) => e.name)
    for (const { n } of byAge(root, others).slice(Math.max(0, KEYS_KEEP - 1))) { fs.rmSync(path.join(root, n), { recursive: true, force: true }); removed.push(n) }
  } catch { /* best effort */ }
  return removed
}
