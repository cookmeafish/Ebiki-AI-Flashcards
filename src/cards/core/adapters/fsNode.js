// Desktop file adapter for the Anki mirror (plan docs/plans/2026-12-16-card-store-phase2-mirror.md, Task B). The
// mirror lives in this computer's `.ebiki-store/anki-mirror/` (machine-local, gitignored, never on the share). A phone
// build adds its own adapter with the same functions. `fs`, `readUtf8` and `writeFileAtomic` are passed in.
import path from 'path'
import crypto from 'crypto'
import { MIRROR_FORMAT } from '../mirrorPlan.js'

export const MIRROR_DIR = 'anki-mirror'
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

// Which collection the mirror last held: { ok: true, key } (key null = none yet) or { ok: false, error }.
export function readCurrentKey({ storeDir, fs, readUtf8 }) {
  const file = currentFile(storeDir)
  try {
    if (!fs.existsSync(file)) return { ok: true, key: null }
    const v = JSON.parse(readUtf8(file))
    return typeof v?.key === 'string' && v.key ? { ok: true, key: v.key } : { ok: false, error: 'current.json has no key' }
  } catch (e) {
    return { ok: false, error: `current.json unreadable: ${e.message}` }
  }
}

// The mirror for `key`: { ok: true, mirror } (mirror null = none on disk) or { ok: false, error } when any of its
// files is missing or unreadable. A failed load is never treated as "no mirror".
export function loadMirror({ storeDir, key, fs, readUtf8 }) {
  const dir = mirrorDir(storeDir, key)
  if (!fs.existsSync(dir)) return { ok: true, mirror: null }
  try {
    const meta = JSON.parse(readUtf8(path.join(dir, FILES.meta)))
    const cards = JSON.parse(readUtf8(path.join(dir, FILES.cards)))
    const notes = JSON.parse(readUtf8(path.join(dir, FILES.notes)))
    if (meta?.format !== MIRROR_FORMAT || meta.key !== key) return { ok: false, error: `meta.json is not format ${MIRROR_FORMAT} for this key` }
    if (!cards || typeof cards !== 'object' || !notes || typeof notes !== 'object') return { ok: false, error: 'cards.json or notes.json is not an object' }
    return { ok: true, mirror: { ...meta, cards, notes } }
  } catch (e) {
    return { ok: false, error: `mirror unreadable: ${e.message}` }
  }
}

// Writes the mirror: cards and notes first, meta LAST (meta's readAt then never claims rows that did not land), then
// the current-key pointer.
export function saveMirror({ storeDir, mirror, fs, writeFileAtomic }) {
  const dir = mirrorDir(storeDir, mirror.key)
  fs.mkdirSync(dir, { recursive: true })
  const { cards, notes, ...meta } = mirror
  writeFileAtomic(path.join(dir, FILES.cards), JSON.stringify(cards))
  writeFileAtomic(path.join(dir, FILES.notes), JSON.stringify(notes))
  writeFileAtomic(path.join(dir, FILES.meta), JSON.stringify({ ...meta, counts: { cards: Object.keys(cards).length, notes: Object.keys(notes).length } }))
  writeFileAtomic(currentFile(storeDir), JSON.stringify({ key: mirror.key }))
}

// Moves a mirror aside (another collection appeared, or its files were damaged); nothing is deleted.
export function parkMirror({ storeDir, key, why = 'parked', fs, now = () => Date.now() }) {
  const dir = mirrorDir(storeDir, key)
  if (!fs.existsSync(dir)) return null
  const parked = path.join(mirrorRoot(storeDir), '.parked')
  fs.mkdirSync(parked, { recursive: true })
  const to = path.join(parked, `${keyDirName(key)}-${why}-${now()}`)
  fs.renameSync(dir, to)
  return to
}
