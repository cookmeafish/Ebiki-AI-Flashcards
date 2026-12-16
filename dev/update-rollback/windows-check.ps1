# Windows end-to-end check of the update rollback through the REAL launcher (scripts\launch.ps1), its splash
# handshake files and launch-ebiki.vbs. README.md here, section "Windows: windows-check.ps1".
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File dev\update-rollback\windows-check.ps1
#   ... -Root D:\projects\ebiki-rollback-test -Clean        (remove an earlier run of this check first)
#   ... -SelfTest                                            (only the pure checks; runs anywhere, also pwsh on Linux)
#
# Everything happens inside -Root (a throwaway clone with its own bare "origin" in -Root\.check\remote.git) and the
# decoy folder <Root>-dev. node_modules is linked (junctions) from the source checkout, and a fake `npm` makes
# `install` a no-op, so nothing is downloaded and the source's node_modules is never written. Port: a free one from
# 3101 (never 3000). EBIKI_DATA_DIR, EBIKI_LOCAL_DIR and EBIKI_ENV_DIR point into -Root\.check. The test release
# carries two hooks (EBIKI_CHECK_HOOKS=1): no app window or browser tab is opened and Anki is not started. No
# installed Chrome, no Electron: the "Electron" processes are copies of node.exe.
param(
  [string]$Root = 'D:\projects\ebiki-rollback-test',
  [string]$Source = '',
  [switch]$Clean,
  [switch]$SkipBang,
  [switch]$SelfTest,
  [int]$TimeoutMin = 8
)
$ErrorActionPreference = 'Stop'
$IsWin = ($env:OS -eq 'Windows_NT')
$MARK = 'ebiki-rollback-check'
if (-not $Source) { $Source = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent }
$script:Results = New-Object System.Collections.ArrayList

function Report([string]$name, [bool]$ok, [string]$detail = '') {
  $word = if ($ok) { 'PASS' } else { 'FAIL' }
  [void]$script:Results.Add([pscustomobject]@{ name = $name; ok = $ok })
  $line = "$word  $name"
  if ($detail) { $line += "  ($detail)" }
  Write-Host $line
}
function Skip([string]$name, [string]$why) { Write-Host "SKIP  $name  ($why)" }

# ── pure parts (tested by -SelfTest) ───────────────────────────────────────────────────────────────────────────────
# The same rule as the guard's InApp: the folder itself, or inside it; never a sibling sharing its name as a prefix.
function Test-InFolder([string]$c, [string]$root) {
  if (-not $c -or -not $root) { return $false }
  $root = $root.Replace('/', '\').TrimEnd('\')
  $c = $c.Replace('/', '\')
  if ($c.IndexOf($root + '\', [StringComparison]::OrdinalIgnoreCase) -ge 0) { return $true }
  foreach ($end in @('"', ' ')) { if ($c.IndexOf($root + $end, [StringComparison]::OrdinalIgnoreCase) -ge 0) { return $true } }
  return $c.EndsWith($root, [StringComparison]::OrdinalIgnoreCase)
}
# 'missing' | 'ours' (made by this check) | 'foreign' (anything else: never touched)
function Get-FolderState([string]$dir) {
  if (-not (Test-Path -LiteralPath $dir)) { return 'missing' }
  $m = Join-Path $dir '.check-owner.txt'
  if ((Test-Path -LiteralPath $m) -and ((Get-Content -LiteralPath $m -Raw) -match [regex]::Escape($MARK))) { return 'ours' }
  return 'foreign'
}
# Inserts $line right after the first $anchor, keeping the file's line ending. Throws when the anchor is gone.
function Insert-After([string]$text, [string]$anchor, [string]$line, [string]$what) {
  $i = $text.IndexOf($anchor)
  if ($i -lt 0) { throw "anchor not found in ${what}: $anchor" }
  $nl = if ($text.Contains("`r`n")) { "`r`n" } else { "`n" }
  $at = $i + $anchor.Length
  return $text.Substring(0, $at) + $nl + $line + $text.Substring($at)
}
$HOOK_OPEN = "  if (`$env:EBIKI_CHECK_HOOKS -eq '1') { return `$null } # windows-check.ps1: no app window, no browser tab"
$HOOK_ANKI = "  if (`$env:EBIKI_CHECK_HOOKS -eq '1') { return 'skipped' } # windows-check.ps1: Anki is not started"
$BREAK_LINE = "throw new Error('rollback check: a broken release')"
function Add-OpenHook([string]$launch) { Insert-After $launch 'function Open-App {' $HOOK_OPEN 'scripts\launch.ps1' }
function Add-AnkiHook([string]$anki) { Insert-After $anki 'function Start-AnkiIfNeeded {' $HOOK_ANKI 'scripts\anki-start.ps1' }
function Add-Break([string]$vite) { Insert-After $vite "import { fileURLToPath, pathToFileURL } from 'url'" $BREAK_LINE 'vite.config.js' }
# Does $seen contain $want in this order (each a prefix of a seen line)? Returns the first one missing, or $null.
function Get-MissingInOrder([string[]]$seen, [string[]]$want) {
  $i = 0
  foreach ($s in $seen) { if ($i -lt $want.Count -and $s.StartsWith($want[$i])) { $i++ } }
  if ($i -lt $want.Count) { return $want[$i] }
  return $null
}
# dev.log split at each start line: @{ sha; text } in order.
function Get-DevLogRuns([string]$log) {
  $runs = @()
  $cur = $null
  foreach ($l in ($log -split "`r?`n")) {
    if ($l -match '^\[ebiki-start\] ([0-9a-f]{7,40})') { if ($cur) { $runs += $cur }; $cur = @{ sha = $Matches[1]; text = '' }; continue }
    if ($cur) { $cur.text += $l + "`n" }
  }
  if ($cur) { $runs += $cur }
  return ,$runs
}
# The first run of $sha ended with a non-zero exit line written into the same file (the launcher's wrapper).
function Test-WrapperRun($runs, [string]$sha) {
  $r = @($runs | Where-Object { $_.sha -eq $sha }) | Select-Object -First 1
  if (-not $r) { return $false }
  return [bool]($r.text -match '(?m)^\[ebiki-exit\] *([1-9][0-9]*|-[0-9]+)\s*$')
}
function New-NpmShim([string]$realNpm) {
  @(
    '@echo off',
    'rem windows-check.ps1: npm install never runs for real (node_modules is linked from the source checkout).',
    'if /I "%~1"=="install" exit /b 0',
    'if /I "%~1"=="i" exit /b 0',
    'if /I "%~1"=="ci" exit /b 0',
    ('call "{0}" %*' -f $realNpm)
  ) -join "`r`n"
}
function Read-Utf8([string]$f) {
  $b = [IO.File]::ReadAllBytes($f)
  $bom = ($b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF)
  $t = (New-Object Text.UTF8Encoding $false).GetString($b)
  if ($bom) { $t = $t.Substring(1) }
  return @{ text = $t; bom = $bom }
}
function Write-Utf8([string]$f, [string]$text, [bool]$bom) { [IO.File]::WriteAllText($f, $text, (New-Object Text.UTF8Encoding $bom)) }

function Invoke-SelfTest {
  Write-Host '-- self test (pure parts) --'
  Report 'InFolder: inside, quoted, at the end' ((Test-InFolder 'node "C:\E\x.js"' 'C:\E') -and (Test-InFolder '"C:\E" --a' 'C:\E') -and (Test-InFolder 'cd C:/E' 'C:\E'))
  Report 'InFolder: a sibling sharing the prefix is not inside' (-not (Test-InFolder 'C:\E-dev\node_modules\electron\dist\electron.exe' 'C:\E') -and -not (Test-InFolder 'C:\E!bang\x' 'C:\E'))
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ("wc-selftest-" + [guid]::NewGuid().ToString('n'))
  New-Item -ItemType Directory -Path $tmp | Out-Null
  try {
    $a = Join-Path $tmp 'a'; $b = Join-Path $tmp 'b'
    New-Item -ItemType Directory -Path $a, $b | Out-Null
    Set-Content -LiteralPath (Join-Path $a '.check-owner.txt') -Value $MARK
    Report 'folder state: missing / ours / foreign' (((Get-FolderState (Join-Path $tmp 'none')) -eq 'missing') -and ((Get-FolderState $a) -eq 'ours') -and ((Get-FolderState $b) -eq 'foreign'))
  } finally { Remove-Item -LiteralPath $tmp -Recurse -Force }
  foreach ($c in @(
      @{ f = 'scripts\launch.ps1'; fn = { param($t) Add-OpenHook $t }; hook = $HOOK_OPEN },
      @{ f = 'scripts\anki-start.ps1'; fn = { param($t) Add-AnkiHook $t }; hook = $HOOK_ANKI },
      @{ f = 'vite.config.js'; fn = { param($t) Add-Break $t }; hook = $BREAK_LINE })) {
    $file = Join-Path $Source ($c.f.Replace('\', [IO.Path]::DirectorySeparatorChar))
    $ok = $false; $why = ''
    try {
      $t = (Read-Utf8 $file).text
      $p = & $c.fn $t
      $n = ([regex]::Matches($p, [regex]::Escape($c.hook))).Count
      $ok = ($n -eq 1) -and ($p.Length -gt $t.Length)
      $crlf = & $c.fn ($t.Replace("`r`n", "`n").Replace("`n", "`r`n"))
      $ok = $ok -and ($crlf -notmatch "[^`r]`n")
      $why = "inserted $n time(s)"
    } catch { $why = $_.Exception.Message }
    Report "the test hook fits the source's $($c.f)" $ok $why
  }
  $threw = $false; try { [void](Insert-After 'abc' 'zzz' 'x' 'f') } catch { $threw = $true }
  Report 'a missing anchor stops the check (never a silent no-op)' $threw
  Report 'status order: found in order' ($null -eq (Get-MissingInOrder @('A', 'PROMPT|x', 'B', 'C', 'B2') @('A', 'PROMPT|', 'B', 'B')))
  Report 'status order: out of order is caught' ((Get-MissingInOrder @('B', 'A') @('A', 'B')) -eq 'B')
  $log = "---------- launcher start ----------`n[ebiki-start] aaaaaaa1 t`nboom`n[ebiki-exit] 1`n[ebiki-start] aaaaaaa1 t`n[ebiki-exit] 1`n---------- launcher start ----------`n[ebiki-start] bbbbbbb2 t`nready`n"
  $runs = Get-DevLogRuns $log
  Report 'dev.log runs: parsed per start line' (($runs.Count -eq 3) -and ($runs[2].sha -eq 'bbbbbbb2'))
  Report 'dev.log runs: a run with a non-zero exit line' ((Test-WrapperRun $runs 'aaaaaaa1') -and -not (Test-WrapperRun $runs 'bbbbbbb2') -and -not (Test-WrapperRun (Get-DevLogRuns "[ebiki-start] ccccccc3 t`n[ebiki-exit] 0`n") 'ccccccc3'))
  $shim = New-NpmShim 'C:\Program Files\nodejs\npm.cmd'
  Report 'npm shim: install is a no-op, the rest goes to the real npm' (($shim -match '"%~1"=="install" exit /b 0') -and ($shim -match 'call "C:\\Program Files\\nodejs\\npm.cmd" %\*'))
}

# ── Windows parts ────────────────────────────────────────────────────────────────────────────────────────────────
# Native programs run with 'Continue': Windows PowerShell 5.1 turns any stderr line into a terminating error under
# 'Stop'. Their exit codes are checked instead.
function Invoke-Native([scriptblock]$sb) { $ErrorActionPreference = 'Continue'; & $sb }
function G([string]$dir) {
  $a = $args
  Invoke-Native { & git -C $dir -c user.name='Rollback Check' -c user.email='check@example.invalid' @a 2>&1 | Out-Null }
  if ($LASTEXITCODE -ne 0) { throw "git $($a -join ' ') failed in $dir" }
}
function GOut([string]$dir) {
  $a = $args
  $o = Invoke-Native { & git -C $dir @a 2>$null }
  if ($LASTEXITCODE -ne 0) { return '' }
  return ([string]($o | Select-Object -First 1)).Trim()
}
function Get-FreePort {
  for ($p = 3101; $p -lt 3400; $p++) {
    if (-not (Get-NetTCPConnection -State Listen -LocalPort $p -ErrorAction SilentlyContinue)) { return $p }
  }
  throw 'no free port from 3101'
}
# Junctions are removed one by one first (never followed): a recursive delete through one would empty the source's
# node_modules. Then rmdir /s, which does not follow junctions either.
function Remove-CheckTree([string]$dir) {
  if (-not (Test-Path -LiteralPath $dir)) { return }
  $nm = Join-Path $dir 'node_modules'
  if (Test-Path -LiteralPath $nm) {
    Get-ChildItem -LiteralPath $nm -Force | Where-Object { $_.Attributes -band [IO.FileAttributes]::ReparsePoint } | ForEach-Object { [IO.Directory]::Delete($_.FullName, $false) }
    if (Get-ChildItem -LiteralPath $nm -Force | Where-Object { $_.Attributes -band [IO.FileAttributes]::ReparsePoint }) { throw "a junction is still in $nm; not deleting" }
  }
  Invoke-Native { & cmd.exe /d /c "rmdir /s /q `"$dir`"" 2>&1 | Out-Null }
  if (Test-Path -LiteralPath $dir) { throw "could not remove $dir (a file in use?)" }
}
function Prepare-Folder([string]$dir) {
  $st = Get-FolderState $dir
  if ($st -eq 'foreign') { throw "$dir exists and was not made by this check: not touched. Pick another -Root." }
  if ($st -eq 'ours') {
    if (-not $Clean) { throw "$dir is left from an earlier run of this check. Run again with -Clean to remove it first." }
    Remove-CheckTree $dir
  }
  New-Item -ItemType Directory -Path $dir | Out-Null
  Set-Content -LiteralPath (Join-Path $dir '.check-owner.txt') -Value "$MARK (safe to delete)"
}
function Link-NodeModules([string]$from, [string]$to) {
  New-Item -ItemType Directory -Path $to | Out-Null
  foreach ($e in Get-ChildItem -LiteralPath $from -Force) {
    if (@('.vite', '.cache', '.vitest', 'electron') -contains $e.Name) { continue }
    $dest = Join-Path $to $e.Name
    if ($e.PSIsContainer) { New-Item -ItemType Junction -Path $dest -Target $e.FullName | Out-Null }
    else { Copy-Item -LiteralPath $e.FullName -Destination $dest }
  }
}
# An "Electron window" that is really node.exe, copied to <dir>\node_modules\electron\dist\electron.exe: the guard
# stops this folder's Electron by that path, so the copy shows exactly what it would stop.
function Start-FakeElectron([string]$dir, [string]$node) {
  $dist = Join-Path $dir 'node_modules\electron\dist'
  if (-not (Test-Path -LiteralPath $dist)) { New-Item -ItemType Directory -Path $dist -Force | Out-Null }
  $exe = Join-Path $dist 'electron.exe'
  if (-not (Test-Path -LiteralPath $exe)) { Copy-Item -LiteralPath $node -Destination $exe }
  return Start-Process -FilePath $exe -ArgumentList '-e', 'setInterval(Date.now,1e9)' -WindowStyle Hidden -PassThru
}
function Test-Alive([int]$id) { return [bool](Get-Process -Id $id -ErrorAction SilentlyContinue) }
function Get-ServerSha([int]$port) {
  try { return [string](Invoke-RestMethod -Uri "http://localhost:$port/api/update?local=1" -TimeoutSec 5).current } catch { return '' }
}
function Wait-Until([scriptblock]$cond, [int]$seconds) {
  $end = (Get-Date).AddSeconds($seconds)
  while ((Get-Date) -lt $end) { if (& $cond) { return $true }; Start-Sleep -Milliseconds 500 }
  return [bool](& $cond)
}
function Get-Ancestors {
  $ids = @($PID); $cur = $PID
  for ($i = 0; $i -lt 10; $i++) {
    $p = Get-CimInstance Win32_Process -Filter "ProcessId=$cur" -ErrorAction SilentlyContinue
    if (-not $p -or -not $p.ParentProcessId) { break }
    $cur = [int]$p.ParentProcessId; $ids += $cur
  }
  return $ids
}
# Everything this check started: processes whose command line or program is in the clone or the decoy folder.
function Stop-Started([string]$app, [string]$sibling, [int[]]$extra) {
  $keep = Get-Ancestors
  $sibling = $sibling.TrimEnd('\') + '\'
  Get-CimInstance Win32_Process | Where-Object {
    ($keep -notcontains [int]$_.ProcessId) -and (
      (Test-InFolder $_.CommandLine $app) -or (Test-InFolder $_.ExecutablePath $app) -or
      ($_.ExecutablePath -and $_.ExecutablePath.StartsWith($sibling, [StringComparison]::OrdinalIgnoreCase)))
  } | ForEach-Object { $k = $_.ProcessId; Invoke-Native { & taskkill.exe /PID $k /T /F 2>&1 | Out-Null } }
  foreach ($id in $extra) { if ($id -and (Test-Alive $id)) { Invoke-Native { & taskkill.exe /PID $id /T /F 2>&1 | Out-Null } } }
}

# Watches .app-status (the splash's status file): every new value goes into $out in order, and the first
# PROMPT| question gets 'yes' through .app-answer, the file the splash writes when its Yes button is clicked.
$RECORDER = {
  param($status, $answer, $out, $stop)
  $last = $null; $answered = $false
  while (-not (Test-Path -LiteralPath $stop)) {
    $t = $null
    try {
      $fs = [IO.File]::Open($status, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]'ReadWrite, Delete')
      try { $sr = New-Object IO.StreamReader($fs, [Text.Encoding]::UTF8, $true); $t = $sr.ReadToEnd() } finally { $fs.Dispose() }
    } catch { $t = $null }
    if ($t) {
      $t = $t.Trim([char]0xFEFF, ' ', "`r", "`n", "`t")
      if ($t -and $t -ne $last) { $last = $t; Add-Content -LiteralPath $out -Value $t -Encoding UTF8 }
      if (-not $answered -and $t.StartsWith('PROMPT|')) { Set-Content -LiteralPath $answer -Value 'yes' -Encoding ASCII; $answered = $true }
    }
    Start-Sleep -Milliseconds 40
  }
}

function Invoke-Scenario([string]$app) {
  Write-Host ''
  Write-Host "-- launcher rollback check in $app --"
  $sibling = "$app-dev"
  $node = (Get-Command node -ErrorAction Stop).Source
  $realNpm = (Get-Command npm.cmd -ErrorAction Stop).Source
  if (-not (Test-Path -LiteralPath (Join-Path $Source 'node_modules'))) { throw "no node_modules in $Source (run npm install there first)" }
  Prepare-Folder $app
  Prepare-Folder $sibling
  $chk = Join-Path $app '.check'
  $remote = Join-Path $chk 'remote.git'; $work = Join-Path $chk 'work'; $bin = Join-Path $chk 'bin'
  $data = Join-Path $chk 'data'; $local = Join-Path $chk 'local'; $envDir = Join-Path $chk 'env'
  foreach ($d in @($chk, $bin, $data, $local, $envDir)) { New-Item -ItemType Directory -Path $d -Force | Out-Null }
  Set-Content -LiteralPath (Join-Path $bin 'npm.cmd') -Value (New-NpmShim $realNpm) -Encoding ASCII
  $port = Get-FreePort
  Write-Host "port $port, source $Source"

  # The fake origin: the source's current commit as master, nothing else, and no link back to the source.
  # The source checkout may belong to another Windows account (git: "dubious ownership"). Trust it for these two
  # reads only, through this process's environment; nothing is written to any git config, and the throwaway
  # clones made below are owned by us, so the launcher under test runs with no such exception.
  $env:GIT_CONFIG_COUNT = '1'; $env:GIT_CONFIG_KEY_0 = 'safe.directory'; $env:GIT_CONFIG_VALUE_0 = '*'
  try {
    $srcSha = GOut $Source rev-parse HEAD
    if (-not $srcSha) { throw "$Source is not a git checkout (or git refused it: run 'git -C $Source status' to see why)" }
    G $chk clone -q --bare --no-hardlinks --single-branch $Source $remote
  } finally {
    Remove-Item Env:GIT_CONFIG_COUNT, Env:GIT_CONFIG_KEY_0, Env:GIT_CONFIG_VALUE_0 -ErrorAction SilentlyContinue
  }
  G $remote update-ref refs/heads/master $srcSha
  G $remote symbolic-ref HEAD refs/heads/master
  Invoke-Native {
    & git -C $remote for-each-ref --format='%(refname)' refs/heads | Where-Object { $_ -ne 'refs/heads/master' } | ForEach-Object { & git -C $remote update-ref -d $_ }
    & git -C $remote remote remove origin 2>&1 | Out-Null
  }
  # OLD = the source plus the two test hooks; BAD = OLD with vite.config.js throwing at load.
  G $chk clone -q --no-hardlinks $remote $work
  foreach ($pair in @(@('scripts\launch.ps1', 'Add-OpenHook'), @('scripts\anki-start.ps1', 'Add-AnkiHook'))) {
    $f = Join-Path $work $pair[0]; $r = Read-Utf8 $f
    Write-Utf8 $f (& $pair[1] $r.text) $r.bom
  }
  G $work commit -q -am 'old: the version that works (with the check hooks)'
  G $work push -q origin master
  $OLD = GOut $work rev-parse HEAD
  $f = Join-Path $work 'vite.config.js'; $r = Read-Utf8 $f; Write-Utf8 $f (Add-Break $r.text) $r.bom
  G $work commit -q -am 'new: a release that throws at start'
  $BAD = GOut $work rev-parse HEAD
  G $work push -q origin HEAD:refs/heads/bad
  Remove-Item -LiteralPath $work -Recurse -Force
  # The app folder: checked out from the fake origin, so origin/master's reflog holds OLD (published history).
  G $app init -q
  G $app remote add origin $remote
  G $app fetch -q origin master
  G $app checkout -q -B master origin/master
  G $app branch -q --set-upstream-to=origin/master master
  Add-Content -LiteralPath (Join-Path $app '.git\info\exclude') -Value "/.check/`n/.check-owner.txt"
  Link-NodeModules (Join-Path $Source 'node_modules') (Join-Path $app 'node_modules')
  Push-Location -LiteralPath $app
  try { Invoke-Native { & $node (Join-Path $app 'scripts\deps-fingerprint.mjs') --stamp 2>&1 | Out-Null } } finally { Pop-Location }

  # The environment every launch inherits (restored at the end).
  $set = [ordered]@{
    PATH = "$bin;$env:PATH"; EBIKI_PORT = "$port"; EBIKI_DATA_DIR = $data; EBIKI_LOCAL_DIR = $local; EBIKI_ENV_DIR = $envDir
    EBIKI_BUILT = '0'; EBIKI_ROLLBACK_TEST = '1'; EBIKI_ROLLBACK_POLL_MS = '500'; EBIKI_ROLLBACK_LAUNCHER_GONE_MS = '10000'
    EBIKI_ROLLBACK_LAUNCHER_QUIET_MS = '20000'; EBIKI_ROLLBACK_STATUS_FRESH_MS = '8000'; EBIKI_CHECK_HOOKS = '1'
    EBIKI_OPEN = $null; EBIKI_AUTO_EXIT = $null; EBIKI_GUARD_APP = $null; EBIKI_LAUNCH_FOLLOWER = $null; EBIKI_DEVLOG = $null
  }
  $saved = @{}
  foreach ($k in $set.Keys) { $saved[$k] = [Environment]::GetEnvironmentVariable($k, 'Process'); [Environment]::SetEnvironmentVariable($k, $set[$k], 'Process') }

  $statusLog = Join-Path $chk 'status-seen.txt'; $stop = Join-Path $chk 'stop-recorder'
  $job = $null; $inside = $null; $outside = $null; $launcher = $null
  try {
    $inside = Start-FakeElectron $app $node
    $outside = Start-FakeElectron $sibling $node
    $job = Start-Job -ScriptBlock $RECORDER -ArgumentList (Join-Path $app '.app-status'), (Join-Path $app '.app-answer'), $statusLog, $stop
    # Publish the bad release, put up the splash marker (the splash writes it when it opens), run the launcher.
    G $remote update-ref refs/heads/master $BAD
    New-Item -ItemType File -Path (Join-Path $app '.app-splash') -Force | Out-Null
    $launcher = Start-Process -FilePath 'powershell.exe' -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', ('"' + (Join-Path $app 'scripts\launch.ps1') + '"') -WorkingDirectory $app -WindowStyle Hidden -PassThru
    $launcherDone = Wait-Until { $launcher.HasExited } 300
    if (-not $launcherDone) { Write-Host 'note: the first launcher was still running after 5 minutes' }
    $rolled = Wait-Until { ((GOut $app rev-parse HEAD) -eq $OLD) -and (Test-Path -LiteralPath (Join-Path $app '.update-skip')) } ($TimeoutMin * 60)
    $old7 = $OLD.Substring(0, 7)
    $served = Wait-Until { (Get-ServerSha $port) -eq $old7 } 240
    Start-Sleep -Seconds 2

    $upd = ''; try { $upd = Get-Content -LiteralPath (Join-Path $app 'logs\update.log') -Raw } catch {}
    $dev = ''; try { $dev = Get-Content -LiteralPath (Join-Path $app 'logs\dev.log') -Raw } catch {}
    $rec = $null; try { $rec = Get-Content -LiteralPath (Join-Path $app '.update-previous') -Raw | ConvertFrom-Json } catch {}
    $skip = $null; try { $skip = (Get-Content -LiteralPath (Join-Path $app '.update-skip') -Raw | ConvertFrom-Json).sha } catch {}
    $bad7 = $BAD.Substring(0, 7)

    # (a) only this clone's processes were stopped
    Report '(a) the clone''s Electron-like process was stopped by the rollback' (-not (Test-Alive $inside.Id))
    Report '(a) the sibling folder''s one (<Root>-dev) survived' (Test-Alive $outside.Id) $sibling
    # (b) the launcher's cmd wrapper wrote both lines into the clone's dev.log
    $runs = Get-DevLogRuns $dev
    $bang = if ($app.Contains('!')) { ', the folder name has a "!"' } else { '' }
    Report "(b) launcher wrapper: [ebiki-start] and a non-zero [ebiki-exit] for the bad release in logs\dev.log$bang" (Test-WrapperRun $runs $BAD) ("{0} start line(s) in dev.log" -f $runs.Count)
    Report '(b) both failed starts of the bad release are in dev.log' (@($runs | Where-Object { $_.sha -eq $BAD }).Count -ge 2)
    # (c) the hidden watcher ran
    # The guard's own retry is the second start: its Vite output must reach dev.log too (2026-12-16: on Windows it
    # did not, the retry read as a kill and nothing rolled back).
    $fatal = @([regex]::Matches($upd, "start at ${bad7}: (exitBeforeListen|crashAfterListen) \(fatal")).Count
    Report '(b) the guard''s retry wrote Vite''s output into dev.log (judged from its fatal error, not as a kill)' (($upd -match 'retrying the start once') -and ($fatal -ge 2) -and -not ($upd -match "start at ${bad7}: inconclusive")) ("{0} start(s) judged from a fatal error" -f $fatal)
    Report '(c) the watcher recorded the failed starts and rolled back' (($fatal -ge 2) -and ($upd -match 'rolling back:'))
    Report '(c) the record says rolled back, from the known-good guard copy' (($rec -and $rec.state -eq 'rolledBack') -and (Test-Path -LiteralPath (Join-Path $app '.update-guard\update-guard.mjs'))) ("state: {0}" -f $(if ($rec) { $rec.state } else { 'none' }))
    # (d) HEAD back, bad release pinned
    Report '(d) HEAD is back at the old sha' ($rolled -and ((GOut $app rev-parse HEAD) -eq $OLD))
    Report '(d) .update-skip pins the bad release' ($skip -eq $BAD)
    # (e) the relaunch served the old version on the test port
    Report "(e) after the relaunch the server on port $port runs the old sha" $served ("answers: {0}" -f (Get-ServerSha $port))
    Report '(e) the relaunch went through the launcher (a start line for the old sha after the bad ones)' ($runs.Count -gt 0 -and $runs[-1].sha -eq $OLD)
    # (f) the splash status lines, in order
    $seen = @(); try { $seen = @(Get-Content -LiteralPath $statusLog -Encoding UTF8) } catch {}
    . (Join-Path $app 'scripts\launcher-i18n.ps1')
    $want = @((Tr 'ln_checkingUpdates'), 'PROMPT|', (Tr 'ln_startingServer'), '@ln_starting', (Tr 'ln_rolledBack'), (Tr 'ln_startingServer'))
    $miss = Get-MissingInOrder $seen $want
    Report '(f) splash status lines in order: checking, the question, starting, (relaunch) @ln_starting, rolled back, starting' ($null -eq $miss) $(if ($miss) { "missing: $miss" } else { '' })
    Write-Host ("     seen: " + ($seen -join ' | '))
    Report 'the launcher never fell back to a popup (the question was answered in the splash file)' ($upd -match "answer='yes'")
  } catch {
    Report "scenario ran to the end" $false $_.Exception.Message
  } finally {
    try { New-Item -ItemType File -Path $stop -Force | Out-Null } catch {}
    if ($job) { try { Wait-Job $job -Timeout 5 | Out-Null; Remove-Job $job -Force } catch {} }
    $ids = @(); foreach ($p in @($inside, $outside, $launcher)) { if ($p) { $ids += $p.Id } }
    Stop-Started $app $sibling $ids
    foreach ($k in $saved.Keys) { [Environment]::SetEnvironmentVariable($k, $saved[$k], 'Process') }
    $free = Wait-Until { -not (Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue) } 20
    Report "everything started here is stopped (port $port free)" $free
  }
}

# ── main ─────────────────────────────────────────────────────────────────────────────────────────────────────────
Invoke-SelfTest
if ($SelfTest) { $bad = @($script:Results | Where-Object { -not $_.ok }).Count; Write-Host $(if ($bad) { 'FAIL' } else { 'PASS' }); exit [int]($bad -gt 0) }
if (-not $IsWin) {
  foreach ($n in @('(a) only the clone''s processes stopped', '(b) the !EBIKI_DEVLOG! wrapper lines', '(c) the hidden watcher ran',
      '(d) HEAD back, bad release pinned', '(e) the relaunch serves the old sha', '(f) splash status lines in order')) { Skip $n 'needs Windows: launch.ps1, cmd.exe, wscript' }
  $bad = @($script:Results | Where-Object { -not $_.ok }).Count
  Write-Host $(if ($bad) { 'FAIL' } else { 'PASS (pure parts only; the Windows parts were skipped)' }); exit [int]($bad -gt 0)
}
$Root = [IO.Path]::GetFullPath($Root).TrimEnd('\')
$Source = [IO.Path]::GetFullPath($Source).TrimEnd('\')
if ((Test-InFolder $Root $Source) -or (Test-InFolder $Source $Root)) { throw '-Root must be outside the source checkout (and the other way round)' }
$roots = @($Root)
if (-not $SkipBang) { $roots += "$Root!bang" }
foreach ($r in $roots) {
  try { Invoke-Scenario $r } catch { Report "set up $r" $false $_.Exception.Message }
}
Write-Host ''
Write-Host "Left on disk for a look (remove with -Clean next time): $($roots -join ', ') and each <folder>-dev"
$bad = @($script:Results | Where-Object { -not $_.ok }).Count
if ($bad) { Write-Host "FAIL ($bad failed)"; exit 1 } else { Write-Host 'PASS'; exit 0 }
