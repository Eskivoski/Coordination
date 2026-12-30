# M07-29 · Reproduce the private release rehearsal

[Decision, version matrix and abort procedure](Midway-v07-29-release.md) · [Issue #31](https://github.com/Eskivoski/Coordination/issues/31) · [Core #224](https://github.com/Eskivoski/Core/pull/224)

Use only local loopback services and disposable identities. Keep all generated packages, fixtures, logs and stores outside web roots and Git. No service credentials, existing games, public route or human actions are needed. Do not copy the packaged reference assets to a distribution channel.

## Results by command

The Windows run used PowerShell 7.7.0, Git 2.55.0, Node 24.24.0, OpenSSL 3.5.7, Playwright 1.57.0 and Chrome 159.0.8154.113. Counts are individual Node test results. The four HTTP and browser persistence checks ran again with the modified fixture. The two L05 rows use different organization policies.

| Batch | Passed | Failed | Skipped | Observation |
| --- | ---: | ---: | ---: | --- |
| V05 source and Library policy | 7 | 0 | 0 | Pinned Git blobs, near misses, opaque archives, duplicate builds and source-only exclusions |
| L01, L03, L06 | 25 | 0 | 0 | Two installed service checks, ten runtime tests and thirteen installer checks |
| Room versions and archived writers | 8 | 0 | 0 | Both catalog orders, 80 continuation ticks, final results and replay, ten rejected draft checkpoints |
| Installed assets, retirement and L05, both flags off | 6 | 0 | 0 | 25 module and style requests per page, nine single handlers, zero obsolete or foreign requests, 421 replay frames |
| Installed L05, both flags on | 1 | 0 | 0 | Reauthenticated host and guest, 422 matching frames including organized deployment |
| Persistence on the original test fixture | 19 | 0 | 0 | Binary and browser recovery, final and detached replay, delayed decisions, invalid saves and private charts |
| Coordination, planner and persistence on the extended fixture | 21 | 0 | 0 | Ordinary 6/5 behavior still passes with the additional isolated 2/2 header path |
| M07-29 package and rollback suite | 6 | 0 | 0 | Crossed packages, installed responses, two E01 paths and two 6/5 rejection and recovery paths |

The [package checks](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/tests/fixtures/m07-29-packages.cjs) compare full source, runtime and installed inventories. The source manifest SHA-256 binds the input commits, trees and path digests. The runtime manifest binds that source digest and the selected files. The [six checks](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/tests/midway-v07-release.cjs) verify all copies before and after the tests. The original run used the #220 tools in the task worktree. After isolating those same tools in a clean #220 worktree, the crossing check and both verification hooks passed again (1/1). These results cover the pinned input set, independently of later export policy changes.

- **Failure cases.** A and Prior rejected each other's source digest, runtime digest and runtime inventory in both directions. Crossed builds and installs left no new destination. A Prior server file in a copy of A failed verification. The installer rejected an occupied B. L03 rejected a re-pinned balance change. L06 injected write, replacement, staging, missing-file and late verification failures with a verifier double. Its cleanup preserved foreign occupants. Actual installation used the real verifier.
- **Served bytes.** The installed application returned the 31 static web files, the flight module, the projected engine without server simulation, the E01 configuration and approved palette. The private media manifest and its 17 files matched the package. Without the private loopback opt-in, the manifest and detached review route returned 404. Retired scripts, the raw board template, scenario preview, package manifest and server source returned 404. Chrome decoded the images and sound in the separate route test.
- **Stopped data.** The initial rollback probe expected the old package to expose the chart and failed for both formats. The final test proves the limitation, checks the bytes after an actual write and requires the owner to see the chart again on A. It also forces a checkpoint write failure (503), retries successfully and rejects a stale retry (409). A cold copy with organization disabled could not open the 2/2 room. The frozen originals remained unchanged. No real backup or cross-network recovery was tested.
- **Replay.** In each E01 format, the room times in order of creation were 0.25/0.25 on Historical, 0.5/0.5/0.25/0.25 on A, 0.75/0.75/0.5/0.5 on B, 1/1/0.75/0.75 on Prior and 1.25/1.25/1/1 on A. These are observed minutes with the real timer. The terminal comparison used the L05 assisted interval only on a separate copy. Both clients read the same replay through minute 420 on B, Prior and A. In the independent 6/5 seed 1642 solo persistence case, JP 33 / US 20 and 421 frames matched the uninterrupted control. Its replay SHA-256 was `12afa446ad5337bcef50c034684af06d519800a8632477400802fb8359ff3366`.

## Repeat in a new laboratory

Use trusted sibling Git worktrees. Start in Core at `00558161f94341963d4bec385fdd1d11e8caa869`. Use the exact [input table](Midway-v07-29-release.md#verified-inputs-and-artifacts) for Library and Website at A, Coordination at `c8ff8ab72828bc40eb901527640adaa02eba1525`, and clean Core tool worktrees named `Release220` (A), `Prior` and `E01` (Historical). All referenced Git objects must be available locally. The builder checks tool commits and cleanliness. It creates four independent directories and stops on a digest mismatch. Keep the approved digests outside the output tree.

Set `$scratch` to an existing empty private folder supporting hard links and junctions. Set `$chrome`, `$openssl` and `$modules` to the browser, OpenSSL executable and Playwright module directory. Leave `M04_LIBRARY_DIR` unset. Set `$archives` to the synthetic roots prepared by the [archive recipe](https://github.com/Eskivoski/Core/blob/04a118cbdca6793ae6da2f886d401df335c7565d/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24). The optional original wave fixtures are unnecessary. Set `$wave13` to the [audited V05 export](https://github.com/Eskivoski/Core/blob/04a118cbdca6793ae6da2f886d401df335c7565d/docs/l03-midway-release.md#isolated-regression), manifest `cd1b81a16393e604f0dad7e36dbfeccf36c34881f377c7401de5b17aafcc62b7`. Its Git pins are Core `65b7b15990d89d6e95f48d361847159f86151062`, Library `00ed36102d7815570edfbf25724b50d47bd74ef4` and Website `13f1ee9958a258fe7ff40489847effd6a082f21e`.

```powershell
$ErrorActionPreference = 'Stop'
$env:TEMP = $env:TMP = $env:TMPDIR = (Resolve-Path $scratch).Path
$env:CHROME_BIN = (Resolve-Path $chrome).Path
$env:OPENSSL_BIN = (Resolve-Path $openssl).Path
$env:NODE_PATH = (Resolve-Path $modules).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_RELEASE_LAB = Join-Path $env:TEMP 'packages'
$env:M07_ARCHIVES = (Resolve-Path $archives).Path
$env:M05_ORIGINAL_LIBRARY = Join-Path $env:M07_ARCHIVES 'Legacy'
$env:V05_CORE_GIT = (Resolve-Path ../Release220).Path
$env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:V05_WEBSITE_GIT = $env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$env:V05_CHECK_CANDIDATE = '1'
function Test-MidwayBatch([string[]]$Paths) {
    node --test --test-concurrency=1 @Paths
    if ($LASTEXITCODE) { throw "Failed $Paths" }
}
node tests/fixtures/m07-29-packages.cjs
if ($LASTEXITCODE) { throw 'Stop before boot' }
Test-MidwayBatch @('tests/midway-v07-release.cjs')
$env:L03_SOURCE = (Resolve-Path $wave13).Path
$env:L03_V17_SOURCE = Join-Path $env:M07_RELEASE_LAB 'A/source'
$env:LIBRARY_DIR = Join-Path $env:L03_V17_SOURCE 'Library'
$env:L03_V17_SHA256 = 'ea536a2bed693e9471d180fa8d6f09c91c14d59a7e6d2d5765f03467384da249'
$env:MIDWAY_RUNTIME_DIR = $env:M07_ASSET_RUNTIME = Join-Path $env:M07_RELEASE_LAB 'A/installed'
$env:MIDWAY_RUNTIME_SHA256 = 'b6f663c133876a665d8e27b2267a62981dd01d3a614a32d4aa704b5c9e9face6'
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
$env:M07_CHECK_ASSETS = $env:L05_FAST = $env:L05_V17 = '1'
Push-Location $env:V05_CORE_GIT
try {
    Test-MidwayBatch @('tests/v05-library-assets.cjs','tests/v05-pilot-release.cjs')
    Test-MidwayBatch @('tests/l03-midway-release.cjs','tests/l06-midway-install.cjs','tests/l01-midway-service.test.cjs')
    Test-MidwayBatch @('tests/midway-versions.test.cjs','tests/midway-archive-readers.cjs')
    Test-MidwayBatch @('tests/midway-v07-persistence.test.cjs','tests/midway-v07-persistence.cjs')
    $env:MIDWAY_REMOTE_ORGANIZATION = $env:MIDWAY_REMOTE_GROUPING = '0'
    Test-MidwayBatch @('tests/midway-v07-retirement.cjs','tests/midway-v07-assets.test.cjs','tests/l05-web-pvp.cjs')
    $env:MIDWAY_REMOTE_ORGANIZATION = $env:MIDWAY_REMOTE_GROUPING = '1'
    Test-MidwayBatch @('tests/l05-web-pvp.cjs')
} finally {
    Pop-Location
    $env:MIDWAY_REMOTE_ORGANIZATION = $env:MIDWAY_REMOTE_GROUPING = '0'
}
Test-MidwayBatch @('tests/midway-v07-coordination.cjs','tests/midway-v07-planner.cjs','tests/midway-v07-persistence.cjs')
```

The service tests supply their own loopback identity stub. L05 uses temporary TLS and two automated sessions. Rebuild and recheck the complete combination after any change to an application input. Preserve the earlier recovery pins.
