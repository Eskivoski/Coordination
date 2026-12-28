# M07-16 · Build the v.07 board from a clean entry point

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #18](https://github.com/Eskivoski/Coordination/issues/18) |
| Work area | Core · D |
| Scope | Core · interface/web/index.html, board stylesheet and startup |
| Requires | [03](../Core/Midway-v07-03-protocol.md) · [15](../Library/Midway-v07-15-assets.md) |
| Unlocks | [17](../Core/Midway-v07-17-chart.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Related work | [Core #156](https://github.com/Eskivoski/Core/pull/156) · [Core #158](https://github.com/Eskivoski/Core/pull/158) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Use the reference hierarchy, spacing and controls throughout the in-game screen.

## Implementation

Extract the final computed design from v.07 lines 8–572. Consolidate its repeated selectors. Rebuild the text toolbar and clock, report and key, central map and side tools, orders, bottom chat and right unit/contact tabs. Implement the 850 and 1120 px transitions and short-height cases. Use the actual edition name and derive speed durations from server limits.

## Acceptance criteria

- [x] Compare reference and candidate at the three measured sizes plus either side of both breakpoints.
- [x] Every control remains reachable in long languages.
- [x] No E01 compact icons, panel lighting, fixed 850 px minimum or old stylesheet is loaded.
- [x] A read-only fixture renders with no local engine running.

## Handoff

Use the M07-03 read-only fixtures and the [M07-15 local route](../Library/Midway-v07-15-assets.md#delivery-contract). Keep the candidate independent of the simulation work in M07-09.

[Core #192](https://github.com/Eskivoski/Core/pull/192) passed central review for Eskivoski/Coordination#18. Both parents and each tested tree matched [Core 72fcd92](https://github.com/Eskivoski/Core/commit/72fcd92dd87fff5293b8fae95992cd2cfcd8790b) and [Coordination #50 at 8499e3e](https://github.com/Eskivoski/Coordination/commit/8499e3eb81f81b8f3619d7cf5cf64b52e579ab42). The [candidate tree](https://github.com/Eskivoski/Core/tree/812b3d2329d8b228fc6dbc58a6a327dccea6fd21/interface/web/v07) is based on the integrated [room boundary](Midway-v07-03-protocol.md) and [reference assets](../Library/Midway-v07-15-assets.md). This record includes the In progress update in [#49](https://github.com/Eskivoski/Coordination/pull/49).

| Input | Commit |
| --- | --- |
| Core base with M07-03 and M07-15 | `b1b544b10bf88be08ff8a077128159f7b0d6fbe0` |
| Core candidate | `812b3d2329d8b228fc6dbc58a6a327dccea6fd21` |
| Coordination including #49 | `5d65dae4045bd9e4d87de430ac10e44e6c49f5c1` |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` |
| Website | `023d234273c25721e750d068a12b8ad660513848` |

Core tree `485a8d71b204959ecb9dbf2cb9709a5b76b74f78`. The [test](https://github.com/Eskivoski/Core/blob/812b3d2329d8b228fc6dbc58a6a327dccea6fd21/tests/midway-v07-board.cjs) reads the audited v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. Only the comparison page runs the standalone. No E02 draft was imported.

### Board boundary

The isolated host loads `interface/web/v07/index.html`, imports `createBoard` from its sibling `board.js` and passes the opted-in same-origin asset directory with a trailing slash. The entry stays hidden until the first model. Supply only accepted M07-03 projections to the returned view.

```js
const view = await createBoard("./midway-v07-assets/")
view.boardSnapshot(model)
// On loss of authority, dispose the document before opening another seat.
view.destroy()
```

The host owns authentication, identity validation and ordering. The view resets selection and overlays on epoch changes, clears a lost or switched seat and renders the last supplied clock. The text toolbar keeps the clock visible and exposes scrolling controls. The title now identifies Midway Dec 27 v.07. Read-only guidance replaces standalone deployment instructions. A seat with no selectable speeds shows only its current speed. The 360-minute demo at scale 3 shows 2 h at 1×. A 420-minute clock at the same scale shows 140 min. Neither activates a rule set.

### Results

Node 24.22.3, Playwright 1.62.1 and Chrome 159.0.8154.113 on Windows. All 42 tests passed without skips.

| Check | Result |
| --- | --- |
| M07-03 protocol and inventories | 4 protocol tests and 2 action inventory checks. Seven disposable projected models cover US and Japan setup, minute 46.5 and end plus US demo. The protocol writer exits before the browser comparison starts. |
| Chrome | 1 matrix test. The candidate uses only its own HTML, stylesheet, three modules, the M07-15 manifest and two flags. Draws use manifest paths and projected seat data. The test rejects unexpected requests, disables random draws, checks chat escaping, private view disposal and same-seat epoch changes. |
| Layout | 13 sizes × 5 languages. Header, canvas, lateral guide and bottom chat rectangles matched at rounded CSS pixels in all 65 cases. Report, key, orders and roster columns matched. No page overflow on the horizontal axis. |
| Reachability | Visible controls received focus inside their scrollports. Tab reached Load game from Pause. Arrows, dialogs, filters, guide, notes, selection, zoom, chat and tabs were exercised in German, Brazilian Portuguese and Spanish at 320 × 568, 850 × 420 and 1120 × 510. Room actions remain unavailable. |
| Regression | 28 tests for room versions, archived readers, transport, roster and historical air. No simulation edits or shared files with the observed M07-09 changes. The [combined flight review](Midway-v07-09-flight.md#central-verification) repeated the 65 layout comparisons, four protocol checks and two inventory checks successfully. |
| V05 | 7 tests, including two matching exports and all 107 inventory entries. Source manifest `c2e202a3e9b9170ad21fb86bfbbcacdc65d55255ae8580a6f3a63839afba69e0` (615 files), runtime `a1df1b1d2668add4761f6a55e416b05557a920294c2c5d36ef1a284b7568ed13` (142 files). Runtime keeps E01 4/3 and definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. |

Spanish US setup, in CSS pixels. The two columns of pages show the document extent. The canvas size is common to both.

| Viewport | Reference page | Candidate page | Canvas |
| --- | --- | --- | --- |
| 1440 × 900 | 1440 × 900 | 1440 × 900 | 697 × 753 |
| 1024 × 768 | 1024 × 928 | 1024 × 928 | 568 × 536 |
| 390 × 844 | 390 × 1171 | 390 × 1172 | 214 × 275 |
| 849 / 850 / 851 × 768 | heights 1426 / 801 / 801 | heights 1427 / 801 / 801 | 673 × 612 / 394 × 408 / 395 × 408 |
| 1119 / 1120 / 1121 × 768 | heights 979 / 768 / 768 | heights 979 / 768 / 768 | 656 × 605 / 473 × 621 / 474 × 621 |
| 1440 × 509 / 510 | heights 813 / 510 | heights 813 / 510 | 697 × 666 / 697 × 363 |
| 1024 × 420 | 1024 × 928 | 1024 × 928 | 568 × 536 |
| 320 × 568 | 320 × 1083 | 320 × 1084 | 170 × 223 |

The test writes `bounds.json` and 39 pairs of full-page screenshots (es, de, pt-BR) to the local output directory. Keep images private pending reuse clearance. Read-only copy and line wrapping change vertical panel positions, especially in Chinese. The largest document height difference is 47 px. This is a geometry and interaction comparison. The preview uses actual 4/3 seat extents. Standalone positions and aircraft are not a visual oracle for these rooms.

### Reproduce

Use sibling Core, Coordination, Library and Website Git worktrees at the revisions below. Run in PowerShell 7 from Core, with Node 24, Playwright on `NODE_PATH` and Chrome on `CHROME_BIN`. Keep the pinned Git objects available. The comparison reads asset blobs from Library HEAD to avoid Windows checkout conversion of the two SVGs. No service credentials or public route are required.

```powershell
$env:CORE_DIR = $PWD.Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$lab16 = Join-Path ([IO.Path]::GetTempPath()) ("board-" + [guid]::NewGuid())
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory -Path "$lab16/models" -Force).FullName
$env:M07_BOARD_OUTPUT = "$lab16/screens"
node --test tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw 'Fixture generation failed' }
node --test tests/midway-v07-board.cjs
if ($LASTEXITCODE) { throw 'Board comparison failed' }
Remove-Item Env:M07_BOARD_FIXTURES
node ../Coordination/Core/Midway-v07-03-inventory.cjs
$env:V05_CORE_GIT = $env:CORE_DIR
$env:V05_WEBSITE_GIT = $env:WEBSITE_DIR
$env:V05_LIBRARY_GIT = $env:LIBRARY_DIR
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

Prepare the pinned [archive roots](https://github.com/Eskivoski/Core/blob/812b3d2329d8b228fc6dbc58a6a327dccea6fd21/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) under `M07_ARCHIVES`. Set `M05_ORIGINAL_LIBRARY` to its Legacy directory. Restore `LIBRARY_DIR` to the integrated Library checkout before the regression run.

```powershell
node --test --test-concurrency=2 tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/h02-historical-air.test.cjs tests/midway-room-transport.test.cjs tests/midway-v07-roster.test.cjs
```

### Remaining work

Central review confirmed overlapping carrier labels and counters on the preview chart at 390 × 844 and 1440 × 900. M07-17 through M07-19 own camera, deployment, full chart detail, counters and stacks. M07-20 through M07-24 own orders, live reports and alarm, chat delivery, sessions, saves and replay. The report vocabulary here covers the fixtures. M07-25 and M07-28 retain device and live acceptance. Keep the existing renderer until M07-27. The candidate has no public route, production activation or default asset enablement. Public media rights remain pending.
