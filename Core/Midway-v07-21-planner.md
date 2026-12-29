# M07-21 · Rebuild the v.07 coordinated strike editor

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #23](https://github.com/Eskivoski/Coordination/issues/23) |
| Work area | Core · E |
| Scope | Core · board planning, status and urgent decisions |
| Requires | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #165](https://github.com/Eskivoski/Core/pull/165) · [Core #171](https://github.com/Eskivoski/Core/pull/171) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Expose the new rule through the reference interaction from multi-selection to resolution.

## Implementation

Implement coordPoint, coordTarget and coordPlan, route editing, individual time inputs in 15-second steps, common meeting, deadline, margin, per-row reasons, confirmation and location. Render the private status and proceed, wait and cancel decisions. Provide the PvP fallback through this flow. Discard the draft E02 planner markup.

Use the [integrated order panel](Midway-v07-20-orders.md#central-verification) and keep the exact contact and revision through confirmation. Share the selection and room port with ordinary orders. Coordinate common board entry points with [M07-22](Midway-v07-22-reports.md).

## Acceptance criteria

- [x] Walk through two bases with a fighter and strike groups in either selection order.
- [x] A runway delay and invalid launch block confirmation with the right reason.
- [x] Time advances during drafting.
- [x] An incomplete solo wave can be decided and resumed.
- [x] A disconnected PvP player cannot stall the opponent through an unanswered planner decision. See the [disconnection boundary](#observed-behavior) for the separate room-wide pause.
- [x] Rejoin restores committed status exactly once.

## Handoff

[Core #208](https://github.com/Eskivoski/Core/pull/208) passed [central review](../Scenarios/Midway-v07.md#review-and-handoff) for Eskivoski/Coordination#23 and merged at [`69699799`](https://github.com/Eskivoski/Core/commit/69699799d0ae2a6329bede1a7122bb28e39ed95f). The merge tree matches the tested head. [Board actions](https://github.com/Eskivoski/Core/blob/b9317455543c9420ec88bf227b1b28cf8f70e8fd/docs/midway-board-actions.md#v07-orders) · [Browser cases](https://github.com/Eskivoski/Core/blob/b9317455543c9420ec88bf227b1b28cf8f70e8fd/tests/midway-v07-planner.cjs) · [Forecast checks](https://github.com/Eskivoski/Core/blob/b9317455543c9420ec88bf227b1b28cf8f70e8fd/tests/midway-v07-planner.test.cjs)

### Revisions

| Input or output | Git revision |
| --- | --- |
| Starting Core after [#204](https://github.com/Eskivoski/Core/pull/204) | `0b517185405ee28fa002d45fa8bf5836d842a20c` including [#199](https://github.com/Eskivoski/Core/pull/199) at `04c3ab490277c0a0deb52b7248f0d17f62069768` |
| Integrated Core inputs | [#205](https://github.com/Eskivoski/Core/pull/205) `a81d0f752616a47d1928687d69866db0e2fd13d6`, [#207](https://github.com/Eskivoski/Core/pull/207) `286372f3ec148c424b1aa04422b2dfc94557da02`, then [#206](https://github.com/Eskivoski/Core/pull/206) `277599b1e725918a07a13b44e35d706c5a5a238d` |
| Core output | `b9317455543c9420ec88bf227b1b28cf8f70e8fd` · tree `94f182a081571617580f539ed3891515523db17c` |
| Coordination | Started at `715848325aae854b7701b60ca3f7ad3bbf85f614`. Synchronized [#69](https://github.com/Eskivoski/Coordination/pull/69) and the central review through `851730146c8295126721ed033dd7333e06648047`. Reference HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |
| Library and Website, unchanged | `95942306e248660e406ca36d28827ab69d23c0a6` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

Reviewed the planner and status paths at the [audited draft heads](../Scenarios/Midway-v07-audit.md#draft-integration-inventory) of Core #165, #171 and #172. The replacement uses the v.07 inline interaction, the existing order port and the room-bound rules. No draft dialog or local simulation. The v.08 palette and private asset boundaries remain in place.

### Observed behavior

- **Timing and recovery.** With seed 1642, select `akagi-val-1` and `kaga-val-1`, set the meeting 12 NM east of Akagi and target Midway. The first meeting, default meeting and deadline are 22, 22 and 27 game minutes. Takeoffs are 15.50 and 6.75. The editor displays margins of 93.63 and 70.88 equivalent NM. Kaga's assigned deck gives 70.8807. Changing only that assignment to Akagi reproduces the HTML's 75.5007. The [M07-12 comparison](Midway-v07-12-coordination.md#timing-and-recovery) explains the deck choice and archived 5/4 buffer.
- **Early release.** Adding `akagi-zero-1` last released the wave at 21 for a 22 appointment. Selecting it first and setting all launches to 7 for a 29 appointment released at 21.25. Both checks inspected the preceding tick and the shared wave and escort binding afterwards.
- **Editing.** Plotting, undoing and picking a target stay local. The confirmation carries the selected IDs, exact route and target, edited times and departures aligned with the IDs. The room clock advanced while drafting. Focused automatic times cannot authorize an unseen change. A stale revision or lost naval fix removed confirmation. A deliberate two-minute advance in transit returned 422. Only the player's next confirmation submitted refreshed times with a new receipt.
- **Validation.** With one runway operational, two Midway launches set to 04:42 conflicted. Recalculation placed the three island departures at least three minutes apart. Early, late, off-step, invalid deadline and fuel cases blocked submission. The US order used an opaque live naval handle. Both timeouts required explicit selection in the PvP editor.
- **Solo.** Cancel Kaga's queued order after booking an onward waypoint, a 24.25 meeting and a 29.50 deadline. The server stopped at 29.50. Reload restored one decision with no extra order. Waiting extended to 34.50. Proceed resumed play through 35.50. The audit recorded one schedule, one wait and one release.
- **PvP.** Two authenticated Chrome contexts used the real local service. A double click and a lost reply after commit produced two identical requests and one schedule. The other seat received no plan, member IDs, deadline, fallback or decision event. After a private wait, closing the decision tab and advancing through timeout within the connection grace period produced one release or cancellation as configured. Rejoining did not send a command or resurrect a wave.
- **Disconnection boundary.** A planner decision never pauses PvP. The server still enforces the [room interruption policy](Midway-v07-23-sessions.md) after 12 real seconds without presence. A separate 12.5-second absence produced a disconnect pause and no vote. The returning player saw the same plan once, with writes disabled until both sides resumed. The remaining game minutes then triggered the saved policy. Continuing play indefinitely without the other seat would require a separate session policy decision.

### Verification

| Core revision | Batch | Passed |
| --- | --- | --- |
| `f9af85cf57590728d61040c1795014accc8ccb16` | Combined preflight, board and installed HTTPS | 28/28 and 13/13 |
| `8ea3d38b230e695aae25037200c5f7f9b8e0585e` | Planner and coordination before the wording correction | 39/39 |
| `8ea3d38b230e695aae25037200c5f7f9b8e0585e` | Full Midway pattern with the verified export, private assets and IC 004 | 258/258 |
| `8ea3d38b230e695aae25037200c5f7f9b8e0585e` | Board, chart, cards, reports and stacks | 28/28 |
| `b9317455543c9420ec88bf227b1b28cf8f70e8fd` | Ten planner browser cases, four editor tests and 25 coordination checks including archived 5/4 | 39/39 |
| `b9317455543c9420ec88bf227b1b28cf8f70e8fd` | Reports including five-language vocabulary | 7/7 |
| `b9317455543c9420ec88bf227b1b28cf8f70e8fd` | Installed HTTPS orders, sessions and chat | 13/13 |
| `b9317455543c9420ec88bf227b1b28cf8f70e8fd` | Historical readers, capabilities, maps, organization, room format and action inventory | 46/46 |
| `b9317455543c9420ec88bf227b1b28cf8f70e8fd` | V05 release and asset checks | 7/7 |

The preflight used tree `7fa7c7a47c353f0d10be244b3016e462da20049d`, identical to the tree of `f9af85cf57590728d61040c1795014accc8ccb16` after rebasing onto #206 and #207. The full Midway and board runs started at `8ea3d38` and finished after the final commit. Its only changes were the missing-squadron wording and the browser assertions for that message. The planner and report suites passed again at the final head. The suites overlap and no cases were skipped.

The final source export contains 664 files with manifest SHA-256 `bffd378b19823c3e980dde0e80fe568571ccc2ca2eb4e944d8d893c9c356e232`. The verified runtime contains 143 files with manifest SHA-256 `c5238231726837612d28008dfcac8d0e3a34a3f28a5c82658c58a06bd7b1396b`. All runtime file entries match the [M07-22 board export](Midway-v07-22-reports.md#central-verification). The packaged scenario remains E01 4/3 with definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`.

### Reproduce

Use the four revisions above, Node 24, PowerShell 7, Git, tar, Chrome, Playwright and OpenSSL. Follow the [M07-20 setup](Midway-v07-20-orders.md#reproduce) through the two Library exports, including the archive fixtures and IC 004. Keep the 6/5 test process on loopback. Use the single-scenario copy with Git line endings for private media. From Core run the following in a fresh test directory.

```powershell
$env:LIBRARY_DIR = $one
$env:M07_BOARD_OUTPUT = (New-Item -ItemType Directory -Force "$lab/screens").FullName
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
node --test --test-concurrency=1 tests/midway-v07-planner.cjs tests/midway-v07-planner.test.cjs tests/midway-v07-coordination.cjs tests/midway-v07-coordination.test.cjs
if ($LASTEXITCODE) { throw "Planner failure" }
node --test --test-concurrency=1 tests/midway-v07-chat.cjs tests/midway-v07-orders.cjs tests/midway-v07-sessions.cjs
if ($LASTEXITCODE) { throw "Installed room failure" }
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/models").FullName
node --test tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw "Protocol failure" }
node --test --test-concurrency=1 tests/midway-v07-board.cjs tests/midway-v07-reports.cjs tests/midway-v07-chart.cjs tests/midway-v07-cards.cjs tests/midway-v07-stacks.cjs
if ($LASTEXITCODE) { throw "Board failure" }
Remove-Item Env:M07_BOARD_FIXTURES
```

Use the [M07-20 compatibility and export commands](Midway-v07-20-orders.md#reproduce) with these revisions. For the full Midway pattern, set the verified runtime, asset and IC 004 variables from the end of those instructions and run `node --test --test-concurrency=2 "tests/midway-*.test.cjs"` against the exported Library.

### Limits

The disposable 6/5 service injects the M07-12 context, deterministic clock intervals and a nearby Japanese carrier for US observation. The runway case damages two runways at setup. Room actions, public forecasts, simulation ticks, presence and receipt handling use the service implementation. The installed HTTPS cases exercise E01 and archived rooms separately. E02 5/4 is a historical comparison only. Chrome covered a 390 px viewport. No physical device, real human match, public media distribution, activation or deployment. Human acceptance remains pending.

### Central verification

[Core #208](https://github.com/Eskivoski/Core/pull/208) at [`69699799`](https://github.com/Eskivoski/Core/commit/69699799d0ae2a6329bede1a7122bb28e39ed95f) and [Coordination #72](https://github.com/Eskivoski/Coordination/pull/72) at [`9657e767`](https://github.com/Eskivoski/Coordination/commit/9657e7675539b9feb15f83831b22741140c17e21) are on main. Central review tested the submitted tree with Core #206 and #207 already included. The ten Chrome cases on loopback HTTP and four editor checks passed, as did 25 rules and recovery cases against the single-scenario Library export. The board passed 28 cases and four protocol checks. The installed HTTPS suite passed 13 cases and packaging passed seven. The full Midway pattern passed 258/258 with no skips. These suites overlap. The merge reproduced all 664 source and 143 runtime files. The runtime file hashes still match #206. No catalog change or deployment.

The stored PvP choice resolved an unanswered decision exactly once within the grace period. A longer absence still requires both players to resume the room. [Persistence](Midway-v07-24-persistence.md) will compare those states across save and recovery.
