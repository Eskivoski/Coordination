# M07-28 · Central simulation and regression checks

[Combined review](Midway-v07-28-acceptance.md) · [Issue #30](https://github.com/Eskivoski/Coordination/issues/30) · [Comparison program](Midway-v07-28-compare.cjs) · [Player record](Midway-v07-26-balance.md#human-play-record)

**Scope.** The installed scenario still selects E01 4/3. The 6/5 engine runs in a private preview. No player participated in these measurements. The [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) covers the two-player review, separate networks, physical input and player observations.

## Inputs

| Input | Revision |
| --- | --- |
| [Core #220](https://github.com/Eskivoski/Core/pull/220) · sample and comparison | `04a118cbdca6793ae6da2f886d401df335c7565d` |
| [Core #221](https://github.com/Eskivoski/Core/pull/221) · interception test | `4da4584f7c2acd24326e1567633f8373198a80cf` → `92e02e438a2ec20379042ab4e8bbde542b72c7e5` |
| [Core #222](https://github.com/Eskivoski/Core/pull/222) · replay diagnostic and regression suite | `77001dc9c5cc46645514bf2ae43c8cc55d3f7fe1` → `84e8875a1ded24751ba5c49dff84d88a707f6728` |
| Library · source and E01 runtime | `756fb4254fc48a981fe9a844769a2a8247d23631` |
| Website · source | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| [Website #46](https://github.com/Eskivoski/Website/pull/46) · browser tests | `2d8e394934cf2df9cff2aba67ddc594c1053d935` → `1712df73520559ea8dcc2fa78551b3d43a6d06a9` |
| Coordination · reference Git object | `c8ff8ab72828bc40eb901527640adaa02eba1525`, HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |

Core #221 and #222 change only tests and a diagnostic probe. Website #46 changes only tests. The engines, public interface, server routes and save formats stayed unchanged between these checks.

## Six passive games

Each engine completed 10,080 quarter-minute steps across six full games. The probe compared the ordered batches of new order events, order kinds and targets, aircraft counts by group, hull and installation points, random states and the next draw from a copy of each state. **No first differing order or draw** occurred on these six paths. The table shows both engines' common results. Aircraft losses are the net drop in flight counts from the start. Draws are rounded here. The probe uses exact equality.

| Seed | Passive seat | Order events | Aircraft lost JP/US | Next draw at 420 | Score JP/US | First status difference, in minutes |
| --- | --- | ---: | --- | ---: | --- | --- |
| 7 | US | 49 | 21/4 | 0.489220 | 0/20 | None |
| 7 | JP | 38 | 122/28 | 0.618896 | 0/70 | 257.5 · `enterprise-sbd-1` |
| 42 | US | 54 | 20/8 | 0.726364 | 0/20 | None |
| 42 | JP | 36 | 2/22 | 0.729414 | 0/42 | 348.25 · `tone-e13a-2` |
| 1942 | US | 53 | 19/100 | 0.191661 | 21/0 | None |
| 1942 | JP | 36 | 59/28 | 0.436143 | 0/48 | 268.5 · `yorktown-sbd-1` |

The first status mismatch in each JP-passive run is the assigned home while servicing a diverted aircraft. The landing bases agree (Midway, Akagi and Midway respectively). Core keeps Enterprise, Tone and Yorktown assigned. The HTML changes home to the landing field. See the [deck rule](../Core/Midway-v07-10-decks.md) and [other seeds with differing orders](Midway-v07-26-returns.md#passive-reference-and-recovery). These comparisons cover the listed fields only. Human review must still address availability and whether the displayed orders affect decisions.

The separate offline sample ran all 80 candidate keys in demo and full with both seats, passive and scripted. The JSONL SHA-256 was `622095163e6a289eff80a189a813d0f0a43a6fcc31beef105f91558df2f47ae5`, identical to the candidate file in the [480-game run](Midway-v07-26-returns.md). The five counterfactual variants remain pinned to #219. The [20-game recovery check](Midway-v07-26-balance.md#redirect-and-sample-verification) covers 240 restores on #220.

## Time and heap

Single run on the same Intel Core i9-13900H workstation, Windows, Node 24.24.0. Two fresh processes each warmed up with one discarded game, then used the same six inputs in table order. Each timed interval covers one engine tick. The baseline follows setup and forced collection. Samples of V8 heap usage were taken every game minute. The last column is the largest end-of-game delta after forced collection with the state and timing array still reachable.

| Engine | Median µs | p95 µs | Largest sampled heap increase, bytes | Largest retained increase, bytes |
| --- | ---: | ---: | ---: | ---: |
| Core 6/5 | 749.1 | 1,637.5 | 19,298,352 | 771,784 |
| HTML in Node VM | 960.0 | 2,191.8 | 19,316,408 | 622,856 |

Process scheduling, background work, VM boundaries and garbage collection affect these numbers. Sampling can miss peaks. This comparison excludes rendering, network and room storage. It establishes neither a performance guarantee nor a leak diagnosis.

From Core with Node 24 and PowerShell 7.4 or newer, use the matching Git checkouts above and the script from this review. Write outside the repositories.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
node "$review/Scenarios/Midway-v07-28-compare.cjs"
if ($LASTEXITCODE) { throw "Paired comparison failed" }
node scripts/midway-edition-sample.cjs candidate > "$scratch/candidate.jsonl"
if ($LASTEXITCODE) { throw "Candidate sample failed" }
Get-FileHash "$scratch/candidate.jsonl"
```

## Regression suite

Core tree `a14411927aa3fcf47b526fa6c2c1165bdaeaaa3c` passed **511/511** across all 78 top-level `tests/*.test.cjs` files, zero skips. Website passed **46/46** across seven files, zero skips. The first 37 Website checks ran on the original sources. The nine switch checks ran with the reviewed Website #46 tree `5346b47dd556cf6667b3eb20a5c42615793f2a96` and Core #222.

| Run | Passed | Inputs and observations |
| --- | ---: | --- |
| Board protocol | 4 | Fresh fixture output |
| Editor and historical controls | 58 | Library 6ab9810 including the historical air pilot |
| Revisions, validation and comparison | 38 | Library e908087, 6ab9810, db385da and the original IC 004 reader |
| Remaining 65 Core files | 411 | Library 756fb42, verified assets, the [historical archive set](https://github.com/Eskivoski/Core/blob/84e8875a1ded24751ba5c49dff84d88a707f6728/docs/midway-room-versions.md) and local payment mocks |
| Website routes, scenario browser, Midway install and family pilot | 37 | Core #220 and source Library 756fb42 |
| Website Play and My Games | 5 | Isolated 6ab9810 copy with the runtime v07 asset directory added, including the host and account switch cases |
| Website saved-room switch | 4 | Source server with runtime Library, E01 4/3, both roles on desktop and emulated mobile |

The initial broad run on #220 used one Library for 76 files. It reported 441 passes, 57 failures and eight skips. Some older assertions require M04 or the pre-chart revision. File permission checks also need real link operations, and a loopback listener failed to bind. Repeating with the documented inputs, local filesystem support and axe-core resolved the environment failures. The stale diagnostic required a separate code change.

- Core #221 checks the observed position at detection separately from the US Catalina after movement at 64.75 on seed 1642. Both maps retain the one nautical mile separation. E01 still checks the opening engagement at 44.25. The stack and identification suites passed 15/15.
- Core #222 restores the finished replay hook after the authorization and unfinished-room checks. Stacks and A10 through A10D passed 21/21 together. These focused runs overlap the table.
- All five H06 cases targeted a hidden board selector during setup. All four saved-room cases looked for the retired side label after returning. Website #46 selects the side in the lobby and checks the disabled board selector's code and displayed name on return. Chromium reported history navigation without a restored back-forward cache entry. Physical touch and actual cache restoration remain unverified.

### Repeat the tests

Use Node 24.24.0, Playwright 1.57.0, Chrome 159, axe-core 4.11.1 and OpenSSL. Set `NODE_PATH`, `CHROME_BIN` and `OPENSSL_BIN` for the local tools. Use LF source exports. Set `CORE_DIR`, `WEBSITE_DIR`, `COORDINATION_DIR`, `M07_COORDINATION_DIR` and the archive paths above, including `M07_ARCHIVES`, `M05_ORIGINAL_LIBRARY` and `MIDWAY_LEGACY_SERVER`. Use the source Library at 756fb42 as `$sourceLibrary`, a full 6ab9810 export as `$historical`, the e908087 export as `$pilot` and a private empty scratch directory. The #220 runtime digest is `b6f663c133876a665d8e27b2267a62981dd01d3a614a32d4aa704b5c9e9face6`. Point `$runtime` to that verified bundle.

```powershell
Set-Location $env:CORE_DIR
$env:LIBRARY_DIR = $sourceLibrary
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = "1"
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$scratch/models").FullName
$env:M07_BOARD_OUTPUT = "$scratch/screens"
function Invoke-MidwayTests([string[]]$paths, [int]$jobs = 1) {
  node --test --test-concurrency=$jobs @paths
  if ($LASTEXITCODE) { throw "Test batch failed" }
}
Invoke-MidwayTests tests/midway-board-protocol.test.cjs
$edit = "create-design-copy","create-scenario-draft","e12-midway-editor","e15-composition","e17-single-scenario","preview-historical-air","scenario-duration-editor","t05g-bridge","t06e-midway"
$dual = "compare-scenarios","validate-scenario","scenario-revisions"
$special = $edit + $dual + @("midway-board-protocol")
$other = Get-ChildItem tests -Name -Filter "*.test.cjs" | Where-Object { ($_ -replace "\.test\.cjs$","") -notin $special }
$env:LIBRARY_DIR = $env:M04_LIBRARY_DIR = $env:E05_LIBRARY_DIR = $env:E12_LIBRARY_DIR = $historical
Invoke-MidwayTests ($edit | ForEach-Object { "tests/$_.test.cjs" }) 2
$env:LIBRARY_DIR = $pilot
Invoke-MidwayTests ($dual | ForEach-Object { "tests/$_.test.cjs" })
$env:M04_LIBRARY_DIR = $env:E05_LIBRARY_DIR = $env:E12_LIBRARY_DIR = $null
$env:LIBRARY_DIR = $sourceLibrary
Invoke-MidwayTests ($other | ForEach-Object { "tests/$_" }) 2
```

For Website, set `MIDWAY_CORE_DIR` and `H06_CORE_DIR` to the corresponding Core path and `L02_SCRATCH` to a new scratch directory. Use Website as the working directory. Leave `MIDWAY_RUNTIME_DIR` unset for this source harness.

```powershell
Invoke-MidwayTests @("tests/scenario-routes.test.mjs","tests/scenario-browser.cjs","tests/midway-install-browser.cjs","tests/family-pilot-browser.cjs")
Copy-Item $historical "$scratch/h06" -Recurse
Copy-Item "$runtime/Library/scenarios/midway-1942/v07" "$scratch/h06/scenarios/midway-1942/" -Recurse
$env:LIBRARY_DIR = "$scratch/h06"
Invoke-MidwayTests @("tests/play-core-browser.cjs","tests/play-account-switch-browser.cjs")
$env:LIBRARY_DIR = "$runtime/Library"
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
Invoke-MidwayTests tests/saved-room-switch-browser.cjs
```
