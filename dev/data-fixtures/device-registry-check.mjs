// The device registry (plan docs/plans/2026-12-16-own-card-store.md, Phase 1) on INVENTED data folders, through the
// REAL server: a throwaway copy of the app (scripts/scratchTree.mjs, so nothing lands in the real app folder: not
// store-device.json, .ebiki-store/, .local-sync/ or .local-offline/), each server on its own port (3021 to 3025, never
// 3000 or 3001) with EBIKI_DATA_DIR, EBIKI_LOCAL_DIR and EBIKI_ENV_DIR in a temp folder, and a 1.5 s heartbeat
// (EBIKI_DEVICE_BEAT_MS). No browser: the registry is server-only.
//   node dev/data-fixtures/device-registry-check.mjs [--keep]
// Scenarios: two servers on one computer (one writer; the second takes over when the first stops), a copied app
// folder (a new id with copiedFrom), a share that disappears and comes back (never re-created, never written while
// gone), a read-only data folder and a read-only app folder (the server keeps running, nothing written).
// Prints PASS/FAIL per check; exit 1 on any FAIL.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { stageTree } from '../../scripts/scratchTree.mjs'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const KEEP = process.argv.includes('--keep')
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'device-registry-'))
const APP = path.join(WORK, 'app')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const results = []
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`) }
const servers = []

// Invented data folder: an onboarded config and one invented mode, nothing of anyone's real data.
function dataFolder(name) {
  const d = path.join(WORK, name)
  fs.mkdirSync(path.join(d, 'modes', 'Tide pools'), { recursive: true })
  fs.writeFileSync(path.join(d, 'config.json'), JSON.stringify({ onboarded: true, provider: 'anthropic', appLanguage: 'en', appTheme: 'light' }, null, 2))
  fs.writeFileSync(path.join(d, 'modes', 'Tide pools', 'config.json'), JSON.stringify({ id: 1900000000001, name: 'Tide pools', type: 'general', ankiDeck: 'Shore life' }))
  return d
}
const dir = (name) => { const d = path.join(WORK, name); fs.mkdirSync(d, { recursive: true }); return d }
const devicesIn = (d) => { try { return fs.readdirSync(path.join(d, 'devices')).filter((n) => n.endsWith('.json')).sort() } catch { return [] } }
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))

async function start(port, { data, local, host, machine, beatMs = '1500' }) {
  const env = { ...process.env, EBIKI_DATA_DIR: data, EBIKI_LOCAL_DIR: local, EBIKI_ENV_DIR: dir(`env-${port}`), ...(beatMs ? { EBIKI_DEVICE_BEAT_MS: beatMs } : {}), ...(host ? { EBIKI_DEVICE_HOST: host } : {}), ...(machine ? { EBIKI_DEVICE_MACHINE: machine } : {}) }
  for (const k of ['EBIKI_AUTO_EXIT', 'EBIKI_OPEN', 'EBIKI_EXTRA_HOSTS', 'EBIKI_BUILT', 'VITEST', ...(beatMs ? [] : ['EBIKI_DEVICE_BEAT_MS']), ...(host ? [] : ['EBIKI_DEVICE_HOST']), ...(machine ? [] : ['EBIKI_DEVICE_MACHINE'])]) delete env[k]
  env.EBIKI_BUILT = '0'
  const s = { port, log: '', child: null }
  s.child = spawn(process.execPath, [path.join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), '--port', String(port), '--strictPort'], { cwd: APP, env, stdio: ['ignore', 'pipe', 'pipe'] })
  s.child.stdout.on('data', (c) => { s.log += c })
  s.child.stderr.on('data', (c) => { s.log += c })
  servers.push(s)
  for (let i = 0; i < 120; i++) {
    try { const r = await fetch(`http://localhost:${port}/api/alive`); if (r.status < 500) return s } catch { /* not up yet */ }
    await sleep(250)
  }
  throw new Error(`server on ${port} did not start:\n${s.log}`)
}
async function stop(s) {
  if (!s.child || s.child.exitCode !== null) return
  const done = new Promise((r) => s.child.once('exit', r))
  s.child.kill('SIGTERM')
  await Promise.race([done, sleep(5000)])
  if (s.child.exitCode === null) s.child.kill('SIGKILL')
}
const devices = async (s) => { const r = await fetch(`http://localhost:${s.port}/api/devices`); return { status: r.status, offline: r.headers.get('x-ebiki-offline'), body: await r.json().catch(() => null) } }

async function main() {
  const n = stageTree(REPO, APP, { nodeModulesFrom: path.join(REPO, 'node_modules') })
  console.log(`copied ${n} files to ${APP}`)

  // ── 1. two servers on one computer ─────────────────────────────────────────────────────────────────────────────
  const share = dataFolder('share')
  const pcLocal = dir('pc-local')
  const s1 = await start(3021, { data: share, local: pcLocal })
  await sleep(3000)
  const s2 = await start(3022, { data: share, local: pcLocal })
  await sleep(4000)
  const files1 = devicesIn(share)
  check('two servers, one computer: exactly one devices/*.json', files1.length === 1, files1.join(','))
  check('the first server is the writer', /this server is the writer/.test(s1.log))
  check('the second server is refused and names port 3021', /port 3021/.test(s2.log) && !/this server is the writer/.test(s2.log))
  const d2 = await devices(s2)
  check('the second server still reads: /api/devices lists the device, writer false', d2.status === 200 && d2.body?.devices?.length === 1 && d2.body.writer === false && d2.body.self === files1[0]?.slice(0, -5))
  const id = files1[0]?.slice(0, -5)
  const seen1 = readJson(path.join(share, 'devices', files1[0]))
  check('the signature has the app version and the same firstSeen/lastSeen shape', seen1.appVersion === readJson(path.join(APP, 'package.json')).version && !!seen1.firstSeen && !!seen1.lastSeen && seen1.deviceId === id)
  await stop(s1)
  await sleep(5000)
  check('when the writer stops, the second server takes over (same id, still one file)', /this server is the writer/.test(s2.log) && devicesIn(share).length === 1)
  const seen2 = readJson(path.join(share, 'devices', `${id}.json`))
  check('firstSeen kept, lastSeen moved on', seen2.firstSeen === seen1.firstSeen && seen2.lastSeen > seen1.lastSeen)

  // ── 2. a copied app folder (the original still running) ────────────────────────────────────────────────────────
  const copyLocal = path.join(WORK, 'copy-local')
  fs.cpSync(pcLocal, copyLocal, { recursive: true }) // carries identity.json AND the live .ebiki-store/host-<key>/.writer
  const s3 = await start(3023, { data: share, local: copyLocal })
  await sleep(4000)
  const files2 = devicesIn(share)
  const newId = files2.map((f) => f.slice(0, -5)).find((x) => x !== id)
  check('a copied app folder mints a new id: two devices/*.json', files2.length === 2 && !!newId, files2.join(','))
  check('the copy records copiedFrom = the original id', newId && readJson(path.join(share, 'devices', `${newId}.json`)).copiedFrom === id)
  check('the copy is the writer for its own id (the carried lock names the old id)', /this server is the writer/.test(s3.log))
  // Every identity.json under a local folder's store (whatever the folder is named).
  const identityFiles = (local) => { const root = path.join(local, '.ebiki-store'); try { return fs.readdirSync(root).map((n) => path.join(root, n, 'identity.json')).filter((f) => fs.existsSync(f)) } catch { return [] } }
  const idsOn = (local) => identityFiles(local).flatMap((f) => Object.values(readJson(f).byMachine || {}).map((e) => e.deviceId))
  check('the original keeps its id', idsOn(pcLocal).includes(id))
  check('the identity file never holds the raw machine id', (() => { let raw = ''; try { raw = fs.readFileSync('/etc/machine-id', 'utf8').trim() } catch { /* none */ } return identityFiles(pcLocal).length > 0 && (!raw || identityFiles(pcLocal).every((f) => !fs.readFileSync(f, 'utf8').includes(raw))) })())
  await stop(s2)

  // ── 3. the share disappears, then comes back ───────────────────────────────────────────────────────────────────
  // Wait for the first backup (about 20 s after start) so the server has a snapshot and runs in OFFLINE mode
  // while the share is gone: the heartbeat must then sign nothing into .local-offline/.
  for (let i = 0; i < 60 && !fs.existsSync(path.join(APP, '.local-sync', 'devices', `${newId}.json`)); i++) await sleep(1000)
  check('a backup snapshot of the share exists before it goes', fs.existsSync(path.join(APP, '.local-sync', 'devices', `${newId}.json`)))
  const gone = share + '-gone'
  const before = fs.readFileSync(path.join(share, 'devices', `${newId}.json`), 'utf8')
  fs.renameSync(share, gone)
  await sleep(5000)
  const dGone = await devices(s3)
  check('share gone: the data folder is never re-created', !fs.existsSync(share))
  check('share gone: the server still answers', (await fetch('http://localhost:3023/api/alive')).status < 500)
  check('share gone: /api/devices answers 503 or the offline copy, never a crash', dGone.status === 503 || (dGone.status === 200 && dGone.offline === '1'), `status ${dGone.status}`)
  const offlineSig = path.join(APP, '.local-offline', 'devices', `${newId}.json`)
  const syncSig = path.join(APP, '.local-sync', 'devices', `${newId}.json`)
  check('share gone: nothing signed into the offline working copy', !fs.existsSync(offlineSig) || (fs.existsSync(syncSig) && fs.readFileSync(offlineSig, 'utf8') === fs.readFileSync(syncSig, 'utf8')))
  check('share gone: the server logged no crash', !/unhandled rejection|heartbeat failed/i.test(s3.log))
  fs.renameSync(gone, share)
  check('share gone: the signature on the share was untouched meanwhile', fs.readFileSync(path.join(share, 'devices', `${newId}.json`), 'utf8') === before)
  await sleep(16000) // the offline answer is cached up to 15 s
  await devices(s3) // a page's next data request notices the share is back (as the app's 30 s offline poll does)
  await sleep(4000)
  const back = readJson(path.join(share, 'devices', `${newId}.json`))
  check('share back: signing resumes (lastSeen moves on)', back.lastSeen > JSON.parse(before).lastSeen)
  await stop(s3)

  // ── 4. a read-only data folder, and a read-only app folder ─────────────────────────────────────────────────────
  const ro = dataFolder('readonly-share')
  fs.chmodSync(ro, 0o555)
  const s4 = await start(3024, { data: ro, local: dir('pc4-local') })
  await sleep(3500)
  const d4 = await devices(s4)
  check('read-only data folder: the server runs and lists nothing', d4.status === 200 && Array.isArray(d4.body?.devices) && d4.body.devices.length === 0)
  check('read-only data folder: nothing written, the miss is logged once', devicesIn(ro).length === 0 && (s4.log.match(/did not sign the data folder/g) || []).length === 1)
  await stop(s4)
  fs.chmodSync(ro, 0o755)
  const roLocal = dir('pc5-local')
  fs.chmodSync(roLocal, 0o555)
  const share5 = dataFolder('share5')
  const s5 = await start(3025, { data: share5, local: roLocal })
  await sleep(3000)
  const d5 = await devices(s5)
  check('read-only app folder: no writer and no device id, the server runs and reads', /writer lock unavailable/.test(s5.log) && !/this server is the writer/.test(s5.log) && d5.status === 200 && d5.body.self === null && devicesIn(share5).length === 0)
  await stop(s5)
  fs.chmodSync(roLocal, 0o755)

  // ── 5. a refused server takes the lock within a lock tick, with the normal 6-hour heartbeat ───────────────────
  const share6 = dataFolder('share6')
  const local6 = dir('pc6-local')
  const s6 = await start(3026, { data: share6, local: local6, beatMs: '' })
  await sleep(3000)
  const s7 = await start(3027, { data: share6, local: local6, beatMs: '' })
  await sleep(3000)
  check('normal heartbeat: the second server is refused', !/this server is the writer/.test(s7.log))
  await stop(s6)
  let took = false
  for (let i = 0; i < 25 && !took; i++) { await sleep(1000); took = /this server is the writer/.test(s7.log) }
  check('normal heartbeat: when the writer stops, the refused one becomes the writer within 25 s (not 6 hours)', took)
  const sig7 = readJson(path.join(share6, 'devices', devicesIn(share6)[0]))
  check('normal heartbeat: and signs right away', Date.now() - Date.parse(sig7.lastSeen) < 30000)
  await stop(s7)

  // ── 6. two machines with the SAME host name share ONE app folder, reached by two mount paths ────────────────────
  // (reviews A2 M1, B2 N-H1: they took each other's lock in turn.) Invented machine ids stand in through EBIKI_DEVICE_MACHINE.
  const share8 = dataFolder('share8')
  const sharedLocal = dir('shared-app-folder')
  const mount2 = path.join(WORK, 'shared-app-folder-mount2')
  fs.symlinkSync(sharedLocal, mount2, 'dir')
  const a = await start(3028, { data: share8, local: sharedLocal, host: 'fixture-desk', machine: 'fixture-machine-one' })
  const b = await start(3029, { data: share8, local: mount2, host: 'fixture-desk', machine: 'fixture-machine-two' })
  await sleep(5000)
  const ids8 = devicesIn(share8).map((f) => f.slice(0, -5))
  check('same-name machines, one app folder: two ids', ids8.length === 2, ids8.join(','))
  check('same-name machines: BOTH are writers (each its own store folder)', /this server is the writer/.test(a.log) && /this server is the writer/.test(b.log))
  const stores = fs.readdirSync(path.join(sharedLocal, '.ebiki-store')).filter((n) => !n.startsWith('.')).sort()
  check('same-name machines: one machine-<hash> folder each, with its own lock and identity', stores.length === 2 && stores.every((n) => /^machine-[0-9a-f]{16}$/.test(n) && fs.existsSync(path.join(sharedLocal, '.ebiki-store', n, '.writer')) && fs.existsSync(path.join(sharedLocal, '.ebiki-store', n, 'identity.json'))), stores.join(','))
  await sleep(25000)
  check('same-name machines: still the same two ids after 25 s, no lock taken from the other', devicesIn(share8).join() === ids8.map((x) => x + '.json').join() && !/lost the writer lock|moved to another server/.test(a.log + b.log))
  check('same-name machines: no lock left at the old shared place', !fs.existsSync(path.join(sharedLocal, '.ebiki-store', '.writer')))
  await stop(a)
  await stop(b)

  // ── 6b. ONE machine reaching one app folder by two mount paths (review A2 H1: an id minted on every tick) ────────
  const share10 = dataFolder('share10')
  const one = dir('one-machine-folder')
  const oneMount = path.join(WORK, 'one-machine-folder-mount2')
  fs.symlinkSync(one, oneMount, 'dir')
  const m1 = await start(3031, { data: share10, local: one })
  await sleep(3000)
  const m2 = await start(3032, { data: share10, local: oneMount })
  await sleep(25000)
  check('one machine, two mounts: one writer, one id, after 25 s', devicesIn(share10).length === 1 && (/this server is the writer/.test(m1.log) !== /this server is the writer/.test(m2.log)), devicesIn(share10).join(','))
  check('one machine, two mounts: no takeover back and forth', !/lost the writer lock|moved to another server/.test(m1.log + m2.log))
  await stop(m1)
  await stop(m2)

  // ── 7. an OLDER build already running on this computer keeps the writer role (never two writers) ───────────
  const share9 = dataFolder('share9')
  const local9 = dir('pc9-local')
  fs.mkdirSync(path.join(local9, '.ebiki-store'), { recursive: true })
  const legacy = path.join(local9, '.ebiki-store', '.writer')
  const beatLegacy = () => fs.writeFileSync(legacy, JSON.stringify({ deviceId: 'olderbuild', pid: process.pid, host: os.hostname(), port: 3000, beatAt: Date.now(), token: 'older-build-token', dir: path.dirname(legacy) }))
  beatLegacy()
  const legacyTimer = setInterval(beatLegacy, 5000)
  const s9 = await start(3030, { data: share9, local: local9 })
  await sleep(5000)
  check('older build beside it: this server reads only and signs nothing', !/this server is the writer/.test(s9.log) && devicesIn(share9).length === 0)
  clearInterval(legacyTimer)
  fs.rmSync(legacy)
  let took9 = false
  for (let i = 0; i < 25 && !took9; i++) { await sleep(1000); took9 = /this server is the writer/.test(s9.log) }
  check('older build gone: this server becomes the writer and signs', took9 && devicesIn(share9).length === 1)
  await stop(s9)
}

try { await main() } catch (e) { check('the run itself', false, e?.stack || String(e)) }
finally {
  for (const s of servers) await stop(s)
  if (KEEP) console.log('kept', WORK)
  else fs.rmSync(WORK, { recursive: true, force: true })
}
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed} of ${results.length} checks passed`)
process.exit(failed ? 1 : 0)
