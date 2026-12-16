import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import http from 'http'
import crypto from 'crypto'
import os from 'os'
import { spawn, execFile, execFileSync } from 'child_process'
import { fileURLToPath, pathToFileURL } from 'url'
import { mergeConfigPatch, lostConfigPatch } from './src/utils/configDiff.js'
import { applyModePatch, isModePatch } from './src/utils/modePatch.js'
import { recordForDeck } from './src/utils/deckRecords.js'
import { featureDataEntries, featureDataRoutes, featureLocalFiles, registerFeatureRoutes } from './src/features/server.js'
import { createEbiImages } from './src/server/ebi-images.js'
import { limitBody } from './src/server/bodyLimit.js'
import { guardMode, isDataRoute } from './src/server/dataGuard.js'
import { activeDeckPath, resolveActiveDeck, writeActiveDeck } from './src/server/activeDeck.js'
import { identityPath, loadIdentity, machineHash, readMachineId, HOST_IDENTITY_FILE } from './src/server/deviceIdentity.js'
import { acquireWriterLock, lockTick, storeDirFor, lockLooksHeld, LOCK_BEAT_MS, STORE_LOCAL_DIR } from './src/server/writerLock.js'
import { writeHeartbeat, listDevices, activeDevices, carriedEntries, heartbeatAllowed, HEARTBEAT_MS, SWITCH_QUIET_MS } from './src/server/deviceRegistry.js'
import { createQuestionBankRoute } from './src/server/questionBankRoute.js'
import { createUpdateHealthRoute, noteExit as noteUpdateExit } from './src/server/updateHealth.js' // the update rollback
import { createDeckMigrationRoute } from './src/server/deckMigrationRoute.js' // one-time (2026-12-13), see the file
import { createAnkiProxy } from './src/server/ankiProxy.js'
import { createReviewerLease } from './src/cards/anki/reviewerLease.js'
// One driver of Anki's review window at a time: the page (through /api/anki) or the answer outbox's drain.
const reviewerLease = createReviewerLease()
import { createAnkiAsk, createMirrorRefresher } from './src/cards/anki/mirror.js' // the Anki mirror (card store Phase 2)
import { createAnkiMirrorRoute } from './src/cards/anki/mirrorRoute.js'
import { createOutboxDrain } from './src/cards/anki/outboxDrain.js' // the answer outbox (card store Phase 3)
import { createOutboxRoute, recordAnkiDay, outboxEnabled } from './src/cards/anki/outboxRoute.js'
import { adoptOutboxes, readItems } from './src/cards/core/adapters/outboxFs.js'
import { readCurrentKey, loadMeta, loadMirror } from './src/cards/core/adapters/fsNode.js'
import { waitingCardIds, heldCardIds } from './src/cards/core/overlay.js'
// AnkiConnect's port: 8765 unless EBIKI_ANKI_PORT moves it (a fake AnkiConnect for checks, dev/fake-anki).
const ANKI_PORT = Number(process.env.EBIKI_ANKI_PORT) > 0 ? Number(process.env.EBIKI_ANKI_PORT) : 8765
import { mergeUsage } from './src/server/usageMerge.js'
import { createTtsRoute } from './src/server/ttsRoute.js'
import { createChatgptAuth, createChatgptRoute } from './src/server/chatgptAuth.js'
import { createWebSearchRoute } from './src/server/webSearchRoute.js'
import { createConfigRoute } from './src/server/configRoute.js'
import { createAnkiformatRoute } from './src/server/ankiformatRoute.js'
import { createDeckProgressRoute } from './src/server/deckProgressRoute.js'
import { createDiscoverStoreRoute } from './src/server/discoverStoreRoute.js'
import { createChatsRoute, createChatLoadRoute } from './src/server/chatsRoute.js'
import { createKnowledgeRoutes } from './src/server/knowledgeRoute.js'
import { createAliveSocket } from './src/server/aliveSocket.js'
import { sourceFingerprint, builtFileFor, builtRequestAllowed, contentTypeOf, carryOldAssets, BUILD_DIR, BUILD_TMP, BUILD_ASSETS, STAMP_FILE } from './src/server/builtApp.js'
import { parseHost, crossSiteFetch, extraHostNames } from './src/server/hostGuard.js'
import { parseKeysQuery } from './src/server/keysQuery.js'
import { mergePlayers } from './src/features/game/engine.js'

// Text files a person may have edited by hand (config.json, a mode's config, .env, datadir.json) can start
// with a UTF-8 byte-order mark: Windows PowerShell 5.1 writes one, and so did older Notepad. JSON.parse
// rejects it, so a valid config.json was set aside as "corrupt" and the app started over from onboarding,
// and the first key of such a .env was never found. Every text read that is parsed goes through here.
function readUtf8(file) {
  return fs.readFileSync(file, 'utf-8').replace(/^\uFEFF/, '')
}

// libuv's threadpool (default 4 workers) is where every ASYNC fs call actually
// runs, including the bounded dead-share probe below (dataEntriesPresentAsync) -
// that is the whole point, since it keeps the main thread free to answer other
// requests while a worker sits stuck on a dead network path. But a worker stuck
// on the network still occupies its slot until the OS gives up on it, and with
// only 4 of them, a few concurrent probes (the DATA_ROUTES guard, /api/keys,
// the backup timer) can exhaust the pool and start queuing unrelated async fs
// work behind them. Raised here, before any fs call runs — libuv reads this
// lazily on first use, so setting it this early still takes effect.
if (!process.env.UV_THREADPOOL_SIZE) process.env.UV_THREADPOOL_SIZE = '8'

// THIS FILE's own folder. `path.resolve('.')` answers "wherever this process was
// started from", which is not the same question: a launch whose working
// directory is the SHARED data folder would resolve .env to the share and write
// an API key onto an SMB volume - a credential leaving this machine, and one
// computer's key silently landing in another's app folder. The credential files
// are pinned here so they are ALWAYS beside the code, whatever the cwd.
const SELF_DIR = path.dirname(fileURLToPath(import.meta.url))

// Everything credential-related lives in ONE directory, pinned to the code above.
// EBIKI_ENV_DIR exists so the tests can exercise the real read/write/merge logic
// against a temp folder instead of the developer's own .env - a test that has to
// touch the real key file is a test nobody dares run.
const ENV_DIR = process.env.EBIKI_ENV_DIR ? path.resolve(process.env.EBIKI_ENV_DIR) : SELF_DIR
const ENV_FILE = path.join(ENV_DIR, '.env')   // machine-local on purpose: API keys stay per computer
const LOG_DIR = path.resolve('logs')    // machine-local on purpose: diagnostic logs
const OCR_LOG_MAX_BYTES = 2 * 1024 * 1024
const APP_ROOT = path.resolve('.')
// The commit this server STARTED on: after an update the checkout moves but this process still runs the old code, so
// /api/update says a restart is pending (Settings said "up to date" and the restart offer was gone).
let bootSha = null
try {
  execFile('git', ['rev-parse', 'HEAD'], { cwd: APP_ROOT, windowsHide: true, timeout: 10000 }, (e, out) => { if (!e) bootSha = String(out || '').trim() || null })
    .on('error', () => {})
} catch { /* no git */ }

// ── Optional shared data directory ──────────────────────────────────────────
// ALL user data (config.json, ankiformat.json, modes/, decks/, chats/,
// discover/, cache/) lives under DATA_DIR. By default that is the app folder,
// so a normal single-computer install needs no setup and behaves exactly as
// before. Optionally (Settings > General > Data folder, or the EBIKI_DATA_DIR
// env var) the user can point it at any folder — e.g. a mapped SMB share — so
// several computers run the app locally but read/write the same data. The
// pointer itself is machine-local (datadir.json, gitignored) because it
// answers "where is my data?" per machine and cannot live inside the data.
const DATA_DIR_POINTER = path.resolve('datadir.json')
// How THIS computer opens Ebiki: 'app' = the chrome-free Electron window, 'browser' = a normal tab.
// MACHINE-LOCAL on purpose, exactly like datadir.json and logs/: two computers sharing one data
// folder should be free to disagree (a single-monitor laptop wants the browser tab so it can
// multitask, a desktop with room wants the app window), and config.json cannot serve this at all -
// it lives INSIDE the data folder, which may be an unreachable share, and scripts/launch.ps1 has to
// read this BEFORE the dev server it would ask exists.
const LAUNCH_MODE_POINTER = path.resolve('launchmode.json')
const readLaunchMode = () => {
  try {
    const m = JSON.parse(readUtf8(LAUNCH_MODE_POINTER))?.mode
    return m === 'browser' ? 'browser' : 'app'
  } catch { return 'app' }   // unset/corrupt = the current default, the app window
}
// The app language, copied MACHINE-LOCAL for the launcher, installer, splash and app window (applang.json,
// gitignored): they run before this server exists, and config.json may sit on an unreachable share. Pinned to
// the code folder like .env (a launch with the share as cwd must not write it there). Written whenever a
// config read or save names a language; readers fall back to the system language, then English.
const APP_LANG_POINTER = path.join(SELF_DIR, 'applang.json')
function rememberAppLanguage(lang) {
  if (typeof lang !== 'string' || !/^[a-z]{2,3}(-[A-Za-z0-9]+)?$/.test(lang)) return
  try { if (JSON.parse(readUtf8(APP_LANG_POINTER))?.lang === lang) return } catch { /* missing or unreadable: write it */ }
  try { writeFileAtomic(APP_LANG_POINTER, JSON.stringify({ lang }) + '\n') } catch (e) { console.warn('[Config] could not save applang.json:', e.message) }
}
// Features add their own data folders (src/features/server.js), so removing a feature removes its entry.
// `devices`: each computer's signature (src/server/deviceRegistry.js); only ever ADDED, nothing old is rewritten.
const DATA_ENTRIES = ['config.json', 'ankiformat.json', 'keys.json', 'modes', 'decks', 'chats', 'discover', 'cache', 'devices', ...featureDataEntries()]
function resolveDataDir() {
  const env = (process.env.EBIKI_DATA_DIR || '').trim()
  if (env) return path.resolve(env)
  try {
    const saved = String(JSON.parse(readUtf8(DATA_DIR_POINTER)).dataDir || '').trim()
    if (saved) return path.resolve(saved)
  } catch { /* no pointer file → app folder */ }
  return APP_ROOT
}
let DATA_DIR = resolveDataDir()
// Reads/writes go to the OFFLINE working copy while the share is down (see the
// offline-mode section below); everywhere else this is just DATA_DIR.
const dataPath = (...segs) => path.join(offlineActive ? OFFLINE_DIR : DATA_DIR, ...segs)

// Deep-merge two parsed JSON values so BOTH sides are preserved: objects merge
// key-by-key (recursively), arrays are unioned (dedup by value), and a scalar
// that genuinely differs keeps the target's value (a single field can't hold two
// values — this is the only non-additive case, and it's a preference, not lost
// content). Used for settings/metadata/learner-progress JSON.
//
// With a BASE (the offline reconcile knows what both sides started from), a scalar conflict is only a
// real conflict when BOTH sides changed it. A value only the source changed (the target still equals
// the base) takes the source's value; without this, a setting changed offline was silently thrown
// away whenever another computer had touched anything else in the same file meanwhile.
const isPlainObject = (v) => v && typeof v === 'object' && !Array.isArray(v)
const NO_BASE = Symbol('no base')
const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b)
// 'id' or 'key' when every item of both lists is an object carrying that field (a string or number), unique within
// each list; else null (plain values, mixed lists: those keep the union).
function recordIdField(a, b) {
  for (const f of ['id', 'key']) {
    const ok = (list) => {
      if (!list.length) return true
      const seen = new Set()
      for (const x of list) {
        if (!isPlainObject(x) || (typeof x[f] !== 'string' && typeof x[f] !== 'number')) return false
        const k = String(x[f]); if (seen.has(k)) return false; seen.add(k)
      }
      return true
    }
    if ((a.length || b.length) && ok(a) && ok(b)) return f
  }
  return null
}
function mergeRecordLists(target, source, base, f) {
  const baseById = new Map(Array.isArray(base) ? base.filter((x) => isPlainObject(x) && x[f] != null).map((x) => [String(x[f]), x]) : [])
  const hasBase = base !== NO_BASE && Array.isArray(base)
  const srcById = new Map(source.map((x) => [String(x[f]), x]))
  const tgtIds = new Set(target.map((x) => String(x[f])))
  const out = []
  for (const t of target) {
    const k = String(t[f])
    if (srcById.has(k)) {
      const s = srcById.get(k), b = baseById.has(k) ? baseById.get(k) : NO_BASE
      // A Legends AREA (a record holding its own steps) that both sides changed is kept whole, both copies: merged
      // item by item, an area detailed differently on two computers became one area of 8 items with steps teaching
      // both sets. The map's load (dedupeAreas) keeps the more finished copy.
      const bothChanged = !sameJson(t, s) && (b === NO_BASE || (!sameJson(t, b) && !sameJson(s, b)))
      // Only when the two copies teach DIFFERENT items: the same area simply played on both computers merges field by
      // field (kept whole, the less advanced copy's Legendary win, tallies and stars were dropped by dedupeAreas).
      const itemsOf = (a) => JSON.stringify((Array.isArray(a.items) ? a.items : []).map((i) => [i?.id, i?.front, i?.back]))
      if (bothChanged && Array.isArray(t.nodes) && Array.isArray(s.nodes) && itemsOf(t) !== itemsOf(s)) { out.push(t, s); continue }
      out.push(deepMergeJson(t, s, b)); continue
    }
    // Only in the target: the source DELETED it if the base had it and the target left it unchanged.
    if (hasBase && baseById.has(k) && sameJson(t, baseById.get(k))) continue
    out.push(t)
  }
  for (const s of source) {
    const k = String(s[f])
    if (tgtIds.has(k)) continue
    // Only in the source: the target DELETED it if the base had it and the source left it unchanged.
    if (hasBase && baseById.has(k) && sameJson(s, baseById.get(k))) continue
    out.push(s)
  }
  return out
}
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
function deepMergeJson(target, source, base = NO_BASE) {
  if (Array.isArray(target) && Array.isArray(source)) {
    // With a base (offline reconcile), a list only ONE side changed is that side's list: the union brought
    // back an item deleted offline and kept an edited item twice (old and new). Both changed: union.
    if (base !== NO_BASE) {
      if (sameJson(source, base)) return target
      if (sameJson(target, base)) return source
    }
    // Lists of RECORDS (objects with a unique id, or key): merged per record, against the base when there is one.
    // A union by whole value kept a record both sides edited TWICE (a Legends area, a Mistake Gym item under one id)
    // and brought back records one side had removed (an area dropped by "Change my map", a retired mistake).
    const idField = recordIdField(target, source)
    if (idField) return mergeRecordLists(target, source, base, idField)
    const seen = new Set(target.map((x) => JSON.stringify(x)))
    for (const item of source) { const k = JSON.stringify(item); if (!seen.has(k)) { target.push(item); seen.add(k) } }
    return target
  }
  if (isPlainObject(target) && isPlainObject(source)) {
    const hasBase = base !== NO_BASE && isPlainObject(base)
    for (const key of Object.keys(source)) {
      // A JSON "__proto__" key merged into Object.prototype, and `in` also saw inherited names ("constructor").
      if (UNSAFE_KEYS.has(key)) continue
      const sub = hasBase && Object.hasOwn(base, key) ? base[key] : NO_BASE
      if (Object.hasOwn(target, key)) target[key] = deepMergeJson(target[key], source[key], sub)
      // The TARGET deleted it and the source never changed it: stays deleted (a removed model override or
      // hook came back whenever the other side touched anything else in the file).
      else if (hasBase && key in base && sameJson(source[key], base[key])) continue
      else target[key] = source[key]
    }
    // The SOURCE deleted it and the target never changed it: deleted here too (it stayed forever).
    if (hasBase) for (const key of Object.keys(target)) {
      if (!(key in source) && key in base && sameJson(target[key], base[key])) delete target[key]
    }
    return target
  }
  if (base !== NO_BASE && sameJson(target, base) && !sameJson(source, base)) return source
  return target
}

// The `synced`/`addedTo` of chat cards that `other` holds for the same turns (same position, front and back),
// carried onto `messages`. Returns the (possibly new) list and whether anything changed.
function carryAddedCards(messages, other) {
  let changed = false
  const out = messages.map((m, i) => {
    const otherCards = Array.isArray(other[i]?.cards) ? other[i].cards : []
    if (!Array.isArray(m?.cards) || !otherCards.some((c) => c && c.synced)) return m
    let touched = false
    const cards = m.cards.map((c, j) => {
      const d = otherCards[j]
      if (!(c && !c.synced && d && d.synced && d.front === c.front && d.back === c.back)) return c
      touched = true
      return { ...c, synced: true, ...(d.addedTo ? { addedTo: d.addedTo } : {}) }
    })
    if (!touched) return m
    changed = true
    return { ...m, cards }
  })
  return { messages: out, changed }
}

// TRUE merge of `from` into `to` — never an overwrite, nothing is dropped:
//   • a file/folder only on the `from` side is added,
//   • a JSON file present on both is DEEP-MERGED (arrays unioned, objects merged),
//     so e.g. a mode on both computers becomes ONE mode carrying both machines'
//     question preferences, chat suggestions, learner progress, etc.,
//   • a NON-JSON file present on both with identical bytes is skipped, and if it
//     DIFFERS both are kept — the incoming one written alongside as
//     "name (from <label>).ext" — so no text/knowledge file is ever clobbered,
//   • directories recurse.
// `acc` accumulates { added, merged, keptBoth } across the whole tree. `basePath` (optional, a single
// file) is the common ancestor for a JSON file on both sides (see deepMergeJson).
function deepMergeInto(from, to, label, acc, basePath = null) {
  if (!fs.existsSync(from)) return acc
  if (fs.statSync(from).isDirectory()) {
    fs.mkdirSync(to, { recursive: true })
    for (const name of fs.readdirSync(from)) {
      if (/\.\d+\.tmp$/.test(name)) continue // another computer's half-written temp file, not data
      // One odd entry (a folder on one side where the other has a FILE of the same name) used to throw
      // and abort the whole merge partway, so every later sibling was never copied. Contain it.
      try { deepMergeInto(path.join(from, name), path.join(to, name), label, acc) }
      catch (e) { console.log('[Merge] skipped', name, ':', e.message) }
    }
    return acc
  }
  if (!fs.existsSync(to)) {
    fs.mkdirSync(path.dirname(to), { recursive: true })
    writeFileAtomic(to, fs.readFileSync(from)) // atomic: `to` can be the share (a dropped copy left a truncated file)
    acc.added++
    return acc
  }
  // Both exist as files.
  // Chats are ORDERED LOGS, not sets: the list merge de-duplicates by value, which dropped a repeated
  // "ok" and put three assistant replies back to back. A chat that differs is kept as both copies.
  // A chat file sits DIRECTLY in a "chats" folder. Testing the whole absolute path also caught a data folder
  // under e.g. D:\team\chats\ (every JSON there was kept as two copies, never merged) and a mode named "chats".
  const chatDir = path.dirname(to)
  const isChat = path.basename(chatDir).toLowerCase() === 'chats' && path.basename(path.dirname(chatDir)).toLowerCase() !== 'modes'
  if (!isChat && to.toLowerCase().endsWith('.json') && from.toLowerCase().endsWith('.json')) {
    try {
      const before = readUtf8(to)
      let base = NO_BASE
      if (basePath) { try { base = JSON.parse(readUtf8(basePath)) } catch { base = NO_BASE } }
      const mine = JSON.parse(readUtf8(from)), theirs = JSON.parse(before)
      // Whole-state Legends files are never fused. A STEP file is a regenerable cache of one step's questions (merged,
      // a 10-question lesson asked 20, some from another version of the area). A MAP from another "Start over"
      // (a different createdAt) is another map: fused, two plans became one map neither computer made.
      const legendsFile = /[\\/]features[\\/]legends[\\/](map|step)-[^\\/]+\.json$/i.exec(to)
      if (legendsFile && legendsFile[1].toLowerCase() === 'step') return acc
      if (legendsFile && (theirs?.createdAt ?? null) !== (mine?.createdAt ?? null)) {
        // Two different maps: the LATER "Start over" wins whole (an offline restart, its placement and progress were
        // silently dropped, the file still recorded as merged).
        const ts = (v) => (typeof v === 'number' ? v : Date.parse(v) || 0)
        // Only when THIS side started over (its map differs from the base): a share whose map another computer reset
        // (null) must not get this side's old map back.
        const mineRestarted = base !== NO_BASE && (base?.createdAt ?? null) !== (mine?.createdAt ?? null)
        if (mine && mineRestarted && ts(mine.createdAt) > ts(theirs?.createdAt)) { writeFileAtomic(to, JSON.stringify(mine, null, 2) + '\n'); acc.merged++ }
        return acc
      }
      // A player's XP file merges by the game's own rule (the max per machine per counter): generic, a counter both
      // sides held kept the target's, and a Return with merge lost the XP earned on the share that day.
      const playerFile = /[\\/]players[\\/][^\\/]+\.json$/i.test(to)
      const merged = playerFile ? mergePlayers(theirs, mine) : deepMergeJson(theirs, mine, base)
      const out = JSON.stringify(merged, null, 2) + '\n'
      if (out !== before) { writeFileAtomic(to, out); acc.merged++ } // atomic: this can be the share
      return acc
    } catch { /* not valid JSON on one side → fall through to keep-both */ }
  }
  try { if (fs.readFileSync(from).equals(fs.readFileSync(to))) return acc } catch { /* unreadable → keep both */ }
  // A chat that one side merely CONTINUED (the other's messages are a prefix of it), or only re-saved (a new
  // date), is one chat: keep the longer history under the target's title/type/mode. Kept as two, the list
  // filled with duplicates of the most-used chats after every offline spell or return. Only histories that
  // really diverge are kept as both.
  if (isChat) {
    try {
      const a = JSON.parse(readUtf8(to)), b = JSON.parse(readUtf8(from))
      const ma = Array.isArray(a?.messages) ? a.messages : null, mb = Array.isArray(b?.messages) ? b.messages : null
      if (ma && mb) {
        const key = (m) => JSON.stringify([m?.role, m?.content ?? m?.text ?? ''])
        const [short, long] = ma.length <= mb.length ? [ma, mb] : [mb, ma]
        if (short.every((m, i) => key(m) === key(long[i]))) {
          // A chat card ADDED to Anki on either side stays "Added" (the chat save's same rule): kept from the longer
          // copy only, a card added offline (Anki is local) or on the share's copy showed "+ Add" again and a click
          // made a duplicate note.
          const { messages: kept, changed } = carryAddedCards(long, short)
          if (long !== ma || changed) { writeFileAtomic(to, JSON.stringify({ ...a, messages: kept, date: long !== ma ? (b.date || a.date) : a.date }, null, 2)); acc.merged++ }
          return acc
        }
      }
    } catch { /* unreadable → keep both */ }
  }
  const ext = path.extname(to); const base = path.basename(to, ext); const dir = path.dirname(to)
  let dest, n = 2
  if (isChat) {
    // A chat's FILE NAME is its id, and ids must pass isSafeChatId: "123 (from X).json" was listed but could
    // never be opened or deleted (400). The kept copy gets a safe id instead.
    dest = path.join(dir, `${base}-copy${ext}`)
    while (fs.existsSync(dest)) dest = path.join(dir, `${base}-copy${n++}${ext}`)
  } else {
    dest = path.join(dir, `${base} (from ${label})${ext}`)
    while (fs.existsSync(dest)) dest = path.join(dir, `${base} (from ${label} ${n++})${ext}`)
  }
  writeFileAtomic(dest, fs.readFileSync(from)) // atomic, like every write that can land on the share
  acc.keptBoth++
  return acc
}

// What does `from` have that `to` is missing, at the granularity the user sees in
// the app? Modes and decks are folders (report names); chats and discover are
// flat files (report counts). Drives the merge/skip prompt; empty ⇒ no choice
// to make. `cache` and the config files are intentionally omitted (silently
// unioned when merging — cache is disposable, settings can't be meaningfully
// merged so the shared folder's win).
function sourceOnlySummary(from, to) {
  const dirChildren = (base, sub, filter) => {
    const d = path.join(base, sub)
    if (!fs.existsSync(d)) return []
    try { return fs.readdirSync(d).filter(filter) } catch { return [] }
  }
  const onlyIn = (sub, filter) => {
    const src = dirChildren(from, sub, filter)
    return src.filter((n) => !fs.existsSync(path.join(to, sub, n)))
  }
  const modes = onlyIn('modes', (n) => n !== '_meta.json' && !n.startsWith('.'))
  const decks = onlyIn('decks', (n) => !n.startsWith('.'))
  const chats = onlyIn('chats', (n) => n.endsWith('.json'))
  const discover = onlyIn('discover', (n) => n.endsWith('.json'))
  // Feature data (game players, Legends maps, learner levels, Mistake Gym...): files this computer has that the
  // share lacks. Uncounted, a join found nothing to ask about, copied none of it (the share already had those
  // folders) and parked this computer's XP, streak and maps in .local-home/ without a word.
  let features = 0
  const walk = (rel, depth) => {
    let names = []
    try { names = fs.readdirSync(path.join(from, rel), { withFileTypes: true }) } catch { return }
    for (const d of names) {
      const r = path.join(rel, d.name)
      if (d.isDirectory()) { if (depth < 4) walk(r, depth + 1) } else if (d.name.endsWith('.json') && !/\.\d+\.tmp$/.test(d.name) && !fs.existsSync(path.join(to, r))) features++
    }
  }
  for (const e of featureDataEntries()) walk(e, 0)
  const has = modes.length || decks.length || chats.length || discover.length || features
  return { modes, decks, chats: chats.length, discover: discover.length, features, has: !!has }
}

// This computer's OWN data, stashed here while a shared folder is in use. It lets
// "Back to the app folder" restore what this machine had before it joined a share
// (rather than keeping a copy of the shared data). Gitignored, hidden by the dot.
const LOCAL_HOME = path.join(APP_ROOT, '.local-home')
const dataEntriesPresent = (dir) => DATA_ENTRIES.some((e) => fs.existsSync(path.join(dir, e)))
// Is the data source actually readable? The app folder always is. A configured
// SHARED folder that shows NO data entries is unreachable (a disconnected mapped
// drive reads as empty) — callers must NOT read that emptiness as "no data /
// first run" and overwrite the real files. See shareReachable()/dataMode() below,
// which add caching and the .local-offline fallback on top of this.
//
// dataEntriesPresent() ABOVE IS SYNCHRONOUS AND MUST NEVER BE CALLED AGAINST
// DATA_DIR (a possibly-networked path) — only against a local path (BACKUP_DIR,
// LOCAL_HOME). A mapped drive that is unreachable in the "hangs" sense (the
// remote host stopped answering, as opposed to one that was cleanly unmapped)
// does not fail fast: fs.existsSync blocks on the OS/SMB connection attempt,
// which can run into tens of seconds. Node is single-threaded, so ONE such call
// freezes every request the server is holding, not only the one that triggered
// it — reproduced live: the dev server kept accepting TCP connections (so a
// window already showing the app looked merely "stuck", not crashed or closed)
// while every HTTP request, including /api/alive, timed out with zero bytes for
// as long as the probe was wedged. That is what a launch that "doesn't fix
// itself when reopened" actually was: reopening reconnects to the very same
// share, which is still unreachable the same way, so the identical freeze
// reproduces on the very first request. The dev server has no other CPU thread,
// so a synchronous DATA_DIR probe reachable from ANY request handler is a
// standing freeze waiting for a bad network moment to trigger it.
function dataEntriesPresentAsync(dir, timeoutMs = 1500) {
  return new Promise((resolve) => {
    let settled = false
    const finish = (ok) => { if (!settled) { settled = true; resolve(ok) } }
    // fs.access's ASYNC form runs on libuv's threadpool, off the main thread —
    // a worker can still sit stuck on the network call, but the event loop
    // stays free to answer every OTHER request in the meantime. Bounded on top
    // of that so a single check is never the thing a request waits on forever;
    // an abandoned probe just finishes late in the background and is ignored.
    const timer = setTimeout(() => finish(false), timeoutMs)
    if (timer.unref) timer.unref()
    let remaining = DATA_ENTRIES.length
    for (const e of DATA_ENTRIES) {
      fs.access(path.join(dir, e), fs.constants.F_OK, (err) => {
        if (!err) { clearTimeout(timer); finish(true); return }
        if (--remaining === 0) { clearTimeout(timer); finish(false) }
      })
    }
  })
}
// A joined folder that still holds no data entry (a new EMPTY folder joined after the old share died, or by a
// computer with no data of its own yet, or with merge:false) never counted as reachable: every data route
// answered 503 and nothing, onboarding included, could ever be saved there. An empty modes/ makes it one.
function markJoinedFolder(dir) {
  if (!DATA_ENTRIES.some((e) => fs.existsSync(path.join(dir, e)))) fs.mkdirSync(path.join(dir, 'modes'), { recursive: true })
}
// Move every data entry from `srcDir` into `destDir`. NEVER deletes: if `destDir`
// already holds an entry, that existing copy is parked in a dated backup first.
function moveDataEntries(srcDir, destDir) {
  let moved = 0
  for (const entry of DATA_ENTRIES) {
    const from = path.join(srcDir, entry)
    if (!fs.existsSync(from)) continue
    const to = path.join(destDir, entry)
    if (fs.existsSync(to)) {
      const backupDir = path.join(APP_ROOT, `local-data-backup-${new Date().toISOString().slice(0, 10)}`)
      fs.mkdirSync(backupDir, { recursive: true })
      let dest = path.join(backupDir, entry); let n = 2
      while (fs.existsSync(dest)) dest = path.join(backupDir, `${entry}-${n++}`)
      fs.renameSync(to, dest)
    }
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.renameSync(from, to)
    moved++
  }
  return moved
}

// ── Auto-backup: one-way mirror of the shared data folder down to this computer ──
// When the data lives on a shared folder (e.g. an SMB share), a timer copies it
// into .local-sync/ every few minutes so a recent snapshot always exists on this
// machine even if the share goes offline. STRICTLY one-way (never writes back to
// the share, so it can never conflict), incremental (copies only new/changed
// files by size+mtime), and it skips silently when the share is unreachable so a
// dropped connection just leaves the last good snapshot in place. `cache/` is
// excluded (disposable, regenerates). This snapshot doubles as the merge BASE for
// any future offline-edit reconcile.
const BACKUP_DIR = path.join(APP_ROOT, '.local-sync')
const BACKUP_ENTRIES = DATA_ENTRIES.filter((e) => e !== 'cache')
let lastBackup = { at: null, files: 0, error: null }
function copyNewer(from, to, acc) {
  // Another computer's in-progress atomic write (`<file>.<pid>.tmp`) is not data: copying it put a stray
  // file into the merge base, and when it was renamed away between the listing and the stat, the ENOENT
  // aborted the WHOLE backup (every later file skipped until the next tick).
  if (/\.\d+\.tmp$/.test(from)) return
  let st
  try { st = fs.statSync(from) } catch (e) { if (e.code === 'ENOENT') return; throw e } // vanished mid-walk
  if (st.isDirectory()) {
    fs.mkdirSync(to, { recursive: true })
    const names = fs.readdirSync(from)
    for (const name of names) copyNewer(path.join(from, name), path.join(to, name), acc)
    // A MIRROR: a mode renamed or deleted on the share stayed in the base, came back in offline mode (with a
    // duplicate id) and was written back to the share on reconcile. Only from a listing that has entries: a
    // dying share can read as an empty folder, and that must never empty the base.
    if (names.length) {
      // Names compare like the file system does (case-blind on Windows/macOS): after a case-only rename on the
      // share ("Spanish" -> "spanish") the copy above wrote INTO the old-cased folder, which was then deleted.
      const fold = (n) => (process.platform === 'win32' || process.platform === 'darwin' ? n.toLowerCase() : n)
      const keep = new Set(names.map(fold))
      let mine = []
      try { mine = fs.readdirSync(to) } catch { mine = [] }
      for (const name of mine) {
        if (keep.has(fold(name)) || /\.\d+\.tmp$/.test(name)) continue
        try { fs.rmSync(path.join(to, name), { recursive: true, force: true }); acc.n++ } catch { /* next run */ }
      }
    }
    return
  }
  let need = true
  // ANY other mtime, not only a newer one: the copy carries the source's mtime (set below), and a same-size edit by
  // another computer whose clock runs behind gets an OLDER mtime, which `>` never copied (a stale merge base).
  try { const d = fs.statSync(to); need = st.size !== d.size || Math.abs(st.mtimeMs - d.mtimeMs) > 1 } catch { need = true }
  if (!need) return
  fs.mkdirSync(path.dirname(to), { recursive: true })
  // Via a temp copy + rename: this folder is the offline merge BASE, and a copy cut off midway (shutdown,
  // share dropped) left a truncated file there that the next 3-way merge read as the common ancestor.
  const tmp = `${to}.${process.pid}.tmp`
  try {
    fs.copyFileSync(from, tmp)
    // The source's mtime on the copy (not every platform's copy keeps it): the next run compares the two.
    try { fs.utimesSync(tmp, st.atime, st.mtime) } catch { /* compared by size and the copy time, as before */ }
    fs.renameSync(tmp, to)
  } catch (e) {
    try { fs.rmSync(tmp, { force: true }) } catch { /* nothing to clean */ }
    if (e.code === 'ENOENT') return // the source was renamed away mid-copy: picked up next time
    // One file that can't be read (held open on the share, no permission) is skipped and reported; rethrown,
    // it stopped every backup at that file, so later files were never refreshed.
    acc.failed = (acc.failed || 0) + 1
    if (!acc.firstError) acc.firstError = `${path.basename(from)}: ${e.code || e.message}`
    return
  }
  acc.n++
}
// Which data folder `.local-sync` mirrors. Without it, after a switch from share A to share B the base still
// held A's files, and B going down before the next backup ran offline mode on A's modes and chats as B's
// (merged into B on reconnect). A snapshot of ANOTHER folder is parked in `.previous` (kept, never deleted)
// before a backup of this one; a base with no stamp (older builds) is taken as this folder's, as before.
const BACKUP_SOURCE = path.join(BACKUP_DIR, '.source.json')
function backupSource() {
  try { const d = JSON.parse(readUtf8(BACKUP_SOURCE)).dataDir; return typeof d === 'string' && d ? d : null } catch { return null }
}
function backupIsForOtherFolder() {
  const src = backupSource()
  return !!(src && !sameFolder(src, DATA_DIR))
}

async function runBackup() {
  // The folder is read ONCE: a data-folder switch during the reachability probe made the rest of the run park
  // the old share's snapshot and back up the NEW folder (or run synchronously against a dead share).
  const dir = DATA_DIR
  if (dir === APP_ROOT) return { skipped: 'local' }          // data already lives on this computer
  // Never while offline edits wait to be merged: .local-sync IS the 3-way merge base. Refreshing it to
  // the share's current state made every file the other computer changed look like "changed by me",
  // and "Merge them in" then fast-forwarded the stale offline copy over their work (reproduced).
  // reconcileOffline removes OFFLINE_DIR before its own refresh, so the post-merge backup still runs.
  // Recorded so the GET reports WHY the snapshot is getting old (it used to show the last success only).
  if (fs.existsSync(OFFLINE_META)) { lastBackup = { ...lastBackup, skipped: 'offline-pending' }; return { skipped: 'offline-pending' } }
  try {
    if (!(await dataEntriesPresentAsync(dir))) { lastBackup = { ...lastBackup, error: 'source unreachable', skipped: 'unreachable' }; return { skipped: 'unreachable' } }
    // Offline mode may have started DURING that probe (seeded from this very base): refreshing it now made the
    // other computer's changes look like this one's (see above).
    if (offlineActive || fs.existsSync(OFFLINE_META)) { lastBackup = { ...lastBackup, skipped: 'offline-pending' }; return { skipped: 'offline-pending' } }
    if (DATA_DIR !== dir) return { skipped: 'switched' } // the folder changed during the probe: the next run covers the new one
    if (backupIsForOtherFolder()) {
      const parked = path.join(BACKUP_DIR, '.previous')
      fs.rmSync(parked, { recursive: true, force: true })
      fs.mkdirSync(parked, { recursive: true })
      for (const entry of BACKUP_ENTRIES) {
        const from = path.join(BACKUP_DIR, entry)
        if (fs.existsSync(from)) fs.renameSync(from, path.join(parked, entry))
      }
      console.log('[Backup] the snapshot belonged to', backupSource(), '; parked in .local-sync/.previous')
      // Stamped NOW: from here the base holds only this folder's files. Stamped after the copy, one unreadable
      // file left the old stamp, and the next run deleted the parked snapshot and parked the partial copy.
      writeFileAtomic(BACKUP_SOURCE, JSON.stringify({ dataDir: dir }, null, 2) + '\n')
    }
    const acc = { n: 0 }
    for (const entry of BACKUP_ENTRIES) copyNewer(path.join(dir, entry), path.join(BACKUP_DIR, entry), acc)
    writeFileAtomic(BACKUP_SOURCE, JSON.stringify({ dataDir: dir }, null, 2) + '\n')
    const error = acc.failed ? `${acc.failed} file(s) could not be copied (${acc.firstError})` : null
    lastBackup = { at: new Date().toISOString(), files: acc.n, error, skipped: null }
    return { ok: true, files: acc.n, ...(error ? { error } : {}) }
  } catch (e) { lastBackup = { ...lastBackup, error: e.message }; return { error: e.message } }
}


// ── Offline mode: run from the local snapshot while the share is down ────────
// The auto-backup above keeps `.local-sync/` as a mirror of the shared folder.
// This is the other half: when the share becomes unreachable, the app RUNS from
// a local working copy instead of going dead, and the edits made offline are
// reconciled back into the share on reconnect.
//
// THREE folders, three distinct jobs — do not collapse them:
//   • DATA_DIR (e.g. Y:\)   the shared truth, written only by an explicit merge
//   • .local-sync/          the BASE: last known state of the share, read-only here
//   • .local-offline/       the offline WORKING copy, seeded from the base on entry
// Keeping the base pristine is what makes the reconcile a real 3-way merge: for
// every file we can tell "did I change it?" (offline vs base) apart from "did
// someone else change it?" (share vs base), so a fast-forward never has to be
// guessed at and a genuine conflict is never silently resolved.
const OFFLINE_DIR = path.join(APP_ROOT, '.local-offline')
const OFFLINE_META = path.join(OFFLINE_DIR, '.offline.json')
let offlineActive = false
let datadirSwitching = false
let datadirSwitchedAt = 0 // when the last switch finished (see the DATA_ROUTES guard)
let offlineReconciling = false
let ankiConnectInstallWaiters = null // /api/ankiconnect POST: responses waiting on the running install // /api/offline POST (merge or discard) in progress // /api/datadir POST in progress (one switch at a time)
let offlineSince = null
// Set by the device registry (configureServer): signs a folder just switched to.
let onDataFolderSwitched = () => {}
// The device registry's writer lock is released on exit by ONE hook, registered once (a restarted config re-runs
// configureServer; each run used to add another exit listener).
let releaseDeviceLock = () => {}
let deviceExitHooked = false

// Probing a dead mapped drive is slow (SMB timeouts), and every data request asks.
// Cache the answer briefly so a page load doesn't stack dozens of probes. The
// cache window is ASYMMETRIC on purpose: once the share is known unreachable,
// hold that answer longer (15s) rather than re-probing every 3s — each probe
// still occupies a threadpool worker for up to its own timeout even though it
// no longer blocks the server, and there is no reason to spend four of them
// re-confirming what a request 3 seconds ago already established. A share
// that comes back is still picked up within 15s, well inside the client's own
// 30s /api/offline poll.
let reachCache = { at: 0, ok: false }
const REACH_TTL_ONLINE_MS = 3000
const REACH_TTL_OFFLINE_MS = 15000
async function shareReachable() {
  if (DATA_DIR === APP_ROOT) return true
  const now = Date.now()
  const ttl = reachCache.ok ? REACH_TTL_ONLINE_MS : REACH_TTL_OFFLINE_MS
  if (now - reachCache.at < ttl) return reachCache.ok
  const dir = DATA_DIR
  const ok = await dataEntriesPresentAsync(dir)
  // A probe of the PREVIOUS folder finishing after a switch must not answer for the new one.
  if (DATA_DIR !== dir) return shareReachable()
  reachCache = { at: now, ok }
  return ok
}

// Seed (once) and activate the offline working copy. Returns false when there is
// no snapshot to run from — a machine that joined a share and never completed a
// backup has nothing local, and inventing empty data would be worse than an error.
// The data folder a pending offline copy was made from (null when there is none or it is unreadable).
function offlineCopyDataDir() {
  try { const d = JSON.parse(readUtf8(OFFLINE_META)).dataDir; return d ? path.resolve(d) : null } catch { return null }
}
// A pending offline copy made from a DIFFERENT data folder: never served, merged or discarded here.
// It stays on disk until the user switches back to the folder it belongs to.
// Folder identity the way the OS sees it: Windows and macOS paths are case-insensitive, so a folder
// re-picked as y:\ebiki instead of Y:\Ebiki must not make its own offline copy "foreign".
function sameFolder(a, b) {
  const norm = (p) => { const r = path.resolve(p); return process.platform === 'win32' || process.platform === 'darwin' ? r.toLowerCase() : r }
  return norm(a) === norm(b)
}
function offlineCopyIsForeign() {
  if (!fs.existsSync(OFFLINE_META)) return false
  const owner = offlineCopyDataDir()
  return !!owner && !sameFolder(owner, DATA_DIR)
}

function enterOffline() {
  if (offlineActive) return true
  if (!dataEntriesPresent(BACKUP_DIR)) return false
  // A snapshot of ANOTHER data folder is not this one's data (see backupSource): unreachable is honest.
  if (!fs.existsSync(OFFLINE_META) && backupIsForOtherFolder()) { console.log('[Offline] the local snapshot belongs to', backupSource(), '; not using it for', DATA_DIR); return false }
  // An offline copy left from ANOTHER data folder (the user switched folders with edits pending) is
  // not this folder's data: serving it would show, and then save, one share's files as another's.
  const owner = fs.existsSync(OFFLINE_META) ? offlineCopyDataDir() : null
  if (owner && !sameFolder(owner, DATA_DIR)) { console.log('[Offline] the pending offline copy belongs to', owner, '; not using it for', DATA_DIR); return false }
  try {
    if (!fs.existsSync(OFFLINE_META)) {
      fs.mkdirSync(OFFLINE_DIR, { recursive: true })
      for (const entry of BACKUP_ENTRIES) {
        const from = path.join(BACKUP_DIR, entry)
        if (fs.existsSync(from)) fs.cpSync(from, path.join(OFFLINE_DIR, entry), { recursive: true })
      }
      writeFileAtomic(OFFLINE_META, JSON.stringify({ since: new Date().toISOString(), dataDir: DATA_DIR }, null, 2) + '\n')
      console.log('[Offline] share unreachable. Running from a local copy in .local-offline')
    }
    offlineSince = JSON.parse(readUtf8(OFFLINE_META)).since || new Date().toISOString()
    offlineActive = true
    return true
  } catch (e) { console.log('[Offline] could not start offline mode:', e.message); return false }
}

// The state every data endpoint branches on. Called per request (cheaply), so a
// share that comes back mid-session is picked up without a restart: offline goes
// false immediately, while `.local-offline/` STAYS on disk holding the offline
// edits until the user reconciles or discards them.
// A share that WAS online and fails a probe is usually reconnecting (the computer just woke from sleep, a
// Wi-Fi hop): mapped drives answer again within seconds. Going offline at once made every wake-up a trip
// through offline mode and a "share is back, reload" banner. So the first failure after being online waits up
// to SHARE_WAKE_WAIT_MS, re-probing, before offline mode starts; every request arriving meanwhile shares that
// one wait. A share that stays dead goes offline as before (only the first requests wait).
const SHARE_WAKE_WAIT_MS = 20000
const SHARE_WAKE_PROBE_MS = 2000
let shareWasOnline = false
let shareWakeWait = null
async function dataMode() {
  if (await shareReachable()) { offlineActive = false; shareWasOnline = true; return 'online' }
  if (!offlineActive && shareWasOnline) {
    shareWakeWait ||= (async () => {
      const dir = DATA_DIR
      const until = Date.now() + SHARE_WAKE_WAIT_MS
      while (Date.now() < until && DATA_DIR === dir) {
        await new Promise((r) => setTimeout(r, SHARE_WAKE_PROBE_MS))
        reachCache = { at: 0, ok: false }
        if (await shareReachable()) return true
      }
      return false
    })().finally(() => { shareWakeWait = null })
    if (await shareWakeWait) { offlineActive = false; return 'online' }
    shareWasOnline = false
  }
  return enterOffline() ? 'offline' : 'down'
}

// Walk the offline working copy against the base. `changed` = files this computer
// actually touched while offline (new or differing bytes); anything identical to
// the base is not an edit and is left out of the reconcile entirely.
// Files an earlier, PARTIAL merge already applied (recorded in .offline.json). Merged again on the retry, a kept
// copy was written once more per retry ("-copy2", "-copy3") and a value changed online since was put back to the
// offline one. They no longer count as pending either.
// Keyed by the content hash it had when merged: edited again offline since (the share dropped a second time),
// it is pending again.
const offlineFileHash = (rel) => { try { return crypto.createHash('sha1').update(fs.readFileSync(path.join(OFFLINE_DIR, rel))).digest('hex') } catch { return null } }
function offlineApplied() {
  try { const a = JSON.parse(readUtf8(OFFLINE_META)).applied; return a && typeof a === 'object' && !Array.isArray(a) ? a : {} } catch { return {} }
}
function offlinePendingFiles() {
  const applied = offlineApplied()
  return offlineChangedFiles().filter((r) => !(applied[r] && applied[r] === offlineFileHash(r)))
}
function offlineChangedFiles(rel = '', out = []) {
  const here = path.join(OFFLINE_DIR, rel)
  if (!fs.existsSync(here)) return out
  for (const name of fs.readdirSync(here)) {
    if (!rel && name === '.offline.json') continue
    if (!rel && name === 'cache') continue // never backed up (so every cached clip read as a "change" and paused backups)
    if (/\.\d+\.tmp$/.test(name)) continue // a crashed write's temp file is not a change (it blocked the zero-change cleanup, and Merge copied it to the share)
    const r = rel ? path.join(rel, name) : name
    const abs = path.join(OFFLINE_DIR, r)
    // A dangling link or an entry removed mid-walk threw, and the /api/offline GET never answered: counted as a
    // change instead (never a silent drop).
    let isDir = false
    try { isDir = fs.statSync(abs).isDirectory() } catch { out.push(r); continue }
    if (isDir) { offlineChangedFiles(r, out); continue }
    const base = path.join(BACKUP_DIR, r)
    let same = false
    try { same = fs.existsSync(base) && fs.readFileSync(base).equals(fs.readFileSync(abs)) } catch { same = false }
    if (!same) out.push(r)
  }
  return out
}

function offlineStatus() {
  const has = fs.existsSync(OFFLINE_META)
  const owner = has ? offlineCopyDataDir() : null
  return {
    otherFolder: !!(owner && !sameFolder(owner, DATA_DIR)) ? owner : null, // edits made to a different data folder
    offline: offlineActive,
    // Edits waiting to go back to a share that is up again. NOT a copy from another folder: the
    // banner would offer "Merge them in" and write one share's edits into a different one.
    pending: has && !offlineActive && !(owner && !sameFolder(owner, DATA_DIR)),
    since: has ? offlineSince : null,
    changes: has ? offlinePendingFiles().length : 0,
    dataDir: DATA_DIR,
  }
}

// Push the offline edits back into the share, 3-way. Per changed file:
//   • share missing, or share still identical to the base  → fast-forward (copy)
//   • share ALSO moved since the base                      → true merge via
//     deepMergeInto (JSON deep-merged, non-JSON kept-both), the same
//     nothing-is-dropped rule the join/return merge uses.
// Deletions made offline are deliberately NOT replayed: an absent file is
// indistinguishable from one that was never synced, and re-deleting shared data
// on someone else's behalf is the one unrecoverable move here.
async function reconcileOffline() {
  if (offlineCopyIsForeign()) return { ok: false, code: 'otherFolder', error: 'These offline changes belong to a different shared folder. Switch back to it to merge them.' }
  const acc = { added: 0, merged: 0, keptBoth: 0 }
  const fastForward = []
  // A mode folder that no longer exists on the share under this name, whose mode (same id) lives in another
  // folder there: renamed by another computer. The offline edit goes into THAT folder; copied as it was, it
  // recreated the old folder and the load repair turned it into a ghost duplicate mode (rename undone).
  const modeHomeOnShare = new Map()
  // Ids another computer DELETED (writeModeFolders' tombstones): an offline edit of such a mode re-created its
  // folder on the share, and the mode came back on every computer. Its files are skipped (recorded as applied).
  let shareTombs = null
  const tombstoned = (id) => {
    if (shareTombs === null) {
      shareTombs = new Set()
      try { const t = JSON.parse(readUtf8(path.join(DATA_DIR, 'modes', '.deleted.json'))); if (Array.isArray(t)) t.forEach((x) => { if (x && x.id !== undefined && x.id !== null) shareTombs.add(String(x.id)) }) } catch { /* none */ }
    }
    return id !== undefined && id !== null && shareTombs.has(String(id))
  }
  const offlineIdOf = (dir) => { try { return JSON.parse(readUtf8(path.join(OFFLINE_DIR, 'modes', dir, 'config.json'))).id } catch { return undefined } }
  // The share folder of the offline mode's id, wherever it is now (another computer renamed it), or null.
  const homeOf = (dir) => {
    if (!modeHomeOnShare.has(dir)) {
      let home = null
      const id = offlineIdOf(dir)
      if (id !== undefined && id !== null) {
        try {
          for (const d of fs.readdirSync(path.join(DATA_DIR, 'modes'))) {
            try { if (String(JSON.parse(readUtf8(path.join(DATA_DIR, 'modes', d, 'config.json'))).id) === String(id)) { home = d; break } } catch { /* not a mode */ }
          }
        } catch { /* no modes folder */ }
      }
      modeHomeOnShare.set(dir, home)
    }
    return modeHomeOnShare.get(dir)
  }
  // A folder the share ALSO has, holding ANOTHER mode (both computers made a "Chemistry"): deep-merged, the two
  // unrelated modes fused (the share's id won, fields and templates unioned, knowledge mixed). The offline mode
  // goes to a free folder name instead, and its config gets that name (as an online save's conflict would).
  const clashTarget = new Map() // dir -> the free name used for a clashing offline mode
  const idsClash = (dir) => {
    try {
      const mineId = offlineIdOf(dir)
      const theirId = JSON.parse(readUtf8(path.join(DATA_DIR, 'modes', dir, 'config.json'))).id
      return mineId !== undefined && mineId !== null && theirId !== undefined && theirId !== null && String(mineId) !== String(theirId)
    } catch { return false } // no config on one side: the usual merge
  }
  const freeClashName = (dir) => {
    if (!clashTarget.has(dir)) {
      const taken = new Set(fs.readdirSync(path.join(DATA_DIR, 'modes')).map(folderKey))
      let target = null
      for (let n = 2; n < 1000 && !target; n++) if (!taken.has(folderKey(`${dir} ${n}`))) target = `${dir} ${n}`
      clashTarget.set(dir, target)
    }
    return clashTarget.get(dir)
  }
  // Where an offline mode-folder file goes, checked in this order for EVERY case: the mode's own folder on the
  // share (moved by a rename elsewhere, even when its old name now holds another mode), nowhere if another
  // computer deleted it, a free "<name> N" for a same-name clash, else where it was.
  const redirect = (rel) => {
    const m = rel.match(/^modes[\\/]([^\\/]+)[\\/](.+)$/) // both separators: rel is built with path.join (backslashes on Windows)
    if (!m) return rel
    const dir = m[1]
    const onShare = fs.existsSync(path.join(DATA_DIR, 'modes', dir))
    const clash = onShare && idsClash(dir)
    if (onShare && !clash) return rel // the same mode (or no config to tell): the usual merge
    // Not on the share and not in the BASE: a folder new in the offline copy (a rename or create made HERE);
    // redirecting it into the old folder silently undid that rename.
    const baseHad = fs.existsSync(path.join(BACKUP_DIR, 'modes', dir))
    if (clash || baseHad) {
      const home = homeOf(dir)
      if (home) return path.join('modes', home, m[2])
    }
    if (tombstoned(offlineIdOf(dir))) return null // deleted on another computer: not revived
    if (clash) { const to = freeClashName(dir); return to ? path.join('modes', to, m[2]) : rel }
    return rel
  }
  // Per file: one file that could not be written (read-only on the share, locked by another client, unreadable
  // here) stopped the whole merge at that file, on every retry, and only Discard (losing every edit) got out.
  // The rest is merged now; the offline copy stays until everything went through, and the files already merged are
  // recorded (offlineApplied) so a retry merges only what failed.
  const failed = []
  const applied = {}
  for (const rel0 of offlinePendingFiles()) {
    try {
    const rel = redirect(rel0)
    if (rel === null) { applied[rel0] = offlineFileHash(rel0); console.log('[Offline] not reviving', rel0, '(its mode was deleted on another computer)'); continue }
    const mine = path.join(OFFLINE_DIR, rel0)
    const base = path.join(BACKUP_DIR, rel0)
    const theirs = path.join(DATA_DIR, rel)
    let shareMoved = false
    if (fs.existsSync(theirs)) {
      try { shareMoved = !(fs.existsSync(base) && fs.readFileSync(base).equals(fs.readFileSync(theirs))) } catch { shareMoved = true }
    }
    if (!fs.existsSync(theirs) || !shareMoved) {
      fs.mkdirSync(path.dirname(theirs), { recursive: true })
      // Atomic: this writes the SHARE's real file; a copy cut off by a dropped connection left a truncated
      // config.json there, which every other computer then set aside as corrupt (back to onboarding).
      let bytes = fs.readFileSync(mine)
      // A clashing mode moved to a free folder carries that folder's name (else it was the same name twice).
      const cm = rel0.match(/^modes[\\/]([^\\/]+)[\\/]config\.json$/)
      if (cm && clashTarget.get(cm[1])) {
        try { const c = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, '')); bytes = Buffer.from(JSON.stringify({ ...c, name: clashTarget.get(cm[1]) }, null, 2)) } catch { /* copied as is */ }
      }
      writeFileAtomic(theirs, bytes)
      fastForward.push(rel)
    } else {
      deepMergeInto(mine, theirs, 'this computer offline', acc, fs.existsSync(base) ? base : null)
    }
    applied[rel0] = offlineFileHash(rel0)
    } catch (e) { failed.push(`${rel0} (${e.code || e.message})`) }
  }
  if (failed.length) {
    try {
      const meta = JSON.parse(readUtf8(OFFLINE_META))
      writeFileAtomic(OFFLINE_META, JSON.stringify({ ...meta, applied: { ...offlineApplied(), ...applied } }, null, 2) + '\n')
    } catch (e) { console.log('[Offline] could not record the files already merged:', e.message) }
    console.log('[Offline] could not merge', failed.length, 'file(s):', failed.join(', '))
    throw new Error(`${failed.length} file(s) could not be merged yet and are kept on this computer: ${failed.slice(0, 5).join(', ')}${failed.length > 5 ? ', ...' : ''}. Everything else was merged. Try again once they can be written.`)
  }
  fs.rmSync(OFFLINE_DIR, { recursive: true, force: true })
  offlineActive = false
  offlineSince = null
  reachCache = { at: 0, ok: false }
  await runBackup()   // refresh the base so it matches the share we just wrote
  console.log('[Offline] reconciled', fastForward.length, 'file(s) forward,', acc.merged, 'merged,', acc.keptBoth, 'kept-both')
  return { ok: true, forwarded: fastForward.length, merged: acc.merged + acc.added, keptBoth: acc.keptBoth }
}

// The API key is the ONE piece of the user's state with nowhere else to live:
// everything else they own sits on the share or is mirrored into .local-sync,
// while .env stays machine-local on purpose (a credential must never travel to
// an SMB folder). That made a single bad write PERMANENT, which is exactly what
// happened once. So the last content that HELD keys is kept beside it and a
// .env that has lost its keys heals itself from that copy on the next read, with
// no user step. Both files are machine-local and gitignored, like .env itself.
const ENV_BAK = path.join(ENV_DIR, '.env.bak')         // last content of .env that had keys
const ENV_CLEARED = path.join(ENV_DIR, '.env.cleared') // the user emptied it ON PURPOSE: never heal over that
// Providers the user cleared ON PURPOSE on this computer (JSON array, machine-local).
// The shared-folder pull skips them: without this, clearing a key on a share was
// undone before the response went out, because keys.json still held it and "this
// computer has nothing for that provider" is exactly the pull condition. keys.json
// itself is left alone (it never shrinks - it may be another computer's copy).
const ENV_DECLINED = path.join(ENV_DIR, '.env.declined')
function readDeclined() {
  try { const a = JSON.parse(readUtf8(ENV_DECLINED)); return Array.isArray(a) ? a : [] } catch { return [] }
}
function writeDeclined(list) {
  try {
    if (list.length) writeFileAtomic(ENV_DECLINED, JSON.stringify(list) + '\n') // atomic: a torn list read as [] and the share pull revived every cleared key
    else fs.rmSync(ENV_DECLINED, { force: true })
  } catch { /* best effort */ }
}
const KEY_LOG = path.join(ENV_DIR, 'logs', 'keys.log')  // an audit trail for every key write

const ENV_PROVIDERS = { ANTHROPIC: 'anthropic', OPENAI: 'openai', GEMINI: 'gemini', GROK: 'grok' }
const ENV_VAR = { anthropic: 'ANTHROPIC', openai: 'OPENAI', gemini: 'GEMINI', grok: 'GROK' }

const readEnvFile = (file) => {
  if (!fs.existsSync(file)) return {}
  const keys = {}
  // CRLF too (a .env saved from Notepad): with a "\r" left on each line, `(.*)$` could not reach the
  // end of the line, so every stored key read as missing.
  for (const line of readUtf8(file).split(/\r?\n/)) {
    const match = line.match(/^VITE_(\w+)_API_KEY=(.*)$/)
    if (match && ENV_PROVIDERS[match[1]]) keys[ENV_PROVIDERS[match[1]]] = match[2].trim()
  }
  return keys
}
const hasKeys = (keys) => Object.values(keys).some((v) => v)
// An API key never holds whitespace or a control character; one that does would split into extra .env lines.
const BAD_KEY_CHARS = /[\s\u0000-\u001f\u007f]/

// Rewrite `file` so its API-key lines are exactly `keys`, preserving every OTHER
// line the file already had (it is a real .env and may hold unrelated settings).
function renderEnvFile(file, keys) {
  let existing = []
  if (fs.existsSync(file)) {
    existing = readUtf8(file).split(/\r?\n/)
      .filter((l) => !l.match(/^VITE_\w+_API_KEY=/))
      .filter((l) => l.trim() !== '')
  }
  const keyLines = Object.entries(keys)
    .filter(([, v]) => v)
    .map(([k, v]) => `VITE_${ENV_VAR[k] || k.toUpperCase()}_API_KEY=${v}`)
  return { content: [...existing, ...keyLines].join('\n') + '\n', keyLines }
}

// An audit trail for every key write. Updates get logs/update.log for exactly
// this reason - "it changed on its own" has to be answerable afterwards - and a
// vanished API key was the one event with no record at all, so a real report
// ("my Anthropic key is gone since I rejoined the share") could not be traced to
// the write that did it. PROVIDER NAMES ONLY: a key value must never reach a log.
function logKeys(action, detail) {
  try {
    fs.mkdirSync(path.dirname(KEY_LOG), { recursive: true })
    fs.appendFileSync(KEY_LOG, `${new Date().toISOString()}  ${action}  ${detail}\n`, 'utf-8')
  } catch { /* best effort: a log must never break a save */ }
}

// Keep .env.bak as the safety copy. Mirroring on READ (not only on write) means
// it exists from the first time the app asks for the keys.
// It only ever GROWS. It used to be a straight copy of .env, so a write that
// dropped a provider promptly overwrote the backup with the reduced set - the
// safety net destroyed by the very accident it exists to catch (measured on a
// real machine: .env.bak reduced to a single provider and byte-identical to
// .env, leaving nothing to restore from). It now holds the UNION of the backup
// and what is on disk, so a key can only leave it when the user CLEARS that
// provider on purpose, which is the one case that must not come back.
function mirrorEnv(clearedProviders) {
  try {
    const union = { ...readEnvFile(ENV_BAK), ...readEnvFile(ENV_FILE) }
    for (const prov of clearedProviders || []) delete union[prov]
    const { content } = renderEnvFile(ENV_BAK, union)
    let before = null
    try { before = fs.readFileSync(ENV_BAK, 'utf-8') } catch { /* no backup yet */ }
    if (before !== content) writeFileAtomic(ENV_BAK, content)
  } catch { /* best effort */ }
}

function parseEnv() {
  const keys = readEnvFile(ENV_FILE)
  if (hasKeys(keys)) { mirrorEnv(); return keys }
  // Nothing on disk. Deliberate, or an accident? Only the accident heals -
  // otherwise a key the user removed on purpose would keep coming back.
  if (fs.existsSync(ENV_CLEARED)) return keys
  const backup = readEnvFile(ENV_BAK)
  if (!hasKeys(backup)) return keys
  try {
    // Atomic like every other .env write: a copy cut off midway left half a key, which is not "no key", so the
    // backup never healed it again.
    writeFileAtomic(ENV_FILE, fs.readFileSync(ENV_BAK))
    console.log('[Keys] .env had lost its keys. Restored them from .env.bak')
    logKeys('restored', `from .env.bak: ${Object.keys(backup).join(', ')}`)
    return readEnvFile(ENV_FILE)
  } catch { return backup }
}

// MERGE, never replace. `keys` is what the caller is ASSERTING, not the complete
// desired state of the file: a provider it does not mention is left alone, and a
// provider is deleted ONLY when it arrives NAMED with an empty value (which is
// exactly how the Settings field clears one).
//
// This used to rebuild every VITE_*_API_KEY line out of the argument, so any
// provider missing from the payload was silently erased. The only guard was a
// completely empty object, which meant `{openai: "sk-..."}` - non-empty, so it
// walked straight past the refusal - deleted the user's Anthropic key and left
// no .env.cleared marker behind. That really happened, and because .env.bak was
// a straight copy the backup went with it. A caller holding a partial picture of
// the keys (a page that read them before the other provider was added, a shared
// -folder sync that saw a short read) can no longer destroy what it did not know
// about. Deleting a key now requires SAYING SO.
function writeEnv(keys, opts) {
  const source = (opts && opts.source) || 'api'
  const payload = (keys && typeof keys === 'object') ? keys : {}
  const disk = parseEnv()
  const merged = { ...disk }
  const stored = []
  const cleared = []
  for (const [prov, val] of Object.entries(payload)) {
    if (typeof val !== 'string') continue          // never let a stray non-string delete a key
    // Only the providers this build reads back. An unknown one (a NEWER computer's provider in the shared keys.json)
    // was written as a VITE_<NAME>_API_KEY line that readEnvFile never returns, so every key sync "adopted" it again:
    // .env rewritten and logged on every page load and backup tick, forever. And a name or value holding a line
    // break wrote extra lines into .env (`openai: "sk-x\nVITE_ANTHROPIC_API_KEY=..."` replaced another provider's key
    // with no "cleared" record). API keys never contain whitespace or control characters.
    if (!Object.hasOwn(ENV_VAR, prov)) continue
    const v = val.trim()
    if (BAD_KEY_CHARS.test(v)) continue
    if (v) { if (merged[prov] !== v) stored.push(prov); merged[prov] = v }
    else if (merged[prov]) { cleared.push(prov); delete merged[prov] }
  }
  if (!stored.length && !cleared.length) {
    // Nothing asserted that we did not already have. The old code would have
    // rewritten the file anyway; a no-op write is the moment a bug gets to
    // truncate something, so it simply does not happen now.
    return { ok: true, unchanged: true }
  }
  const { content, keyLines } = renderEnvFile(ENV_FILE, merged)
  writeFileAtomic(ENV_FILE, content) // atomic: a cut-off write left half a key, which is not "no key", so the backup never healed it
  logKeys('write', `source=${source} stored=[${stored.join(' ')}] cleared=[${cleared.join(' ')}] now=[${Object.keys(merged).join(' ')}]`)
  // Mirror whatever survives, minus anything the user just cleared on purpose.
  if (keyLines.length || cleared.length) mirrorEnv(cleared)
  // Record INTENT so the self-heal in parseEnv can tell an empty .env that the
  // user asked for from one that lost its keys some other way.
  try {
    if (keyLines.length) fs.rmSync(ENV_CLEARED, { force: true })
    else if (cleared.length) fs.writeFileSync(ENV_CLEARED, new Date().toISOString() + '\n', 'utf-8')
  } catch { /* best effort */ }
  // Per-provider intent for the shared-folder pull (see ENV_DECLINED): a cleared
  // provider stays declined until a key for it is stored again.
  const declined = readDeclined()
  const nextDeclined = [...new Set([...declined.filter((p) => !stored.includes(p)), ...cleared])]
  if (nextDeclined.join() !== declined.join()) writeDeclined(nextDeclined)
  return { ok: true, stored, cleared }
}

// ── API keys follow the shared folder ───────────────────────────────────────
// .env stays machine-local (it is where the app reads keys from), but a copy
// lives in the shared folder as keys.json so a second computer does not start
// blank and a wiped .env has a source outside this machine. Strictly ADDITIVE,
// in both directions, and it NEVER overwrites a key that already exists:
//   • this computer has a key the share lacks  -> push it up
//   • the share has a key this computer lacks  -> pull it down
//   • both have one for the same provider      -> leave both alone
// A key on THIS machine always wins, so a shared copy can never replace the one
// you are actually using. Skipped entirely when no share is configured or the
// share is unreachable, so it can never block or throw on a dead mapped drive.
// `authoritative` = the user just TYPED this key, so it is the freshest thing in
// the system and replaces the share's entry for that provider. Without it a bad
// key that once reached the share would be permanent: every new computer would
// adopt it and no correction could ever displace it. Background saves are never
// authoritative, so a routine autosave can't clobber another machine's key.
async function syncSharedKeys(opts) {
  const authoritative = !!(opts && opts.authoritative)
  // Which providers the user typed. Authority is per provider: the others still follow the additive rule.
  // (No list, from an older page: every provider, the previous behaviour.)
  const typedProviders = Array.isArray(opts?.providers) && opts.providers.length ? opts.providers : null
  if (DATA_DIR === APP_ROOT) return { skipped: 'no share' }
  if (!(await shareReachable())) return { skipped: 'unreachable' }
  const file = path.join(DATA_DIR, 'keys.json')
  try {
    // parseEnv(), NOT readEnvFile(): this function WRITES what it reads, so it
    // must read through the .env.bak self-heal. Reading the raw file meant a
    // short read here became a short WRITE below - the "never write back what
    // you failed to read" shape, in the one function the guard list missed. The
    // empty-write refusal could not catch it either, because `merged` carries
    // the key just pulled from the share and so is never empty.
    const local = parseEnv()
    // Only a MISSING file is "nothing shared". A read or parse failure (another computer mid-write, a
    // locked or torn file) used to count as {} too, so every local key was "pushed" and keys.json was
    // rewritten with this machine's keys only, dropping the other computers' copies.
    // Same rule as readConfigSettled: retry once (another computer mid-write), and a file that is still
    // not JSON after that is set aside as keys.json.corrupt-<stamp> (kept, never deleted) so sharing can
    // heal; refusing forever meant a new computer never received keys again. An IO error just skips.
    let shared = {}
    const readShared = () => JSON.parse(readUtf8(file)) || {}
    try { shared = readShared() } catch (e) {
      if (e && e.code === 'ENOENT') shared = {}
      else {
        await new Promise((r) => setTimeout(r, 1000))
        try { shared = readShared() } catch (e2) {
          if (e2 && e2.code === 'ENOENT') shared = {}
          else if (e2 instanceof SyntaxError) {
            try { fs.renameSync(file, `${file}.corrupt-${Date.now()}`) } catch { return { skipped: 'unreadable' } }
            console.log('[Keys] shared keys.json was not valid JSON; kept it aside and starting a fresh one')
            shared = {}
          } else { console.log('[Keys] shared keys.json unreadable, sync skipped:', e2 && e2.message); return { skipped: 'unreadable' } }
        }
      }
    }
    if (!shared || typeof shared !== 'object' || Array.isArray(shared)) return { skipped: 'unreadable' }

    // Pull down: only providers this computer has nothing for, and never one the
    // user cleared here on purpose (that would undo the removal they just asked for).
    const merged = { ...local }
    const pulled = []
    const declined = readDeclined()
    for (const [prov, val] of Object.entries(shared)) {
      // Known providers only (writeEnv stores no other): an unknown one was "pulled" again on every sync.
      if (!Object.hasOwn(ENV_VAR, prov) || typeof val !== 'string' || BAD_KEY_CHARS.test(val.trim())) continue
      if (val && typeof val === 'string' && !merged[prov] && !declined.includes(prov)) { merged[prov] = val; pulled.push(prov) }
    }
    if (pulled.length) {
      // Only the ADOPTED providers are asserted. writeEnv merges, so naming just
      // these can never disturb a key this computer already holds, whatever this
      // function believed it read a moment ago.
      const adopted = {}
      for (const prov of pulled) adopted[prov] = merged[prov]
      writeEnv(adopted, { source: 'shared-folder-pull' })
      // Adopting a key from the share is a deliberate new key, so the
      // "cleared on purpose" marker no longer applies.
      try { fs.rmSync(ENV_CLEARED, { force: true }) } catch { /* best effort */ }
      console.log('[Keys] adopted from the shared folder:', pulled.join(', '))
    }

    // Push up: only providers the share has nothing for.
    const out = { ...shared }
    const pushed = []
    for (const [prov, val] of Object.entries(merged)) {
      if (val && (!out[prov] || (authoritative && (!typedProviders || typedProviders.includes(prov)) && out[prov] !== val))) { out[prov] = val; pushed.push(prov) }
    }
    if (pushed.length) {
      // Never publish a set SMALLER than what the share already holds: keys.json
      // is another computer's only copy of its own key. `out` starts from
      // `shared` so it can only grow, but assert it rather than trust it.
      if (Object.keys(out).length >= Object.keys(shared).length) {
        writeFileAtomic(file, JSON.stringify(out, null, 2) + '\n') // readers never see a half-written file
        logKeys('share-push', `providers=[${pushed.join(' ')}]`)
        console.log('[Keys] saved to the shared folder:', pushed.join(', '))
      }
    }
    return { pulled, pushed }
  } catch (e) {
    console.log('[Keys] shared-key sync skipped:', e.message)
    return { error: e.message }
  }
}

// ── Mode folders (modes/<name>/config.json + knowledge/) ─────────────────────────────────────────
// The folder a mode lives in. Windows silently drops trailing dots and spaces from folder names, so
// "Intro to C." was written into "Intro to C" and the save's sweep (which removes every folder the
// payload does not name) then deleted it, knowledge base included. "." and ".." resolved outside the
// mode's own folder (".." wrote a mode config over the data folder's config.json). Device names
// (CON, NUL, COM1...) cannot be folders on Windows. Every name that was already valid maps to itself.
const WIN_RESERVED_NAME = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i
const modeFolderLegacy = (name) => {
  let clean = String(name || '').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '')
  if (WIN_RESERVED_NAME.test(clean)) clean += '_'
  return clean
}
// A very long name (Ebi Studio can write one) made a folder Windows refuses (over 255 characters, or the whole path
// over 260) or Linux/macOS refuse (over 255 BYTES: 86 CJK characters): the save threw and nothing was written. Such a
// name gets a shortened folder plus a hash of the full name, so two long names sharing a beginning never collide.
const MODE_FOLDER_MAX_CHARS = 100
const MODE_FOLDER_MAX_BYTES = 200
function modeFolderName(name, id) {
  let clean = modeFolderLegacy(name)
  if (clean.length > MODE_FOLDER_MAX_CHARS || Buffer.byteLength(clean) > MODE_FOLDER_MAX_BYTES) {
    const hash = crypto.createHash('sha1').update(clean).digest('hex').slice(0, 8)
    let cut = ''
    for (const ch of clean) { const next = cut + ch; if (next.length > 80 || Buffer.byteLength(next) > 180) break; cut = next }
    clean = `${cut.replace(/[. ]+$/, '')} ~${hash}`
  }
  return clean || (id !== undefined && id !== null ? `mode-${id}` : '')
}

// The folder of a mode known only by NAME (the knowledge endpoints). A name with nothing usable in it
// ("???", "...") is saved under mode-<id>, but by name alone it resolved to '' and that mode's knowledge
// base could never be used. Only then, the folder whose saved config carries exactly this name.
function modeFolderForName(modesDir, name) {
  const direct = modeFolderName(name)
  // A long name saved before the shortened folders existed still lives in its full-length folder until its next save.
  const legacy = modeFolderLegacy(name)
  if (direct && legacy && direct !== legacy) {
    try { if (!fs.existsSync(path.join(modesDir, direct)) && fs.statSync(path.join(modesDir, legacy)).isDirectory()) return legacy } catch { /* not there either */ }
  }
  if (direct || !name) return direct
  try {
    for (const d of fs.readdirSync(modesDir)) {
      try { if (JSON.parse(readUtf8(path.join(modesDir, d, 'config.json')))?.name === name) return d } catch { /* not a mode folder */ }
    }
  } catch { /* no modes folder */ }
  return ''
}

// Windows and macOS folders are case-insensitive: "spanish" and "Spanish" are one folder there.
// macOS also ignores Unicode normalization (HFS+ even LISTS names decomposed), so "Español" written composed came
// back from readdir as another name: the folder looked unnamed and an older client's save swept it.
const folderKey = (d) => (process.platform === 'linux' ? d : process.platform === 'darwin' ? d.normalize('NFC').toLowerCase() : d.toLowerCase())

// Persist the whole modes list: one folder per mode, and every other folder removed (a deleted mode).
//   • A RENAMED mode keeps its folder (it is moved to the new name, found by id among the folders
//     about to be removed). Writing the config under the new name and sweeping the old folder used
//     to delete the mode's knowledge base.
//   • Names are compared the way the file system compares them, so a case-only rename on Windows no
//     longer writes into the existing folder and then deletes it as "not named".
//   • deletedIds (the current client always sends it, possibly empty): delete ONLY those modes. A
//     list merely missing a mode is not a deletion: on a shared folder a second computer holding
//     an older list removed modes the first had just created. With no deletedIds (an older build),
//     the historical "absent = deleted" rule still applies.
// Old builds shipped a "Default" TEMPLATE folder (a config with no id). It is skipped when listing and
// never swept, but only that template: a real mode the user NAMED "Default" has an id, and hiding every
// folder called Default made such a mode vanish on the next load, settings and knowledge base included.
function isDefaultTemplate(modesDir, d) {
  if (String(d).toLowerCase() !== 'default') return false
  try { const c = JSON.parse(readUtf8(path.join(modesDir, d, 'config.json'))); return c?.id === undefined || c?.id === null } catch (e) { return e?.code === 'ENOENT' } // unreadable for a moment (SMB lock, a write in flight): not the template, so the listing retries it instead of hiding a real mode
}

// `changedIds` (optional): the modes this save CHANGED. Only those are written; the rest of the list is context
// (conflict checks, what to keep). A whole-list write from one computer put its stale copy of every OTHER mode
// back over what a second computer on the shared folder had just changed (and moved a renamed folder back),
// on every keystroke in Settings. No list = every mode is written, as before (create, delete, rename, repair).
// `renamedIds` (optional): the modes this save RENAMES. With the list present, a mode whose folder is missing
// is moved from its same-id folder ONLY when named here: a stale list still showing the old name (another
// computer renamed it since) moved the folder BACK and undid that rename. It is reported with the folder's
// current name instead, which the client adopts. No list (an older client) = the old behaviour.
// `patches` (optional, { [id]: modePatch }): what a one-mode save CHANGED (src/utils/modePatch.js). That mode's
// config is the one on disk with the patch applied, so fields another computer changed in the SAME mode since this
// page loaded are kept (the page's whole stale copy reverted them). A mode reported as renamed elsewhere gets its
// patch (minus the name) in its current folder: the client then only adopts the name, and its edit is not lost.
// One mode folder's config, read the way every decision below needs it. Only ENOENT (no config, no folder) is
// `missing`; a file that reads but is not JSON is `corrupt` (handled as before: no mode here, the listing sets it
// aside), unless it changed in the last 30 s (another computer's save still landing): that, and every other error
// (an SMB blip, EBUSY, EACCES), is `failed` after one retry. A failed read is never "no mode here": it let a save
// write over another computer's same-named folder, write a whole stale copy instead of a patch, or miss a rename.
function readModeCfgState(modesDir, d) {
  const file = path.join(modesDir, d, 'config.json')
  let error
  for (let attempt = 0; attempt < 2; attempt++) {
    let text
    try { text = readUtf8(file) } catch (e) {
      if (e?.code === 'ENOENT' || e?.code === 'ENOTDIR') return { state: 'missing', cfg: null }
      error = e
      continue
    }
    try { return { state: 'ok', cfg: JSON.parse(text) } } catch (e) {
      let age = 0
      try { age = Date.now() - fs.statSync(file).mtimeMs } catch { age = 0 }
      // A clock running ahead on the computer that wrote it (negative age) must not keep it 'failed' for good.
      if (age >= 30000 || age < -30000) return { state: 'corrupt', cfg: null }
      error = e
    }
  }
  return { state: 'failed', cfg: null, error }
}

function writeModeFolders(modesDir, modes, activeModeId, deletedIds, changedIds, renamedIds, patches) {
  const patchFor = (id) => { const p = patches && typeof patches === 'object' ? patches[idKey(id)] : undefined; return isModePatch(p) ? p : null }
  const cfgState = (d) => readModeCfgState(modesDir, d)
  const readCfg = (d) => { const r = cfgState(d); return r.state === 'ok' ? r.cfg : null }
  const renamed = Array.isArray(renamedIds) ? new Set(renamedIds.map((x) => (x === undefined || x === null ? undefined : String(x)))) : null
  const changed = Array.isArray(changedIds) ? new Set(changedIds.map((v) => (v === undefined || v === null ? undefined : String(v)))) : null
  const isDir = (d) => { try { return fs.statSync(path.join(modesDir, d)).isDirectory() } catch { return false } }
  const targets = modes.map((m) => modeFolderName(m.name, m.id))
  const keep = new Set(['_meta.json', ...fs.readdirSync(modesDir).filter((d) => isDefaultTemplate(modesDir, d)), ...targets].map(folderKey))
  const idOf = (d) => { const r = cfgState(d); return r.state === 'ok' ? r.cfg?.id : undefined }
  // Ids compared as TEXT: a config holding "5" (hand edit, an older merge) is the same mode the client now
  // sends as 5 (the load repair converts it). Strictly, "5" !== 5 looked like ANOTHER computer's folder: a
  // conflict, a rename to "X 2" that left the knowledge base behind, and one more copy on every launch.
  const idKey = (v) => (v === undefined || v === null ? undefined : String(v))
  // Every folder's config read ONCE up front. A folder whose config could not be read (`failed`) may hold any mode:
  // every decision that would have to know whose folder it is (a rename's source, "this mode lives elsewhere",
  // "nobody owns this name") refuses below instead of guessing (`unreadable`, answered 503: try again).
  const scan = new Map()
  for (const d of fs.readdirSync(modesDir)) { if (isDir(d)) scan.set(d, cfgState(d)) }
  const failedDirs = new Set([...scan].filter(([, r]) => r.state === 'failed').map(([d]) => folderKey(d)))
  const unreadable = [] // modes NOT written because a config they depend on could not be read
  const othersUnreadable = (own) => [...failedDirs].some((k) => k !== folderKey(own))
  const leaving = new Map([...scan].filter(([d]) => !keep.has(folderKey(d))).map(([d, r]) => [d, r.state === 'ok' ? r.cfg?.id : undefined]))
  // Each mode's name as saved BEFORE this write, by id, so a rename can carry its chats along (below).
  // Only ids held by ONE folder: the load's duplicate-id repair keeps the id on one of two same-id modes
  // and re-ids the other, and reading "the last folder with id 5" made that look like a rename of the
  // other mode, re-filing all of its chats under this one's name (not undoable: both then share a tag).
  const nameBefore = new Map()
  const idSeenTwice = new Set()
  for (const [, r] of scan) {
    const c = r.state === 'ok' ? r.cfg : null
    if (c && idKey(c.id) !== undefined && typeof c.name === 'string') { const k = idKey(c.id); if (nameBefore.has(k)) idSeenTwice.add(k); nameBefore.set(k, c.name) }
  }
  for (const id of idSeenTwice) nameBefore.delete(id)
  const keptIds = new Set(modes.map((m) => idKey(m.id)))
  // A folder that holds a mode this list does not know (another computer on the shared folder made "Chem"
  // after this one loaded) is NOT overwritten: its config was replaced, that mode vanished everywhere and
  // this one took over its knowledge base. Reported with a free name; the client renames and saves again.
  const conflicts = []
  const takenKeys = new Set([...fs.readdirSync(modesDir), ...targets].map(folderKey))
  const skipped = new Set() // modes NOT written (a name owned by another computer's mode, or a failed folder move)
  const renameFailed = []
  // Ids deleted on purpose (`.deleted.json`, written by the delete sweep below). A second computer still holding
  // a deleted mode re-created its folder on its next save of that mode (a deck pick, a hook), and the mode came
  // back everywhere. Such a mode is not written again; the client drops it (`deletedElsewhere`). New ids are
  // minted from the clock (`mintModeId`), so a real create never hits a tombstone.
  const tombFile = path.join(modesDir, '.deleted.json')
  let tombs = []
  // Only a MISSING file is "none yet". A read that failed otherwise (an SMB lock while another computer renames
  // its temp file) is retried once; still unreadable, no tombstone is written this time (writing the new one alone
  // would erase every earlier one). A damaged (unparsable) file is replaced, as before.
  let tombsReadable = true
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const t = JSON.parse(readUtf8(tombFile)); if (Array.isArray(t)) tombs = t.filter((x) => x && idKey(x.id) !== undefined)
      tombsReadable = true; break
    } catch (e) {
      tombsReadable = e?.code === 'ENOENT' || e instanceof SyntaxError
      if (tombsReadable) break
    }
  }
  const tombIds = new Set(tombs.map((x) => idKey(x.id)))
  const deletedElsewhere = []
  const untouched = new Set() // modes this save did not change: never written, moved or re-tagged
  // The OTHER folders (not `own`, passing `filter`) whose config holds this mode's id. null = one of the candidates
  // could not be read: it may be this mode's home, so the caller refuses instead of guessing.
  const homesOf = (id, own, filter) => {
    const out = []
    for (const d of fs.readdirSync(modesDir)) {
      if (folderKey(d) === folderKey(own) || !filter(d) || !isDir(d)) continue
      const r = cfgState(d)
      if (r.state === 'failed') return null
      if (r.state === 'ok' && idKey(r.cfg?.id) === idKey(id)) out.push(d)
    }
    return out
  }
  // A mode renamed elsewhere: its edit goes into the folder it lives in now (never its name or id: the other computer's).
  // false = that folder's config could not be read now: the mode is reported `unreadable` (503, "try again") and the
  // caller adds NO adopt conflict (adopting a name the save then answered as failed reverted the screen to a stale one).
  const patchHome = (home, mode) => {
    const patch = patchFor(mode.id)
    if (!patch) return true
    const r = cfgState(home)
    // Unreadable now: the edit would be lost without a word. Said instead (the save answers 503; the edit stays only on
    // this page, like any failed save).
    if (r.state === 'failed') { unreadable.push({ id: mode.id, name: mode.name, dir: home }); skipped.add(idKey(mode.id)); return false }
    const cfg = r.state === 'ok' ? r.cfg : null
    if (!cfg || idKey(cfg.id) !== idKey(mode.id)) return true
    const own = (p) => p[0] !== 'name' && p[0] !== 'id'
    try { writeFileAtomic(path.join(modesDir, home, 'config.json'), JSON.stringify(applyModePatch(cfg, { set: patch.set.filter((e) => own(e.path)), unset: patch.unset.filter(own) }), null, 2)) } catch (e) { console.log('[Modes] could not save the edit into', JSON.stringify(home), e.message) }
  }
  // One teaching record per deck (2026-12-13): a record may not TAKE a deck another record on disk already holds (a
  // new record, or one whose deck changed). Records that already share a deck (older data, an older build) still save
  // their edits; the one-time migration sorts those out. Refused = `deckTaken`, the rest of the save goes on.
  const deckTaken = []
  const onDiskRecords = [...scan].filter(([, r]) => r.state === 'ok' && r.cfg && typeof r.cfg === 'object').map(([, r]) => r.cfg)
  const deletingIds = new Set((Array.isArray(deletedIds) ? deletedIds : []).map(idKey))
  const takesHeldDeck = (mode, target) => {
    const p = patchFor(mode.id)
    const set = p ? p.set.find((e) => e.path.length === 1 && e.path[0] === 'ankiDeck') : null
    const deck = set ? set.value : mode.ankiDeck
    if (typeof deck !== 'string' || !deck) return null
    // Its own copy on disk: by id, or (the load's id repair) the id-less config in the folder it saves to.
    const inFolder = scan.get(target) || [...scan].find(([d]) => folderKey(d) === folderKey(target))?.[1] // case/NFC-blind like every folder compare here
    const idless = inFolder && inFolder.state === 'ok' && inFolder.cfg && typeof inFolder.cfg === 'object'
      && (inFolder.cfg.id === undefined || inFolder.cfg.id === null || inFolder.cfg.id === '') ? inFolder.cfg : null
    const mine = onDiskRecords.find((c) => idKey(c.id) === idKey(mode.id)) || idless
    if (mine && String(mine.ankiDeck || '').toLowerCase() === deck.toLowerCase()) return null
    const holder = recordForDeck(onDiskRecords.filter((c) => idKey(c.id) !== idKey(mode.id) && !deletingIds.has(idKey(c.id))), deck)
    return holder ? { id: mode.id, name: mode.name, deck, heldBy: holder.id } : null
  }
  modes.forEach((mode, i) => {
    if (changed && !changed.has(idKey(mode.id))) { untouched.add(idKey(mode.id)); return }
    const taken = takesHeldDeck(mode, targets[i])
    if (taken) { console.log('[Modes] not writing', JSON.stringify(mode.name), '(its deck has a record already)'); deckTaken.push(taken); skipped.add(idKey(mode.id)); return }
    const dir = path.join(modesDir, targets[i])
    const ownState = fs.existsSync(dir) ? cfgState(targets[i]) : { state: 'missing', cfg: null }
    // The folder this name maps to exists but its config could not be read: it may be another computer's mode, so
    // writing here could take over its folder and knowledge base. Not written; the save answers 503 (try again).
    const refuse = (why) => {
      console.log('[Modes] not writing', JSON.stringify(mode.name), `(${why})`)
      unreadable.push({ id: mode.id, name: mode.name, previous: nameBefore.get(idKey(mode.id)) ?? null, dir: targets[i] })
      skipped.add(idKey(mode.id))
    }
    if (ownState.state === 'failed') { refuse('its folder\'s config could not be read'); return }
    const owner = ownState.state === 'ok' ? ownState.cfg?.id : undefined
    // Anything but "the folder is this mode's own, under the name it already has" has to know which folder holds
    // which mode (a rename's source, a mode living elsewhere, whose name this is). One unreadable folder may be the
    // answer, so such a save is refused while it stays unreadable, never guessed (a duplicate folder, a lost rename).
    const plainWrite = idKey(owner) !== undefined && idKey(owner) === idKey(mode.id) && (!nameBefore.has(idKey(mode.id)) || nameBefore.get(idKey(mode.id)) === mode.name)
    if (!plainWrite && othersUnreadable(targets[i])) { refuse('another mode folder could not be read'); return }
    // Foreign also when the owner is in the list but NOT being written (a one-mode save): another computer
    // renamed that mode INTO this name, and writing here took over its folder and knowledge base.
    // And in a WHOLE-list save (no changedIds: create, delete, repair) ANY other mode's folder is foreign: a
    // stale list still naming that mode by its old name wrote over it (knowledge base and all). Only a save
    // that changes BOTH modes (a real swap) may move one into the other's folder.
    // Two names of one payload that map to ONE folder ("CON" and "CON_") are a conflict for the later one.
    const dupTarget = targets.findIndex((t2, j) => j < i && folderKey(t2) === folderKey(targets[i])) >= 0
    if (dupTarget || (idKey(owner) !== undefined && idKey(owner) !== idKey(mode.id) && (!keptIds.has(idKey(owner)) || (!changed && !idSeenTwice.has(idKey(owner))) || (changed && !changed.has(idKey(owner)))))) {
      // (An id held by TWO folders is the load repair re-iding one of them: that folder is its own.)
      // Not a rename by this save, and this mode already lives in another folder: another computer renamed it (and
      // reused the old name for another mode). It ADOPTS that name; answered as a plain clash it became "<old> 2",
      // which then moved the renamed folder and left its hooks, grammar log and Discover history under the new name.
      if (!dupTarget && idKey(mode.id) !== undefined && !(renamed && renamed.has(idKey(mode.id)))) {
        const homes = homesOf(mode.id, targets[i], () => true)
        if (homes === null) { refuse('another mode folder could not be read'); return }
        if (homes.length === 1) {
          let homeName = homes[0]
          try { homeName = JSON.parse(readUtf8(path.join(modesDir, homes[0], 'config.json'))).name || homes[0] } catch { /* the folder name */ }
          if (patchHome(homes[0], mode) === false) return
          conflicts.push({ id: mode.id, name: mode.name, suggested: homeName, adopt: true })
          skipped.add(idKey(mode.id))
          return
        }
      }
      let suggested = null
      for (let n = 2; n < 1000 && !suggested; n++) {
        const cand = `${mode.name} ${n}`
        const key = folderKey(modeFolderName(cand, mode.id))
        if (!takenKeys.has(key)) { suggested = cand; takenKeys.add(key) }
      }
      conflicts.push({ id: mode.id, name: mode.name, suggested: suggested || `${mode.name} ${Date.now()}` })
      console.log('[Modes] not overwriting', JSON.stringify(targets[i]), '(it belongs to mode', owner, 'which this list does not know)')
      skipped.add(idKey(mode.id))
      return
    }
    // The target exists but holds NO mode (the old id-less "Default" template, a folder a knowledge upload made,
    // a config set aside as corrupt): the renamed mode's own folder must still move in, or its knowledge base
    // stayed behind in the old folder. The id-less folder is parked beside it, never deleted.
    if (fs.existsSync(dir) && idKey(owner) === undefined && idKey(mode.id) !== undefined) {
      const same = [...leaving].filter(([, id]) => idKey(id) === idKey(mode.id))
      if (same.length === 1) {
        const parked = `${targets[i]} (parked ${new Date().toISOString().slice(0, 10)} ${Date.now() % 100000})`
        try {
          fs.renameSync(dir, path.join(modesDir, parked)); keep.add(folderKey(parked))
          // Its id-less config set aside too: listed, it came back as a ghost mode on every launch (re-id'd, and
          // its conflict pushed the user's real mode of that name to "... 3").
          // Only a config that READ as id-less: one that could not be read (locked on the share) may be another
          // computer's mode, and setting it aside would hide that mode everywhere.
          const pc = path.join(modesDir, parked, 'config.json')
          let idless = false
          try { const c = JSON.parse(readUtf8(pc)); idless = !c || c.id === undefined || c.id === null } catch { idless = false }
          if (idless) fs.renameSync(pc, pc + '.parked')
        } catch (e) { console.log('[Modes] could not park', JSON.stringify(targets[i]), e.message) }
      }
    }
    if (!fs.existsSync(dir) && mode.id !== undefined && mode.id !== null) {
      // Only an UNAMBIGUOUS rename: two folders sharing this id (modes made on two computers by an older
      // build) cannot tell which one this is, and guessing overwrote the other mode.
      const sameId = [...leaving].filter(([, id]) => idKey(id) !== undefined && idKey(id) === idKey(mode.id))
      const prev = sameId.length === 1 ? sameId[0][0] : undefined
      let prevName = prev
      if (prev !== undefined) { try { prevName = JSON.parse(readUtf8(path.join(modesDir, prev, 'config.json'))).name || prev } catch { /* the folder name */ } }
      // A folder whose own config already names THIS target is only misnamed (a rename whose config write failed,
      // a hand rename, an older build's folder rule): it is moved as before. "Adopting" its name, which is the
      // mode's current name, repeated the same conflict on every save and the mode was never written again.
      const misnamed = prev !== undefined && folderKey(modeFolderName(prevName, mode.id)) === folderKey(targets[i])
      if (prev !== undefined && renamed && !renamed.has(idKey(mode.id)) && !misnamed) {
        keep.add(folderKey(prev)); leaving.delete(prev)
        if (patchHome(prev, mode) === false) return
        conflicts.push({ id: mode.id, name: mode.name, suggested: prevName, adopt: true }) // this same mode, renamed elsewhere
        skipped.add(idKey(mode.id))
        return
      }
      if (prev !== undefined) {
        try {
          fs.renameSync(path.join(modesDir, prev), dir)
          leaving.delete(prev)
          console.log('[Modes] renamed folder', JSON.stringify(prev), '→', JSON.stringify(targets[i]))
        } catch (e) {
          // The move failed (Windows refuses while a file inside is open: an editor, antivirus, a share
          // lock). Writing the new folder anyway left TWO folders with this id (a ghost copy of the mode,
          // the knowledge base on only one), and without explicit deletes the old one was swept with its
          // knowledge base. Leave this mode exactly as it was and report it; the client restores the name.
          console.log('[Modes] could not move the renamed mode\'s folder:', e.message)
          keep.add(folderKey(prev)); leaving.delete(prev)
          renameFailed.push({ id: mode.id, name: mode.name, previous: nameBefore.get(idKey(mode.id)) ?? null })
          skipped.add(idKey(mode.id))
          return
        }
      }
    }
    // This mode already lives in ANOTHER folder that stays (another computer renamed it; this list is older):
    // creating this one made a second folder with the same id and no knowledge base. Reported with the
    // folder's current name, which the client adopts.
    if (!fs.existsSync(dir) && idKey(mode.id) !== undefined) {
      const found = homesOf(mode.id, targets[i], (d) => keep.has(folderKey(d)))
      if (found === null) { refuse('another mode folder could not be read'); return }
      const home = found[0]
      if (home) {
        let homeName = home
        try { homeName = JSON.parse(readUtf8(path.join(modesDir, home, 'config.json'))).name || home } catch { /* the folder name */ }
        if (patchHome(home, mode) === false) return
        conflicts.push({ id: mode.id, name: mode.name, suggested: homeName, adopt: true })
        skipped.add(idKey(mode.id))
        return
      }
    }
    if (!fs.existsSync(dir) && tombIds.has(idKey(mode.id))) {
      console.log('[Modes] not re-creating deleted mode', JSON.stringify(mode.name), mode.id)
      deletedElsewhere.push({ id: mode.id, name: mode.name })
      skipped.add(idKey(mode.id))
      return
    }
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    const patch = patchFor(mode.id)
    // The copy on disk the patch applies to. Unreadable now: writing the page's whole (stale) copy instead would
    // revert what another computer changed, so nothing is written (503: the user is told to try again).
    const disk = cfgState(targets[i])
    if (disk.state === 'failed') { refuse('its config could not be read for the edit'); return }
    // A damaged config is kept beside the new one (as the listing does), never silently overwritten.
    if (disk.state === 'corrupt') {
      const file = path.join(dir, 'config.json')
      try { fs.renameSync(file, file + '.corrupt-' + new Date().toISOString().replace(/[:.]/g, '-')) } catch (e) { console.log('[Modes] could not set aside a damaged config:', e.message) }
    }
    const onDisk = patch && disk.state === 'ok' ? disk.cfg : null
    writeFileAtomic(path.join(dir, 'config.json'), JSON.stringify(onDisk && idKey(onDisk.id) === idKey(mode.id) ? applyModePatch(onDisk, patch) : mode, null, 2))
  })
  const explicit = Array.isArray(deletedIds) ? new Set(deletedIds.map(idKey)) : null
  const removeFailed = []
  const sweptFailed = [] // folders the sweep could not read (kept)
  const deletedFound = new Set() // explicitly deleted ids whose folder was found (and removed or reported)
  for (const d of fs.readdirSync(modesDir)) {
    if (keep.has(folderKey(d)) || !isDir(d)) continue
    // A folder whose config cannot be read now is never removed (it may be a mode this list does not know).
    if (cfgState(d).state === 'failed') { sweptFailed.push(d); continue }
    if (explicit) {
      const id = idOf(d)
      if (idKey(id) === undefined || !explicit.has(idKey(id)) || keptIds.has(idKey(id))) continue
      deletedFound.add(idKey(id))
      if (!tombIds.has(idKey(id))) { tombIds.add(idKey(id)); tombs.push({ id, at: Date.now() }) }
    }
    // One folder that cannot go (a knowledge file open in an editor on Windows: EBUSY/EPERM) no longer stops the
    // sweep: thrown, it skipped the tombstones of the modes ALREADY removed (another computer then re-created them),
    // the active-mode record, and answered the whole save as failed. It is logged and reported; the rest goes on.
    try { fs.rmSync(path.join(modesDir, d), { recursive: true, force: true }) } catch (e) {
      console.log('[Modes] could not remove the folder of a deleted mode', JSON.stringify(d), e.message)
      removeFailed.push(d)
    }
  }
  // A delete whose mode was not found while a folder could not be read: that folder may BE the mode. Answered 503 (the
  // client keeps the mode and says "try again"); answered ok, the mode vanished here and came back on the next load.
  if (explicit && sweptFailed.length) {
    for (const id of explicit) {
      if (id === undefined || keptIds.has(id) || deletedFound.has(id) || tombIds.has(id)) continue
      unreadable.push({ id, name: '', dir: sweptFailed[0] })
    }
  }
  if (!tombsReadable) console.log('[Modes] deleted-mode record unreadable; not updated this time')
  if (explicit && tombs.length && tombsReadable) {
    try { writeFileAtomic(tombFile, JSON.stringify(tombs.slice(-500))) } catch (e) { console.log('[Modes] could not record deleted ids:', e.message) }
  }
  writeFileAtomic(path.join(modesDir, '_meta.json'), JSON.stringify({ activeModeId })) // atomic: a torn read failed another computer's whole modes load
  // A renamed mode keeps its chats: they are tagged with the mode NAME, the Discover learner profile reads
  // only chats tagged with the current name, and a chat keeps its tag on save, so after a rename every
  // earlier chat silently dropped out of that mode's profile. Best effort; never fails the modes save.
  try {
    // A name still used by a mode in this list keeps its chats (a swap, or the repair case above).
    const namesNow = new Set(modes.map((m) => m.name))
    // Not a rename that was REFUSED (the name belongs to another computer's mode): its chats moved to that mode.
    const renames = modes.filter((m) => !skipped.has(idKey(m.id)) && !untouched.has(idKey(m.id)) && nameBefore.has(idKey(m.id)) && nameBefore.get(idKey(m.id)) !== m.name && !namesNow.has(nameBefore.get(idKey(m.id)))).map((m) => [nameBefore.get(idKey(m.id)), m.name])
    const chatsDir = path.join(path.dirname(modesDir), 'chats')
    if (renames.length && fs.existsSync(chatsDir)) {
      const map = new Map(renames)
      for (const f of fs.readdirSync(chatsDir)) {
        if (!f.endsWith('.json')) continue
        try {
          const file = path.join(chatsDir, f)
          const chat = JSON.parse(readUtf8(file))
          if (chat && typeof chat.mode === 'string' && map.has(chat.mode)) writeFileAtomic(file, JSON.stringify({ ...chat, mode: map.get(chat.mode) }, null, 2))
        } catch { /* one unreadable chat must not stop the rest */ }
      }
    }
  } catch (e) { console.log('[Modes] could not re-tag chats after a rename:', e.message) }
  return { conflicts, renameFailed, deletedElsewhere, removeFailed, unreadable, deckTaken }
}

// The answer to a POST /api/modes body ({ status, body }), out of the route so it can be tested.
function modesPostAnswer(bodyStr, modesDir) {
  let data
  try { data = JSON.parse(bodyStr) } catch (e) { return { status: 400, body: { error: e.message } } }
  // A body without a modes list wrote nothing, yet answered { ok: true }: the change looked saved.
  if (!data || typeof data !== 'object' || !Array.isArray(data.modes) || data.modes.some((m) => !m || typeof m !== 'object' || Array.isArray(m))) return { status: 400, body: { error: 'expected { modes: [...] }' } }
  // REFUSE an empty modes write. The sweep DELETES every folder not named in the payload, so `{modes: []}` would
  // erase all of the user's modes AND their knowledge bases, unrecoverably. The client holds an empty list only
  // when the modes READ failed (it falls back to an in-memory default mode), and any deck picker then posts that
  // emptiness. A real "delete a mode" always sends the remaining ones, and the app never lets the last mode go,
  // so a legitimate save is never empty. Same clobber shape as the /api/keys guard.
  if (data.modes.length === 0) {
    console.log('[Modes] refused an empty write that would have deleted every mode folder')
    return { status: 409, body: { error: 'refused: empty modes list' } }
  }
  try {
    const written = writeModeFolders(modesDir, data.modes, data.activeModeId, data.deletedIds, data.changedIds, data.renamedIds, data.patches)
    const unreadable = written?.unreadable || []
    // A mode NOT written because a config it depends on could not be read (an SMB blip, a lock): 503, so the client
    // says "try again" (a refused rename shows its old name again); the rest of the save is reported as usual.
    return { status: unreadable.length ? 503 : 200, body: { ok: !unreadable.length, conflicts: written?.conflicts || [], renameFailed: written?.renameFailed || [], deletedElsewhere: written?.deletedElsewhere || [], removeFailed: written?.removeFailed || [], unreadable, deckTaken: written?.deckTaken || [] } }
  } catch (e) {
    // The body was valid: anything thrown here is the disk (EBUSY, EIO, a dead share), never the request (was 400).
    return { status: 503, body: { error: e.message } }
  }
}

// A config.json that EXISTS but cannot be read or parsed (a half-written file, a lock, a short SMB read)
// is NOT an empty config. Reporting it as {} made the client think this was a first run: onboarding came
// back and the autosave wrote defaults over the real file. `ok: false` lets the GET answer 503 instead,
// which the client already treats as "unreachable" (autosave off, banner shown, file left alone).
function readConfigChecked() {
  // Only ENOENT is "no config": existsSync is false on ANY stat error (an SMB blip, EPERM), and a save merging its
  // changed keys onto that {} shrank config.json to just those keys.
  const file = dataPath('config.json')
  try { return { ok: true, data: JSON.parse(readUtf8(file)) } }
  catch (e) {
    if (e && e.code === 'ENOENT') return { ok: true, data: {} }
    return { ok: false, error: e.message, corrupt: e instanceof SyntaxError }
  }
}

// What the GET serves. A failed read is retried for about a second first: another computer on the
// share (an older build writes in place) may be mid-write, which settles on its own. After that:
//   • still an IO error (lock, short read) → not ok, the GET answers 503 and a reload recovers;
//   • the file really is not JSON → it is moved aside as config.json.corrupt-<stamp> (kept, never
//     deleted) and the app continues as a fresh config. Without this, one bad file would lock the
//     app behind the "unreachable" banner on every launch with no way out.
async function readConfigSettled() {
  let r = readConfigChecked()
  for (let i = 0; i < 4 && !r.ok; i++) {
    await new Promise((ok) => setTimeout(ok, 250))
    r = readConfigChecked()
  }
  if (r.ok || !r.corrupt) return r
  const file = dataPath('config.json')
  const kept = `${file}.corrupt-${new Date().toISOString().replace(/[:.]/g, '-')}`
  try {
    fs.renameSync(file, kept)
    console.log('[Config] config.json was not valid JSON; kept it as', path.basename(kept), 'and started fresh:', r.error)
    return { ok: true, data: {} }
  } catch (e) {
    return { ok: false, error: `${r.error} (could not set it aside: ${e.message})` }
  }
}

function readConfig() {
  const r = readConfigChecked()
  return r.ok ? r.data : {}
}

// Write-then-rename so a reader (possibly another computer on the shared folder) never sees a
// half-written file, and an interrupted write (share dropped, app closed) cannot leave a truncated
// one behind. If the rename is refused (antivirus/indexer lock on Windows), fall back to a plain write.
// Used for every whole-file data write: config, chats, mode configs, deck notes, Discover blobs.
// The temp name is unique per WRITE, not only per process: two computers on one shared folder can run servers with
// the SAME process id (Windows reuses small numbers), and two same-instant saves of config.json then wrote ONE temp
// file; the first rename took the other computer's text and the second fell back to a plain, non-atomic write.
// Still digits before ".tmp", the shape every sweep and merge skips (/\.\d+\.tmp$/). A function declaration (hoisted),
// like writeFileAtomic itself.
function atomicTmpName(file) {
  return `${file}.${process.pid}${String(crypto.randomInt(0, 1e6)).padStart(6, '0')}.tmp`
}
function writeFileAtomic(file, text) {
  const tmp = atomicTmpName(file)
  // A failed TEMP write (disk full, quota, share gone) throws WITHOUT touching the real file: falling back
  // to a plain write there truncated it first (O_TRUNC), leaving an empty config.json or mode config.
  try { fs.writeFileSync(tmp, text, 'utf-8') } catch (e) {
    try { fs.rmSync(tmp, { force: true }) } catch { /* nothing to clean */ }
    throw e
  }
  try { fs.renameSync(tmp, file) } catch {
    try { fs.rmSync(tmp, { force: true }) } catch { /* nothing to clean */ }
    fs.writeFileSync(file, text, 'utf-8')
  }
}

// Merges over what is on disk, so it must never merge over a FAILED read: readConfig's {} fallback
// made a torn or locked file look empty, and the save then replaced it with just the new keys.
// Is HEAD on PUBLISHED history? (Same rule as launch.ps1 Test-HeadPublished / launch.sh head_published.)
// Published = on ANY value origin/master has had (its reflog): an earlier fetch (the launcher's, a try refused
// as dirty) already moved the ref, and checking only its last value refused forever. Plus every commit HEAD was
// set to FROM the remote (a clone does not log origin/master's first value). `extra`: one more remote value.
function headPublished(git, extra, cb) {
  git(['reflog', 'show', '--format=%H', 'refs/remotes/origin/master'], (eRl, rlOut) => {
    git(['reflog', 'show', '--format=%H %gs', 'HEAD'], (eHl, hlOut) => {
      const fromRemote = eHl ? [] : String(hlOut || '').split(/\r?\n/).slice(0, 500)
        .filter((l) => /^[0-9a-f]+ (clone:|reset: moving to FETCH_HEAD\s*$|(pull[^:]*|merge [0-9a-f]{7,}): Fast-forward\s*$)/.test(l)).map((l) => l.split(' ')[0])
      const cands = [...new Set([...(eRl ? [] : String(rlOut || '').split(/\s+/).slice(0, 200)), ...fromRemote, extra].filter(Boolean))]
      const tryNext = (i) => {
        if (i >= cands.length) { cb(false); return }
        git(['merge-base', '--is-ancestor', 'HEAD', cands[i]], (ePub) => { if (ePub) tryNext(i + 1); else cb(true) })
      }
      tryNext(0)
    })
  })
}

const isConfigPatch = (v) => !!v && typeof v === 'object' && !Array.isArray(v)

const CONFIG_RECHECK_MS = 1200 // after a config save: long enough for another computer's same-instant write to land
const CONFIG_RECHECKS = 3
function writeConfig(data) {
  if (!isConfigPatch(data)) throw new TypeError('config.json takes an object of settings')
  const r = readConfigChecked()
  if (!r.ok) throw new Error(`config.json could not be read (${r.error}); not overwriting it`)
  // Nested per-provider / per-model maps merge one level deep (see src/utils/configDiff.js).
  const merged = mergeConfigPatch(r.data, data)
  const file = dataPath('config.json')
  writeFileAtomic(file, JSON.stringify(merged, null, 2) + '\n')
  // Another computer merging into the same file in the same instant wrote over this change (see lostConfigPatch).
  // Looked at again a moment later, in the same file only (a folder switch or offline change ends it); a re-apply
  // can itself meet another write, so up to CONFIG_RECHECKS times.
  const recheck = (left) => {
    const t = setTimeout(() => {
      try {
        if (dataPath('config.json') !== file) return
        const now = readConfigChecked()
        if (!now.ok) return
        const again = lostConfigPatch(r.data, merged, now.data)
        if (!again) return
        writeFileAtomic(file, JSON.stringify(mergeConfigPatch(now.data, again), null, 2) + '\n')
        console.log('[Config] re-applied a change another computer overwrote:', Object.keys(again).join(', '))
        if (left > 1) recheck(left - 1)
      } catch (e) { console.log('[Config] could not re-check the saved settings:', e.message) }
    }, CONFIG_RECHECK_MS + Math.floor(Math.random() * 400))
    if (t.unref) t.unref()
  }
  recheck(CONFIG_RECHECKS)
}

// May this request reach an /api route? Every handler parses its body as JSON whatever the
// Content-Type says, so a web page on ANY site could send a "simple" text/plain POST to
// localhost:3000 with no CORS preflight: it cannot read the reply, but the side effect happens
// (a /api/modes POST naming one mode deletes every other mode folder; /api/datadir repoints the
// data folder). And plugin middlewares run BEFORE Vite's own allowedHosts check, so a DNS-rebound
// domain pointing at 127.0.0.1 would reach them too. Two rules, neither of which any real caller
// breaks: the page and the overlay are same-origin, and the Electron main process, the launch
// scripts and curl send no Origin at all.
//   1. Host must be a loopback name (the server listens on loopback only).
//   2. An Origin, when present, must be this same host. 'null' (sandboxed frames, file pages) fails.
// The loopback names live in src/server/hostGuard.js (shared with the built app's guard).

// Folder name for a deck's progress log. Anki subdecks are named "Parent::Child", and ":" is not allowed
// in a Windows file name, so the progress log of every subdeck failed to save (mkdir ENOENT) and
// "Generate Insights" silently did nothing for it. "::" becomes "--", other characters Windows refuses
// become "_", trailing dots/spaces go. A name that was already valid maps to ITSELF, so existing
// folders are found exactly as before. Also can never climb out of decks/ (no separators, no "..").
const deckDirName = (deck) => {
  const n = String(deck || '').replace(/::/g, '--').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, '')
  return !n || n === '.' || n === '..' ? '_' : n
}

function apiRequestAllowed(headers = {}) {
  // The Host as the URL parser reads it (lowercased, default port dropped): the Origin is compared with THIS, so
  // "LOCALHOST:3000" or "localhost:80" from a real caller are not refused for their spelling (src/server/hostGuard.js).
  const h = parseHost(headers.host)
  if (!h.empty && !h.ok) return false
  const hostKey = h.key
  // Requests a browser makes on behalf of ANOTHER site. An <img src="http://localhost:3000/api/...">
  // carries no Origin at all, so without this any web page could make this server spawn a
  // PowerShell (/api/ankiconnect) or git (/api/update) process per tag, hundreds at once. Every
  // current browser sends Sec-Fetch-Site; the app and overlay send "same-origin", a typed URL
  // "none", and Electron main / the launch scripts / curl send nothing, so real callers still pass.
  if (crossSiteFetch(headers)) return false
  // Only fetch()/sendBeacon ("empty") or a typed URL ("document") may reach the API. An <img>, <audio>
  // or stylesheet URL inside rendered content is SAME-origin and so passed the check above: an image tag
  // in a shared-deck card or an injected reply could fire /api calls (each spawning a process) at will.
  const dest = String(headers['sec-fetch-dest'] || '').toLowerCase()
  if (dest && dest !== 'empty' && dest !== 'document') return false
  const origin = headers.origin
  if (origin === undefined) return true
  try {
    const o = new URL(String(origin))
    // A proxy name (EBIKI_EXTRA_HOSTS) is an HTTPS proxy: its page's Origin is https.
    const okProto = h.extra ? o.protocol === 'https:' : (o.protocol === 'http:' || o.protocol === 'https:')
    return okProto && !!hostKey && o.host === hostKey
  } catch { return false }
}

// Ebi's pictures (see configureServer). `sharp` is optional: without it the originals are served.
const ebiImages = createEbiImages({
  srcDir: path.join(SELF_DIR, 'public', 'assets', 'shrimp'),
  cacheDir: path.join(SELF_DIR, '.cache', 'ebi'),
  loadSharp: () => import('sharp').then((m) => m.default || m),
  log: (m) => console.log('[Ebi images]', m),
})

function apiPlugin() {
  return {
    name: 'api-plugin',
    // `vite preview` of a build: Ebi's pictures still resolve (the /api routes exist only on the dev server).
    configurePreviewServer(server) { server.middlewares.use(ebiImages.middleware) },
    configureServer(server) {
      // A rejected promise nobody handled (an async middleware throwing outside its try) is FATAL on current
      // Node: the dev server exited and every window lost its backend. Logged instead; registered once.
      if (!globalThis.__ebikiRejectionGuard) {
        globalThis.__ebikiRejectionGuard = true
        process.on('unhandledRejection', (err) => console.error('[Server] unhandled rejection (kept running):', err?.stack || err))
        // An uncaught exception still ends the server (Node's own behavior), but says so with a FATAL marker first:
        // the update rollback (scripts/update-guard.mjs) counts a crash only with this line AND a non-zero exit, never
        // a stack the server logged while it kept running.
        process.on('uncaughtException', (err) => {
          try { console.error('[ebiki-fatal]', err?.stack || err) } catch { /* the exit below still happens */ }
          process.exit(1)
        })
      }
      // Decode every /api request body as UTF-8 BEFORE any handler reads it. The handlers below
      // build their body with `body += chunk`, which decodes each network chunk on its own, so a
      // multi-byte character (é, ñ, 日) that straddles a chunk boundary turned into U+FFFD and was
      // then SAVED that way: into chats, mode configs, knowledge files and notes sent to Anki.
      // Measured: a 600 KB body of accented text came through with 7 corrupted characters.
      // setEncoding routes the stream through a StringDecoder, which carries a split character
      // over to the next chunk. Every handler reads text, so nothing here wants raw bytes.
      // Registered FIRST so it runs ahead of every /api handler.
      server.middlewares.use('/api', (req, res, next) => {
        if (!apiRequestAllowed(req.headers)) {
          console.log('[API] refused a cross-site request:', req.method, req.originalUrl || req.url, 'origin=', req.headers.origin, 'host=', req.headers.host)
          res.statusCode = 403
          res.end('{"error":"forbidden"}')
          return
        }
        // Vite's server.headers do not reach these hand-written routes. An /api URL OPENED as a page (a same-origin link
        // in a reply is "document", which the guard lets through) must never render as HTML: no sniffing a reply that
        // lacks a Content-Type, never framed, and sandboxed (no script, no same-origin) if a browser does render it.
        // Nothing in the app loads /api as a page or into an element; every caller fetches.
        res.setHeader('X-Content-Type-Options', 'nosniff')
        res.setHeader('X-Frame-Options', 'DENY')
        res.setHeader('Content-Security-Policy', "sandbox; frame-ancestors 'none'")
        next()
      })
      // Vite's own "open this file in your editor" route (a dev convenience) sits OUTSIDE /api, so any
      // website could fire it with an <img src="http://localhost:3000/__open-in-editor?file=…">. Nothing
      // in Ebiki uses it; same rules as /api.
      server.middlewares.use('/__open-in-editor', (req, res, next) => {
        if (!apiRequestAllowed(req.headers)) { res.statusCode = 403; res.end('forbidden'); return }
        next()
      })
      // ── THE BUILT APP (src/server/builtApp.js) ─────────────────────────────
      // A shortcut launch (EBIKI_AUTO_EXIT=1, or EBIKI_BUILT=1; EBIKI_BUILT=0 turns it off) serves the PAGE from an
      // optimized build whose stamp matches the code as it is now; everything else (/api, art, public files, dev
      // pages) stays with the dev server. No matching build: this session runs as before and one is made in the
      // background (low priority, into BUILD_TMP, swapped in whole) for the next start. Decided ONCE at start: a page
      // never mixes a build with dev modules. A manual `npm run dev` never serves a build (hot reload stays).
      const builtWanted = process.env.EBIKI_BUILT === '1' || (process.env.EBIKI_AUTO_EXIT === '1' && process.env.EBIKI_BUILT !== '0')
      const buildDir = path.join(SELF_DIR, BUILD_DIR)
      const fsDeps = { fs, path, crypto }
      let servingBuilt = false
      let appBuilding = null
      const startAppBuild = (why) => {
        if (appBuilding || !builtWanted) return appBuilding
        const fp = sourceFingerprint(SELF_DIR, fsDeps)
        const tmp = path.join(SELF_DIR, BUILD_TMP)
        let log = null
        try { fs.mkdirSync(path.join(SELF_DIR, 'logs'), { recursive: true }); log = fs.openSync(path.join(SELF_DIR, 'logs', 'app-build.log'), 'w') } catch { /* no log */ }
        console.log(`[Ebiki] building the optimized app in the background (${why})`)
        appBuilding = new Promise((resolve) => {
          let child
          try {
            child = spawn(process.execPath, [path.join(SELF_DIR, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--logLevel', 'warn'], {
              cwd: SELF_DIR, windowsHide: true, stdio: ['ignore', log ?? 'ignore', log ?? 'ignore'],
              env: { ...process.env, EBIKI_BUILD_OUT: BUILD_TMP, EBIKI_AUTO_EXIT: '', EBIKI_BUILT: '' },
            })
          } catch (e) { try { if (log != null) fs.closeSync(log) } catch { /* closed */ } console.log('[Ebiki] app build could not start:', e.message); resolve(false); return }
          try { os.setPriority(child.pid, os.constants.priority.PRIORITY_BELOW_NORMAL) } catch { /* keep normal */ }
          // A build outliving this server (auto-exit, a restart after an update) is orphaned: nothing would ever swap
          // its result in, and the next server's own build wrote into the SAME temp folder at the same time.
          const stopBuild = () => { try { child.kill() } catch { /* gone */ } }
          process.once('exit', stopBuild)
          const closeLog = () => { try { if (log != null) fs.closeSync(log) } catch { /* closed */ } log = null }
          child.on('error', (e) => { process.removeListener('exit', stopBuild); closeLog(); console.log('[Ebiki] app build failed to run:', e.message); resolve(false) })
          child.on('exit', (code) => {
            process.removeListener('exit', stopBuild)
            closeLog()
            // The code may have changed while it built: stamp only what it was built from.
            if (code === 0 && sourceFingerprint(SELF_DIR, fsDeps) === fp && fs.existsSync(path.join(tmp, 'index.html'))) {
              try {
                fs.writeFileSync(path.join(tmp, STAMP_FILE), fp)
                // This session serves the OLD build: its pages still load the old hashed files (lazy screens).
                if (servingBuilt) carryOldAssets(buildDir, tmp, fsDeps)
                fs.rmSync(buildDir, { recursive: true, force: true })
                fs.renameSync(tmp, buildDir)
                console.log('[Ebiki] optimized app ready for the next start')
                resolve(true)
                return
              } catch (e) { console.log('[Ebiki] app build could not be put in place:', e.message) }
            } else console.log(`[Ebiki] app build not used (exit ${code})`)
            try { fs.rmSync(tmp, { recursive: true, force: true }) } catch { /* next time */ }
            resolve(false)
          })
        }).finally(() => { appBuilding = null })
        return appBuilding
      }
      if (builtWanted) {
        let stamp = ''
        try { stamp = fs.readFileSync(path.join(buildDir, STAMP_FILE), 'utf8').trim() } catch { /* no build yet */ }
        const fp = sourceFingerprint(SELF_DIR, fsDeps)
        servingBuilt = !!stamp && stamp === fp && fs.existsSync(path.join(buildDir, 'index.html'))
        console.log(servingBuilt ? '[Ebiki] serving the optimized app' : '[Ebiki] no optimized app for this code yet: this session runs on the dev server')
        if (!servingBuilt) {
          const t = setTimeout(() => startAppBuild(stamp ? 'the code changed' : 'first start'), 15000) // after the start's own rush
          if (t.unref) t.unref()
        }
      }
      server.middlewares.use((req, res, next) => {
        if (!servingBuilt || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
        const file = builtFileFor((req.url || '').split('?')[0], buildDir, path)
        if (!file) return next()
        // Runs before Vite's host check: a DNS-rebound site must not read the build (builtRequestAllowed).
        if (!builtRequestAllowed(req.headers)) {
          console.log('[Ebiki] refused a built-app request:', req.method, req.url, 'host=', req.headers.host, 'site=', req.headers['sec-fetch-site'])
          res.statusCode = 403
          res.end('forbidden')
          return
        }
        fs.readFile(file, (err, buf) => {
          if (err) { next(); return }
          res.setHeader('Content-Type', contentTypeOf(file))
          // The page: always asked again (it names this build's files). Build files have hashed names: kept for good.
          res.setHeader('Cache-Control', file.endsWith('index.html') ? 'no-cache' : 'public, max-age=31536000, immutable')
          res.setHeader('X-Frame-Options', 'DENY')
          res.setHeader('Content-Security-Policy', "frame-ancestors 'none'")
          res.setHeader('X-Content-Type-Options', 'nosniff')
          res.end(req.method === 'HEAD' ? undefined : buf)
        })
      })

      // One size cap for every /api body (src/server/bodyLimit.js): 413 before a handler reads a runaway body.
      server.middlewares.use('/api', limitBody())
      server.middlewares.use('/api', (req, _res, next) => { try { req.setEncoding('utf8') } catch { /* already consumed */ } next() })

      // Auto-backup timer: mirror the shared data folder to this computer every
      // 10 minutes (and once ~20s after start). Unref'd so it never holds the
      // process open; cleared when the dev server closes.
      const backupTimer = setInterval(() => { runBackup().catch(() => {}); syncSharedKeys().catch(() => {}) }, 10 * 60 * 1000)
      if (backupTimer.unref) backupTimer.unref()
      // Unref'd like the interval above: this hook also runs under vitest, where a
      // live 20s handle kept the test process from exiting ("something prevents
      // Vite server from exiting") and would mask a real hang from the timer below.
      const firstBackup = setTimeout(() => { runBackup().catch(() => {}); syncSharedKeys().catch(() => {}) }, 20000)
      if (firstBackup.unref) firstBackup.unref()
      server.httpServer?.once('close', () => { clearInterval(backupTimer); clearTimeout(firstBackup) })

      // ── Keep Anki's sync toast off the top of Ebiki (Windows) ─────────────
      // Anki pops a frameless ALWAYS-ON-TOP "Collection sync complete." popup after every sync,
      // which floats over Ebiki for a second or two. It is an open upstream bug
      // (ankitects/anki#4188) with no Anki setting to turn it off, so a tiny helper demotes the
      // popup out of the topmost band as it appears. See scripts/anki-toast-behind.ps1 for the
      // safety rules - it can only ever touch Qt TOOLTIP windows, and it does nothing at all while
      // Anki is the foreground app.
      //
      // Owned by the DEV SERVER rather than by Electron because it has to cover BOTH launch modes:
      // the app window and the browser tab. The server is the only thing both share, and its
      // lifetime is already the app's lifetime.
      let toastGuard = null
      const stopToastGuard = () => {
        if (!toastGuard || toastGuard.killed) return
        try {
          if (process.platform === 'win32') spawn('taskkill', ['/F', '/T', '/PID', String(toastGuard.pid)], { shell: true }).on('error', () => {})
          else toastGuard.kill()
        } catch { /* best effort */ }
        toastGuard = null
      }
      // VITEST runs the whole config too, and a live child process there keeps the test runner from
      // ever exiting ("something prevents Vite server from exiting"). Nothing under test wants a
      // window watchdog, so it is skipped outright - and unref()'d below in any case, so it can
      // never be the reason a Node process stays alive.
      if (process.platform === 'win32' && !process.env.VITEST) {
        try {
          const guardScript = path.resolve('scripts/anki-toast-behind.ps1')
          if (fs.existsSync(guardScript)) {
            toastGuard = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', guardScript], {
              stdio: 'ignore', windowsHide: true,
            })
            toastGuard.unref()
            toastGuard.on('exit', () => { toastGuard = null })
            toastGuard.on('error', (e) => { console.warn('[Anki toast] guard could not start:', e.message); toastGuard = null })
            console.log('[Anki toast] guard running, pid', toastGuard.pid)
          }
        } catch (e) {
          console.warn('[Anki toast] guard could not start:', e.message)   // never fatal
        }
        // Covers Ctrl+C on a manual `npm run dev` as well as the auto-exit path below.
        process.on('exit', stopToastGuard)
        process.on('SIGINT', () => { stopToastGuard(); process.exit(0) })
        process.on('SIGTERM', () => { stopToastGuard(); process.exit(0) })
      }

      // Set to the auto-exit shutdown when the shortcut owns this server (a restart request uses it).
      let requestShutdown = null
      // ── Shortcut launches own their lifetime (EBIKI_AUTO_EXIT=1) ──────────
      // The Desktop / Start Menu shortcut starts this server HIDDEN, so nothing
      // on screen says it is still running: closing the tab left it alive for
      // days. That is how a server kept serving a vite.config.js from BEFORE an
      // update (the config file is deliberately watch-ignored, see server.watch
      // below, so Vite never restarts itself when it changes) and kept crashing
      // on a bug that was already fixed on disk. So a shortcut-started server
      // now shuts itself down once no browser tab is talking to it. A manual
      // `npm run dev` sets no flag and lives until you stop it - that is the
      // supported way to run a second copy on purpose.
      //
      // The tab announces itself; absence of the announcement ends the server.
      // Both endpoints always exist (a manual run just ignores them); only the
      // timer below is gated, so the client never needs to know which it is.
      let lastBeat = 0        // last /api/alive from a real browser tab
      let byeAt = 0           // last /api/bye beacon (a tab closing OR reloading)
      // The BUILT app has no HMR socket: its pages open this small WebSocket instead and get the same ping
      // (platform.serverPings; src/server/aliveSocket.js). The overlay never opens one.
      const aliveSocket = createAliveSocket(server.httpServer, apiRequestAllowed)
      const pingPages = () => {
        try { (server.hot || server.ws).send({ type: 'custom', event: 'ebiki:ping' }) } catch { /* no client connected */ }
        aliveSocket.ping()
      }
      server.middlewares.use('/api/alive', (req, res) => {
        // GET is read-only on purpose: "is a tab actually checking in?" is the
        // first question to ask when a server exits (or refuses to) unexpectedly.
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          // updateRunning: the launchers skip their own update check while Settings is updating (two npm installs
          // in one node_modules could break it).
          res.end(JSON.stringify({ autoExit: process.env.EBIKI_AUTO_EXIT === '1', lastBeatAgoMs: lastBeat ? Date.now() - lastBeat : null, updateRunning }))
          return
        }
        lastBeat = Date.now(); res.statusCode = 204; res.end()
      })
      // POST only: sendBeacon posts, and a stray GET (someone opening the URL)
      // must not be able to announce that the app closed.
      server.middlewares.use('/api/bye', (req, res) => { if (req.method === 'POST') byeAt = Date.now(); res.statusCode = 204; res.end() })
      if (process.env.EBIKI_AUTO_EXIT === '1') {
        // A BACKGROUND tab is throttled by the browser to roughly one beat per
        // minute, so the silent-idle window has to be far longer than the 5s
        // beat; the explicit goodbye beacon is what makes a real close fast.
        const IDLE_MS = 150000     // no beat at all -> the tab is gone
        const BYE_MS = 10000       // goodbye beacon -> wait for a reload to re-announce
        // Generous: a first cold start has to transform a very large App.jsx
        // before the tab it opened can run anything, and exiting under a browser
        // that is still loading would look exactly like a broken app.
        const STARTUP_MS = 300000  // the browser never connected at all
        const startedAt = Date.now()
        let exiting = false
        const shutdown = (why) => {
          if (exiting) return
          exiting = true
          console.log(`[Ebiki] ${why}. Shutting the dev server down (started by the shortcut).`)
          noteUpdateExit(APP_ROOT, bootSha, why) // an intentional exit is never counted as a failed update start
          // Kill the overlay TREE, never `taskkill /IM electron.exe` - that would
          // take down every other Electron app on the machine.
          try {
            if (overlayProcess && !overlayProcess.killed) {
              if (process.platform === 'win32') spawn('taskkill', ['/F', '/T', '/PID', String(overlayProcess.pid)], { shell: true }).on('error', () => {})
              else overlayProcess.kill()
            }
            // An UNTRACKED overlay (left by a crashed earlier server) is ours too, and held Alt+Q forever
            // with no server behind it. Found by its command line like the toggle's DELETE; detached so the
            // sweep finishes after this process exits.
            if (process.platform === 'win32') {
              const orphanKill = "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'electron.exe' -and $_.CommandLine -like '*main.cjs*' -and $_.CommandLine -like '*--overlay*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"
              spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', orphanKill], { windowsHide: true, stdio: 'ignore', detached: true }).on('error', () => {}).unref()
            }
          } catch { /* best effort - we are leaving anyway */ }
          stopToastGuard()
          setTimeout(() => process.exit(0), 1500)   // hard stop: close() can hang on a held socket
          Promise.resolve(server.close()).then(() => process.exit(0)).catch(() => process.exit(0))
        }
        // NEVER leave on suspicion alone. Both signals below can be wrong about a
        // tab that is still open: a goodbye may come from ONE of several tabs,
        // and silence may just be a hidden tab whose timers the browser throttled
        // to about one tick a minute. So a suspicion only starts a PROBE - a ping
        // down Vite's HMR socket, which a throttled tab still answers at once
        // (message handlers are not throttled the way timers are). Nobody answers,
        // nobody is there. The overlay window never registers for this ping, so it
        // can't hold the server open by itself.
        const PROBE_MS = 4000
        let probeAt = 0
        requestShutdown = shutdown
        const lifeTimer = setInterval(() => {
          const now = Date.now()
          // Never mid-update: closing the window during one killed git (a left-behind index.lock broke every
          // later update) or orphaned npm. The update's own watchdog bounds this; the check resumes after.
          if (updateRunning) { probeAt = 0; return }
          if (!lastBeat) { if (now - startedAt > STARTUP_MS) shutdown('the browser never connected'); return }
          // A goodbye only counts when no tab has checked in since: a RELOAD fires
          // the same beacon and then immediately beats again from the new page.
          const closed = byeAt > lastBeat && now - byeAt > BYE_MS
          const silent = now - lastBeat > IDLE_MS
          if (!closed && !silent) { probeAt = 0; return }
          if (!probeAt) {
            probeAt = now
            pingPages()
            return
          }
          if (now - probeAt < PROBE_MS) return          // give them a moment to answer
          if (lastBeat > probeAt) { probeAt = 0; return }  // someone answered: still in use
          shutdown(closed ? 'the last tab was closed' : 'no browser tab left')
        }, 2000)
        if (lifeTimer.unref) lifeTimer.unref()
        server.httpServer?.once('close', () => clearInterval(lifeTimer))
      }

      // Auto-backup status / manual trigger
      server.middlewares.use('/api/sync-backup', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method === 'POST') { const r = await runBackup(); res.end(JSON.stringify({ ...r, ...lastBackup, dir: BACKUP_DIR, enabled: DATA_DIR !== APP_ROOT })) }
        else { res.end(JSON.stringify({ enabled: DATA_DIR !== APP_ROOT, dir: BACKUP_DIR, ...lastBackup })) }
      })

      // Offline mode status + reconcile. GET reports whether we're running from
      // the local copy, or whether offline edits are waiting for a share that is
      // back up. POST reconciles them into the share (or discards them) — the
      // share is still only ever written by an explicit user action, exactly like
      // the join/return merge.
      server.middlewares.use('/api/offline', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method === 'GET') {
          try {
          await dataMode()
          let st = offlineStatus()
          // Share back and the offline copy holds NO edits (a slow probe entered offline mode, nothing was
          // changed): nothing to merge, so it goes. Left in place it paused backups for good (runBackup skips
          // while it exists) and the UI had no Merge/Discard to offer for 0 changes. offlineChangedFiles counts
          // an unreadable file as changed, so an error never makes this drop real edits.
          if (st.pending && st.changes === 0 && !offlineReconciling) { // never under a running merge
            try { fs.rmSync(OFFLINE_DIR, { recursive: true, force: true }); offlineSince = null; runBackup().catch(() => {}) } catch { /* next poll */ } // backups resume now, not in 10 min
            st = offlineStatus()
          }
          res.end(JSON.stringify(st))
          } catch (e) { res.statusCode = 500; res.end(JSON.stringify({ error: e.message })) } // always an answer
          return
        }
        if (req.method !== 'POST') { res.statusCode = 405; res.end(''); return }
        let body = ''
        req.on('data', (c) => { body += c })
        req.on('end', async () => {
          // One reconcile at a time: a double click (or the bar in two windows) merged the same offline copy
          // into the share twice at once, and a Discard could delete it mid-merge.
          if (offlineReconciling) { res.statusCode = 409; res.end(JSON.stringify({ code: 'busy', error: 'The offline changes are already being merged. Wait for it to finish.' })); return }
          offlineReconciling = true
          try {
            const discard = !!JSON.parse(body || '{}').discard
            // A foreign copy (another share's pending edits) is neither merged nor discarded from here.
            if (!fs.existsSync(OFFLINE_META) || offlineCopyIsForeign()) { res.end(JSON.stringify({ ok: true, nothing: true })); return }
            if (discard) {
              fs.rmSync(OFFLINE_DIR, { recursive: true, force: true })
              offlineActive = false; offlineSince = null
              runBackup().catch(() => {}) // Settings said "backup paused" until the next timer run
              res.end(JSON.stringify({ ok: true, discarded: true }))
              return
            }
            if (!(await shareReachable())) { res.statusCode = 409; res.end(JSON.stringify({ code: 'unreachable', error: 'The shared folder is still unreachable.' })); return }
            // Merging edits made to one share into ANOTHER folder (the user switched data folders with
            // offline edits pending) would write that share's files into the wrong place.
            const owner = offlineCopyDataDir()
            if (owner && !sameFolder(owner, DATA_DIR)) { res.statusCode = 409; res.end(JSON.stringify({ code: 'otherFolder', error: `These offline changes were made to ${owner}, not the current data folder. Switch back to that folder to merge them, or discard them.` })); return }
            res.end(JSON.stringify(await reconcileOffline()))
          } catch (e) { res.statusCode = 400; res.end(JSON.stringify({ error: e.message })) }
          finally { offlineReconciling = false }
        })
      })

      // ── App update (git) ────────────────────────────────────────────────
      // GET  → is a newer version on the remote? (fast: local HEAD vs the remote
      //        branch head via `git ls-remote`, no object download). reachable:
      //        false when git is missing or the network is down.
      // POST → git pull --ff-only, then npm install; report restartRequired.
      // All git runs in APP_ROOT (wherever the app was installed), never a fixed
      // path. `available:false` also covers "git not installed" so the UI degrades.
      // git must never be able to BLOCK this request, and there are two ways it can.
      // A credential prompt: Git Credential Manager opens a GUI and waits forever,
      // and nothing here would ever see it - on a machine where that fires the
      // request simply never comes back. And a network that neither answers nor
      // refuses, which the per-call timeout covers. Both are shut off explicitly
      // rather than hoped about, because the symptom (a request that hangs) is
      // indistinguishable from the app being broken.
      const GIT_ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never', GIT_ASKPASS: 'echo', SSH_ASKPASS: 'echo' }
      const git = (args, cb, timeout = 15000) => execFile('git', args, { cwd: APP_ROOT, timeout, windowsHide: true, env: GIT_ENV }, cb)
      // ── The update rollback (scripts/update-guard.mjs, plan docs/plans/2026-12-16-update-rollback.md) ──
      // `skipped`: the release this computer rolled back (short sha); `rolledBack`: { old, new } while its line is due.
      const rollbackFacts = () => {
        const out = { skipped: null, rolledBack: null }
        try { const s = JSON.parse(readUtf8(path.join(APP_ROOT, '.update-skip'))); if (/^[0-9a-f]{7,}$/.test(s?.sha || '')) out.skipped = s.sha.slice(0, 7) } catch { /* no pin */ }
        try { const r = JSON.parse(readUtf8(path.join(APP_ROOT, '.update-previous'))); if (r?.state === 'rolledBack') out.rolledBack = { old: String(r.old || '').slice(0, 7), new: String(r.new || '').slice(0, 7) } } catch { /* no record */ }
        return out
      }
      // The guard: the known-good copy in .update-guard/ once armed, else this version's scripts/ (which works: it is
      // the one running). Its arm runs from scripts/ always: that copy is what gets saved.
      const guardScript = (fromCopy) => {
        const copy = path.join(APP_ROOT, '.update-guard', 'update-guard.mjs')
        return fromCopy && fs.existsSync(copy) ? copy : path.join(SELF_DIR, 'scripts', 'update-guard.mjs')
      }
      const runGuard = (args, cb, fromCopy = true) => execFile(process.execPath, [guardScript(fromCopy), ...args], { cwd: APP_ROOT, timeout: 60000, windowsHide: true, env: { ...process.env, EBIKI_GUARD_APP: APP_ROOT } }, (e) => { if (e) console.warn('[Update] guard:', String(e.message || e).split('\n')[0]); cb && cb() })
      // Can this machine restart ITSELF after an update? An update only really lands on a
      // restart (the dev server can't reload vite.config.js or new deps live), and "close and
      // reopen it yourself" is exactly the step a non-technical user skips, so the app offers
      // to do it. Only possible when the shortcut owns the server's lifetime (EBIKI_AUTO_EXIT,
      // so it exits with the last page and frees port 3000) and the launcher is there to start
      // the new one. Anything else falls back to the manual wording.
      let updateRunning = false   // one `git pull` + `npm install` at a time (see the POST below)
      const RELAUNCH_VBS = path.join(APP_ROOT, 'launch-ebiki.vbs')
      const RELAUNCH_PS1 = path.join(APP_ROOT, 'scripts', 'relaunch.ps1')
      const canSelfRestart = () => process.platform === 'win32' && process.env.EBIKI_AUTO_EXIT === '1' &&
        fs.existsSync(RELAUNCH_VBS) && fs.existsSync(RELAUNCH_PS1)
      // What the page tells the update rollback (src/server/updateHealth.js, tested): machine-local, desktop only, not a
      // data route (it must answer with the shared folder down).
      server.middlewares.use('/api/update-health', createUpdateHealthRoute({ appRoot: APP_ROOT, startSha: () => bootSha }))
      server.middlewares.use('/api/update', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        const sub = (req.url || '').split('?')[0].replace(/\/+$/, '') || '/'
        // POST /api/update/restart — hand the relaunch to a DETACHED helper and answer at once.
        // It can't be done in-process: this server is what has to die first, so the thing that
        // starts the next one must outlive it. relaunch.ps1 waits for port 3000 to go quiet
        // (the client closes its window as soon as this responds) and then runs the ordinary
        // launcher, so the restart is the same code path as a normal shortcut click.
        if (sub === '/restart') {
          if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return }
          if (!canSelfRestart()) { res.end(JSON.stringify({ ok: false, error: 'restart not available here' })); return }
          // A launch attempt, for the update rollback's watcher: a new launcher that never starts a server is a failure.
          try { if (fs.existsSync(path.join(APP_ROOT, '.update-guard'))) fs.writeFileSync(path.join(APP_ROOT, '.update-guard', 'attempt'), new Date().toISOString()) } catch { /* best effort */ }
          try {
            spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', RELAUNCH_PS1],
              { cwd: APP_ROOT, detached: true, stdio: 'ignore', windowsHide: true }).on('error', (e) => console.warn('[Update] relaunch helper failed:', e.message)).unref()
            console.log('[Update] relaunch helper spawned')
            res.end(JSON.stringify({ ok: true }))
            // Leave by ourselves: another window or tab still beating kept this (old) server alive, so the
            // helper gave up and the launcher reopened the OLD code (and skipped the pending npm install).
            if (requestShutdown) setTimeout(() => requestShutdown('a restart was requested'), 1500)
          } catch (e) {
            res.end(JSON.stringify({ ok: false, error: String(e.message || e).slice(0, 300) }))
          }
          return
        }
        // 'master' is the release branch we publish to; compare against it
        // regardless of which local branch this clone happens to sit on.
        if (req.method === 'GET') {
          // ANSWER, whatever happens. A request that never completes is worse than
          // one that fails: the browser eventually rejects the fetch with a bare
          // "Failed to fetch", which says nothing a user can act on and leaves the
          // card dead. Every exit below goes through send(), and the watchdog wins
          // if some future git call finds a way to hang anyway.
          let answered = false
          // Whatever has been learned so far. The watchdog used to answer with just
          // `{gitAvailable, reachable:false}` - no sha, no version - so a caller that
          // needed to know WHICH commit this is (the post-update verification, and
          // the version line) got a reply carrying nothing it could use, and kept
          // asking. Local facts are known long before the network is; send them.
          let known = {}
          const send = (payload) => {
            if (answered) return
            answered = true
            clearTimeout(watchdog)
            res.end(JSON.stringify(payload))
          }
          const watchdog = setTimeout(() => send({ ok: true, gitAvailable: true, reachable: false, ...known }), 25000)
          // ?local=1 skips the network entirely. Verifying an update only needs to
          // know which commit is checked out NOW, and asking GitHub for that costs a
          // round trip that can take 25s on a bad connection - which is what turned
          // "Checking whether the update landed..." into a freeze.
          const localOnly = /[?&]local=1/.test(req.originalUrl || req.url || '')
          // What a PERSON can read. A bare commit sha ("you are on version 0a84d36")
          // is an identifier, not a version: it does not say how old the copy is,
          // and two of them cannot be compared by eye. This project ships from
          // master with no tags, so the release date IS the version, and the commit
          // count is a build number that only ever goes up. The sha stays alongside
          // for the times an exact answer is wanted.
          // Counted only when the history is real: an older installer linked ZIP
          // folders with --depth 1, and a shallow repo would report "build 1".
          // %cd with --date=format: renders the commit's OWN stored timezone, so it is
          // the same string on every machine. The version used to be assembled on the
          // client with new Date().getFullYear()/getMonth()/getDate(), which are
          // LOCAL-time methods: the identical commit then showed as 2026.08.28 here
          // and 2026.08.29 to anyone far enough east, so two people on the same build
          // could not agree on what they were running. Measured both ways.
          // (--date=format-local: is the one that converts to the viewer; never use it
          // here.) %cI is still sent for anything that wants the precise instant.
          // Ebiki's OWN checkout only: a ZIP copy with no .git inside another repository (a home-folder
          // dotfiles repo) reported and "updated" THAT repository. Same guard in both launchers.
          if (!fs.existsSync(path.join(APP_ROOT, '.git'))) { send({ ok: true, gitAvailable: false }); return }
          git(['log', '-1', '--date=format:%Y.%m.%d', '--format=%H|%cI|%cd'], (e1, local) => {
            if (e1) { send({ ok: true, gitAvailable: false }); return }
            const [headSha, headDate, headVersion] = String(local || '').trim().split('|')
            const shallow = fs.existsSync(path.join(APP_ROOT, '.git', 'shallow'))
            git(['rev-list', '--count', 'HEAD'], (e2, countOut) => {
              const build = (!shallow && !e2) ? parseInt(String(countOut || '').trim(), 10) || null : null
              // Which branch this clone sits on. Updates ALWAYS track master, so a
              // copy parked on anything else compares its HEAD against origin/master
              // forever: permanently "an update is available", and permanently unable
              // to apply it, because a fast-forward from another branch is not a
              // thing. Naming the branch is what lets the UI say so instead of
              // offering an update that cannot work.
              git(['rev-parse', '--abbrev-ref', 'HEAD'], (e4, branchOut) => {
                const branch = e4 ? '' : String(branchOut || '').trim()
                // TWO different things, and both are wanted. `appVersion` is the DECLARED
                // version from package.json - a number a person can say out loud and ask
                // someone else about. The rest is the DERIVED build identity, which is
                // correct by construction on every machine and needs nobody to remember
                // anything. Keeping both means a forgotten bump is never invisible: two
                // builds that wrongly claim the same 1.1.0 still differ by date, build
                // number and sha. Read per request, so a pull is reflected without a
                // restart of this file's own logic.
                let appVersion = ''
                try { appVersion = JSON.parse(readUtf8(path.join(APP_ROOT, 'package.json'))).version || '' } catch { /* no package.json = no declared version */ }
                const base = { current: (headSha || '').slice(0, 7), currentDate: headDate || '', version: headVersion || '', appVersion, build, branch, onMaster: branch === 'master', restartPending: !!(bootSha && headSha && headSha.trim() !== bootSha) }
                known = base
                if (localOnly) { send({ ok: true, gitAvailable: true, reachable: null, ...base }); return }
                git(['ls-remote', 'origin', 'refs/heads/master'], (e3, remoteOut) => { // exact ref: "master" also matches "*/master"
                  if (e3) { send({ ok: true, gitAvailable: true, reachable: false, ...base }); return }
                  const localSha = (headSha || '').trim()
                  const remoteSha = ((remoteOut || '').trim().split(/\s+/)[0]) || ''
                  // Reachable, but master is not there: the branch was renamed or removed.
                  // Reporting "no update" would be a lie that hides it forever.
                  if (!remoteSha) { send({ ok: true, gitAvailable: true, reachable: true, remoteMissing: true, updateAvailable: false, ...base }); return }
                  const answer = (available, more = {}) => send({ ok: true, gitAvailable: true, reachable: true, updateAvailable: available, ...base, remote: remoteSha.slice(0, 7), canRestart: canSelfRestart(), ...rollbackFacts(), ...more })
                  if (remoteSha === localSha) { answer(false); return }
                  // The update rollback pinned this exact release (it did not start here): not offered again until a
                  // newer one ships; Settings says why and offers "Try it again" (scripts/update-guard.mjs).
                  if (rollbackFacts().skipped === remoteSha.slice(0, 7)) { answer(false, { pinned: true }); return }
                  // This copy has its own (never published) commits on master: the update is always refused
                  // (localCommits), yet Settings offered it forever. Not only when AHEAD: once master moves on, the
                  // copy has DIVERGED. The current origin/master counts as published. A retracted release is offered.
                  git(['rev-parse', '-q', '--verify', 'refs/remotes/origin/master'], (eO, oOut) => {
                    headPublished(git, eO ? '' : String(oOut || '').trim(), (pub) => answer(pub, pub ? {} : { localCommits: true }))
                  })
                }, 12000)
              })
            })
          })
        } else if (req.method === 'POST') {
          // ONE update at a time. There are two buttons that reach here now (the
          // banner and the Settings card) plus a page that may be open twice, and
          // two `git pull` + `npm install` runs on top of each other is a broken
          // checkout, not a slow one.
          if (updateRunning) { res.end(JSON.stringify({ ok: false, busy: true })); return }
          let done = false
          const finish = (payload) => {
            if (done) return
            done = true
            updateRunning = false
            clearTimeout(guard2)
            res.end(JSON.stringify(payload))
          }
          // npm install can legitimately take minutes, so this is generous - it exists
          // only so a wedged child can never leave the request (and the lock) hanging.
          // Above the sum of the step timeouts (fetch 120s + merge/reset 120s + npm 300s + small ones): at 400s it
          // reported a failure for an update still finishing, and released the lock under a running npm.
          const guard2 = setTimeout(() => finish({ ok: false, error: 'the update took too long and was stopped' }), 660000)
          updateRunning = true
          // Updates track master. Pulling master into some other branch is not a
          // fast-forward, so git would refuse with something the user cannot act on;
          // say which branch it is instead, and change nothing.
          if (!fs.existsSync(path.join(APP_ROOT, '.git'))) { finish({ ok: false, error: 'this folder is not a git checkout of Ebiki' }); return } // see the GET
          git(['rev-parse', '--abbrev-ref', 'HEAD'], (eb, branchOut) => {
            const branch = eb ? '' : String(branchOut || '').trim()
            if (branch && branch !== 'master') { finish({ ok: false, wrongBranch: branch }); return }
            // MATCH master, do not merely move toward it. `git pull --ff-only` is only
            // correct while master goes forwards, and a maintainer who retracts a bad
            // release moves it BACKWARDS. Measured: with the local commit ahead of the
            // rewound master, that pull exits 0 saying "Already up to date" and changes
            // nothing - so the app reported an update forever, claimed every attempt
            // succeeded, and never moved a single file. A silent permanent loop, which
            // is far worse than a visible failure.
            // So: fetch, then work out which way master actually went.
            // Where master WAS before this fetch (see the reset below).
            git(['rev-parse', '-q', '--verify', 'refs/remotes/origin/master'], (eOld, oldOut) => {
            const oldOrigin = eOld ? '' : String(oldOut || '').trim()
            git(['fetch', 'origin', 'master'], (ef, fo, fe) => {
              if (ef) { finish({ ok: false, error: String(fe || ef.message || 'could not reach GitHub').slice(0, 600) }); return }
              const afterMove = (out) => {
                // Same audit trail as the launcher (see Write-UpdateLog): every update
                // that actually moves this checkout says so, in one line, on this
                // computer. An in-app update only ever starts from a button press.
                try {
                  const dir = path.join(APP_ROOT, 'logs')
                  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
                  fs.appendFileSync(path.join(dir, 'update.log'), `${new Date().toISOString()}  app: update requested from the UI\n`)
                } catch { /* logging must never break an update */ }
                // The update rollback: the record gets the new sha, then the known-good guard copy waits (detached) for
                // this old server to stop and the restart to bring up the new version, and watches it. A new launcher
                // that cannot even start a server is caught there too (a launch attempt and no new server).
                git(['rev-parse', 'HEAD'], (eN, newOut) => runGuard(['--armed-new', eN ? '' : String(newOut || '').trim()], () => {
                  try {
                    const copy = path.join(APP_ROOT, '.update-guard', 'update-guard.mjs')
                    if (fs.existsSync(copy) && fs.existsSync(path.join(APP_ROOT, '.update-previous'))) {
                      spawn(process.execPath, [copy, '--watch', '--wait-restart', '--port', String(process.env.EBIKI_PORT || 3000)], { cwd: APP_ROOT, detached: true, stdio: 'ignore', windowsHide: true, env: { ...process.env, EBIKI_GUARD_APP: APP_ROOT } })
                        .on('error', (e) => console.warn('[Update] watcher spawn failed:', e.message)).unref()
                    }
                  } catch (e) { console.warn('[Update] watcher not started:', e.message) }
                  // Only now the install (and then the answer): the record must hold the new sha and the watcher must
                  // be running BEFORE the page is told it may restart, else a restart right after the answer killed
                  // the guard mid-write and nothing watched the new version.
                  installDeps()
                }))
                // Dependencies may have changed - run npm install (fast if nothing did).
                // Through cmd on Windows: current Node refuses to spawn a .cmd without a shell (throws
                // EINVAL synchronously, the CVE-2024-27980 fix). That throw, inside this git callback,
                // killed the server right after the code moved, so the dependencies were never installed.
                const npmCmd = process.platform === 'win32' ? 'cmd' : 'npm'
                const npmArgs = process.platform === 'win32' ? ['/d', '/s', '/c', 'npm install --no-audit --no-fund'] : ['install', '--no-audit', '--no-fund']
                const onNpm = (npmErr, _npmOut, npmStderr) => {
                  // The launch-time popup must not re-offer an update the app just installed.
                  try { fs.rmSync(path.join(APP_ROOT, '.update-snooze'), { force: true }) } catch { /* nothing to clear */ }
                  // The code moved but its dependencies did not install (network drop, a locked
                  // node_modules). Reporting success here offered a restart into a build that
                  // cannot start; say what failed so the user can run the installer again.
                  if (npmErr) {
                    // The launcher installs it on the next start (see .npm-install-pending in launch.ps1).
                    try { fs.writeFileSync(path.join(APP_ROOT, '.npm-install-pending'), new Date().toISOString()) } catch { /* best effort */ }
                    try { fs.appendFileSync(path.join(APP_ROOT, 'logs', 'update.log'), `${new Date().toISOString()}  app: code updated but npm install failed: ${String(npmErr.message || npmErr).slice(0, 200)}\n`) } catch { /* logging must never break an update */ }
                    finish({ ok: false, updated: true, error: `The update downloaded, but installing its dependencies failed. Run "Install Ebiki.bat" once to finish it. (${String(npmStderr || npmErr.message || '').trim().slice(0, 400)})` })
                    return
                  }
                  try { fs.rmSync(npmPending, { force: true }) } catch { /* nothing to clear */ }
                  // The installed-dependencies fingerprint (scripts/deps-fingerprint.mjs): the launchers install at start
                  // when it differs, so code changed outside an update never runs on old dependencies.
                  import(pathToFileURL(path.join(SELF_DIR, 'scripts', 'deps-fingerprint.mjs')).href).then((m) => m.writeStamp(SELF_DIR)).catch(() => {})
                  startAppBuild('an update') // the restart then starts on the optimized app (when it is done in time)
                  finish({ ok: true, updated: true, restartRequired: true, canRestart: canSelfRestart(), output: String(out || '').slice(0, 600) })
                }
                // Marked BEFORE it runs, cleared on success: a server that stopped mid-install (the install
                // itself taking it down, the window closed, a reboot) left no marker, HEAD already matched
                // master, and the new code ran on old dependencies for good.
                const npmPending = path.join(APP_ROOT, '.npm-install-pending')
                const installDeps = () => {
                try { fs.writeFileSync(npmPending, new Date().toISOString()) } catch { /* best effort */ }
                // Our own timeout that kills the whole TREE: execFile's kills only cmd.exe, npm's node.exe kept
                // installing, and the next start's pending install then ran beside it (a broken node_modules).
                let npmChild = null
                const npmTimer = setTimeout(() => {
                  try {
                    if (process.platform === 'win32' && npmChild?.pid) spawn('taskkill', ['/F', '/T', '/PID', String(npmChild.pid)], { windowsHide: true, stdio: 'ignore' }).on('error', () => {})
                    else npmChild?.kill()
                  } catch { /* it is being reported as failed either way */ }
                }, 300000)
                try { npmChild = execFile(npmCmd, npmArgs, { cwd: APP_ROOT, windowsHide: true, maxBuffer: 16 * 1024 * 1024 }, (...a) => { clearTimeout(npmTimer); onNpm(...a) }) }
                catch (spawnErr) { clearTimeout(npmTimer); onNpm(spawnErr, '', '') }
                // The install's PID goes into the marker: when it takes this server down it keeps running (an
                // orphan), and the launcher waits for it before its own pending install (two in one node_modules).
                try { if (npmChild?.pid) fs.writeFileSync(npmPending, JSON.stringify({ at: new Date().toISOString(), pid: npmChild.pid })) } catch { /* the plain marker stays */ }
                } // installDeps
              }
              // The update rollback: armed BEFORE HEAD moves (the record names the version that works, and the guard
              // copies itself into .update-guard/ from this working version). afterMove adds the new sha and starts
              // the watcher that sees the restart through (scripts/update-guard.mjs).
              git(['rev-parse', 'HEAD'], (eH, headOut) => {
              const beforeSha = eH ? '' : String(headOut || '').trim()
              const arm = (cb) => (beforeSha ? runGuard(['--arm', '--old', beforeSha, '--via', 'app'], cb, false) : cb())
              arm(() => {
              // Is our commit an ancestor of the fetched one? Yes = master moved forward
              // and a fast-forward is exactly right. No = it was rewound or rewritten.
              git(['merge-base', '--is-ancestor', 'HEAD', 'FETCH_HEAD'], (eAnc) => {
                if (!eAnc) {
                  git(['merge', '--ff-only', 'FETCH_HEAD'], (e, out, err) => {
                    if (e) { finish({ ok: false, error: String(err || e.message || 'git merge failed').slice(0, 600) }); return }
                    afterMove(out)
                  }, 120000)
                  return
                }
                // Rewound or diverged. The only way back to what master IS now is to
                // match it exactly - but never at the cost of somebody's own edits, so
                // this is refused outright if any TRACKED file has been modified. User
                // data (config.json, modes/, decks/, .env) is gitignored, i.e. untracked,
                // so a normal install is always clean here and a developer's work is safe.
                git(['status', '--porcelain', '--untracked-files=no'], (eSt, stOut) => {
                  if (!eSt && String(stOut || '').trim()) { finish({ ok: false, dirty: true }); return }
                  // Only a checkout on PUBLISHED history is reset (a retracted release). Commits made on master
                  // here were never published: "not an ancestor" looked the same, and the reset threw them away.
                  const doReset = () => git(['reset', '--hard', 'FETCH_HEAD'], (eR, rOut, rErr) => {
                    if (eR) { finish({ ok: false, error: String(rErr || eR.message || 'could not match the released version').slice(0, 600) }); return }
                    console.log('[Update] master had moved backwards or been rewritten; matched it exactly')
                    afterMove(rOut)
                  }, 120000)
                  headPublished(git, oldOrigin, (pub) => { if (pub) doReset(); else finish({ ok: false, localCommits: true }) })
                })
              })
              }) // arm
              }) // rev-parse HEAD
            }, 120000)
            })
          })
        } else { res.statusCode = 405; res.end('') }
      })


      // ── AnkiConnect: is the add-on there, and put it there if not ────────
      // Ebiki reads and writes every card through AnkiConnect, so a machine with
      // Anki but no add-on shows nothing but "Anki is not connected" and reads as
      // Ebiki being broken. The installer sets it up, but an installer only runs
      // once and can miss (a ZIP download running an older setup script, a
      // download blocked by a proxy or antivirus, someone who installed Anki
      // afterwards), and nobody re-runs an installer that said it was finished.
      // So the APP can check and repair it, which is the only path that does not
      // depend on the install having gone right.
      // NOT in DATA_ROUTES on purpose, same as /api/datadir and /api/launchmode:
      // this is machine-local and has to work when the shared folder is down.
      const ankiBaseDir = () => process.env.ANKI_BASE || (
        process.platform === 'win32' ? path.join(process.env.APPDATA || '', 'Anki2')
          : process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support', 'Anki2')
            : path.join(process.env.XDG_DATA_HOME || path.join(os.homedir(), '.local', 'share'), 'Anki2')) // Anki honors XDG (Flatpak)
      // By SIGNATURE (a config.json carrying webBindPort), never by add-on code:
      // forks like "Anki Connect Plus" serve the same API and Anki marks them as
      // CONFLICTING with the original, so a machine running one must be reported
      // as already having it rather than offered a second, conflicting copy.
      const findAnkiConnect = () => {
        try {
          const dir = path.join(ankiBaseDir(), 'addons21')
          for (const name of fs.readdirSync(dir)) {
            const d = path.join(dir, name)
            const cfg = path.join(d, 'config.json')
            if (!fs.existsSync(path.join(d, '__init__.py')) || !fs.existsSync(cfg)) continue
            if (!/webBindPort/.test(fs.readFileSync(cfg, 'utf-8'))) continue
            let meta = {}
            try { meta = JSON.parse(readUtf8(path.join(d, 'meta.json'))) } catch { /* Anki writes it on first load */ }
            return { dir: d, name: meta.name || name, disabled: !!meta.disabled }
          }
        } catch { /* no Anki folder yet = not installed */ }
        return null
      }
      server.middlewares.use('/api/ankiconnect', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        const script = path.join(APP_ROOT, 'scripts', 'install-ankiconnect.ps1')
        if (req.method === 'GET') {
          const found = findAnkiConnect()
          // Has Anki ever finished SETUP? Read from Anki's own source rather than
          // guessed: prefs21.db is the WRONG file to test - `_loadMeta` does
          // `firstTime = not os.path.exists(prefs21.db)` and then creates it
          // immediately, so it exists from the first moments of start-up, long
          // before the language dialog is answered. Testing it reported "configured"
          // for an Anki that was still asking its first question, which is how the
          // app ended up telling someone to restart Anki while Anki sat waiting on a
          // dialog. A profile's collection.anki2 is only written once a profile is
          // actually opened, i.e. once setup is genuinely done.
          const configured = (() => {
            try {
              return fs.readdirSync(ankiBaseDir(), { withFileTypes: true })
                .some((d) => d.isDirectory() && fs.existsSync(path.join(ankiBaseDir(), d.name, 'collection.anki2')))
            } catch { return false }
          })()
          const payload = {
            ok: true,
            installed: !!found,
            addon: found,
            configured,
            base: ankiBaseDir(),
            // Whether we can do anything about it from here. The installer script
            // is PowerShell, so on any other platform the UI must give
            // instructions instead of a button that cannot work.
            canInstall: process.platform === 'win32' && fs.existsSync(script),
          }
          // WHAT IS ANKI DOING? Its own windows say so (scripts/anki-state.ps1):
          // whether it is running, whether its MAIN window exists, and whether it is
          // stopped on a dialog waiting to be answered. That last one is the state no
          // amount of restarting or reinstalling can clear, and the one Ebiki could
          // never see before - so it told people to do things that could not work.
          const stateScript = path.join(APP_ROOT, 'scripts', 'anki-state.ps1')
          if (process.platform !== 'win32' || !fs.existsSync(stateScript)) { res.end(JSON.stringify(payload)); return }
          execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', stateScript],
            { timeout: 12000, windowsHide: true }, (e, out) => {
              try {
                const st = JSON.parse(String(out || '').trim().split(/\r?\n/).filter(Boolean).pop())
                payload.ankiRunning = !!st.running
                payload.ankiMainWindow = !!st.mainWindow
                payload.ankiAwaitingInput = !!st.awaitingInput
                payload.ankiDialogs = Array.isArray(st.dialogs) ? st.dialogs.slice(0, 3) : []
                // Anki's own launcher left in its console (a failed update waiting on "Press enter to
                // close"). An `anki` process exists, so this used to read as "running but hasn't loaded
                // the add-on" and told the user to restart Anki, which cannot help.
                payload.ankiLauncherStuck = !!st.launcherStuck
                payload.ankiListening = !!st.listening // port open but silent = Anki is on a modal dialog
              } catch { /* could not look: leave the fields undefined rather than guess */ }
              res.end(JSON.stringify(payload))
            })
          return
        }
        if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return }
        if (process.platform !== 'win32' || !fs.existsSync(script)) {
          res.end(JSON.stringify({ ok: false, error: 'automatic install is only available on Windows' }))
          return
        }
        // One install at a time: a double click (or the banner in two windows) ran two installers into the
        // same add-on folder, each seeing it missing. A second request gets the running install's answer.
        if (ankiConnectInstallWaiters) { ankiConnectInstallWaiters.push(res); return }
        ankiConnectInstallWaiters = [res]
        const answerAll = (payload) => { const all = ankiConnectInstallWaiters || []; ankiConnectInstallWaiters = null; for (const r of all) { try { r.end(payload) } catch { /* client gone */ } } }
        // The SAME script the installer uses (scripts/install-ankiconnect.ps1), so
        // the two can never drift. It prints one JSON line; anything else it wrote
        // is console noise.
        execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script, '-Install'],
          { cwd: APP_ROOT, timeout: 120000, windowsHide: true }, (err, stdout, stderr) => {
            const line = String(stdout || '').trim().split(/\r?\n/).filter(Boolean).pop()
            let parsed = null
            try { parsed = JSON.parse(line) } catch { /* fall through to the error below */ }
            if (!parsed) {
              console.warn('[AnkiConnect] install produced no result:', String(stderr || err || '').slice(0, 300))
              answerAll(JSON.stringify({ ok: false, error: String(stderr || (err && err.message) || 'the install did not report a result').slice(0, 400) }))
              return
            }
            console.log('[AnkiConnect] install:', line)
            answerAll(JSON.stringify(parsed))
          })
      })


      // Bring Anki's window forward. Ebiki never handles an AnkiWeb password (see
      // scripts/focus-anki.ps1), so signing in happens in Anki's own dialog - this
      // just removes the part people actually get stuck on, which is finding the
      // Anki window. Machine-local, so not in DATA_ROUTES.
      server.middlewares.use('/api/anki-focus', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return }
        const script = path.join(APP_ROOT, 'scripts', 'focus-anki.ps1')
        if (process.platform !== 'win32' || !fs.existsSync(script)) {
          res.end(JSON.stringify({ ok: false, reason: 'unsupported' }))
          return
        }
        execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script],
          { cwd: APP_ROOT, timeout: 15000, windowsHide: true }, (err, stdout) => {
            const line = String(stdout || '').trim().split(/\r?\n/).filter(Boolean).pop()
            try { res.end(JSON.stringify(JSON.parse(line))) }
            catch { res.end(JSON.stringify({ ok: false, reason: 'no-window' })) }
          })
      })

      // Start Anki when it is not open at all (the "Open Anki" button when there is no window to bring
      // forward). Runs scripts/anki-start.ps1 -Start: the SAME start-up the shortcut uses, so it also
      // closes a launcher console stuck on a failed update, offers/applies an Anki update (a topmost
      // dialog stands in for the splash) and repairs a launcher left mid-install. DETACHED and
      // answered at once: an update question can wait for minutes, and the client already notices
      // AnkiConnect coming up through its Anki boot watcher. One run at a time. Machine-local, so
      // not in DATA_ROUTES.
      let ankiStarting = 0
      server.middlewares.use('/api/anki-start', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return }
        const script = path.join(APP_ROOT, 'scripts', 'anki-start.ps1')
        if (process.platform !== 'win32' || !fs.existsSync(script)) { res.end(JSON.stringify({ ok: false, reason: 'unsupported' })); return }
        if (Date.now() - ankiStarting < 60000) { res.end(JSON.stringify({ ok: true, alreadyStarting: true })); return }
        ankiStarting = Date.now()
        try {
          const child = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', script, '-Start'],
            { cwd: APP_ROOT, detached: true, stdio: 'ignore', windowsHide: true })
          child.on('exit', () => { ankiStarting = 0 })
          child.on('error', (e) => { ankiStarting = 0; console.warn('[Anki] start failed:', e.message) }) // unhandled, it crashed the server
          child.unref()
          res.end(JSON.stringify({ ok: true, started: true }))
        } catch (e) {
          ankiStarting = 0
          res.end(JSON.stringify({ ok: false, error: String(e.message || e).slice(0, 300) }))
        }
      })

      // API keys endpoint
      server.middlewares.use('/api/keys', (req, res) => {
        if (req.method === 'GET') {
          // Fire-and-forget on purpose: the read below must never wait on it. It is
          // async and bounded now (see shareReachable), so a dead share delays this
          // background call by at most its own probe timeout, never the response.
          syncSharedKeys().catch(() => {})   // a page load is the moment a blank machine should adopt the shared key
          res.setHeader('Content-Type', 'application/json')
          // A .env that exists but cannot be read right now (locked by an editor or antivirus) threw out of the
          // handler: no answer the page could tell from "no keys". A 500 keeps its key state as it was.
          try { res.end(JSON.stringify(parseEnv())) } catch (e) { res.statusCode = 500; res.end(JSON.stringify({ error: `the keys could not be read: ${e.code || e.message}` })) }
        } else if (req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => { body += chunk })
          req.on('end', () => {
            // ?source=user marks a key the person actually typed (see setCurrentKey);
            // that one is allowed to replace the shared copy, a background save is not.
            // Query AND body are read and checked BEFORE anything is written (src/server/keysQuery.js):
            // a malformed "%" in ?providers= used to throw after writeEnv had saved, answering 500.
            let typed, providers, parsed
            try {
              ({ typed, providers } = parseKeysQuery(req.originalUrl || req.url || ''))
              parsed = JSON.parse(body)
            } catch (e) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: e instanceof SyntaxError ? 'invalid json' : 'invalid query' }))
              return
            }
            try {
              const r = writeEnv(parsed, { source: typed ? 'user-typed' : 'app-autosave' })
              syncSharedKeys({ authoritative: typed, providers }).catch(() => {})
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true, ...r }))
            } catch (e) {
              // A bad body is the client's fault; a failed .env write is not, and
              // calling it "invalid json" hid the real reason a key did not save.
              const bad = e instanceof SyntaxError
              res.statusCode = bad ? 400 : 500
              res.end(JSON.stringify({ error: bad ? 'invalid json' : `could not save the key: ${e.message}` }))
            }
          })
        } else {
          res.statusCode = 405
          res.end('')
        }
      })

      // Log endpoint — writes OCR pipeline logs to logs/ directory
      server.middlewares.use('/api/log', (req, res) => {
        if (req.method === 'POST') {
          // An OCR log is a page of text; cap it so a runaway body can't fill memory and the disk (answers 413).
          let body = ''
          let tooLarge = false
          req.on('data', (chunk) => {
            if (tooLarge) return
            body += chunk
            if (body.length > OCR_LOG_MAX_BYTES) { tooLarge = true; body = ''; res.statusCode = 413; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ error: 'too large' })) }
          })
          req.on('end', () => {
            if (tooLarge) return
            try {
              if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true })
              const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
              const logFile = path.join(LOG_DIR, `ocr-${timestamp}.log`)
              fs.writeFileSync(logFile, body, 'utf-8')
              // Newest 50 only: one file per scan, each holding the text read off the screen, piled up forever.
              try {
                const old = fs.readdirSync(LOG_DIR).filter((f) => /^ocr-.*\.log$/.test(f)).sort().slice(0, -50)
                for (const f of old) fs.rmSync(path.join(LOG_DIR, f), { force: true })
              } catch { /* pruning is housekeeping only */ }
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true, file: path.basename(logFile) })) // the name only: no caller needs this computer's folder layout
            } catch (e) {
              res.statusCode = 500
              res.end(JSON.stringify({ error: e.code || 'the log could not be written' })) // e.message names the full path
            }
          })
        } else {
          res.statusCode = 405
          res.end('')
        }
      })

      // Token usage totals for THIS computer (machine-local like the logs, never on a shared data folder: each
      // computer's key pays its own bill). GET = the totals; POST {add:[{provider, model, input, output}]} adds
      // (the app window, a browser tab and the overlay all report here); POST {reset:true} starts over.
      server.middlewares.use('/api/usage', (req, res) => {
        const file = path.join(LOG_DIR, 'token-usage.json')
        // Only a MISSING file is a fresh start. A damaged one is set aside first (like config.json); a file that cannot
        // be read right now (a lock) throws, so no write replaces the totals and the prices the user typed.
        const read = () => {
          let text
          try { text = readUtf8(file) } catch (e) {
            if (e.code === 'ENOENT') return { since: new Date().toISOString(), byModel: {} }
            throw e
          }
          try { const j = JSON.parse(text); if (j && typeof j === 'object' && j.byModel && typeof j.byModel === 'object') return j } catch { /* damaged */ }
          try { fs.renameSync(file, `${file}.corrupt-${Date.now()}`) } catch { /* left as is */ }
          return { since: new Date().toISOString(), byModel: {} }
        }
        const send = (code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)) }
        if (req.method === 'GET') { try { send(200, read()) } catch (e) { send(503, { error: e.message }) } return }
        if (req.method !== 'POST') { send(405, { error: 'method' }); return }
        const handle = (bodyStr) => {
          try {
            const body = JSON.parse(bodyStr || '{}')
            if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true })
            // Prices the user typed for models the app has no price for ({provider, model, price: [in, out] | null}).
            // Kept in the same file, and kept across a reset (a reset clears the counts, not the prices).
            if (body.setPrice && typeof body.setPrice === 'object') {
              const { provider, model, price } = body.setPrice
              if (typeof provider !== 'string' || !/^[a-z]{2,20}$/.test(provider)) { send(400, { error: 'provider' }); return }
              const key = `${provider}|${String(model || '').slice(0, 120)}`
              const cur = read()
              const prices = { ...(cur.prices && typeof cur.prices === 'object' ? cur.prices : {}) }
              if (price === null) delete prices[key]
              else if (Array.isArray(price) && price.length === 2 && price.every((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v < 10000)) prices[key] = price
              else { send(400, { error: 'price' }); return }
              const next = { ...cur, prices }
              writeFileAtomic(file, JSON.stringify(next, null, 2))
              send(200, next); return
            }
            if (body.reset === true) {
              const old = read()
              const fresh = { since: new Date().toISOString(), byModel: {}, ...(old.prices ? { prices: old.prices } : {}) }
              writeFileAtomic(file, JSON.stringify(fresh, null, 2))
              send(200, fresh); return
            }
            // Totals per model, per job and per day (src/server/usageMerge.js, tested); the day is this computer's.
            const cur = mergeUsage(read(), body.add, { today: new Date().toLocaleDateString('en-CA'), now: Date.now() })
            writeFileAtomic(file, JSON.stringify(cur, null, 2))
            send(200, cur)
          } catch (e) { send(500, { error: e.message }) }
        }
        if (req.body) { handle(typeof req.body === 'string' ? req.body : JSON.stringify(req.body)); return }
        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', () => handle(body))
      })

      // AnkiConnect proxy: src/server/ankiProxy.js (timeouts, notRunning/timeout/timeoutChange/closed codes; tested).
      server.middlewares.use('/api/anki', createAnkiProxy({ request: http.request, port: ANKI_PORT, lease: reviewerLease }))


      // ── Offline-share guard for every data-backed endpoint ──────────────────
      // A disconnected mapped drive (Y:) reads as EMPTY, and worse, touching it
      // THROWS (`UNKNOWN: unknown error, mkdir 'Y:\modes'`). Those handlers create
      // their directory at the top, outside any try, so an unreachable share used
      // to blow up as an uncaught middleware error — Vite's full-screen dev error
      // overlay on top of the app, which reads as "the update broke everything".
      // Answer 503 {unreachable:true} FIRST instead (same contract /api/config
      // already uses): the client keeps its last good data, shows the offline
      // banner, and never writes an empty default back over the real files.
      // NOT guarded on purpose: /api/datadir (the way back to the app folder),
      // /api/keys, /api/log, /api/anki, /api/update, /api/ankiconnect, /api/anki-focus,
      // /api/web-search, /api/tts.
      const DATA_ROUTES = ['/config', '/ankiformat', '/modes', '/deck-migration', '/knowledge-sections', '/deck-progress', '/discover-store', '/question-bank', '/chats', '/chat-load', '/devices', ...featureDataRoutes()]
      server.middlewares.use('/api', async (req, res, next) => {
        // Matched like connect matches a mount (src/server/dataGuard.js): case-insensitive (/api/Players reaches the
        // players handler) and followed by "/" or "." (/api/config.x reaches the config handler too).
        if (!isDataRoute(req.url, DATA_ROUTES)) return next()
        // A folder switch runs synchronously for seconds; writes the page sent meanwhile were handled right after it,
        // in the NEW folder, before the page froze its writers. Refused for a short window after the switch.
        if (req.method !== 'GET' && Date.now() - datadirSwitchedAt < 3000) {
          res.statusCode = 503
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'The data folder just changed. Try again.' }))
          return
        }
        // A WRITE to a shared folder is confirmed with a fresh probe (src/server/dataGuard.js): on the cached answer a
        // save in the first seconds after the share vanished re-created its folder and masked the outage for good.
        // A probe that THROWS is a failed answer, never a hung request (an async middleware's rejection is only logged).
        let mode
        try {
          mode = await guardMode({
            isWrite: req.method !== 'GET' && req.method !== 'HEAD',
            shared: DATA_DIR !== APP_ROOT,
            dataMode,
            freshProbe: () => dataEntriesPresentAsync(DATA_DIR),
            invalidate: () => { reachCache = { at: 0, ok: false } },
          })
        } catch (e) {
          console.log('[Data guard] reachability check failed:', e?.message || e)
          mode = 'down'
        }
        // 'down' = the share is gone AND there is no local snapshot to fall back
        // on, the only case where the app truly cannot serve data.
        if (mode === 'down') {
          res.statusCode = 503
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ unreachable: true, dataDir: DATA_DIR }))
          return
        }
        // Offline is a NORMAL serving state (reads and writes both hit
        // .local-offline). The header rides along on every data response so the
        // client can show the offline banner without a second request.
        if (mode === 'offline') res.setHeader('X-Ebiki-Offline', '1')
        next()
      })
      // Feature routes (src/features/server.js), AFTER the guard so their data routes are fronted by it.
      registerFeatureRoutes(server, { dataPath, readUtf8, writeFileAtomic, appRoot: APP_ROOT, fs, path, crypto })

      // ── The device registry (plan docs/plans/2026-12-16-own-card-store.md, Phase 1) ──
      // One writer per computer (src/server/writerLock.js, .ebiki-store/host-<key>/.writer in the app folder or
      // EBIKI_LOCAL_DIR: a second server here runs and reads, never signs), which alone decides this computer's id
      // (src/server/deviceIdentity.js, identity.json beside the lock) and the signature devices/<id>.json in the data folder (src/server/deviceRegistry.js), at start, every
      // 6 hours and after a folder switch. Only ONLINE: a share that is down or in offline mode is skipped (never
      // written to .local-offline/, never re-created), and so is the 3 s after a folder switch. Off under vitest.
      // GET /api/devices lists every device in the folder (a data route: behind the unreachable-share guard).
      {
        let identity = null
        let lock = null
        let refusedSaid = ''
        const failSaid = new Set()
        const localDir = (process.env.EBIKI_LOCAL_DIR || SELF_DIR).replace(/[\\/]+$/, '')
        // EBIKI_DEVICE_HOST: for the fixture check only (two "computers" sharing one app folder on one test machine).
        const deviceHost = process.env.EBIKI_DEVICE_HOST || os.hostname()
        const deviceOn = !process.env.VITEST
        let appVersion = ''
        try { appVersion = JSON.parse(readUtf8(path.join(SELF_DIR, 'package.json'))).version || '' } catch { /* no declared version */ }
        // The machine id joins the identity only as a keyed hash (deviceIdentity.js machineHash); the raw id is never
        // kept, logged or shown. reg.exe / ioreg by full path, 3 s cap; '' when unreadable. EBIKI_DEVICE_MACHINE stands in
        // for it in the fixture check only (two "machines" on one test computer).
        const mh = !deviceOn ? '' : machineHash(process.env.EBIKI_DEVICE_MACHINE || readMachineId({ platform: process.platform, env: process.env, readFile: (f) => fs.readFileSync(f, 'utf8'), exec: (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8', timeout: 3000, windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }) }))
        // This computer's OWN store folder (writerLock.js storeDirFor): .ebiki-store/machine-<hash>/, or host-<key>/ when
        // the machine id is unreadable; never keyed by the device id (two servers here always meet one lock, a new id
        // strands nothing) nor by the host name alone (it changes on a Mac; two same-name machines differ). It holds the
        // writer lock, identity.json (decided only by the lock holder) and the Anki mirror. storeRoot: the other store
        // folders of this computer (an older build's .writer, a server that read the machine id differently) are looked at.
        const lockDir = storeDirFor(localDir, { machineHash: mh, host: deviceHost })
        const storeRoot = path.join(localDir, STORE_LOCAL_DIR)
        if (deviceOn && !mh) console.log('[Devices] this computer\'s machine id could not be read: no device id this session (the data folder is not signed)')
        const idArgs = { file: path.join(lockDir, HOST_IDENTITY_FILE), dir: localDir, hostname: deviceHost, machineHash: mh, legacyFile: identityPath(SELF_DIR), fs, readUtf8, writeFileAtomic }
        // Read only until this server holds the lock (a reader never mints); decided again under the lock at every win.
        const decideIdentity = (write) => {
          try {
            const next = loadIdentity({ ...idArgs, write })
            if (write && next?.minted) console.log('[Devices] this computer is', next.deviceId + (next.copiedFrom ? ` (was ${next.copiedFrom})` : ''))
            if (write && !next && mh) console.log('[Devices] no device id this session (this computer\'s entry in identity.json could not be used); signing skipped')
            identity = next
          } catch (e) { identity = null; console.log('[Devices] no device id (identity.json could not be read):', e?.code || 'error') }
        }
        if (deviceOn) decideIdentity(false)
        // One token for the whole run: acquire takes back a record carrying it, and a refused retry reuses its names.
        const myToken = crypto.randomBytes(8).toString('hex')
        const holdLock = () => {
          // Checked ON DISK before each write, never the cached answer: a takeover since the last beat means not ours.
          if (lock?.ok) {
            if (lock.isOurs()) return true
            console.log('[Devices] the writer lock moved to another server')
            lock = null
          }
          // A cheap look first: while another holder beats, no acquire (it writes and links files on the app folder).
          // A reader with no id yet reads the writer's answer (read only, never mints).
          const held = lockLooksHeld({ dir: lockDir, token: myToken, fs })
          if (held) {
            if (!identity) decideIdentity(false)
            const who = `${held.port || '?'}/${held.pid || '?'}`
            if (refusedSaid !== who) { refusedSaid = who; console.log(`[Devices] another Ebiki server on this computer (port ${held.port ?? 'unknown'}, pid ${held.pid ?? 'unknown'}) is the writer; this one reads only and does not sign the data folder`) }
            return false
          }
          const port = server.httpServer?.address?.()?.port
          try {
            lock = acquireWriterLock({ dir: lockDir, deviceId: identity?.deviceId || '', host: deviceHost, port, fs, token: myToken, storeRoot, machineHash: mh })
          } catch (e) { lock = null; if (refusedSaid !== 'error') { refusedSaid = 'error'; console.log('[Devices] writer lock unavailable:', e?.code || e?.message || e) } return false }
          if (lock.ok) {
            decideIdentity(true)
            if (refusedSaid !== 'writer') console.log('[Devices] this server is the writer for', identity?.deviceId || '(no id)')
            refusedSaid = 'writer'
            return true
          }
          const who = `${lock.holder.port || '?'}/${lock.holder.pid || '?'}`
          if (refusedSaid !== who) { refusedSaid = who; console.log(`[Devices] another Ebiki server on this computer (port ${lock.holder.port ?? 'unknown'}, pid ${lock.holder.pid ?? 'unknown'}) is the writer; this one reads only and does not sign the data folder`) }
          return false
        }
        let beating = false
        const heartbeat = async () => {
          if (!deviceOn || beating) return
          beating = true
          try {
            if (!holdLock() || !identity) return
            const dir = DATA_DIR
            const shared = dir !== APP_ROOT
            const base = { holdsLock: true, offline: offlineActive, switching: datadirSwitching, switchedAt: datadirSwitchedAt, now: Date.now() }
            if (!heartbeatAllowed({ ...base, reachable: true })) return
            // A shared folder gets a FRESH probe (like a data-route write): a cached "online" right after the share
            // vanished must not write into an empty mount point.
            const reachable = !shared || await dataEntriesPresentAsync(dir)
            if (DATA_DIR !== dir || !heartbeatAllowed({ ...base, offline: offlineActive, switching: datadirSwitching, switchedAt: datadirSwitchedAt, now: Date.now(), reachable })) return
            if (!lock?.ok || !lock.isOurs()) return // taken over during the probe: the new writer signs
            // Decided again right before each signature (the writer alone, cheap reads): two same-name machines that kept
            // the upgraded id at the same instant split here, before both sign under it (deviceIdentity.js tie-break).
            decideIdentity(true)
            if (!identity) return
            const r = writeHeartbeat({ dataDir: dataPath(), identity, appVersion, label: deviceHost, fs, writeFileAtomic, readUtf8 })
            if (r.ok) failSaid.clear()
            else if (!failSaid.has(r.reason)) { failSaid.add(r.reason); console.log('[Devices] did not sign the data folder:', r.reason, r.error || '') }
          } catch (e) { console.log('[Devices] heartbeat failed:', e?.message || e) } finally { beating = false }
        }
        onDataFolderSwitched = () => { const t = setTimeout(() => { heartbeat() }, SWITCH_QUIET_MS + 1000); t.unref?.() }
        if (deviceOn && server.httpServer) {
          // EBIKI_DEVICE_BEAT_MS: a shorter period for the fixture check only (dev/data-fixtures/device-registry-check.mjs).
          const every = Number(process.env.EBIKI_DEVICE_BEAT_MS) > 0 ? Number(process.env.EBIKI_DEVICE_BEAT_MS) : HEARTBEAT_MS
          let beatTimer = null
          let lockTimer = null
          const start = () => {
            const first = setTimeout(() => { heartbeat() }, 1000); first.unref?.()
            beatTimer = setInterval(() => { heartbeat() }, every); beatTimer.unref?.()
            // Beats a held lock; while refused, tries again every tick and signs at once when it wins (writerLock.js lockTick).
            lockTimer = setInterval(() => {
              try { lockTick({ lock, holdLock, onWon: () => { heartbeat() }, onLost: () => { console.log('[Devices] lost the writer lock'); lock = null } }) } catch (e) { console.log('[Devices] lock tick failed:', e?.message || e) }
            }, LOCK_BEAT_MS); lockTimer.unref?.()
          }
          if (server.httpServer.listening) start(); else server.httpServer.once('listening', start)
          const release = () => { try { if (lock?.ok) lock.release() } catch { /* best effort */ } lock = null }
          releaseDeviceLock = release // the one exit hook (module level) releases whatever this server holds now
          if (!deviceExitHooked) { deviceExitHooked = true; process.once('exit', () => releaseDeviceLock()) }
          server.httpServer.once('close', () => { clearInterval(beatTimer); clearInterval(lockTimer); release() })
        }
        server.middlewares.use('/api/devices', (req, res) => {
          res.setHeader('Content-Type', 'application/json')
          if (req.method !== 'GET') { res.statusCode = 405; res.end(JSON.stringify({ error: 'GET only' })); return }
          try {
            res.end(JSON.stringify({ devices: activeDevices(listDevices({ dataDir: dataPath(), fs, readUtf8 }), Date.now()), self: identity?.deviceId || null, writer: !!lock?.ok }))
          } catch (e) { res.statusCode = 500; res.end(JSON.stringify({ error: 'could not read the device list' })) }
        })

        // ── The Anki mirror, read only, in shadow (plan docs/plans/2026-12-16-card-store-phase2-mirror.md) ──
        // A machine-local copy of this computer's Anki in .ebiki-store/host-<key>/anki-mirror/ (never on the share), refreshed
        // only by the writer above (src/cards/anki/mirror.js): at start, and at most every 5 minutes while the page
        // reports reads. /api/anki-mirror compares it with Anki's own answers and logs differences (ids only) to
        // logs/anki-mirror.log. Nothing reads the mirror yet; deleting the folder undoes it. Off under vitest.
        let runMirror = null
        let afterMirrorRefresh = null
        if (deviceOn) {
          const ask = createAnkiAsk({ request: http.request, port: ANKI_PORT })
          // pause: between batches of 500, so the user's own Anki calls are never stuck behind a long read.
          const refreshAnkiMirror = createMirrorRefresher({ ask, storeDir: lockDir, fs, readUtf8, writeFileAtomic, pause: 50, holdsLock: () => !!lock?.ok && lock.isOurs(), switching: () => datadirSwitching || Date.now() - (datadirSwitchedAt || 0) < SWITCH_QUIET_MS })
          const said = { last: '' }
          runMirror = () => refreshAnkiMirror().then(async (r) => {
            const bad = r.bad ? ` (${r.bad.cards.length} card and ${r.bad.notes.length} note rows Anki sent in an unexpected shape were left out)` : ''
            const line = `${r.done}${r.reason ? `: ${r.reason}` : ''}${bad}`
            if (line !== said.last) { said.last = line; console.log('[Anki mirror]', line) }
            // The answer outbox reads Anki's day with each live read (studying while Anki is closed asks what Anki would).
            if (afterMirrorRefresh) { try { await afterMirrorRefresh(r, ask) } catch { /* the day read is optional */ } }
            return r
          })
          // The first read waits a minute after start (the user is often opening a study session then);
          // EBIKI_MIRROR_START_MS shortens it for the fake-Anki check only.
          const startMs = Number(process.env.EBIKI_MIRROR_START_MS) >= 0 && process.env.EBIKI_MIRROR_START_MS !== undefined ? Number(process.env.EBIKI_MIRROR_START_MS) : 60000
          const mirrorStart = () => { const t = setTimeout(() => { runMirror().catch(() => {}) }, startMs); t.unref?.() }
          if (server.httpServer?.listening) mirrorStart(); else server.httpServer?.once('listening', mirrorStart)
        }
        server.middlewares.use('/api/anki-mirror', createAnkiMirrorRoute({ storeDir: lockDir, logFile: path.join(localDir, 'logs', 'anki-mirror.log'), fs, readUtf8, refresh: runMirror }))

        // ── The answer outbox (plan docs/plans/2026-12-16-card-store-phase3-outbox.md) ──
        // .ebiki-store/machine-<hash>/outbox/: one file per queued answer, machine-local, never on the share. Any server
        // of this computer appends (the page, when the per-computer switch is on); only the writer above sends, through
        // the same engine the page uses (src/cards/anki/record.js), after a live mirror refresh names the collection.
        const currentMirrorKey = () => { const c = readCurrentKey({ storeDir: lockDir, fs, readUtf8 }); return c.ok ? c.key : null }
        const mirrorReadAt = () => { const k = currentMirrorKey(); if (!k) return 0; const m = loadMeta({ storeDir: lockDir, key: k, fs, readUtf8 }); return m.ok && m.meta ? Number(m.meta.readAt) || 0 : 0 }
        const outboxHolds = () => !!lock?.ok && lock.isOurs()
        const currentMirror = () => { const k = currentMirrorKey(); return k ? loadMirror({ storeDir: lockDir, key: k, fs, readUtf8 }) : { ok: true, mirror: null } }
        afterMirrorRefresh = async (r, ask) => {
          // Only with the switch on: two whole-collection searches per mirror read are the outbox's cost, never everyone's.
          if (!['unchanged', 'updated', 'switched', 'rebuilt'].includes(r?.done) || !r.key || !outboxHolds() || !outboxEnabled({ storeDir: lockDir, readUtf8 })) return
          const m = loadMirror({ storeDir: lockDir, key: r.key, fs, readUtf8 })
          if (m.ok && m.mirror) await recordAnkiDay({ ask, storeDir: lockDir, key: r.key, cards: m.mirror.cards, fs, writeFileAtomic })
        }
        const waitingNow = () => { const r = readItems({ storeDir: lockDir, fs, readUtf8, setAside: false }); return r.ok ? waitingCardIds(r.items) : new Set() }
        const heldNow = () => { const r = readItems({ storeDir: lockDir, fs, readUtf8, setAside: false }); return r.ok ? heldCardIds(r.items) : new Set() }
        let outboxDrain = null
        if (deviceOn && runMirror) {
          outboxDrain = createOutboxDrain({
            storeDir: lockDir, ask: createAnkiAsk({ request: http.request, port: ANKI_PORT }), fs, readUtf8, writeFileAtomic,
            holdsLock: outboxHolds, switching: () => datadirSwitching || Date.now() - (datadirSwitchedAt || 0) < SWITCH_QUIET_MS,
            refresh: runMirror, mirrorReadAt, log: (line) => console.log('[Anki outbox]', line), lease: reviewerLease,
          })
          const said = { last: '' }
          const drainNow = (opts) => outboxDrain.run(opts).then((r) => {
            const line = `${r.done}${r.reason ? `: ${r.reason}` : ''}${r.sent ? ` (${r.sent} sent)` : ''}`
            if (r.done !== 'idle' && line !== said.last) { said.last = line; console.log('[Anki outbox]', line) }
            return r
          })
          // At start (after a renamed computer's answers are adopted, G5) and every minute while answers wait: the
          // run is cheap when nothing waits (a folder listing) and never touches Anki then.
          let adopted = false
          const adoptOnce = () => {
            if (adopted || !outboxHolds()) return // only the lock holder moves answer files
            adopted = true
            try {
              const a = adoptOutboxes({ storeRoot, storeDir: lockDir, machineHash: mh, fs, readUtf8 })
              if (a.adopted) console.log('[Anki outbox] adopted', a.adopted, 'answers left under this computer\'s old name')
            } catch (e) { console.log('[Anki outbox] could not look for answers under an old name:', e?.message || e) }
          }
          const outboxStart = () => {
            adoptOnce()
            const every = Number(process.env.EBIKI_OUTBOX_EVERY_MS) > 0 ? Number(process.env.EBIKI_OUTBOX_EVERY_MS) : 60000
            // A server that takes the lock later adopts then (G5), before its first send.
            const t = setInterval(() => { if (outboxHolds()) { adoptOnce(); drainNow().catch(() => {}) } }, every); t.unref?.()
            server.httpServer?.once('close', () => clearInterval(t))
          }
          if (server.httpServer?.listening) outboxStart(); else server.httpServer?.once('listening', outboxStart)
          outboxDrain.runLogged = drainNow
        }
        // Registered always (like the mirror route); with no drain (tests) appends still need a device id, and nothing sends.
        server.middlewares.use('/api/anki-outbox', createOutboxRoute({
          storeDir: lockDir, fs, readUtf8, writeFileAtomic,
          drain: outboxDrain && { run: outboxDrain.runLogged, status: () => outboxDrain.status(), resolve: (k, a) => outboxDrain.resolve(k, a) },
          deviceId: () => identity?.deviceId || null, collectionKey: currentMirrorKey, isWriter: outboxHolds,
          loadMirror: currentMirror, waiting: waitingNow, held: heldNow,
          // Switched on: read the copy and Anki's day now, not at the next timer.
          onEnabled: () => { if (runMirror && outboxHolds()) runMirror().catch(() => {}) },
        }))
      }

      // Ebi's pictures, resized automatically (src/server/ebi-images.js): originals in public/assets/shrimp/, small
      // WebP copies in the machine-local .cache/ebi/ (gitignored), served at /assets/ebi/<file>. Copies are made
      // in the background shortly after start, and on demand for anything new.
      server.middlewares.use(ebiImages.middleware)
      // Delayed so it never competes with start-up (the first App.jsx transform); every request resizes on demand anyway.
      if (!process.env.VITEST) { const t = setTimeout(() => { ebiImages.warm().then((n) => { if (n) console.log('[Ebi images] ready:', n, 'resized copies') }).catch((e) => console.log('[Ebi images] warm-up failed:', e?.message || e)) }, 15000); t.unref?.() }

      // Ebiki's legacy card-format file (only ENOENT is '{}'; POST takes a JSON object): src/server/ankiformatRoute.js (tested).
      server.middlewares.use('/api/ankiformat', createAnkiformatRoute({ dataPath, readUtf8, writeFileAtomic }))

      // ── Local TTS proxy + disk cache (pronunciation Tier 2): src/server/ttsRoute.js (strictly opt-in; tested).
      server.middlewares.use('/api/tts', createTtsRoute({ dataMode, readConfig, dataPath, writeFileAtomic, fs, path, crypto }))

      // ── "Sign in with ChatGPT" plan usage: src/server/chatgptAuth.js (tested). Tokens stay in THIS computer's
      // chatgpt-auth.json in the app folder (gitignored, never the shared data folder, .env or keys.json) and never
      // reach the page. Not a data route: it works with the share down.
      {
        const chatgptAuth = createChatgptAuth({
          file: path.join(SELF_DIR, 'chatgpt-auth.json'), fs, http, crypto, writeFileAtomic, readUtf8,
          log: (msg) => { try { fs.mkdirSync(LOG_DIR, { recursive: true }); fs.appendFileSync(path.join(LOG_DIR, 'chatgpt-auth.log'), `${new Date().toISOString()} ${msg}\n`) } catch { /* best effort */ } },
        })
        server.middlewares.use('/api/chatgpt', createChatgptRoute({ auth: chatgptAuth }))
      }

      // ── Knowledge outline & section slicing ─────────────────────────────
      // Huge knowledge bases (whole books) are served as an OUTLINE plus sections on demand (a toc.txt overrides
      // heading detection). Routes: src/server/knowledgeRoute.js; outline code: src/server/knowledgeOutline.js (both tested).
      const knowledgeRoutes = createKnowledgeRoutes({ dataPath, modeFolderForName, readUtf8, writeFileAtomic, fs, path, courseRoot: path.join(SELF_DIR, 'public', 'careers') })

      server.middlewares.use('/api/knowledge-sections', knowledgeRoutes.sections)

      // Knowledge base (GET list + content + outline, POST upload with 409 on a clash, DELETE, PATCH toggle) — MUST be
      // before /api/modes (prefix matching). Mounted with /api/knowledge-sections above.
      server.middlewares.use('/api/modes/knowledge', knowledgeRoutes.knowledge)

      // Modes endpoint — per-mode named folders in modes/ directory
      // Each mode: modes/<sanitized-name>/config.json
      // Meta: modes/_meta.json
      server.middlewares.use('/api/modes', (req, res) => {
        const MODES_DIR = dataPath('modes')   // resolved per request so a live data-dir switch takes effect
        // Never let a failing mkdir escape as an uncaught middleware error (see the offline-share guard).
        try { if (!fs.existsSync(MODES_DIR)) fs.mkdirSync(MODES_DIR, { recursive: true }) } catch { /* handled below: reads fall back to empty, writes report the error */ }
        const metaFile = path.join(MODES_DIR, '_meta.json')

        const sanitizeName = modeFolderName

        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          try {
            // A torn or broken _meta.json only loses the active id (the client then picks the first mode); it
            // must not fail the whole read.
            let meta = {}
            try { meta = fs.existsSync(metaFile) ? (JSON.parse(readUtf8(metaFile)) || {}) : {} } catch { meta = {} }

            // Migrate legacy numbered folders/files
            const entries = fs.readdirSync(MODES_DIR)
            for (const entry of entries) {
              const full = path.join(MODES_DIR, entry)
              // Legacy flat file: 1.json → read, create named folder
              if (entry.match(/^\d+\.json$/)) {
                try {
                  const mode = JSON.parse(readUtf8(full))
                  const folderName = sanitizeName(mode.name, mode.id)
                  const newDir = path.join(MODES_DIR, folderName)
                  const target = path.join(newDir, 'config.json')
                  // Never over a mode that already has a folder (an old copy restored into a shared folder, a
                  // merge that kept both): that silently replaced the current config with the old one. The
                  // legacy file is kept aside instead, never deleted.
                  if (fs.existsSync(target)) { fs.renameSync(full, full + '.migrated'); continue }
                  if (!fs.existsSync(newDir)) fs.mkdirSync(newDir, { recursive: true })
                  writeFileAtomic(target, JSON.stringify(mode, null, 2))
                  fs.unlinkSync(full)
                } catch {}
              }
              // Legacy numbered folder: 1/ → read config, rename to named folder
              // A numbered entry gone since the listing (another computer migrated it) must not fail the whole read.
              let isNumberedDir = false
              if (entry.match(/^\d+$/)) { try { isNumberedDir = fs.statSync(full).isDirectory() } catch { /* gone */ } }
              if (isNumberedDir) {
                const cfgFile = path.join(full, 'config.json')
                if (fs.existsSync(cfgFile)) {
                  try {
                    const mode = JSON.parse(readUtf8(cfgFile))
                    const folderName = sanitizeName(mode.name, mode.id)
                    if (folderName !== entry) {
                      const newDir = path.join(MODES_DIR, folderName)
                      if (!fs.existsSync(newDir)) fs.renameSync(full, newDir)
                    }
                  } catch {}
                }
              }
            }

            // Read all mode folders
            const listDirs = () => fs.readdirSync(MODES_DIR).filter((d) => {
              const full = path.join(MODES_DIR, d)
              try { return d !== '_meta.json' && !isDefaultTemplate(MODES_DIR, d) && fs.statSync(full).isDirectory() && fs.existsSync(path.join(full, 'config.json')) } catch { return false }
            })
            // A config that cannot be READ (an SMB sharing violation while another computer renames its temp
            // file) is retried once (folders listed again: one may have been renamed meanwhile), then fails the
            // request: answering a list without it unlocked saves on the in-memory default mode, which then
            // overwrote the real one. A folder that is GONE is just gone. A file that reads but is still not JSON
            // after the retry is renamed aside (config.json.corrupt-<stamp>, kept) and skipped, like config.json:
            // failing every launch on it locked mode saves for good.
            const readCfg = (d) => {
              let text
              try { text = readUtf8(path.join(MODES_DIR, d, 'config.json')) } catch (e) { return e && e.code === 'ENOENT' ? { gone: true } : { io: e } }
              try { return { mode: JSON.parse(text) } } catch { return { mode: null, torn: true, dir: d } }
            }
            let results = listDirs().map(readCfg)
            if (results.some((r) => r.io || r.torn)) {
              Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300)
              results = listDirs().map(readCfg)
            }
            const ioFail = results.find((r) => r.io)
            if (ioFail) throw ioFail.io
            for (const r of results) {
              if (!r.torn) continue
              const file = path.join(MODES_DIR, r.dir, 'config.json')
              // Only a STABLY broken file: one written in the last 30s may be another computer's save still
              // landing (renaming it would put the finished good copy aside). That, or a refused rename, is a
              // failed read (500, retried by the next load), never a list silently missing that mode.
              let age = 0
              try { age = Date.now() - fs.statSync(file).mtimeMs } catch { age = 0 }
              if (age < 30000) throw new Error(`mode config ${r.dir} is being written`)
              fs.renameSync(file, file + '.corrupt-' + new Date().toISOString().replace(/[:.]/g, '-'))
              console.warn('[Modes] set aside an unreadable config:', r.dir)
            }
            const modes = results.map((r) => r.mode).filter(Boolean)
            // The selected deck is PER COMPUTER (src/server/activeDeck.js); the shared _meta.json only seeds it.
            const deckFile = activeDeckPath(SELF_DIR)
            const active = resolveActiveDeck({ file: deckFile, dataDir: DATA_DIR, metaId: meta.activeModeId, ids: modes.map((m) => m.id), fs, readUtf8 })
            if (active.adopt) writeActiveDeck({ file: deckFile, dataDir: DATA_DIR, id: active.id, fs, readUtf8, writeFileAtomic, log: (e) => console.log("[Modes] could not record this computer's deck:", e.message) })
            res.end(JSON.stringify({ modes, activeModeId: active.id || 1 }))
          } catch (e) {
            // A FAILED read (a transient SMB error) is not "no modes": answering an empty list made the
            // client run the legacy ankiformat.json migration and post years-old modes over the real ones.
            res.statusCode = 500
            res.end(JSON.stringify({ error: `modes could not be read: ${e.message}` }))
          }
        } else if (req.method === 'POST') {
          const handleBody = (bodyStr) => {
            const out = modesPostAnswer(bodyStr, MODES_DIR)
            // The save ran (fully or in part): remember THIS computer's selected deck for this data folder.
            if (out.status === 200 || out.status === 503) {
              let id
              try { id = JSON.parse(bodyStr)?.activeModeId } catch { id = undefined }
              writeActiveDeck({ file: activeDeckPath(SELF_DIR), dataDir: DATA_DIR, id, fs, readUtf8, writeFileAtomic, log: (e) => console.log("[Modes] could not record this computer's deck:", e.message) })
            }
            res.setHeader('Content-Type', 'application/json')
            res.statusCode = out.status
            res.end(JSON.stringify(out.body))
          }
          if (req.body) {
            handleBody(typeof req.body === 'string' ? req.body : JSON.stringify(req.body))
          } else {
            let body = ''
            req.on('data', (chunk) => { body += chunk })
            req.on('end', () => handleBody(body))
          }
        } else {
          res.statusCode = 405
          res.end('')
        }
      })

      // (old knowledge endpoint removed — moved before /api/modes)

      // Launch overlay endpoint
      let overlayProcess = null
      // How this computer opens Ebiki: the chrome-free app window, or a browser tab.
      // NOT in DATA_ROUTES on purpose (same reasoning as /api/datadir): the pointer is machine-local
      // and must stay switchable when the shared data folder is down.
      // Handoff state for a LIVE switch. The old page must not tear itself down until the new one is
      // actually on screen and beating (see the auto-exit note in the POST below), and the new page
      // is the only thing that can honestly report that. Each page says hello on mount with what it
      // is ('app' = Electron window, 'browser' = tab); a hello that matches the pending target AND
      // arrived after the request is the proof. The old page's own hello predates the request, and a
      // stray HMR remount of it reports the OLD kind, so neither can satisfy the handoff by mistake.
      let handoffPending = null   // { at, mode } | null
      let handoffReady = false
      server.middlewares.use('/api/launchmode', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        const sub = (req.url || '').split('?')[0].replace(/\/+$/, '') || '/'
        if (sub === '/hello') {
          if (req.method === 'POST') {
            let b = ''
            req.on('data', (c) => { b += c })
            req.on('end', () => {
              try {
                const kind = JSON.parse(b || '{}').kind === 'app' ? 'app' : 'browser'
                if (handoffPending && kind === handoffPending.mode && Date.now() >= handoffPending.at) {
                  handoffReady = true
                  console.log('[Launch mode] handoff complete:', kind, 'is up')
                }
              } catch { /* a malformed hello just means no handoff proof */ }
              res.statusCode = 204; res.end()
            })
            return
          }
          res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return
        }
        // Whether the app window is even possible here - electron is an OPTIONAL dependency, so a
        // clone that never got it can only ever run in the browser and the UI must say so rather
        // than offering a choice that silently does nothing.
        const electronAvailable = ['node_modules/electron/dist/Ebiki.exe', 'node_modules/electron/dist/electron.exe', 'node_modules/electron/dist/electron', 'node_modules/electron/cli.js']
          .some((rel) => fs.existsSync(path.resolve(rel)))
        if (req.method === 'GET') {
          res.end(JSON.stringify({ mode: readLaunchMode(), electronAvailable, handoffReady, handoffPending: !!handoffPending }))
          return
        }
        if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'method' })); return }
        let body = ''
        req.on('data', (c) => { body += c })
        req.on('end', () => {
          try {
            const parsed = JSON.parse(body || '{}')
            const mode = parsed.mode === 'browser' ? 'browser' : 'app'
            writeFileAtomic(LAUNCH_MODE_POINTER, JSON.stringify({ mode }, null, 2))
            console.log('[Launch mode] set to', mode)
            // switchNow = open the OTHER front end right now instead of waiting for the next launch.
            // The old window/tab is deliberately NOT closed from here: the dev server's auto-exit
            // watches for the last heartbeat, so tearing the old page down before the new one is up
            // and beating would look exactly like "everybody left" and take the server with it. The
            // client closes itself only once the new page reports in (see the handoff below).
            let launched = false
            let launchError = null
            if (parsed.switchNow) {
              handoffPending = { at: Date.now(), mode }
              handoffReady = false
              // spawn() reports ENOENT/EACCES as an 'error' EVENT, not a throw: with no listener it was an
              // uncaught exception that took the whole dev server down (no xdg-open on Linux, say).
              const onSpawnError = (e) => { handoffPending = null; console.warn('[Launch mode] switch-now failed:', e.message) }
              try {
                if (mode === 'browser') {
                  const url = 'http://localhost:3000?handoff=1'
                  if (process.platform === 'win32') spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).on('error', onSpawnError).unref()
                  else if (process.platform === 'darwin') spawn('open', [url], { detached: true, stdio: 'ignore' }).on('error', onSpawnError).unref()
                  else spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).on('error', onSpawnError).unref()
                } else {
                  // Prefer the branded Ebiki.exe for the same reason scripts/launch.ps1 does: Windows
                  // resolves a PINNED taskbar icon from the running EXE itself, so the plain
                  // electron.exe would pin the generic Electron logo.
                  const exe = ['node_modules/electron/dist/Ebiki.exe', 'node_modules/electron/dist/electron.exe', 'node_modules/electron/dist/electron']
                    .map((rel) => path.resolve(rel)).find((f) => fs.existsSync(f))
                  const mainScript = path.resolve('electron/main.cjs')
                  // --from-launcher: this server obviously exists, so the window must NOT run the
                  // bare-launch bootstrap in main.cjs (that path is for a taskbar pin of the exe,
                  // where nothing has started a server).
                  if (exe) spawn(exe, [mainScript, '--from-launcher'], { cwd: APP_ROOT, detached: true, stdio: 'ignore' }).on('error', onSpawnError).unref()
                  else {
                    const cli = path.resolve('node_modules/electron/cli.js')
                    if (!fs.existsSync(cli)) throw new Error('Electron is not installed')
                    spawn(process.execPath, [cli, mainScript, '--from-launcher'], { cwd: APP_ROOT, detached: true, stdio: 'ignore' }).on('error', onSpawnError).unref()
                  }
                }
                launched = true
              } catch (e) {
                launchError = e.message
                handoffPending = null
                console.warn('[Launch mode] switch-now failed:', e.message)
              }
            }
            res.end(JSON.stringify({ ok: true, mode, launched, launchError }))
          } catch (e) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: e.message }))
          }
        })
      })

      let overlayCheck = { at: 0, running: false, pending: null }
      const untrackedOverlayRunning = () => {
        // The check is a Windows (WMI) query: elsewhere there is no `powershell` to ask, so don't spawn one every poll.
        if (process.platform !== 'win32') return Promise.resolve(false)
        if (Date.now() - overlayCheck.at < 15000) return Promise.resolve(overlayCheck.running)
        if (overlayCheck.pending) return overlayCheck.pending
        overlayCheck.pending = new Promise((resolve) => {
          const q = "@(Get-CimInstance Win32_Process -Filter \"Name='electron.exe'\" | Where-Object { $_.CommandLine -like '*main.cjs*' -and $_.CommandLine -like '*--overlay*' }).Count"
          const ps = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', q], { windowsHide: true })
          let out = ''
          ps.stdout.on('data', (d) => { out += d })
          let settled = false
          const done = (running) => { if (settled) return; settled = true; clearTimeout(timer); overlayCheck = { at: Date.now(), running, pending: null }; resolve(running) }
          // A stuck WMI service never lets Get-CimInstance return. Without a cap every GET awaited this
          // one promise forever, the 3s client poll piled up hung requests until the browser's
          // per-host connection limit was full, and every other /api call (heartbeats too) queued.
          const timer = setTimeout(() => { try { ps.kill() } catch { /* already gone */ } done(false) }, 10000)
          ps.on('close', () => done(parseInt(String(out).trim(), 10) > 0))
          ps.on('error', () => done(false))
        })
        return overlayCheck.pending
      }
      // A stop in progress (the orphan sweep runs async): a start right after it (a quick off-then-on)
      // waits for it, or the sweep could kill the NEW overlay by its command line.
      let overlayStopping = null
      // Launch POSTs run one at a time: two at once (a toggle click plus the page's auto-launch) both passed
      // the untracked-overlay check and spawned two overlays.
      let overlayLaunchChain = Promise.resolve()
      let overlayWanted = 0 // bumped by every stop: a launch still checking when the user switched it off must not spawn
      server.middlewares.use('/api/launch-overlay', async (req, res) => {
        if (req.method !== 'GET') console.log('[Overlay API] request:', req.method, req.url) // the 3 s status poll filled the log
        if (req.method === 'POST') {
          res.setHeader('Content-Type', 'application/json')
          // A HEADLESS page (test automation, an agent's browser) never launches the overlay: that started the real Electron
          // app on the owner's desktop. The app skips the request itself too (navigator.webdriver).
          if (/HeadlessChrome|Headless/i.test(String(req.headers['user-agent'] || ''))) {
            res.end(JSON.stringify({ ok: false, error: 'headless' }))
            return
          }
          const prevLaunch = overlayLaunchChain
          let releaseLaunch
          overlayLaunchChain = new Promise((r) => { releaseLaunch = r })
          // Released when the handler ANSWERS (every POST path ends with res.end), not when the connection
          // closes: a page reload mid-check freed the lock early and the next POST spawned a second overlay.
          const endLaunch = res.end.bind(res)
          res.end = (...args) => { releaseLaunch(); return endLaunch(...args) }
          const wantedAt = overlayWanted
          await prevLaunch
          if (overlayStopping) { try { await overlayStopping } catch { /* stopped either way */ } }
          if (overlayProcess && !overlayProcess.killed) {
            console.log('[Overlay API] already running')
            res.end(JSON.stringify({ ok: true, status: 'already running' }))
            return
          }
          // An overlay this server did not start (a crashed earlier server's) holds Alt+Q: a second
          // one could not register it and was the only one killed on exit, so they piled up.
          if (process.platform === 'win32') {
            overlayCheck = { at: 0, running: false, pending: null }
            if (await untrackedOverlayRunning()) {
              console.log('[Overlay API] an untracked overlay is already running')
              res.end(JSON.stringify({ ok: true, status: 'already running' }))
              return
            }
          }
          if (wantedAt !== overlayWanted) { res.end(JSON.stringify({ ok: true, status: 'cancelled' })); return } // stopped meanwhile
          const electronCli = path.resolve('node_modules/electron/cli.js')
          console.log('[Overlay API] electron cli path:', electronCli, 'exists:', fs.existsSync(electronCli))
          if (!fs.existsSync(electronCli)) {
            res.end(JSON.stringify({ error: 'Electron not installed. Run: npm install electron --save-optional' }))
            return
          }
          try {
            const mainScript = path.resolve('electron/main.cjs')
            // --overlay is REQUIRED here, not optional - electron/main.cjs defaults to opening
            // the main app window (a bare launch has to work for a naive taskbar pin that only
            // remembers the exe path, see package.json's "main" field), so without this flag the
            // overlay process would open a second full app window instead of the invisible
            // Alt+Q capture helper.
            console.log('[Overlay API] spawning:', process.execPath, electronCli, mainScript, '--overlay')
            const p = spawn(process.execPath, [electronCli, mainScript, '--overlay'], {
              stdio: 'inherit', detached: false,
            })
            overlayProcess = p
            // Clear only if it is still THIS child: the previous overlay exiting after a quick restart
            // cleared the reference to the new one, which then outlived Ebiki holding Alt+Q.
            p.on('exit', (code) => { console.log('[Overlay API] process exited, code:', code); if (overlayProcess === p) overlayProcess = null })
            p.on('error', (err) => { console.error('[Overlay API] process error:', err.message); if (overlayProcess === p) overlayProcess = null })
            console.log('[Overlay API] Electron process launched, pid:', overlayProcess.pid)
            overlayCheck = { at: 0, running: false, pending: null }
            res.end(JSON.stringify({ ok: true, status: 'launched' }))
          } catch (e) {
            console.error('[Overlay] Launch failed:', e.message)
            res.end(JSON.stringify({ error: 'Failed to launch: ' + e.message }))
          }
        } else if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          // Check if any electron process is running (not just tracked one)
          if (overlayProcess && !overlayProcess.killed) {
            res.end(JSON.stringify({ running: true }))
          } else if (process.platform === 'win32') {
            // An overlay this server did not start (left by an earlier server) is found by its
            // command line, exactly like the DELETE branch below. This used to ask whether ANY
            // electron.exe was running, which is always true in app-window mode (the app window is
            // Electron) and whenever VS Code, Slack or Discord is open, so the header showed the
            // overlay as ON when it was off. The page polls this every 3s, so the answer is cached
            // for 15s instead of spawning a process on every poll.
            untrackedOverlayRunning().then((running) => res.end(JSON.stringify({ running })))
          } else {
            res.end(JSON.stringify({ running: false }))
          }
        } else if (req.method === 'DELETE') {
          res.setHeader('Content-Type', 'application/json')
          overlayWanted++
          console.log('[Overlay API] stopping the overlay process')
          try {
            if (process.platform === 'win32') {
              // Only OUR overlay, never `taskkill /IM electron.exe`: that also takes down every other
              // Electron app on the machine (and an unbranded app window). The tracked process is
              // node running electron's cli.js, whose electron.exe is a CHILD, hence the tree kill.
              if (overlayProcess?.pid) spawn('taskkill', ['/F', '/T', '/PID', String(overlayProcess.pid)], { windowsHide: true, stdio: 'ignore' }).on('error', () => {})
              // An overlay left behind by an earlier server is untracked; it is still identifiable
              // exactly by its command line (electron.exe ... main.cjs --overlay).
              const orphanKill = "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'electron.exe' -and $_.CommandLine -like '*main.cjs*' -and $_.CommandLine -like '*--overlay*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"
              const sweep = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', orphanKill], { windowsHide: true, stdio: 'ignore' })
              // At the cap the sweep is STOPPED, not just waited out: still running, it killed the overlay a
              // quick off/on had just launched (by the same command line).
              const stopping = new Promise((resolve) => { sweep.on('close', resolve); sweep.on('error', resolve); setTimeout(() => { try { sweep.kill() } catch { /* gone */ } resolve() }, 10000) })
              overlayStopping = stopping
              stopping.then(() => { if (overlayStopping === stopping) overlayStopping = null })
            } else if (overlayProcess) {
              overlayProcess.kill()
            }
          } catch (e) { console.error('[Overlay API] kill error:', e.message) }
          overlayProcess = null
          overlayCheck = { at: Date.now(), running: false, pending: null }
          res.end(JSON.stringify({ ok: true, status: 'stopped' }))
        } else { res.statusCode = 405; res.end('') }
      })

      // Serve overlay screenshot
      // Hide overlay window (called by ESC in overlay mode)
      server.middlewares.use('/api/overlay-hide', (req, res) => {
        if (req.method === 'POST') {
          res.setHeader('Content-Type', 'application/json')
          // The overlay window will hide itself — Electron process stays running
          console.log('[Overlay API] hide requested')
          res.end('{"ok":true}')
        } else { res.statusCode = 405; res.end('') }
      })

      server.middlewares.use('/api/overlay-screenshot', (req, res) => {
        const file = path.join(SELF_DIR, 'electron', 'last-capture.png') // same file main.cjs writes (next to itself)
        // Async and in one step: exists-then-read threw out of the handler when the overlay replaced the file between
        // the two calls (an uncaught middleware error), and a sync read of a big capture held every other request.
        fs.readFile(file, (err, buf) => {
          if (err) { res.statusCode = err.code === 'ENOENT' ? 404 : 500; res.end(''); return }
          res.setHeader('Content-Type', 'image/png')
          res.setHeader('Cache-Control', 'no-store') // a new capture every time
          res.end(buf)
        })
      })


      // ── Data folder endpoint (optional shared data directory) ───────────
      // GET → where the data lives now and how that was decided.
      // POST {dataDir} → switch LIVE (no restart). Two directions, each offering
      //   a merge choice the client resolves by re-POSTing with explicit `merge`:
      //   • JOIN a shared folder (from the app folder or another share): if the
      //     target already has data and this computer has items it lacks, reply
      //     {needsChoice, context:'join', sourceOnly}. merge:true unions this
      //     computer's data into the target (target files are NEVER overwritten);
      //     merge:false adopts the target as-is. Joining FROM the app folder
      //     stashes this computer's own data in .local-home/ so it can come back.
      //   • RETURN to the app folder ({dataDir:''}): restore this computer's OWN
      //     stashed data (what it had before it joined a share) — not a copy of
      //     the shared data. If the share gained items the stash lacks, reply
      //     {needsChoice, context:'return', sourceOnly}; merge:true also copies
      //     those shared extras into this computer, merge:false restores the
      //     stash only. With no stash (this machine only ever used a share), the
      //     shared data is copied down so local isn't empty.
      //   Nothing is ever deleted — collisions are parked in local-data-backup-
      //   <date>/. A shared folder is only ever written to by an explicit merge:true.
      server.middlewares.use('/api/datadir', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        const envOverride = (process.env.EBIKI_DATA_DIR || '').trim()
        if (req.method === 'GET') {
          res.end(JSON.stringify({ dataDir: DATA_DIR, appRoot: APP_ROOT, isDefault: DATA_DIR === APP_ROOT, envOverride: !!envOverride }))
        } else if (req.method === 'POST') {
          let body = ''
          req.on('data', (c) => { body += c })
          req.on('end', async () => {
            // One switch at a time: the switch awaits a reachability probe halfway, and two requests
            // (a double click, two windows) both started from the same folder and moved/merged its data twice.
            if (datadirSwitching) { res.statusCode = 409; res.end(JSON.stringify({ code: 'switching', error: 'A data folder change is already running. Wait for it to finish.' })); return }
            datadirSwitching = true
            try {
              if (envOverride) { res.statusCode = 409; res.end(JSON.stringify({ code: 'envOverride', error: 'The EBIKI_DATA_DIR environment variable is set and overrides this setting. Unset it to change the data folder here.' })); return }
              const parsed = JSON.parse(body || '{}')
              const raw = String(parsed.dataDir || '').trim()
              const merge = parsed.merge   // true | false | undefined (ask)
              // Compared as the FILE SYSTEM sees them: "c:\...\ebiki" is the app folder on Windows, and an
              // exact string test sent it down the JOIN path, which stashed this computer's data out of the
              // very folder it was switching to (every data route then answered 503 on every launch).
              // No realpath: it would TOUCH the paths, and the folder being left may be a dead share whose
              // every sync read blocks the whole server.
              const canon = (p) => { const x = path.resolve(p).replace(/[\\/]+$/, ''); return (process.platform === 'win32' || process.platform === 'darwin') ? x.toLowerCase() : x }
              const resolved = raw ? path.resolve(raw) : APP_ROOT
              const next = canon(resolved) === canon(APP_ROOT) ? APP_ROOT : canon(resolved) === canon(DATA_DIR) ? DATA_DIR : resolved
              // Never INSIDE this computer's own data (modes/, chats/, …) or its local copies: joining there
              // would move the target folder itself into .local-home.
              const relToApp = path.relative(canon(APP_ROOT), canon(next))
              if (next !== APP_ROOT && relToApp && !relToApp.startsWith('..') && !path.isAbsolute(relToApp)) {
                const first = relToApp.split(/[\\/]/)[0]
                if (DATA_ENTRIES.some((e) => e.toLowerCase() === first.toLowerCase()) || first.startsWith('.local-')) {
                  res.statusCode = 400; res.end(JSON.stringify({ code: 'insideData', error: "That folder is inside this computer's own Ebiki data. Pick a folder outside it." })); return
                }
              }
              if (next === DATA_DIR) { res.end(JSON.stringify({ ok: true, unchanged: true, dataDir: DATA_DIR, isDefault: DATA_DIR === APP_ROOT, copied: [], merged: 0, restored: false })); return }
              const prev = DATA_DIR
              // Probe the share we are LEAVING once, asynchronously and bounded. Every read of it
              // below is synchronous, and on a dead mapped drive each one blocks the whole server
              // (every request, the heartbeat included) for the SMB timeout - on the one route
              // that must keep working when the share is gone: the way back to the app folder.
              const prevReachable = prev === APP_ROOT || await shareReachable()
              let copied = []; let restored = false
              const acc = { added: 0, merged: 0, keptBoth: 0 }   // deep-merge tallies

              if (next === APP_ROOT) {
                // ── RETURN to the app folder: restore THIS computer's own data ──
                if (dataEntriesPresent(LOCAL_HOME)) {
                  // Before restoring, offer to also pull down anything the share
                  // gained that this computer's stash doesn't have.
                  if (prev !== APP_ROOT && merge === undefined && prevReachable) {
                    const sourceOnly = sourceOnlySummary(prev, LOCAL_HOME)
                    if (sourceOnly.has) { res.end(JSON.stringify({ needsChoice: true, context: 'return', dataDir: next, sourceOnly })); return }
                  }
                  moveDataEntries(LOCAL_HOME, APP_ROOT)   // restore home (parks any stray app-folder data)
                  restored = true
                  if (merge === true && prev !== APP_ROOT && prevReachable) {
                    for (const entry of carriedEntries(DATA_ENTRIES)) deepMergeInto(path.join(prev, entry), path.join(APP_ROOT, entry), 'the shared folder', acc)
                  }
                } else {
                  // No stash (this machine only ever used a share): copy it down (if it can be read). With the
                  // share DOWN nothing was copied and the app opened empty (onboarding, then defaults saved)
                  // although this computer holds copies of it: the offline working copy (newest, when it
                  // belongs to that share) or else the last backup.
                  const src = prevReachable ? prev
                    : (dataEntriesPresent(OFFLINE_DIR) && sameFolder(offlineCopyDataDir() || '', prev)) ? OFFLINE_DIR
                      : dataEntriesPresent(BACKUP_DIR) ? BACKUP_DIR : null
                  if (src) for (const entry of carriedEntries(DATA_ENTRIES)) {
                    const from = path.join(src, entry)
                    if (fs.existsSync(from) && !fs.existsSync(path.join(APP_ROOT, entry))) { fs.cpSync(from, path.join(APP_ROOT, entry), { recursive: true, filter: (x) => !/\.\d+\.tmp$/.test(x) }); copied.push(entry) }
                  }
                }
                if (fs.existsSync(DATA_DIR_POINTER)) fs.unlinkSync(DATA_DIR_POINTER)
              } else {
                // ── JOIN a shared folder (from the app folder or another share) ──
                // A DEAD share being left is never read (each sync read blocks the whole server for the
                // SMB timeout, on the route meant to be the way out): no comparison, no copy, the target
                // is simply adopted. Nothing is written to it and nothing is deleted.
                if (prevReachable && merge === undefined && DATA_ENTRIES.some((e) => fs.existsSync(path.join(next, e)))) {
                  const sourceOnly = sourceOnlySummary(prev, next)
                  if (sourceOnly.has) { res.end(JSON.stringify({ needsChoice: true, context: 'join', dataDir: next, sourceOnly })); return }
                }
                fs.mkdirSync(next, { recursive: true })
                if (prevReachable) for (const entry of carriedEntries(DATA_ENTRIES)) {
                  const from = path.join(prev, entry)
                  const to = path.join(next, entry)
                  if (!fs.existsSync(from)) continue
                  if (merge === true) deepMergeInto(from, to, 'this computer', acc)   // true deep merge (nothing dropped)
                  // merge:false = "use only the folder's data": nothing of this computer's goes onto the share
                  // (it used to copy every entry the share lacked, chats and decks included, then said
                  // "kept only the folder's data"). Seeding an empty share (no prompt, merge undefined) still copies.
                  else if (merge !== false && !fs.existsSync(to)) { fs.cpSync(from, to, { recursive: true, filter: (x) => !/\.\d+\.tmp$/.test(x) }); copied.push(entry) }
                }
                markJoinedFolder(next)
                // The switch is recorded FIRST, then this computer's data is stashed. The other order left
                // the app on its own folder with that folder's data already moved out whenever the pointer
                // write failed (permissions, a lock): it came up empty, onboarding and all, and saved
                // defaults. A stash that fails now only leaves local data where it was (nothing is lost).
                writeFileAtomic(DATA_DIR_POINTER, JSON.stringify({ dataDir: next }, null, 2) + '\n') // atomic: a torn pointer reads as "no shared folder" and the app ran on local data
                // Coming FROM the app folder: stash this computer's own data so a
                // later return restores it instead of the shared data.
                if (prev === APP_ROOT) {
                  try { moveDataEntries(APP_ROOT, LOCAL_HOME) } catch (e) { console.log('[Data dir] could not stash local data (left in place):', e.message) }
                }
              }
              DATA_DIR = next
              datadirSwitchedAt = Date.now() // only a REAL switch (a needsChoice answer or a failure changed nothing)
              // The offline routing and the reachability answer described the OLD folder: left in place,
              // dataPath() kept serving the old share's offline copy as the new folder's data (up to 15s).
              offlineActive = false
              reachCache = { at: 0, ok: false }; shareWasOnline = false
              // A snapshot of the NEW folder at once: waiting for the 10-minute timer left the old folder's
              // snapshot as the only one if the new share went down meanwhile.
              if (next !== APP_ROOT) setTimeout(() => { runBackup().catch(() => {}) }, 2000)
              onDataFolderSwitched() // sign the new folder too (device registry), after the 3 s write freeze
              const merged = acc.added + acc.merged   // items brought in or combined
              const keptBoth = acc.keptBoth           // conflicting files kept as a second copy
              console.log('[Data dir] switched to', next, restored ? "(restored this computer's data)" : '', merge === true ? `(added ${acc.added}, combined ${acc.merged}, kept-both ${acc.keptBoth})` : copied.length ? `(copied: ${copied.join(', ')})` : '')
              res.end(JSON.stringify({ ok: true, dataDir: next, isDefault: next === APP_ROOT, copied, merged, keptBoth, restored }))
            } catch (e) { res.statusCode = 400; res.end(JSON.stringify({ error: e.message })) }
            finally { datadirSwitching = false }
          })
        } else { res.statusCode = 405; res.end('') }
      })

      // Config endpoint (GET: 503 on an unreadable file, never empty; POST: a merged PATCH): src/server/configRoute.js (tested).
      server.middlewares.use('/api/config', createConfigRoute({ readConfigSettled, writeConfig, isConfigPatch, rememberAppLanguage }))
      // Deck progress notes (decks/<deck>/progress-observations.md; only ENOENT is empty): src/server/deckProgressRoute.js (tested).
      server.middlewares.use('/api/deck-progress', createDeckProgressRoute({ dataPath, deckDirName, readUtf8, writeFileAtomic, fs, path }))

      // Discover Mode fallback store (profile, ledger, hooks, grammar, dupignore; discover/): src/server/discoverStoreRoute.js (tested).
      server.middlewares.use('/api/discover-store', createDiscoverStoreRoute({ dataPath, readUtf8, writeFileAtomic, fs, isShared: () => !sameFolder(DATA_DIR, APP_ROOT) }))

      // Question reuse (opt-in, Settings > AI & cost): saved question sets per deck and note. The route and its
      // GET/POST/DELETE contract live in src/server/questionBankRoute.js (tested on a temp folder).
      server.middlewares.use('/api/deck-migration', createDeckMigrationRoute({ dataPath, appRoot: APP_ROOT, isOffline: () => offlineActive, readUtf8, writeFileAtomic, fs, path }))
      server.middlewares.use('/api/question-bank', createQuestionBankRoute({ dataPath, deckDirName, folderKey, readUtf8, writeFileAtomic, fs, path }))

      // Chat sessions (chats/<id>.json): list, strict-read save with fork, delete, and load. src/server/chatsRoute.js (tested).
      server.middlewares.use('/api/chats', createChatsRoute({ dataPath, readUtf8, writeFileAtomic, fs, path }))

      server.middlewares.use('/api/chat-load', createChatLoadRoute({ dataPath, readUtf8 }))

      // Web search proxy (DuckDuckGo HTML): src/server/webSearchRoute.js (ads skipped, bot check = 502; tested).
      server.middlewares.use('/api/web-search', createWebSearchRoute())

    },
  }
}

// The app root's data entries and machine-local files, as anchored watcher globs (see server.watch.ignored below).
const ROOT_GLOB = SELF_DIR.split(path.sep).join('/')
const APP_ROOT_WATCH_IGNORED = [
  ...DATA_ENTRIES.flatMap((e) => [`${ROOT_GLOB}/${e}`, `${ROOT_GLOB}/${e}/**`]),
  ...['logs', 'electron/last-capture.png', 'launchmode.json', 'active-deck.json', 'store-device.json', '.ebiki-store','chatgpt-auth.json', '.deps-installed', '.npm-install-pending', '.update-snooze',
    '.anki-update-declined', '.app-ready', '.app-status', '.app-splash', '.app-answer', '.launcher.lock.d', '.env.bak', '.env.cleared', '.env.declined',
    '.update-previous', '.update-skip', '.update-health.json', '.update-guard']
    .flatMap((e) => [`${ROOT_GLOB}/${e}`, `${ROOT_GLOB}/${e}/**`]),
]

export default defineConfig({
  plugins: [react(), apiPlugin()],
  // vitest: never collect tests from the local scratch folder (tooling copies of src land there).
  // setupFiles: the app loads non-English locales on demand; tests get every language up front.
  // dev/careers/local: local-AI tooling tested with Node's own runner (node --test, no packages), not vitest.
  test: { exclude: ['**/node_modules/**', '**/.scratch/**', 'dev/careers/local/**'], setupFiles: ['src/i18n/testSetup.js'] },
  // A production build (`vite build`; the app itself runs on the dev server): libraries in their own long-lived
  // chunks, apart from the app code that changes every release. Heavy feature screens split themselves
  // (lazyComponent in src/features/registry.jsx).
  // EBIKI_BUILD_OUT: the server's own background build of the app (src/server/builtApp.js): its own folder, the
  // build's files under /_app (never mixed with public/assets, which the dev server keeps serving), no public copy.
  build: {
    ...(process.env.EBIKI_BUILD_OUT ? { outDir: process.env.EBIKI_BUILD_OUT, assetsDir: BUILD_ASSETS, copyPublicDir: false, emptyOutDir: true } : {}),
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'vendor-react'
          if (/[\\/]node_modules[\\/](dompurify|marked)[\\/]/.test(id)) return 'vendor-markdown'
          if (/[\\/]node_modules[\\/](tesseract\.js|regenerator-runtime|is-electron)[\\/]/.test(id)) return 'vendor-ocr'
          return undefined
        },
      },
    },
  },
  server: {
    port: Number(process.env.EBIKI_PORT) || 3000, // EBIKI_PORT: the rollback's checks and a spare copy never use 3000
    // Never auto-open a tab: test and screenshot runs start many dev servers (each opened a real tab in the
    // owner's browser), and a shortcut launch opens its own window. EBIKI_OPEN=1 opts back in.
    open: process.env.EBIKI_OPEN === '1',
    // A shortcut launch must own port 3000 or fail loudly: silently sliding to
    // 3001 would leave a second, invisible instance behind the very tab the
    // single-instance launcher just decided not to start. A manual `npm run dev`
    // keeps the normal fallback so a deliberate second copy still works.
    strictPort: process.env.EBIKI_AUTO_EXIT === '1',
    // Other local sites (any http://localhost:<port>) could READ this server's files with Vite's default
    // CORS: the last screen capture, chats, config. The app only ever fetches its own origin.
    cors: false,
    // Loopback only, plus the names in EBIKI_EXTRA_HOSTS (a private reverse proxy such as `tailscale serve`; empty by
    // default). The /api guard checks the exact host and port (src/server/hostGuard.js).
    allowedHosts: extraHostNames(),
    // Nobody frames Ebiki (the app window and the overlay load it top-level): a site that framed it
    // invisibly could steer clicks on a fully working app.
    headers: { 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "frame-ancestors 'none'" },
    watch: {
      // Native fs.watch fails on this drive (network/mapped volume) — poll instead
      usePolling: true,
      interval: 300,
      // vite.config.js must be ignored too: on this share the watcher fires a
      // phantom change event on it after every restart → infinite restart loop.
      // Config edits therefore require a manual dev-server restart.
      // *.tmp: writeFileAtomic's temp files (e.g. .env.<pid>.tmp next to the app files).
      ignored: ['**/.env', '**/config.json', '**/config.json.*', '**/ankiformat.json', '**/vite.config.js', '**/datadir.json', '**/applang.json', '**/.cache/**', '**/.app-ready', '**/modes/**', '**/decks/**', '**/chats/**', '**/local-data-backup-*/**', '**/.local-sync/**', '**/.local-home/**', '**/.local-offline/**', '**/.scratch/**', '**/*.tmp', '**/.ebiki-build/**', '**/.ebiki-build.tmp/**',
        // Feature data and local files live at the ROOT of the app folder. Anchored there: as "**/features/**" the
        // feature data folder also ignored src/features/**, so no feature code edit ever reloaded (stale modules until
        // a restart).
        ...featureDataEntries().map((e) => `${SELF_DIR.split(path.sep).join('/')}/${e}/**`), ...featureLocalFiles().map((l) => `${SELF_DIR.split(path.sep).join('/')}/${l}`),
        // Every other data entry and machine-local file the server or the launchers write at the app root, anchored the
        // same way. With polling on, each watched file is stat'ed every 300 ms: keys.json, discover/, cache/ (one TTS clip
        // per word), logs/ (the token counter rewrites its file every few seconds, 50 OCR logs), the launcher's
        // handshake files and the overlay's last capture were all polled for nothing.
        ...APP_ROOT_WATCH_IGNORED],
    },
  },
})

// Exported for the key-safety tests only; Vite consumes the default export above.
export { readEnvFile, parseEnv, writeEnv, mirrorEnv, syncSharedKeys, writeFileAtomic, ENV_FILE, ENV_BAK, ENV_CLEARED, ENV_DECLINED, readDeclined, readConfigChecked, readConfigSettled, writeConfig, apiRequestAllowed, deckDirName, folderKey, modeFolderName, modeFolderForName, writeModeFolders, modesPostAnswer, readModeCfgState, deepMergeJson, deepMergeInto, copyNewer, markJoinedFolder }
