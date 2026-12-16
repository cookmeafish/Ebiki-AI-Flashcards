// The outbox on this computer's disk (plan docs/plans/2026-12-16-card-store-phase3-outbox.md, Task D). Desktop half
// of the pure outbox (../outbox.js); a phone build adds its own. Layout, inside this machine's store folder
// (.ebiki-store/machine-<hash>/, machine-local, never on the data share):
//   outbox/<key>.json        one queued answer
//   outbox/damaged/          files that could not be read, set aside (never deleted, never read as "no answers")
//   outbox-log.jsonl         one line per settled answer removed (key, card, outcome, time; no card text), capped
// G1: an append never relies on the writer lock. It is a whole temp file hard-linked to its final name: a link refuses
// an existing name (EEXIST), so two servers can never overwrite each other, and a crash never leaves a torn answer
// under its real name. Only the lock holder changes an item's state (writeItem) or removes it (removeItem).
import path from 'path'
import { STATES } from '../outbox.js'

export const LOG_CAP_BYTES = 2 * 1024 * 1024
export const BUSY_MS = 10_000 // a torn file younger than this may still be in a write: skipped, never set aside
const KEY_RE = /^[A-Za-z0-9_-]{1,100}$/
const SETTLED = new Set(['done', 'dropped'])

export const outboxDir = (storeDir) => path.join(storeDir, 'outbox')
const itemFile = (storeDir, key) => {
  if (!KEY_RE.test(String(key || ''))) throw new Error(`outbox: unsafe key ${JSON.stringify(key)}`)
  return path.join(outboxDir(storeDir), `${key}.json`)
}
const stamp = () => new Date().toISOString().replace(/[:.]/g, '-')

// Adds one answer. { ok, existed }: an answer already under that key is kept as it is (the same append sent twice).
export function appendItem({ storeDir, item, fs }) {
  if (!item || !STATES.includes(item.state)) throw new Error('outbox: not an outbox item')
  const file = itemFile(storeDir, item.key)
  fs.mkdirSync(outboxDir(storeDir), { recursive: true })
  const tmp = `${file}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`
  const text = JSON.stringify(item)
  try {
    fs.writeFileSync(tmp, text) // a full disk throws here: the finally removes the torn temp file
    try {
      fs.linkSync(tmp, file)
    } catch (e) {
      // A drive with no hard links (exFAT, FAT): still exclusive (wx), only not whole on a crash (a torn file there is
      // set aside by readItems and counted, never read as no answer).
      if (!['EPERM', 'ENOTSUP', 'ENOSYS', 'EXDEV'].includes(e?.code)) throw e
      fs.writeFileSync(file, text, { flag: 'wx' })
    }
    return { ok: true, existed: false }
  } catch (e) {
    if (e?.code === 'EEXIST') return { ok: true, existed: true }
    throw e
  } finally {
    try { fs.unlinkSync(tmp) } catch { /* already gone */ }
  }
}

// Every queued answer. { ok: true, items, damaged, busy } or { ok: false, error } (a folder that cannot be listed is a
// failed read, never an empty outbox). A file that does not parse is set aside into damaged/ and counted, unless it is
// fresh (a write in progress), which is only skipped this time.
export function readItems({ storeDir, fs, readUtf8, now = () => Date.now(), setAside = true }) {
  const dir = outboxDir(storeDir)
  let names
  try {
    names = fs.readdirSync(dir)
  } catch (e) {
    if (e?.code === 'ENOENT') return { ok: true, items: [], damaged: 0, busy: 0 }
    return { ok: false, error: e?.message || String(e) }
  }
  const items = []
  let damaged = 0
  let busy = 0
  for (const name of names) {
    if (setAside && name.endsWith('.tmp')) {
      // A temp file left by a crash mid-append: the holder clears it once it is surely not a write in progress.
      const file = path.join(dir, name)
      try { if (now() - fs.statSync(file).mtimeMs >= BUSY_MS) fs.unlinkSync(file) } catch { /* gone or kept for next time */ }
      continue
    }
    if (!name.endsWith('.json')) continue
    const file = path.join(dir, name)
    let v = null
    try {
      v = JSON.parse(readUtf8(file))
    } catch (e) {
      if (e?.code === 'ENOENT') continue // removed by the holder meanwhile
      v = null
    }
    if (v && typeof v === 'object' && typeof v.key === 'string' && STATES.includes(v.state) && `${v.key}.json` === name) {
      items.push(v)
      continue
    }
    let age = Infinity
    try { age = now() - fs.statSync(file).mtimeMs } catch { continue }
    if (age < BUSY_MS) { busy++; continue }
    if (!setAside) { damaged++; continue } // a reader (not the lock holder) only counts it
    try {
      fs.mkdirSync(path.join(dir, 'damaged'), { recursive: true })
      fs.renameSync(file, path.join(dir, 'damaged', `${name}.corrupt-${stamp()}`))
      continue // counted from damaged/ below, on this read and the next week's
    } catch { /* left in place: counted here, and again next read */ }
    damaged++
  }
  return { ok: true, items, damaged: damaged + recentlySetAside(dir, fs, now), busy }
}

// Answers set aside in the last week still count as damaged, so the learner is told (the walk found the file moved
// and the count back at 0 on the next read). Older ones are left in damaged/ for good, without a notice.
export const SET_ASIDE_NOTICE_MS = 7 * 86_400_000
function recentlySetAside(dir, fs, now) {
  let names = []
  try { names = fs.readdirSync(path.join(dir, 'damaged')) } catch { return 0 }
  let n = 0
  for (const name of names) {
    const m = /\.corrupt-(\d{4}-\d\d-\d\d)T(\d\d)-(\d\d)-(\d\d)-(\d{3})Z$/.exec(name)
    const at = m ? Date.parse(`${m[1]}T${m[2]}:${m[3]}:${m[4]}.${m[5]}Z`) : NaN
    if (Number.isFinite(at) && now() - at < SET_ASIDE_NOTICE_MS) n++
  }
  return n
}

// The lock holder's state change (re-read by the caller first). Whole-file atomic write.
export function writeItem({ storeDir, item, fs, writeFileAtomic }) {
  if (!item || !STATES.includes(item.state)) throw new Error('outbox: not an outbox item')
  const file = itemFile(storeDir, item.key)
  fs.mkdirSync(outboxDir(storeDir), { recursive: true })
  writeFileAtomic(file, JSON.stringify(item))
}

function logLine({ storeDir, line, fs }) {
  const log = path.join(storeDir, 'outbox-log.jsonl')
  try {
    try { if (fs.statSync(log).size > LOG_CAP_BYTES) fs.renameSync(log, `${log}.old`) } catch { /* no log yet */ }
    fs.appendFileSync(log, `${JSON.stringify(line)}\n`)
  } catch { /* the log is a record, never a reason to keep an answer */ }
}

// Decision 8: a settled answer (done, after the mirror showed its result; or dropped by the learner) leaves one log
// line and its file. Anything else is refused: only a settled answer may go.
export function removeItem({ storeDir, item, fs, now = () => Date.now() }) {
  if (!item || !SETTLED.has(item.state)) throw new Error(`outbox: will not remove an answer that is ${item?.state}`)
  const file = itemFile(storeDir, item.key)
  logLine({ storeDir, fs, line: { key: item.key, cardId: item.cardId, outcome: item.state, ...(item.sentEase ? { ease: item.sentEase } : {}), at: now() } })
  // A dropped answer leaves a marker (its key, empty) for DROPPED_KEEP_MS: a correction of it queued later (from a
  // session still open in another window) finds that its answer never went into Anki and goes too, instead of
  // reading "no answer on disk" as "settled, free to go" (at-most-once review 2026-12-16). Written BEFORE the removal.
  if (item.state === 'dropped') {
    fs.mkdirSync(droppedDir(storeDir), { recursive: true })
    fs.writeFileSync(path.join(droppedDir(storeDir), item.key), '')
  }
  try { fs.unlinkSync(file) } catch (e) { if (e?.code !== 'ENOENT') throw e }
}

// Keys of answers already settled and removed (from the log and its .old copy): a page asking "is my answer in the
// queue?" must hear yes for one the queue SENT and removed too, never read its absence as "never queued".
export function settledKeys({ storeDir, fs, readUtf8 }) {
  const out = new Set()
  const log = path.join(storeDir, 'outbox-log.jsonl')
  for (const f of [`${log}.old`, log]) {
    let text = ''
    try { text = readUtf8(f) } catch { continue }
    for (const line of text.split('\n')) { if (!line) continue; try { const k = JSON.parse(line)?.key; if (typeof k === 'string') out.add(k) } catch { /* a torn line */ } }
  }
  return out
}

export const DROPPED_KEEP_MS =30 * 24 * 3_600_000 // longer than any study session lives
const droppedDir = (storeDir) => path.join(outboxDir(storeDir), 'dropped')
// Keys of dropped answers removed in the last DROPPED_KEEP_MS. The holder (`prune`) clears older markers. A folder
// that could not be read is null (unknown), never "no markers": a correction of a removed dropped answer must wait.
export function droppedKeys({ storeDir, fs, now = () => Date.now(), prune = false }) {
  const dir = droppedDir(storeDir)
  let names = []
  try { names = fs.readdirSync(dir) } catch (e) { return e?.code === 'ENOENT' ? new Set() : null }
  const out = new Set()
  for (const name of names) {
    let age = 0
    try { age = now() - fs.statSync(path.join(dir, name)).mtimeMs } catch { continue }
    if (age < DROPPED_KEEP_MS) out.add(name)
    else if (prune) { try { fs.unlinkSync(path.join(dir, name)) } catch { /* next time */ } }
  }
  return out
}

// G5: answers left in a host-name folder (`host-*`) whose identity names THIS machine's hash are moved into this
// machine's outbox: linked here (an answer already here wins), then removed there. Machine folders of other machines,
// host folders of other machines and folders without an identity are never touched.
export function adoptOutboxes({ storeRoot, storeDir, machineHash, fs, readUtf8 }) {
  let adopted = 0
  if (!machineHash) return { adopted }
  let names = []
  try { names = fs.readdirSync(storeRoot) } catch { return { adopted } }
  for (const name of names) {
    if (!name.startsWith('host-')) continue
    const dir = path.join(storeRoot, name)
    if (path.resolve(dir) === path.resolve(storeDir)) continue
    let ident = null
    try { ident = JSON.parse(readUtf8(path.join(dir, 'identity.json'))) } catch { continue }
    if (!ident?.byMachine || typeof ident.byMachine !== 'object' || !Object.prototype.hasOwnProperty.call(ident.byMachine, machineHash)) continue
    const there = readItems({ storeDir: dir, fs, readUtf8 })
    if (!there.ok) continue
    for (const it of there.items) {
      const r = appendItem({ storeDir, item: it, fs })
      if (!r.existed) adopted++
      try { fs.unlinkSync(itemFile(dir, it.key)) } catch { /* left: adopted again harmlessly (EEXIST) */ }
    }
  }
  return { adopted }
}
