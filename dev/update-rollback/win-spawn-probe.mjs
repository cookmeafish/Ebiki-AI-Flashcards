// Windows probe: which way of starting the dev server from a NODE process gets Vite's output into a log file.
// The update guard's retry (a node process) lost Vite's output on Windows three times while launch.ps1's own start
// (PowerShell) kept it, so this tries each spawn variant side by side and prints what each log received.
//
//   node dev\update-rollback\win-spawn-probe.mjs <app folder>
//
// Run it in a clone whose current release fails at start (the rollback check leaves one); each variant runs the real
// `npm run dev` there on its own port, writes logs\probe-<variant>.log and is given 25 s. Nothing else is changed.
import fs from 'fs'
import path from 'path'
import { spawn } from 'child_process'

const app = path.resolve(process.argv[2] || '.')
const logs = path.join(app, 'logs')
fs.mkdirSync(logs, { recursive: true })
const CMD = 'call npm run dev >> "!EBIKI_DEVLOG!" 2>&1 & echo [ebiki-exit] !errorlevel! >> "!EBIKI_DEVLOG!"'
const PS = `Start-Process -FilePath 'cmd.exe' -ArgumentList '/v:on', '/d', '/c', '${CMD}' -WorkingDirectory $env:EBIKI_START_DIR -WindowStyle Hidden`
const enc = Buffer.from(PS, 'utf16le').toString('base64')
const psArgs = ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', enc]
const cmdArgs = ['/v:on', '/d', '/c', CMD]

const variants = [
  ['A-cmd-detached-hidden', 'cmd', cmdArgs, { detached: true, windowsHide: true, windowsVerbatimArguments: true, stdio: 'ignore' }],
  ['B-cmd-detached-shown', 'cmd', cmdArgs, { detached: true, windowsHide: false, windowsVerbatimArguments: true, stdio: 'ignore' }],
  ['C-cmd-attached', 'cmd', cmdArgs, { detached: false, windowsHide: true, windowsVerbatimArguments: true, stdio: 'ignore' }],
  ['D-ps-detached', 'powershell.exe', psArgs, { detached: true, windowsHide: true, stdio: 'ignore' }],
  ['E-ps-attached', 'powershell.exe', psArgs, { detached: false, windowsHide: true, stdio: 'ignore' }],
  ['F-ps-attached-piped', 'powershell.exe', psArgs, { detached: false, windowsHide: true, stdio: 'pipe' }],
]

let port = 3150
const runs = variants.map(([name, file, args, opts]) => {
  const log = path.join(logs, `probe-${name}.log`)
  fs.writeFileSync(log, `[probe-start] ${name} ${new Date().toISOString()}\n`)
  const env = { ...process.env, EBIKI_DEVLOG: log, EBIKI_START_DIR: app, EBIKI_PORT: String(port++), EBIKI_AUTO_EXIT: '1' }
  const r = { name, log, spawnError: '', psOut: '' }
  try {
    const c = spawn(file, args, { cwd: app, env, ...opts })
    c.on('error', (e) => { r.spawnError = String(e && e.message) })
    c.on('exit', (code) => { r.exit = code })
    if (opts.stdio === 'pipe') { c.stdout.on('data', (d) => { r.psOut += d }); c.stderr.on('data', (d) => { r.psOut += d }) }
    if (opts.detached) c.unref()
  } catch (e) { r.spawnError = String(e && e.message) }
  return r
})

await new Promise((res) => setTimeout(res, 25000))
for (const r of runs) {
  const text = fs.existsSync(r.log) ? fs.readFileSync(r.log, 'utf8') : '(no log file)'
  const lines = text.split(/\r?\n/).filter(Boolean)
  console.log(`\n=== ${r.name}  launcher exit=${r.exit ?? 'running'}${r.spawnError ? `  spawn error: ${r.spawnError}` : ''}`)
  console.log(`    vite output: ${/failed to load config|VITE v|error when starting/.test(text) ? 'YES' : 'no'}   exit line: ${/\[ebiki-exit\]/.test(text) ? 'YES' : 'no'}   lines: ${lines.length}`)
  for (const l of lines.slice(0, 6)) console.log('    | ' + l.slice(0, 160))
  if (r.psOut.trim()) console.log('    powershell said: ' + r.psOut.trim().slice(0, 400))
}
console.log('\nAny server still running on 3150-3155 is a variant whose release started; stop it by closing its node process.')
