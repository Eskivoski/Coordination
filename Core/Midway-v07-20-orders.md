# M07-20 · Reconnect deployment and ordinary orders

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #22](https://github.com/Eskivoski/Coordination/issues/22) |
| Work area | Core · E |
| Scope | Core · board actions, route editor, order transport and organization |
| Requires | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) · [19](../Core/Midway-v07-19-stacks.md) |
| Unlocks | [21](../Core/Midway-v07-21-planner.md) |
| Related work | [Core #135](https://github.com/Eskivoski/Core/pull/135) · [Core #136](https://github.com/Eskivoski/Core/pull/136) · [Core #162](https://github.com/Eskivoski/Core/pull/162) |

## Goal

Use the v.07 order panel and selection flow for server-authorized actions.

## Implementation

Map select, Shift/multi, partial acceptance, undo, confirm, routes, search, patrol, intercept, follow, shadow, level, speed, payload, attack, escort, retarget, return, transfer and cancellation. Show server-derived ETA, fuel and recovery risks. Implement compatible access to active legacy-only commands identified in task 03 using the new interaction language. Avoid reintroducing old dialogs.

## Acceptance criteria

- [x] Execute a deployment and an outbound and return mission on each side.
- [x] Compare displayed and accepted routes.
- [x] Test an expired contact, rejected order, stale selection after split, lost response and repeated submit.
- [x] Check organized and standard rooms including task forces.
- [x] No command silently changes its target or fires twice.

## Handoff

See the [integration results](#central-verification).

### Reviewed candidate

[Core PR #204](https://github.com/Eskivoski/Core/pull/204) · Eskivoski/Coordination#22 · [Order checks](https://github.com/Eskivoski/Core/blob/a2da229c297932c8cb4ccf3357130a16a14486b2/tests/midway-v07-orders.cjs) · [Action map](https://github.com/Eskivoski/Core/blob/a2da229c297932c8cb4ccf3357130a16a14486b2/docs/midway-board-actions.md)

| Input or output | Git revision |
| --- | --- |
| Starting Core after [#200](https://github.com/Eskivoski/Core/pull/200) and [#201](https://github.com/Eskivoski/Core/pull/201) | `b2e9b585d41053aceebb8d5957cbda30da6d6507` |
| Tested Core base after [#202](https://github.com/Eskivoski/Core/pull/202) and [#203](https://github.com/Eskivoski/Core/pull/203) | `10c0b1254bb325570b54e211b6d51a6a5b0cd637` |
| Implementation | `a2da229c297932c8cb4ccf3357130a16a14486b2` · tree `93b8777394635e3a0e7cd13ce54fb72844d24ed2` |
| Coordination after #64, #66 and #67 | `4bb63f44c632eb97087ce7c3ccb5ef2c8ec5f846` · v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library | `95942306e248660e406ca36d28827ab69d23c0a6` |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

The first two commits `60039bb` and `ba069ef` preserve the changes from `71bccd0` and `ece3fc4` respectively. `git range-diff` reported equal patches after rebasing onto #203. The final commit adds consent and target checks across polls and verifies visual orders.

The isolated v.07 host passes the board a filtered seat and the M07-03 command port. The new panel keeps route points in the room's NM coordinates and uses the public rules bound to that room for search tracks, per-ship courses, flight estimates, transfer options and recovery warnings. The server supplies confirmed rendezvous times, remaining wave paths, organization offers and receipts. Flights use minute budgets in E01. Missing previews do not imply a safe return.

**Interaction adjustment for online play.** Picking a target on a face, stack or roster stages its exact handle for confirmation. The standalone page can dispatch on the pick itself. The additional review here keeps selection local and makes the chosen sighting explicit. Attack approaches still start with waypoints. The editor discards stale drafts on revision or epoch changes, changed membership, loss of eligibility or a vanished target. A display stack never becomes a formation. The server-only flagship setter stays server-only. The force detail shows its representative.

### Checks and outcomes

| HTTPS exercise | Observed on both sides unless indicated |
| --- | --- |
| Deployment through recovery | The US selected Yorktown in a three-carrier stack at 390 px with zero order requests. Both seats placed and restored a ship. The US changed a Catalina heading and Japan queued and cancelled the delayed Tone search. A Wildcat and a Zero changed altitude and power, plotted and undid points, received launch priority, flew and returned to their original carriers. One sortie each. |
| Paths and forecasts | US route (200, 90) → (180, 100) and JP route (80, 90) → (90, 100) matched the submitted body, accepted order and airborne element. The editor retained confirmation in all five languages. The two-ship preview matched each accepted offset to three decimals. The first point of the two-flight route set a server appointment. The browser displayed that appointment and the service accepted the plotted withdrawal. |
| Retry and partial results | A repeated click plus a lost response **after** commitment produced two identical HTTP bodies, including UUID, epoch and revision, with one revision consumed. Mixed patrol accepted the fighter only. A route requiring an ineligible attacker returned 422 and no new fighter order. An intervening split invalidated a plotted command without another POST. |
| Organization and task forces | Tested standard rooms with organization absent and separate rooms with both options enabled. Split, move between parts, reunite and reassign used server offers and the returned child ID. Transfer and cancellation remained distinct. Tested creation, join, shared route, plotted and automatic withdrawal, both dissolution choices and independent courses. |
| Contacts and combat orders | A chart pick used the returned air handle. Escort, approach with attached fighter, retarget, recall, attacker requirement and search succeeded. Japan also selected a Kate payload and attacked the fixed island. Two equally labelled sightings had different handles. After the first expired the panel removed confirmation without submitting. A direct stale request returned 422 while the second sighting remained visible. |
| Visual and recovery controls | Both sides followed a ship with an airborne scout and dismissed an interception suggestion. Tone tracked a visual contact and stopped. A course putting a fighter out of recovery range required a second confirmation. Undoing and plotting again invalidated the previous consent. |

The tests use disposable local HTTPS services with the installed account and control path and a local identity provider. The deployment and organization cases run from ordinary starts. Contact and visual cases seed observations or short-range positions during startup in the disposable service only. The real room clock, permissions, expiry, command processing and receipt logic run normally. The stale split and expired-handle probes use authenticated requests on the same seat.

| Suite | Passed |
| --- | ---: |
| Installed order cases and session regressions | 12/12 |
| Protocol and detached seat export | 4/4 |
| Browser layout, chart, cards and stacks | 21/21 |
| Midway regression pattern | 244 passed, 4 skipped on the first run |
| Pilot and private assets with optional inputs, including the four skipped cases | 11/11 |
| Historical readers, capabilities, organization, maps, room format and action inventory | 46/46 |
| V05 export, verification and reproducible packages | 7/7 |

The suites overlap. The first Midway run lacked the optional IC 004 server and asset flags. The two affected suites passed in full against the verified package and original server, including all four previously skipped cases. Node 24.24.0, Playwright 1.62.1 and Chrome 159.0.8154.113 on Windows. The source manifest SHA-256 was `d52f6479b77c408da35537c58ec20f4d1540196cc93ed41baef26e23627f88f9` (652 files). The runtime manifest SHA-256 was `c25d0dc4a2cecb1f4a5a23f79f2ea0986a0e3f84c68a98630eb839304063ae2d` (143 files).

### Limits

The installed order cases use E01 4/3. Older save readers remain in place. The 6/5 map and rules run in isolation and the 5/4 drafts serve only as historical references. No catalog, save, session policy, simulation, v.08 palette or public asset changes. The packaged runtime remains on E01. Reference assets and screenshots stay private. Chrome emulation covers the narrow viewport. Physical devices, two human players on separate networks, the coordinated strike editor, final acceptance and deployment are outside this check.

### Reproduce

Use Node 24, PowerShell 7, Git and tar. Check out the four pins in sibling folders named Core, Coordination, Library and Website. Keep the Git objects for the historical tests. Use the [archive setup](https://github.com/Eskivoski/Core/blob/a2da229c297932c8cb4ccf3357130a16a14486b2/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) for `M07_ARCHIVES` and the [browser prerequisites](Midway-v07-09-flight.md#reproduce). Follow the [IC 004 setup](../Scenarios/Midway-v07-baseline/README.md#ic-004-recovery-and-parity) and place the extracted `Midway-1942` folder under `M07_ARCHIVES` for the final suite. Set `NODE_PATH` for Playwright, `CHROME_BIN` for Chrome and `OPENSSL_BIN` for OpenSSL. Leave `MIDWAY_RUNTIME_DIR` unset. Run from Core in a fresh shell. The installed HTTPS service needs a single-scenario copy with Git line endings.

```powershell
$env:CORE_DIR = $env:V05_CORE_GIT = $PWD.Path
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = $env:V05_WEBSITE_GIT = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = $env:M07_COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M05_ORIGINAL_LIBRARY = "$env:M07_ARCHIVES/Legacy"
$env:V05_CHECK_CANDIDATE = "1"
$lab = Join-Path ([IO.Path]::GetTempPath()) ("orders-" + [guid]::NewGuid())
$env:L02_SCRATCH = (New-Item -ItemType Directory -Force "$lab/lab").FullName
$env:M07_BASELINE_LIBRARY_DIR = (New-Item -ItemType Directory "$lab/baseline").FullName
$one = (New-Item -ItemType Directory "$lab/Library").FullName
git -C ../Library -c core.autocrlf=false archive --output="$lab/base.tar" 702993b3eedf8ecd177de1eaebfd1761b26f9143 units scenarios/midway-1942 scenarios/battle-of-britain-1940
tar -xf "$lab/base.tar" -C $env:M07_BASELINE_LIBRARY_DIR
git -C ../Library -c core.autocrlf=false archive --output="$lab/one.tar" HEAD units scenarios/midway-1942
tar -xf "$lab/one.tar" -C $one

git diff --check 10c0b125...HEAD
if ($LASTEXITCODE) { throw "Diff failure" }
$env:M07_BOARD_OUTPUT = (New-Item -ItemType Directory "$lab/screens").FullName
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/models").FullName
node --test tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw "Seat fixture failure" }
node --test --test-concurrency=1 tests/midway-v07-stacks.cjs tests/midway-v07-chart.cjs tests/midway-v07-cards.cjs tests/midway-v07-board.cjs
if ($LASTEXITCODE) { throw "Board failure" }
Remove-Item Env:M07_BOARD_FIXTURES
$env:LIBRARY_DIR = $one
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
node --test --test-concurrency=1 tests/midway-v07-orders.cjs tests/midway-v07-sessions.cjs
if ($LASTEXITCODE) { throw "HTTPS failure" }

$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
if ($LASTEXITCODE) { throw "Midway failure" }
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
if ($LASTEXITCODE) { throw "Compatibility failure" }
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
if ($LASTEXITCODE) { throw "Release failure" }

$source = "$lab/source"
$runtime = "$lab/runtime"
$result = node scripts/pilot-release.cjs export --core $env:CORE_DIR --library $env:LIBRARY_DIR --website $env:WEBSITE_DIR --core-sha (git rev-parse HEAD) --library-sha (git -C ../Library rev-parse HEAD) --website-sha (git -C ../Website rev-parse HEAD) --out $source
if ($LASTEXITCODE) { throw "Export failed" }
$release = node scripts/midway-release.cjs build --source $source --sha256 ($result | ConvertFrom-Json).manifestSha256 --out $runtime
if ($LASTEXITCODE) { throw "Build failed" }
node scripts/midway-release.cjs verify --dir $runtime --sha256 ($release | ConvertFrom-Json).manifestSha256
if ($LASTEXITCODE) { throw "Verification failed" }
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = "1"
$env:LIBRARY_DIR = Join-Path $source Library
$env:MIDWAY_LEGACY_SERVER = "$env:M07_ARCHIVES/Midway-1942/Server/server.cjs"
node --test --test-concurrency=2 tests/midway-pilot.test.cjs tests/midway-v07-assets.test.cjs
if ($LASTEXITCODE) { throw "Pilot or asset failure" }
```

### Central verification

[Core #204](https://github.com/Eskivoski/Core/pull/204) at [`0b517185`](https://github.com/Eskivoski/Core/commit/0b517185405ee28fa002d45fa8bf5836d842a20c) and [Coordination #68](https://github.com/Eskivoski/Coordination/pull/68) at [`71584832`](https://github.com/Eskivoski/Coordination/commit/715848325aae854b7701b60ca3f7ad3bbf85f614) are on main. All 12 installed HTTPS checks, 21 browser checks and seven packaging checks passed. Both seats recovered their original routes and accepted each retried intent once. The general run passed 247 of 249 checks. Two protocol checks hit exclusive writes to existing fixture files. All four protocol cases passed in a fresh run, including those two. The merged tree reproduced all 652 source files and 143 runtime files. The extra online target confirmation is deliberate. Mobile layout used emulation. No deployment or human acceptance.
