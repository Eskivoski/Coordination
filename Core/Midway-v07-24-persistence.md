# M07-24 · Adapt save, load, endgame and replay

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #26](https://github.com/Eskivoski/Coordination/issues/26) |
| Work area | Core · E |
| Scope | Core · server/room-format.cjs, server/server.cjs capture and roomReplay, recovery and replay controls |
| Requires | [13](../Core/Midway-v07-13-antiaircraft.md) · [21](../Core/Midway-v07-21-planner.md) · [22](../Core/Midway-v07-22-reports.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Unlocks | [25](../Core/Midway-v07-25-quality.md) · [26](../Scenarios/Midway-v07-26-balance.md) |
| Related work | [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Core #173](https://github.com/Eskivoski/Core/pull/173) · [Website #43](https://github.com/Eskivoski/Website/pull/43) |

## Goal

Provide v.07 save and review interactions with server-owned state.

## Implementation

Route save/load and final save through authorized room persistence. Separate standalone JSON from room data. Specify compatibility for offline replay import/export in a validated, read-only viewer. Never upload full-state prototype saves into live play. Preserve private notes, histories, timers, flight state, RNG, engagements, pending decisions and authorized perspectives. Document frame cadence and end conditions.

Include the [M07-22 observation clocks](Midway-v07-22-reports.md#naval-contact-identification), private per-side confusion state and [M07-14 reserve preparation](Midway-v07-14-ai.md#report-window-readiness-and-target-switching) in the checkpoint comparisons. Reload before and after each identification threshold and check the next random draw, filtered history and replay.

Include the [M07-21 decision cases](Midway-v07-21-planner.md#observed-behavior). Check the solo deadline, private PvP fallback, an interrupted room awaiting both players and the next tick after recovery. Compare plan identity and the audit log against an uninterrupted control to detect duplicate commands.

## Acceptance criteria

- [x] Resume during a split search, deck queue, engagement and pending plan.
- [x] Compare final scores, reports and deterministic events with uninterrupted controls.
- [x] Test replay scrub, speed, side switching and final inspection.
- [x] Reject malformed or wrong-version files without replacing a room.
- [x] No live opponent data enters an export.

## Handoff

[Core #209](https://github.com/Eskivoski/Core/pull/209) passed [central review](#central-verification) under Eskivoski/Coordination#26. [Room and file formats](https://github.com/Eskivoski/Core/blob/eb871c42ab850a2334211c31d7a6356d0e486e64/docs/midway-v07-persistence.md) · [Binary recovery](https://github.com/Eskivoski/Core/blob/eb871c42ab850a2334211c31d7a6356d0e486e64/tests/midway-v07-persistence.test.cjs) · [Service and browser checks](https://github.com/Eskivoski/Core/blob/eb871c42ab850a2334211c31d7a6356d0e486e64/tests/midway-v07-persistence.cjs)

### Revisions

| Input or output | Git revision |
| --- | --- |
| Core base after [#208](https://github.com/Eskivoski/Core/pull/208) | `69699799d0ae2a6329bede1a7122bb28e39ed95f` |
| Integrated prerequisites | M07-13 #201 `67e73e2ff59045acdcdcbb50d4ab652b098c81ee`. M07-22 #205 `a81d0f752616a47d1928687d69866db0e2fd13d6` and #206 `277599b1e725918a07a13b44e35d706c5a5a238d`. M07-23 #197 `c4fb25f046c36b2d070c0e3fb3fee90f572e3618` and #207 `286372f3ec148c424b1aa04422b2dfc94557da02`. M07-21 #208 above. |
| Core output | [`eb871c42ab850a2334211c31d7a6356d0e486e64`](https://github.com/Eskivoski/Core/commit/eb871c42ab850a2334211c31d7a6356d0e486e64) · tree `65a43db4a87b7158d78e7f4c6b0d9e5e022699fd` |
| Coordination | Started at `9657e7675539b9feb15f83831b22741140c17e21`. Synchronized [#73](https://github.com/Eskivoski/Coordination/pull/73) at `439cc2e9b1add38fed9d475e0933e0cc2097d5a0` before the recorded run and handoff. Reference HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |
| Library and Website, unchanged | `95942306e248660e406ca36d28827ab69d23c0a6` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

Checked the bases, heads and scope of Core #172, Core #173 and Website #43 against the [draft inventory](../Scenarios/Midway-v07-audit.md#draft-integration-inventory). No draft was incorporated. E02 5/4 remains a historical reference. The installed catalog still creates E01 4/3. The simulation candidate 6/5 runs only in isolated tests. The approved v.08 palette and private media boundary are unchanged.

### Save and resume

The server persists its current room, including a private chart for each seat. An explicit save commits edited notes and base order. Confirming a switch saves pending chart edits first. My Games reopens the latest authorized state. Order receipts, votes and the simulation clock are independent of chart revisions. The existing room format selects the historical reader. Optional chart validation runs before RNG restoration. The 6/5 capture excludes private observation times.

- **Authorization.** The server returned 401 to an unrelated account, 403 to the opposite seat using the host request, 403 for an unfinished replay, 409 for stale revisions or pending consent and 400 for injected state, history, foreign bases or invalid notes. Blocking the temporary write returned 503. The previous binary and live chart survived. On installed HTTPS, canceling a switch kept the 4/3 US room. Confirming it opened the authorized 3/2 Japanese room. Returning restored the original private order.
- **Continuous control.** With the US passive and seed 1642, restore three pairs of PBYs and Akagi's launch queue at 0.25, a linked engagement at 64.75 and `akagi-kate-1` preparing at 148.25 for 154.25. Compare again at 154, 154.25 and 420. State, next random draw, both filtered views, frame history and terminal payload matched the uninterrupted control. JP 33, US 20, 421 frames, 478 reports, 282 audit entries, final random state 2937051201. The server replay SHA-256 was `56fc07733dd241c4d0dba32ed3af5e8b30b3d1aa1fa90860a39e3ea2c6b44dc8`. With two damaged runways the three departures remained at 6.25, 9.25 and 12.25, ending JP 49, US 4.
- **Identification.** Start close observation at 0.25 on both sides. Reload one tick before, on and after visual ages 4, 6 and 8 with seeds 1 and 7. Check the next tick, draw, filtered reports and capture. The US on seed 7 retains its mistaken class, confirms a carrier at 6.25 and names Akagi at 8.25 with one report. Neither seat receives the hidden clocks, confusion allowance or AI preparation timer.
- **Private decision.** Schedule Akagi and Kaga VALs for 22, cancel Kaga's departure and retain `jp-1`. Solo stops at 27. Waiting moves the deadline to 32. Proceeding ends JP 0, US 45. The planner also saved its edited 04:59:30 decision and restored it once. In PvP, after a private wait, both stored choices produced one schedule, one wait and exactly one release or cancellation. Each audit matched its own uninterrupted control. The opponent saw no plan, deadline, fallback or private note.
- **Two clocks.** Restart the service with that private PvP decision open at 22. One vote and six simulated minutes of attempted advance left the room at 22. Both votes restored the exact state at 22.25. The policy fired once at 27. Separately, a deadline reached within the connection grace period applied the stored policy without a pause. A 12.5-second real absence exceeded the 12-second grace period and paused the room with no vote. Only consent from both players restarted its clock.

### Endgame and review

The full room runs from 04:30 to 11:30, the service demo to 10:30. Capture the start, every whole game minute and the terminal quarter-minute tick. Expect 421 or 361 samples without extra organization events. An immediate objective at 0.25 preserved both frames. A manual save adds no frame. [End conditions and score rules](https://github.com/Eskivoski/Core/blob/eb871c42ab850a2334211c31d7a6356d0e486e64/docs/midway-v07-persistence.md#end-and-sample-cadence) remain server-owned.

Chrome saved the final room, scrubbed to 06:34, played at the eight-minute setting, paused, switched among US, Japanese and combined views and inspected Akagi at 11:30. The room saw one checkpoint and one authorized replay read. Export reused the completed recording. It contains both perspectives, omitting room identifiers, credentials, private charts, chat, RNG, audit and hidden timers. No live export is available.

The separate viewer accepts version 1 room recordings for 1/1, 2/1, 3/2, 4/3 and isolated 6/5, and version 1 standalone v.07 replays. It has no opener, simulation or room transport. Truncated JSON, unsupported versions and full-state prototype saves left the displayed frame and room bytes intact. The browser never posted the file. The reader bounds input at 64 MiB, 4,096 frames and 50,000 reports. Validation cannot authenticate a score.

**Compatibility finding.** The standalone writer can omit an individual heading at takeoff. Reproduce with the US passive, seed 1642, `akagi-zero-1-1` at 6.25. The viewer now uses the recorded group heading in this case. The pinned writer produced 52,252,113 bytes, 1,681 quarter-minute frames and 317 reports. A separate local Chrome check loaded the private viewer first, went offline, opened that recording and inspected five positions in each perspective without a network request.

### Verification

| Suite on the Core output | Passed |
| --- | ---: |
| Binary recovery, service and viewer | 14/14 |
| Planner and coordination with the same Library | 39/39 |
| Identification, AI and anti-aircraft controls | 42/42 |
| Board protocol and detached board | 4/4 and 28/28 |
| Installed HTTPS sessions, orders and chat | 13/13 |
| Historical readers, capabilities, maps, organization, room format and inventory | 46/46 |
| Source and runtime packaging | 7/7 |
| Full Midway pattern with assets and IC 004 | 268/268 |

The suites overlap. No skips. The first two rows ran together (53/53). The source manifest SHA-256 was `90b0446dfd01112748d20680ae16f51282917f9adfb682f4cfe7a232ec8576c3` (671 files). The verified runtime manifest SHA-256 was `3c784b3bdc0d7833e7bc01f0ba00de1f603224a8873140f542ab98f83e9c1106` (143 files). Compared with the M07-21 submission, only `Core/server/server.cjs` and `Core/server/adapters/midway-1942/recovery.cjs` changed in the runtime. The board and viewer remain source-only.

Repeating the [M07-22 control](Midway-v07-22-reports.md#naval-contact-identification) preserved its expected differences from the HTML. In an additional local comparison, run each passive side with seeds 1642, 7, 28, 13, 42, 371 and 1942. Serialize and recover the 6/5 binary at 4.25, 54.25, 64.75, 119.75, 154.25, 210, 270, 340.75, 419.75 and 420. Compare the state with an uninterrupted game and probe the next draw on a separate copy. All 140 comparisons matched. Each completed recording passed validation.

### Reproduce

Use the four revisions above on Windows with Node 24.24.0, PowerShell 7, Git, tar, Chrome 159.0.8154.113, Playwright 1.62.1 and OpenSSL. Follow the [M07-20 setup](Midway-v07-20-orders.md#reproduce) through extraction of `one.tar`, including archived Git objects, IC 004 and the browser paths. From Core in a fresh test directory run the following.

```powershell
git diff --check 69699799d0ae2a6329bede1a7122bb28e39ed95f...HEAD
$env:LIBRARY_DIR = $one
$env:M07_BOARD_OUTPUT = (New-Item -ItemType Directory -Force "$lab/screens").FullName
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
node --test --test-concurrency=1 tests/midway-v07-persistence.test.cjs tests/midway-v07-persistence.cjs tests/midway-v07-planner.cjs tests/midway-v07-coordination.cjs tests/midway-v07-coordination.test.cjs tests/midway-v07-planner.test.cjs
if ($LASTEXITCODE) { throw "Recovery or planning failure" }
node --test --test-concurrency=1 tests/midway-v07-chat.cjs tests/midway-v07-orders.cjs tests/midway-v07-sessions.cjs
if ($LASTEXITCODE) { throw "Installed room failure" }
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
node --test --test-concurrency=3 tests/midway-v07-identification.cjs tests/midway-v07-identification.test.cjs tests/midway-v07-ai.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs
if ($LASTEXITCODE) { throw "Observation or combat failure" }
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/models").FullName
node --test tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw "Protocol failure" }
node --test --test-concurrency=1 tests/midway-v07-board.cjs tests/midway-v07-reports.cjs tests/midway-v07-chart.cjs tests/midway-v07-cards.cjs tests/midway-v07-stacks.cjs
if ($LASTEXITCODE) { throw "Board failure" }
Remove-Item Env:M07_BOARD_FIXTURES
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
if ($LASTEXITCODE) { throw "Reader failure" }
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
if ($LASTEXITCODE) { throw "Package failure" }
```

Continue from `$source = "$lab/source"` in the [M07-20 export and verification commands](Midway-v07-20-orders.md#reproduce). Set the asset runtime, asset checks, exported Library and IC 004 server as shown there. Run `node --test --test-concurrency=2 "tests/midway-*.test.cjs"`.

### Limits

The disposable 6/5 service uses the M07-12 clock fixture and a nearby Japanese carrier for PvP observation. The final browser case advances the disposable room through 419.75 with the candidate engine and runs the terminal step on the service. Synthetic close sightings and damaged runways isolate the boundary cases. Installed HTTPS covers E01 and archived rooms separately. The [known balance differences](../Scenarios/Midway-v07-26-balance.md#identification-control) remain for M07-26. Deterministic recovery compares the same rules on both paths.

The viewer needs the private page and assets loaded before offline review. Chart edits require an explicit save or confirmed switch. The server enforces the existing 16 KiB request limit. The narrow viewport (390 px) used Chrome emulation. No physical device, human two-player acceptance, public distribution, catalog activation or deployment.

### Central verification

[Core #209](https://github.com/Eskivoski/Core/pull/209) at [`d5f4240e`](https://github.com/Eskivoski/Core/commit/d5f4240ea5c582ad03f2f414c408977ddac7c2a0) and [Coordination #74](https://github.com/Eskivoski/Coordination/pull/74) at [`12196b4d`](https://github.com/Eskivoski/Coordination/commit/12196b4ddca73caef728c947faf0051640e3c865) are on main. The final Core tree passed 53 persistence and planner checks, 42 observation and combat checks, 28 board cases, four protocol checks, 46 compatibility checks, seven packaging checks and 268 Midway tests. The suites overlap. The merge reproduced all 671 source and 143 runtime files. Only the server and Midway recovery module changed in the runtime. E01 4/3 remains selected. No catalog activation, deployment or human acceptance.

For the additional recovery comparison, repeat the seven seeds above plus 2026, 627 and 91 with both passive sides. Add 0.25 and 6.25 to the ten checkpoint times. All 240 restored states and next draws matched uninterrupted play. The 20 completed recordings validated. In offline Chrome the standalone file opened with 1,681 frames. Inspect indices 0, 24, 25, 26, 259, 617, 1200, 1679 and 1680 in all three views after loading the viewer and going offline. No network request was attempted.

The first installed HTTPS run passed 12/13. The guest code field stayed hidden twice during entry to the chat test, including one isolated run. The same test passed on the parent, four traced reruns and the unmodified candidate. The full HTTPS rerun passed 13/13. The [entry follow-up](Midway-v07-25-quality.md#invited-player-entry) tracks the unresolved cause.

### Return follow-up

[Core #216](https://github.com/Eskivoski/Core/pull/216) at [`d7caabf6`](https://github.com/Eskivoski/Core/commit/d7caabf6fda1e17ef2732128c9efb0d3516a9e42) passed the [combined return checks](../Scenarios/Midway-v07-26-balance.md#combined-return-checks). New 6/5 replay samples carry an optional return flag. The roster distinguishes a returning flight from a continuing attack and uses a neutral airborne label for mixed or unmarked phases. Older files remain readable. Kaga Kate 1 showed the return leg in Japanese and full replay views without appearing as an owned unit in the US view.
