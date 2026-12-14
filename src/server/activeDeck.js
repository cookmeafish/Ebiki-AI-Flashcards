// THE SELECTED DECK IS PER COMPUTER (owner, 2026-12-14: on a shared data folder "each computer keeps its own").
// The active record (= the selected deck) is kept in `active-deck.json` in this computer's APP folder (gitignored,
// never on the share), one entry per data folder: { byFolder: { "<data folder>": <record id> } }. So a pick on one
// computer never moves another's, and switching data folders keeps each folder's own pick.
// `modes/_meta.json` on the share is still written: it only SEEDS a computer that has no pick of its own for that
// folder yet (a new computer starts on the last deck picked anywhere). Nothing old is rewritten, so no conversion.
export const ACTIVE_DECK_FILE = 'active-deck.json'
// Where this computer's file lives: the code folder, or EBIKI_LOCAL_DIR (test runs, so a check never writes into the
// real app folder).
export const activeDeckPath = (selfDir, env = process.env) => (env.EBIKI_LOCAL_DIR || selfDir).replace(/[\\/]+$/, '') + '/' + ACTIVE_DECK_FILE

// Folder identity: case-insensitive where the file system is (Windows/macOS), trailing separators dropped.
export function folderId(dir, platform = process.platform) {
  const d = String(dir || '').replace(/[\\/]+$/, '')
  return platform === 'win32' || platform === 'darwin' ? d.toLowerCase() : d
}

function readLocal(file, { fs, readUtf8 }) {
  try {
    if (!fs.existsSync(file)) return {}
    const v = JSON.parse(readUtf8(file))
    return v && typeof v === 'object' && v.byFolder && typeof v.byFolder === 'object' ? v : {}
  } catch { return {} } // a broken file only loses this computer's pick: the shared seed takes over
}

const validId = (id) => (typeof id === 'number' && Number.isFinite(id)) || (typeof id === 'string' && id.trim() !== '')

// This computer's pick for `dataDir`, else the shared seed (`metaId`), else undefined.
export function readActiveDeck({ file, dataDir, metaId, fs, readUtf8, platform }) {
  const mine = readLocal(file, { fs, readUtf8 }).byFolder?.[folderId(dataDir, platform)]
  return validId(mine) ? mine : metaId
}

// What /api/modes answers, given the records that exist (`ids`): this computer's pick while its record exists, else
// the shared seed while ITS record exists, else the first record. `adopt` = write the answer as this computer's pick
// now: a computer that never picks must not keep following other computers' picks through the seed, and a pick whose
// record was deleted or merged elsewhere is replaced once (else every launch fell to the first record).
export function resolveActiveDeck({ file, dataDir, metaId, ids, fs, readUtf8, platform }) {
  const has = (id) => validId(id) && ids.some((x) => String(x) === String(id))
  const mine = readLocal(file, { fs, readUtf8 }).byFolder?.[folderId(dataDir, platform)]
  if (has(mine)) return { id: mine, adopt: false }
  const id = has(metaId) ? metaId : ids[0]
  return { id, adopt: validId(id) }
}

// Records this computer's pick for `dataDir`, keeping every other folder's. Never throws (a failed write is logged
// by the caller's log function and the shared seed still answers).
export function writeActiveDeck({ file, dataDir, id, fs, readUtf8, writeFileAtomic, platform, log = () => {} }) {
  if (!validId(id)) return false
  try {
    const cur = readLocal(file, { fs, readUtf8 })
    const byFolder = { ...(cur.byFolder || {}), [folderId(dataDir, platform)]: id }
    writeFileAtomic(file, JSON.stringify({ byFolder }))
    return true
  } catch (e) { log(e); return false }
}
