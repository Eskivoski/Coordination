# M07-23 · Integrate the lobby, room controls and Website

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #25](https://github.com/Eskivoski/Coordination/issues/25) |
| Work area | Core · E |
| Scope | Core · server/server.cjs and session client, Website · pilot-access.js and tests/scenario-routes.test.mjs |
| Requires | [04](../Core/Midway-v07-04-versions.md) · [16](../Core/Midway-v07-16-shell.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Website #42](https://github.com/Eskivoski/Website/pull/42) · [Website #43](https://github.com/Eskivoski/Website/pull/43) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Keep real online sessions functional through the v.07 toolbar and setup.

## Implementation

Bind start to server readiness, side to the assigned seat, clock and speeds to authorized mode, and reset to a safe new-game path. Adapt invitations, resume, My Games, switching, session warning, control transfer and pause consent. Show the authoritative edition in Website and Core. Keep account and billing flows outside the board.

## Acceptance criteria

- [x] Use two isolated accounts to create, join, decline a pause, accept a pause, reconnect and transfer control.
- [x] Confirm an expired seat cannot issue an order.
- [x] Switch between old and new saves and verify edition labels, host side and access rights.
- [x] Test demo and AI without simulated chat or a second local clock.

## Handoff

Central review used isolated accounts after the M07-17 board and M07-10 server changes landed. The active E01 service and M07-04 reader boundary remain unchanged.

[Core #197](https://github.com/Eskivoski/Core/pull/197) and [Website #45](https://github.com/Eskivoski/Website/pull/45) implement Eskivoski/Coordination#25. The original evidence includes [#52](https://github.com/Eskivoski/Coordination/pull/52). Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).

| Component | Input | Output for review |
| --- | --- | --- |
| Core | `713de0f88ecb4d62453a30ad956ed1eff14d8e87` | [`996d83f740a1f31c63dca9b97527d6e3b651c804`](https://github.com/Eskivoski/Core/commit/996d83f740a1f31c63dca9b97527d6e3b651c804) |
| Website | `023d234273c25721e750d068a12b8ad660513848` | [`e52006a585809d8d03c63d4bb339a868caf55440`](https://github.com/Eskivoski/Website/commit/e52006a585809d8d03c63d4bb339a868caf55440) |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` | Unchanged |
| Coordination | `c619be64748d09b4ff7d867adc5a5fb96a915eee` with the activation | Evidence based on `5782e6e3e644e8e9c3ffc614ca73d4272ed35395` |

### What changed

The [local entry](https://github.com/Eskivoski/Core/blob/996d83f740a1f31c63dca9b97527d6e3b651c804/interface/web/v07/session.js) shares M07-03's extracted transport with E01. Only authenticated projections and the board port enter the presentation. The shell handles admission, links, My Games, the control challenge, session warnings, renewal and confirmed exit. The room fixes the side, speed choices, clock and start conditions. A new game requires confirmation and leaves the old save available. PvP sends the observed vote along with the pause state. A stale proposal is rejected. Declining clears only the opponent's pending request. Existing clients can still send the original pause command.

Website uses the authorized row and Core now supplies the source scenario in switch previews. Both show Edition 1 for Midway 4/3 and numeric version pairs for older rooms. The Website change at `5241a84bb5310c5b091a78d667b43df60766736c` keeps the existing accessible description before the edition. The final Website commit updates the v1/1 fixture assertion. Reviewed Website drafts #42 and #43 and Core #172 as references. No new public edition or reader was assigned.

### Evidence

The [HTTPS browser suite](https://github.com/Eskivoski/Core/blob/996d83f740a1f31c63dca9b97527d6e3b651c804/tests/midway-v07-sessions.cjs) passed 4/4 on Core `62136358e2ea73c7f3a3f3285a0fca512fed18f7` and the listed Website and Library revisions. Node 24.22.3, Playwright 1.62.1 and Chrome 159.0.8154.113 ran locally on Windows. The disposable service used a loopback proxy, local email provider, synthetic identities and no merchants. No external invitations were sent.

1. Japan hosted and the US joined by invitation in a second browser context. The first ready click stayed in setup, withdrawal worked and both ready seats started play. A stale concurrent proposal returned 422. Decline preserved play. Both agreed to pause and resume. Aborted polls disabled controls. A second document took control and the original lost its chart. After a disconnect beyond the grace period the guest returned by link and both approved resumption.
2. A new account session did not revive an expired play lease. A speed order returned 422 without a revision or speed change. Renewal changed the epoch, the prior epoch returned 409 and a closed lease returned 410.
3. An isolated catalog fixture used the existing M07-04 reader to reopen a 3/2 Japanese AI save beside a new 4/3 US save. Core cancelled a switch, then switched to Japan. Website switched back to the US. Both saved definitions, sides and edition labels matched. An unrelated account saw no games and both state reads returned 401. Only the test process injected the extra catalog root. The installed service retains its single-root validation.
4. AI and demo honored server speeds, showed 140 min and 2 h respectively at 1×, and retained a fixed clock during failed polls. Neither displayed simulated chat. New-game cancellation preserved the board and confirmed exit retained each prior save in the lobby.

| Other checks across the task | Outcome on the same implementation before the clock correction |
| --- | --- |
| Transport, protocol, leases, versions and archive readers | 51 passed, including original 4/3 continuations and refusal of 5/4 on the current reader. |
| M07-16 read-only comparison and M07-03 inventory | 65 size/language comparisons passed. Both inventory checks passed with 88 reference and 73 additional E01 controls. |
| Website | 10 route tests, 3 installed Website checks including desktop and touch emulation and 12 family browser tests passed. |
| Core service and other scenarios | 2 L01 service checks, 5 scenario room checks including IC 004, 11 historical air and 7 circuit pilot checks passed. L01 checks the exact default assets, including both favicon uses, and rejects the candidate entry and media by default. |
| Initial V05 | 7 passed. Two source exports and two runtime builds matched. All 107 inventory entries were checked. Source manifest `d035bdc3df1b2465234802bc1692ab6aae83a7c6fd7261e779cd0ad677accd85` (627 files). Runtime `55f0ac15a644651e8fec84672c26fbb28488dd05c098bf0b027f5d081fca003f` (143 files). The shared transport is included and the candidate host is excluded. |

### Combined check

Applied [#195](https://github.com/Eskivoski/Core/pull/195) `9a2487c775dd09a8f2897563d726867b5ce36406`, [#194](https://github.com/Eskivoski/Core/pull/194) `23b8eb0c9cc715682d10af218dd44ba6a26cc25c`, [#196](https://github.com/Eskivoski/Core/pull/196) `69ae99f8b7e2390581a2c1190627b067c2dfd5d8`, then #197 in a scratch directory. The #194 patch needed the deck forecast line as context after #195. No change to either implementation. #197 applied cleanly in both shared files. Rechecking the initial #197 head `62136358` directly on integrated Core `9b0a08e0076d701af0857d202b5ff8e322f2688e` produced tree `70528818480d38b167182626b11e46a2df23043e`. All 457 files matched the scratch copy after Windows newline normalization. The combined run passed 33 protocol, deck, search and session checks plus 5 chart checks for both seats and both geometries.

### Windows renewal clock

Two central Midway runs on `70528818` hit `EPERM` while replacing the clock file during the embedded HTTPS timeout. The second run passed 202/203 with no skips. One of three isolated runs on `62136358` also failed at that rename. The process holding the file was not identified.

[The correction](https://github.com/Eskivoski/Core/commit/996d83f740a1f31c63dca9b97527d6e3b651c804) changes only the clock in `tests/midway-session-renewal.test.cjs`. The fixture sets one file's modification time with `utimesSync`. Each service read takes one `statSync` snapshot, rounded to the nearest millisecond. Every advance now asserts that the observed timestamp exactly equals the requested millisecond, including fractional seconds. All existing assertions, real timers and service code are unchanged.

- All five isolated HTTPS runs passed. The first file run passed 34/35, including the clock case. A separate `EPERM` affected the revocation test when `tests/scenario-fixture.cjs` replaced `access.json`. That shared helper is unchanged. The full rerun passed 35/35 without skips.
- Applying the updated #197 to `9b0a08e0076d701af0857d202b5ff8e322f2688e` produced `70f1599042acdd3c800126c1364038062a77ec3a`. Only the renewal test differs from `70528818`.
- The combined Midway run passed 201 tests, including the HTTPS expiry and revocation cases, with zero failures. Two IC 004 checks were skipped because `MIDWAY_LEGACY_SERVER` was unset. Both passed separately on the same tree with the historical server configured.
- V05 passed 7/7 on `996d83f7` with the listed Website and Library revisions. The reproducible source manifest is `b99f010c48e0d54b4c108b9cb5123ea19e2170c0142ce4310e71162c7a887478` (627 files) and the runtime manifest is `0363ac76d363ca1e328b5a2aa9ae1ffe19fa7d8942f4d031b57045e122d4e882` (143 files). Both action inventory checks passed.

### Reproduce

Use the implementation heads above in sibling worktrees. Follow [M07-04](Midway-v07-04-versions.md#handoff) for the pinned archives, IC 004 server and browser environment. Use PowerShell 7 from Core, with Git, tar, Chrome, Playwright on `NODE_PATH` and OpenSSL on `OPENSSL_BIN`. Keep `MIDWAY_RUNTIME_DIR` unset. L05 requires a single-scenario copy and the media manifest requires original Git bytes.

```powershell
$env:CORE_DIR = $PWD.Path
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:M05_ORIGINAL_LIBRARY = Join-Path $env:M07_ARCHIVES Legacy
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
$lab23 = Join-Path ([IO.Path]::GetTempPath()) ("sessions-" + [guid]::NewGuid())
$env:L02_SCRATCH = (New-Item -ItemType Directory -Path $lab23).FullName
$one = (New-Item -ItemType Directory -Path "$lab23/Library").FullName
git -C ../Library -c core.autocrlf=false archive --format=tar --output="$lab23/library.tar" HEAD units scenarios/midway-1942
tar -xf "$lab23/library.tar" -C $one
$env:LIBRARY_DIR = $one
node --test tests/midway-v07-sessions.cjs
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$case = 'The play warning handles embedded play, renewal retries and timeout over HTTPS'
foreach ($attempt in 1..5) {
    node --test --test-name-pattern="$case" tests/midway-session-renewal.test.cjs
    if ($LASTEXITCODE) { throw "HTTPS run $attempt failed" }
}
node --test tests/midway-session-renewal.test.cjs
node --test --test-concurrency=2 tests/midway-room-transport.test.cjs tests/midway-session-renewal.test.cjs tests/midway-board-protocol.test.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs
node --test --test-concurrency=2 tests/l01-midway-service.test.cjs tests/scenario-rooms.test.cjs tests/h02-historical-air.test.cjs tests/t05h-circuit-pilot.test.cjs
node --test ../Website/tests/scenario-routes.test.mjs ../Website/tests/midway-install-browser.cjs ../Website/tests/family-pilot-browser.cjs
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory -Path "$lab23/models").FullName
$env:M07_BOARD_OUTPUT = "$lab23/screens"
node --test tests/midway-board-protocol.test.cjs
node --test tests/midway-v07-board.cjs
Remove-Item Env:M07_BOARD_FIXTURES
node ../Coordination/Core/Midway-v07-03-inventory.cjs
$env:V05_CORE_GIT = $env:CORE_DIR
$env:V05_WEBSITE_GIT = $env:WEBSITE_DIR
$env:V05_LIBRARY_GIT = $env:LIBRARY_DIR
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

For the combined check, keep the same environment and run the following from the Core implementation head with the integrated base object available. Use a fresh local package for the two opt-in media checks as in [M07-15](../Library/Midway-v07-15-assets.md#reproduce). Set `MIDWAY_LEGACY_SERVER` before the full run to include both IC 004 checks. The focused command used to verify them separately was `node --test --test-name-pattern="IC 004" tests/midway-pilot.test.cjs` from the combined Core directory.

```powershell
$source = "$lab23/source"
$runtime = "$lab23/runtime"
$export = node scripts/pilot-release.cjs export --core $env:CORE_DIR --library $env:LIBRARY_DIR --website $env:WEBSITE_DIR --core-sha (git rev-parse HEAD) --library-sha (git -C $env:LIBRARY_DIR rev-parse HEAD) --website-sha (git -C $env:WEBSITE_DIR rev-parse HEAD) --out $source
$release = node scripts/midway-release.cjs build --source $source --sha256 ($export | ConvertFrom-Json).manifestSha256 --out $runtime
node scripts/midway-release.cjs verify --dir $runtime --sha256 ($release | ConvertFrom-Json).manifestSha256
$combined = (New-Item -ItemType Directory -Path "$lab23/combined/Core" -Force).FullName
git diff --binary --output="$lab23/session.patch" 713de0f88ecb4d62453a30ad956ed1eff14d8e87 996d83f740a1f31c63dca9b97527d6e3b651c804
$oldIndex = $env:GIT_INDEX_FILE
try {
    $env:GIT_INDEX_FILE = "$lab23/combined-index"
    git -c core.autocrlf=false read-tree 9b0a08e0076d701af0857d202b5ff8e322f2688e
    if ($LASTEXITCODE) { throw 'Base tree unavailable' }
    git -c core.autocrlf=false apply --cached "$lab23/session.patch"
    if ($LASTEXITCODE) { throw 'Combined patch failed' }
    $tree = git write-tree
    if ($tree -ne '70f1599042acdd3c800126c1364038062a77ec3a') { throw 'Unexpected combined tree' }
} finally {
    $env:GIT_INDEX_FILE = $oldIndex
}
git -c core.autocrlf=false archive --format=tar --output="$lab23/combined.tar" $tree
tar -xf "$lab23/combined.tar" -C $combined
Push-Location $combined
$env:CORE_DIR = $env:MIDWAY_CORE_DIR = $combined
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = '1'
$env:LIBRARY_DIR = Join-Path $source Library
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
$env:LIBRARY_DIR = $one
node --test --test-concurrency=2 tests/midway-v07-decks.test.cjs tests/midway-v07-search.test.cjs tests/midway-v07-sessions.cjs tests/midway-board-protocol.test.cjs
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
$env:M07_BOARD_FIXTURES = "$lab23/models"
$env:M07_BOARD_OUTPUT = "$lab23/combined-screens"
node --test tests/midway-v07-chart.cjs
Pop-Location
$env:CORE_DIR = $env:MIDWAY_CORE_DIR = $env:V05_CORE_GIT
```

### Limits

The test host requires both `MIDWAY_V07_LOCAL_BOARD=1` and `MIDWAY_V07_REFERENCE_ASSETS=1` with a loopback listener and loopback origin. Keep media and screenshots local pending rights clearance. E01 4/3 stays active. No 5/4 activation, 6/5 reader, production data, provider traffic, deployment or physical-device acceptance. Mission editors, chat delivery and persistence/replay UI remain with M07-20 through M07-24 as assigned.

### Central verification

[Core #197](https://github.com/Eskivoski/Core/pull/197) at [`c4fb25f0`](https://github.com/Eskivoski/Core/commit/c4fb25f046c36b2d070c0e3fb3fee90f572e3618) and [Coordination #56](https://github.com/Eskivoski/Coordination/pull/56) at [`1fca3726`](https://github.com/Eskivoski/Coordination/commit/1fca3726f2e62aeb0611b267774afae16bc456ec) are on main. [Website #45](https://github.com/Eskivoski/Website/pull/45) at [`cdb67e4d`](https://github.com/Eskivoski/Website/commit/cdb67e4d90c20491d0d97bba1c306a83522e0d06) supplies the saved edition labels. All 25 Website checks passed against the preceding Core baseline. The isolated Core head passed 4 session cases and 43 transport, protocol and renewal checks. The latter suite needed one rerun after the separate Windows access.json replacement error described above.

The combined tree passed all 203 Midway tests with the original IC 004 service and packaged media checks enabled, 7 packaging tests and 5 local HTTPS cases. The additional browser case dragged Akagi to (40,116) before readiness, then verified that dragging after readiness sent no order. The clock correction changed one test file and no runtime file. Rebuilding the merged revisions reproduced all 636 source files (manifest SHA-256 `ab3ba26921fdffabfca26e736ce533003fa7fbf861dac9c699a234b274157ff1`) and 143 runtime files (manifest SHA-256 `45c82217c6213d781adb6448c20f7783465f5cea01993b2cea8781d6d740dda5`). [Persistence](Midway-v07-24-persistence.md) still requires tasks 13, 21 and 22.

### My Games follow-up

The combined run of [Core #204](https://github.com/Eskivoski/Core/pull/204) and [Core #205](https://github.com/Eskivoski/Core/pull/205) passed 11 of 12 installed checks on the first attempt. The AI and demo case counted the previous room link immediately after the new-room form appeared. The lobby renders the form before the asynchronous list returns. All four session checks passed on rerun and the isolated case passed again. The delayed response probe confirmed that the server still held the room before the link appeared.

[Core #207](https://github.com/Eskivoski/Core/pull/207) at [`286372f3`](https://github.com/Eskivoski/Core/commit/286372f3ec148c424b1aa04422b2dfc94557da02) now waits for one visible link per exact room path, including the scenario query. The four isolated HTTPS session checks passed. The [combined run](Midway-v07-22-reports.md#central-verification) with Core #206 also passed. Holding the list response showed zero links at the first check, then one after AI and two after demo. Separate negative controls rejected a duplicated AI link and a missing AI link on return from demo. Only the test changed.
