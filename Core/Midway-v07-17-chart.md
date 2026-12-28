# M07-17 · Rebuild chart, camera and deployment controls

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #19](https://github.com/Eskivoski/Coordination/issues/19) |
| Work area | Core · D |
| Scope | Core · interface/web/interface.js, board canvas, server/map-chart.cjs boundary |
| Requires | [06](../Scenarios/Midway-v07-06-map.md) · [16](../Core/Midway-v07-16-shell.md) |
| Unlocks | [18](../Core/Midway-v07-18-cards.md) |
| Related work | [Core #148](https://github.com/Eskivoski/Core/pull/148) · [Core #150](https://github.com/Eskivoski/Core/pull/150) · [Core #156](https://github.com/Eskivoski/Core/pull/156) |

## Goal

Match v.07 map interaction and drawing independently of the scenario projection.

## Implementation

Port viewport transforms, cursor zoom, button step, centring, edge margins, pan, right-drag ruler, notes, sector drag, PBY bearing/heading and Tone deployment order. Draw the prototype scale, compass, chart frame, grid and enlarged atoll. Keep operational NM authoritative. Remove the old chart furniture, inset, contrast switch and numeric zoom strip from the new board.

## Acceptance criteria

- [x] For both sides test corner picks, reset, resize, a boundary drag and a cancelled pointer.
- [x] A ruler of known length agrees with the engine and creates no order.
- [x] Notes remain private.
- [x] Compare initial camera, focus and selection after zoom with the reference.
- [x] Verify old saves use their own extent.

## Handoff

[Core #196](https://github.com/Eskivoski/Core/pull/196) implements [Eskivoski/Coordination#19](https://github.com/Eskivoski/Coordination/issues/19). The evidence includes the status update in [#52](https://github.com/Eskivoski/Coordination/pull/52).

| Input or output | Revision |
| --- | --- |
| Core base including [#189](https://github.com/Eskivoski/Core/pull/189), [#192](https://github.com/Eskivoski/Core/pull/192) and [#193](https://github.com/Eskivoski/Core/pull/193) | `713de0f88ecb4d62453a30ad956ed1eff14d8e87` |
| [Core candidate](https://github.com/Eskivoski/Core/tree/69ae99f8b7e2390581a2c1190627b067c2dfd5d8/interface/web/v07) | `69ae99f8b7e2390581a2c1190627b067c2dfd5d8` |
| Core tree | `dd1827bc13e8fae938e4d15d49894a188420c6ed` |
| Coordination base | `c619be64748d09b4ff7d867adc5a5fb96a915eee` |
| v.07 HTML blob | `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library including [#52](https://github.com/Eskivoski/Library/pull/52) | `703a20c1b8e474d693e0a86c2919531f7015532c` |
| Website | `023d234273c25721e750d068a12b8ad660513848` |

### Integration

The isolated host may pass `{ chartPort: transport.board }` as the second argument to `createBoard`. The [M07-03](Midway-v07-03-protocol.md) port supplies room-matched patrol and search previews and submits the opening model's epoch and revision with each intent. Without the port the chart remains read-only for room actions. Only snapshots move units. Notes stay in memory and clear on epoch change or disposal. The approximate graticule has no role in picking, distance or orders.

M07-17 provides the baseline for [M07-23](Midway-v07-23-sessions.md) on `board.js`. A local three-way comparison with the in-progress M07-23 board blob `f7a813a344b1065f109781b1d77e6f95bb316b48` had no textual conflicts after normalizing line endings. The chart modules are `camera.js`, `chart.js`, `map-events.js`, `deployment.js` and `notes.js`.

### Evidence

All 58 local tests passed without skips. The count includes the chart parent and four seat cases.

| Check | Result |
| --- | --- |
| M07-03 fixtures and action inventory | 4 protocol tests, seven detached models. Two inventory tests cover 88 reference and 73 additional E01 control names. |
| M07-16 browser suite | One test with 65 geometry comparisons across 13 viewports and five languages. Header, chart, tools and chat rectangles match at rounded CSS pixels. |
| [Chart matrix](https://github.com/Eskivoski/Core/blob/69ae99f8b7e2390581a2c1190627b067c2dfd5d8/tests/midway-v07-chart.cjs) | Five tests. US at device pixel ratio 1 and Japan at 2, recovered E01 4/3 at 275 × 200 NM and offline 6/5 at 385 × 280 NM. All 52 initial frames match the reference viewport function with the seat extent. Both 6/5 seats also match the standalone after focus and button zoom. Selection survives wheel zoom. |
| Gestures | 32 exact corner picks at desktop and mobile sizes, reset, resize, pan, cursor anchoring, valid outer boundary, invalid exterior, readiness lock, pointer cancellation and lost capture. Exact boundaries use fractional pointer events with active capture. Right-drag from (60,120) to (90,160) reads 50.0 NM in agreement with the engine. Escape clears it. Notes and ruler issue no commands. |
| Deployment and privacy | Browser intents checked against isolated ship and PBY server handlers and the Tone search engine order. Patrol drag, bearing, heading, route undo, confirm, revision change and cancel covered. Private notes support placement, literal text, edit, delete, epoch reset and view disposal. No storage or network write observed. |
| Regression | 39 tests across map, reference, roster, room transport, versions, archive readers and historical air. No E02 draft imported. 5/4 remains outside live readers. |
| V05 | Seven tests including repeat exports and Library assets. Source manifest `8c3f9cd0cba42b8f5fb5fae01a49d91b12cdc5c7305e9a7abcb65dc02adf7df3` (624 files), runtime `253bab108a19d3a9374a1f0a9b2508aac3c63a4a03044cf3fed16854e6ceb9c0` (142 files). Runtime retains E01 4/3. |

### Label findings and remaining work

The preview reserves symbols and instrument bounds, measures captions, prioritizes selection and tries alternate locations. It uses compact silhouettes when preview faces would intersect. This interim treatment differs from the reference stack display. No external base caption intersected another or crossed the canvas edge in the 52 measured setups. The following counts are identical for both extents and include Midway.

| Viewport | Canvas in CSS pixels | US external captions | Japanese external captions |
| --- | --- | --- | --- |
| 1440 × 900 | 697 × 753 | 4 | 6 plus Tone inside its face |
| 1024 × 768 | 568 × 536 | 4 | 7 |
| 390 × 844 | 214 × 275 | 3 | 4 |

At 390 px the chart omits Yorktown, Akagi, Kaga and Hiryū captions when space runs out. The roster retains their names. Nearby silhouettes can still touch, especially around the atoll. [M07-18](Midway-v07-18-cards.md) owns final counters and [M07-19](Midway-v07-19-stacks.md) owns stack grouping, badges and contact picking. [M07-20](Midway-v07-20-orders.md) owns live orders and [M07-24](Midway-v07-24-persistence.md) owns persistence. The browser uses a recording port. No live multiplayer acceptance, physical mobile test, candidate room persistence, public asset clearance or deployment is claimed. Keep screenshots local.

### Reproduce

Use sibling Git checkouts at the pins above, PowerShell 7, Node 24.22.3, Playwright 1.62.1 on `NODE_PATH` and Chrome 159 on `CHROME_BIN`. Prepare [M07_ARCHIVES](https://github.com/Eskivoski/Core/blob/69ae99f8b7e2390581a2c1190627b067c2dfd5d8/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) for the historical checks. From Core run

```powershell
$env:CORE_DIR = $env:V05_CORE_GIT = $PWD.Path
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = $env:V05_WEBSITE_GIT = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = $env:M07_COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M05_ORIGINAL_LIBRARY = "$env:M07_ARCHIVES/Legacy"
$env:V05_CHECK_CANDIDATE = '1'
$lab = Join-Path ([IO.Path]::GetTempPath()) ("chart-" + [guid]::NewGuid())
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory -Path "$lab/models" -Force).FullName
$env:M07_BOARD_OUTPUT = "$lab/screens"
node --test tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw 'Fixture generation failed' }
node --test --test-concurrency=1 tests/midway-v07-board.cjs tests/midway-v07-chart.cjs
if ($LASTEXITCODE) { throw 'Browser comparison failed' }
Remove-Item Env:M07_BOARD_FIXTURES
node ../Coordination/Core/Midway-v07-03-inventory.cjs
node --test --test-concurrency=2 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/midway-room-transport.test.cjs tests/midway-v07-roster.test.cjs tests/h02-historical-air.test.cjs
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

### Central verification

[Core #196](https://github.com/Eskivoski/Core/pull/196) at [`9b0a08e0`](https://github.com/Eskivoski/Core/commit/9b0a08e0076d701af0857d202b5ff8e322f2688e) and [Coordination #55](https://github.com/Eskivoski/Coordination/pull/55) at [`5782e6e3`](https://github.com/Eskivoski/Coordination/commit/5782e6e3e644e8e9c3ffc614ca73d4272ed35395) are on main. The combined deck, search and chart tree passed 94 focused checks, 4 protocol tests, 6 browser tests and 2 inventory checks. Rebuilding the integrated revision reproduced every reviewed file hash. Source contained 627 files (SHA-256 `65ad8989cb65a9f517b5bdf970479279323566ac2b6a07a9b0cfaf2409fa8ac3`) and runtime contained 142 (SHA-256 `50f3757bd89df7c0ef74c48f9b0ba15d4c5fa54ef3a8fd81c5a56ce8c0b7f433`). E01 remains active. Narrow-screen label limits remain as documented above.
