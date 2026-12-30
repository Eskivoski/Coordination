# M07-28 · Reproduce the browser checks

[Acceptance record](Midway-v07-28-acceptance.md) · [Two clients](Midway-v07-28-browser.cjs) · [Return cards](Midway-v07-28-returns.cjs)

Use disposable checkouts of Core, Library and Website at the three input commits in the acceptance record. Keep Coordination at the revision containing these programs. Its pinned HTML and baseline clock must match `c8ff8ab72828bc40eb901527640adaa02eba1525`. The Core Git object store must also have the heads of [#221](https://github.com/Eskivoski/Core/pull/221), [#225](https://github.com/Eskivoski/Core/pull/225), the latter's base and its merge commit. Use the same PowerShell 7.4+ session throughout, starting in Core.

The run used Windows, Node 24.24.0, Chrome 159.0.8154.113, Playwright 1.57.0 and axe-core 4.11.1. Set `CHROME_BIN` and `OPENSSL_BIN` to the executables and `NODE_PATH` to the external dependencies. Use local disposable identities, an empty temporary area outside the checkouts and no deployment settings. Tests use loopback and run serially.

## Prepare the original inputs

```powershell
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$base = '04a118cbdca6793ae6da2f886d401df335c7565d'
$library = '756fb4254fc48a981fe9a844769a2a8247d23631'
$website = 'cdb67e4d90c20491d0d97bba1c306a83522e0d06'
$original = (Get-Location).Path
$lib = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_COORDINATION_DIR = $env:COORDINATION_DIR
$cases = "$env:COORDINATION_DIR/Scenarios"
$s = (New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid()))).FullName
$env:CORE_DIR = $original
$env:LIBRARY_DIR = $lib
$env:M07_ARCHIVES = "$s/archives"
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
function New-MidwayEvidence([string]$name) {
  $env:M07_BOARD_OUTPUT = (New-Item -ItemType Directory "$s/$name").FullName
}
function Invoke-MidwayCases {
  node --test --test-concurrency=1 @args
}
New-MidwayEvidence source-checks
$export = node scripts/pilot-release.cjs export --out "$s/source" --core . --core-sha $base --library $lib --library-sha $library --website $env:WEBSITE_DIR --website-sha $website | ConvertFrom-Json
$package = node scripts/midway-release.cjs build --source "$s/source" --sha256 $export.manifestSha256 --out "$s/runtime" | ConvertFrom-Json
node scripts/midway-release.cjs verify --dir "$s/runtime" --sha256 $package.manifestSha256
$export
$package
```

Compare both digests with the [record](Midway-v07-28-acceptance.md#tested-revisions) before relying on this package. The source export includes the preview definition. The E01 runtime contains only the active definition and the v.07 assets.

## Source and installed checks

```powershell
$env:LIBRARY_DIR = "$s/source/Library"
Invoke-MidwayCases tests/midway-v07-planner.cjs tests/midway-v07-persistence.cjs tests/midway-v07-label-layout.test.cjs

New-Item -ItemType Directory "$s/archives/V3"
git -C $lib -c core.autocrlf=false archive --output="$s/v3.tar" 18dd66dbc562fa51dd6a0715d6dc911507f11063 units scenarios/midway-1942
tar -xf "$s/v3.tar" -C "$s/archives/V3"
$env:LIBRARY_DIR = "$s/runtime/Library"
Invoke-MidwayCases tests/midway-v07-guest-quality.cjs tests/midway-v07-chat.cjs tests/midway-v07-sessions.cjs tests/midway-v07-orders.cjs

$env:MIDWAY_RUNTIME_DIR = "$s/runtime"
$env:MIDWAY_RUNTIME_SHA256 = $package.manifestSha256
$env:L05_FAST = $env:L05_V17 = '1'
Invoke-MidwayCases tests/midway-v07-retirement.cjs
foreach ($flag in '0','1') {
  $env:MIDWAY_REMOTE_ORGANIZATION = $env:MIDWAY_REMOTE_GROUPING = $flag
  Invoke-MidwayCases tests/l05-web-pvp.cjs
}
Remove-Item Env:MIDWAY_RUNTIME_DIR,Env:MIDWAY_RUNTIME_SHA256,Env:MIDWAY_REMOTE_ORGANIZATION,Env:MIDWAY_REMOTE_GROUPING,Env:L05_FAST,Env:L05_V17

$env:LIBRARY_DIR = (New-Item -ItemType Directory "$s/historical").FullName
git -C $lib -c core.autocrlf=false archive --output="$s/historical.tar" 00ed36102d7815570edfbf25724b50d47bd74ef4 units scenarios/midway-1942 scenarios/battle-of-britain-1940
tar -xf "$s/historical.tar" -C "$s/historical"
Copy-Item -Recurse "$s/source/Library/scenarios/midway-1942/v07" "$s/historical/scenarios/midway-1942/v07"
$env:V03_OUTPUT = (New-Item -ItemType Directory "$s/axe").FullName
Invoke-MidwayCases tests/v03-measure.cjs
```

The guest, chat, session and order tests instrument disposable source copies. Leave `MIDWAY_RUNTIME_DIR` unset for that group. Only the retirement and L05 groups above use the verified immutable package. The historical contrast probe checks a separate fixture.

## Private models, return cases and the combined board

Use the Git checkouts of Library and Coordination for the detached board so it can resolve the original assets and HTML by object ID. Generate the models before loading the board.

```powershell
$env:LIBRARY_DIR = $lib
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$s/models").FullName
$stack = '4da4584f7c2acd24326e1567633f8373198a80cf'
$alert = '0a28ef0bb5a2fdcb7ca792a95b2176d1d1d31256'
$parent = '946cbb315a8ab28c04c5adb99b25947e2205e0ae'
$integrated = '86b8730404f72ae1cb845b7935fb411efaa5be96'
git worktree add --detach "$s/stack" $stack
git worktree add --detach "$s/alert" $alert
git worktree add --detach "$s/combined" $parent
git worktree add --detach "$s/integrated" $integrated
Set-Location "$s/stack"
$env:CORE_DIR = (Get-Location).Path
New-MidwayEvidence detached
Invoke-MidwayCases tests/midway-board-protocol.test.cjs
Invoke-MidwayCases tests/midway-v07-board.cjs tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs tests/midway-v07-stacks.cjs tests/midway-v07-quality.cjs tests/midway-v07-reports.cjs

Set-Location "$s/alert"
$env:CORE_DIR = (Get-Location).Path
New-MidwayEvidence fixed
Invoke-MidwayCases tests/midway-v07-reports.cjs tests/midway-v07-board.cjs tests/midway-v07-quality.cjs
Invoke-MidwayCases "$cases/Midway-v07-28-returns.cjs"

Set-Location "$s/combined"
git restore --source $alert --staged --worktree -- interface/web/v07/board.css tests/midway-v07-reports.cjs
if ((git write-tree) -ne '2292d3d597b32254fb031a67251beb2afa8cf17e') { throw 'Unexpected combined tree' }
$env:CORE_DIR = (Get-Location).Path
$env:LIBRARY_DIR = "$s/source/Library"
New-MidwayEvidence two-clients
Invoke-MidwayCases '--test-name-pattern=^6/5 (demo|ai|pvp)' "$cases/Midway-v07-28-browser.cjs"

Set-Location "$s/integrated"
$env:CORE_DIR = (Get-Location).Path
New-MidwayEvidence organized
Invoke-MidwayCases '--test-name-pattern=organized PvP' "$cases/Midway-v07-28-browser.cjs"
Set-Location $original
```

For the negative alert control, use a separate disposable worktree at `$base` and copy only the report test from `$alert`. With the Git Library and the detached models, run `node --test --test-name-pattern="a long log" tests/midway-v07-reports.cjs`. Expect the 1120 × 510 English Locate bounds check to fail. The same test must pass with the CSS. For the interception failure at the original base use `node --test --test-name-pattern="first Japanese interception" tests/midway-v07-stacks.cjs`.

The integrated Core tree includes [#224](https://github.com/Eskivoski/Core/pull/224), which lets the isolated server open organized checkpoints. Use that tree for an unfiltered invocation of `Midway-v07-28-browser.cjs` to run all ten cases together.

Keep the resulting PNG, JSON and test logs private. `two-clients` and `organized` include the chat preview, offline state, recovered notes and the result plus all three final perspectives per client. `fixed` includes Kaga's live cards, both adjacent samples and the Enterprise cards. The standalone return probe uses projected seats with a pair of sampled frames. The room test opens completed replays through the UI and compares the full payload from each authenticated browser context.
