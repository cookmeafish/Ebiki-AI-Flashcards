// The update rollback in BOTH launchers and in /api/update (plan docs/plans/2026-12-16-update-rollback.md, Task 4).
// The launchers mirror each other; these checks keep the order that makes the rollback work in each: the guard is
// asked at the start (before the update check), armed BEFORE HEAD moves, told the new sha after, the server is started
// through the wrapper that writes the start and exit lines, and the watcher is started in the same run.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { spawnSync } from 'child_process'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const ps1 = read('scripts/launch.ps1')
const sh = read('scripts/launch.sh')
const vite = read('vite.config.js')
const before = (text, a, b) => {
  const i = text.indexOf(a); const j = text.indexOf(b, i >= 0 ? i : 0)
  expect(i, `missing: ${a}`).toBeGreaterThanOrEqual(0)
  expect(j, `missing after "${a}": ${b}`).toBeGreaterThan(i)
}

describe('launch.sh', () => {
  it('marks a launch attempt on its first lines', () => {
    expect(sh.indexOf('.update-guard/attempt')).toBeGreaterThan(0)
    expect(sh.indexOf('.update-guard/attempt')).toBeLessThan(sh.indexOf('t() {'))
  })
  it('asks the guard at the start, before the update check', () => {
    before(sh, '--at-start', '[ "$WAITED" = 1 ] || check_update')
    before(sh, '--at-start', 'if port_listening; then')
  })
  it('arms before the fetch and reports the new sha after', () => {
    const body = sh.slice(sh.indexOf('check_update() {'))
    before(body, '--arm --old', 'fetch origin master')
    before(body, 'fetch origin master', '--armed-new')
  })
  it('honors the pin', () => { expect(sh).toMatch(/\.update-skip/) })
  it('starts the server through the start/exit wrapper and then the watcher', () => {
    before(sh, '[ebiki-start]', '[ebiki-exit]')
    before(sh, '[ebiki-exit]', '--watch')
  })
  it('names no port except through EBIKI_PORT', () => {
    expect(sh).toMatch(/PORT="\$\{EBIKI_PORT:-3000\}"/)
    expect(sh).not.toMatch(/localhost[:/]3000|tcp:3000|3000\/tcp/)
  })
  it('parses', () => {
    const r = spawnSync('bash', ['-n', path.join(ROOT, 'scripts', 'launch.sh')], { encoding: 'utf8' })
    expect(r.status, r.stderr).toBe(0)
  })
})

describe('launch.ps1', () => {
  it('marks a launch attempt near the top', () => {
    expect(ps1.indexOf('.update-guard\\attempt')).toBeGreaterThan(0)
    expect(ps1.indexOf('.update-guard\\attempt')).toBeLessThan(ps1.indexOf('function Signal-AppReady'))
  })
  it('asks the guard at the start, before the update check', () => {
    before(ps1, '--at-start', 'if (Get-NetTCPConnection -State Listen -LocalPort $port')
  })
  it('arms before the fetch and reports the new sha after', () => {
    const body = ps1.slice(ps1.indexOf('function Check-Update'))
    before(body, '--arm', 'fetch origin master')
    before(body, 'fetch origin master', '--armed-new')
  })
  it('honors the pin', () => { expect(ps1).toMatch(/\.update-skip/) })
  it('starts the server through the start/exit wrapper and then the watcher', () => {
    before(ps1, '[ebiki-start]', '[ebiki-exit]')
    before(ps1, '[ebiki-exit]', "'--watch'")
  })
  it('names no port except through EBIKI_PORT', () => {
    expect(ps1).toMatch(/\$port = if \(\$env:EBIKI_PORT\) \{ \[int\]\$env:EBIKI_PORT \} else \{ 3000 \}/)
    expect(ps1).not.toMatch(/localhost:3000|LocalPort 3000/)
  })
  it('parses (pwsh), skipped with a note when pwsh is absent', () => {
    const probe = spawnSync('pwsh', ['-NoProfile', '-Command', '$PSVersionTable.PSVersion.Major'], { encoding: 'utf8' })
    if (probe.status !== 0) { console.warn('pwsh not installed: launch.ps1 parse check skipped'); return }
    const cmd = `$e=$null; [void][System.Management.Automation.Language.Parser]::ParseFile('${path.join(ROOT, 'scripts', 'launch.ps1')}', [ref]$null, [ref]$e); if ($e.Count) { $e | ForEach-Object { $_.Message }; exit 1 }`
    const r = spawnSync('pwsh', ['-NoProfile', '-Command', cmd], { encoding: 'utf8' })
    expect(r.status, r.stdout + r.stderr).toBe(0)
  })
})

describe('/api/update', () => {
  it('arms before merge/reset, then reports the new sha and starts the watcher', () => {
    const post = vite.slice(vite.indexOf("} else if (req.method === 'POST') {", vite.indexOf("server.middlewares.use('/api/update', ")))
    before(post, "'--arm'", "git(['merge-base', '--is-ancestor', 'HEAD', 'FETCH_HEAD']")
    before(post, "'--armed-new'", "'--wait-restart'")
  })
  it('installs (and answers) only after the record has the new sha and the watcher runs', () => {
    const post = vite.slice(vite.indexOf("} else if (req.method === 'POST') {", vite.indexOf("server.middlewares.use('/api/update', ")))
    // The call sits inside the guard's callback, after the watcher spawn; the install itself is a deferred function.
    before(post, "'--wait-restart'", 'installDeps()')
    before(post, 'const installDeps = () => {', 'execFile(npmCmd, npmArgs')
  })
  it('the restart marks a launch attempt', () => {
    before(vite, "if (sub === '/restart') {", ".update-guard', 'attempt'")
  })
})

describe('review fixes', () => {
  it('launch.sh: --at-start gets a cap longer than a reset plus an install; other guard calls stay short', () => {
    // Run launch.sh's own guard() with a stub run_with_timeout that prints the cap it was given.
    const fn = sh.slice(sh.indexOf('guard() {'), sh.indexOf('\n}\n', sh.indexOf('guard() {')) + 3)
    const run = (args) => spawnSync('bash', ['-c', `APP=${JSON.stringify(ROOT)}\nrun_with_timeout() { echo "$1"; }\n${fn}\nguard ${args}`], { encoding: 'utf8' }).stdout.trim()
    expect(Number(run('--at-start --splash --port 3000'))).toBeGreaterThan(900 + 600)
    expect(Number(run('--armed-new abc'))).toBeLessThanOrEqual(120)
  })
  it('both launchers APPEND to dev.log (a separator, then the start line), never truncate it', () => {
    // launch.sh: run its own dev.log block in a temp folder holding an earlier start (the guard's).
    const end = sh.indexOf("nohup sh -c 'npm run dev")
    const start = sh.lastIndexOf('mkdir -p "$APP/logs"', end)
    const block = sh.slice(start, end)
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-devlog-'))
    try {
      fs.mkdirSync(path.join(dir, 'logs'))
      fs.writeFileSync(path.join(dir, 'logs', 'dev.log'), '[ebiki-start] guardsha 2026-01-01T00:00:00Z\nboom\n[ebiki-exit] 1\n')
      spawnSync('bash', ['-c', `APP=${JSON.stringify(dir)}\n${block}`], { encoding: 'utf8' })
      const text = fs.readFileSync(path.join(dir, 'logs', 'dev.log'), 'utf8')
      expect(text).toMatch(/^\[ebiki-start\] guardsha/)
      expect(text).toMatch(/\[ebiki-exit\] 1\n[^\n]*-{5,}[^\n]*\n\[ebiki-start\] /)
    } finally { fs.rmSync(dir, { recursive: true, force: true }) }
    // launch.ps1: the start line is added, never Set-Content (which truncates).
    const ps = ps1.slice(ps1.indexOf("$devLog = Join-Path $app 'logs\\dev.log'"), ps1.indexOf('$env:EBIKI_DEVLOG = $devLog'))
    expect(ps).not.toMatch(/Set-Content -LiteralPath \$devLog/)
    expect(ps).toMatch(/Add-Content -LiteralPath \$devLog/)
  })
  it('launch.ps1: the dev.log path never goes into the delayed-expansion command text', () => {
    const line = ps1.split('\n').find((l) => l.includes("Start-Process -FilePath 'cmd.exe'") && l.includes('npm run dev'))
    expect(line).toBeTruthy()
    expect(line).not.toMatch(/-f \$devLog|\{0\}/)
    expect(line).toContain('!EBIKI_DEVLOG!')
    before(ps1, '$env:EBIKI_DEVLOG = $devLog', line)
  })
})
