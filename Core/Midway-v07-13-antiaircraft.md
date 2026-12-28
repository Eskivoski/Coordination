# M07-13 · Resolve target AA once per wave and tick

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #15](https://github.com/Eskivoski/Coordination/issues/15) |
| Work area | Core · C |
| Scope | Core · midway-engine.js waveAA, airstrike, cruiserDefense, recovery and replay |
| Requires | [12](../Core/Midway-v07-12-coordination.md) |
| Unlocks | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #178](https://github.com/Eskivoski/Core/pull/178) · [Core #165](https://github.com/Eskivoski/Core/pull/165) |

## Goal

Replace repeated per-element target fire for new rules with one shared loss allocation.

## Implementation

Collect eligible attackers against the same target at the same tick before mutation. Key by tick, side, package or independent group, and target. Apply the audit coefficients and allocate without replacement by surviving count. Keep the separate 4 NM cruiser pass. Use a bounded resolution record and define deterministic membership when a unit arrives during the step.

## Acceptance criteria

- [x] Replicate the 1,500 controlled rolls in the audit, verify the second call never deducts again and check zero survivors, split elements, escorts, late arrivals, different targets, independent groups and island strikes.
- [x] Repeat a whole tick with reversed iteration and after reload.
- [x] Preserve old outcomes under 4/3.

## Handoff

[Core #201](https://github.com/Eskivoski/Core/pull/201) implements Eskivoski/Coordination#15. The implementation and tests are confined to Core. All results below are local.

| Input or output | Revision |
| --- | --- |
| Core input | [M07-12, #199](https://github.com/Eskivoski/Core/pull/199) `04c3ab490277c0a0deb52b7248f0d17f62069768` including M07-18 |
| Core output | [6ff6471](https://github.com/Eskivoski/Core/commit/6ff64716060dcceabb94807a1f35541b673a48e2) · `6ff64716060dcceabb94807a1f35541b673a48e2` |
| Coordination | Started at `74ea6f822206d2eda1ea41c1bb1631048090e7c4`. Rebased onto [#61](https://github.com/Eskivoski/Coordination/pull/61) `17c33f460377dce4343efb5c1519cbcfb3e8dd5e` with the central status change. HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |
| Library and Website, unchanged | `703a20c1b8e474d693e0a86c2919531f7015532c` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| Offline 6/5 definition | `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2` |

### Target fire

The [server engine](https://github.com/Eskivoski/Core/blob/6ff64716060dcceabb94807a1f35541b673a48e2/engine/modules/aeronaval/midway-engine.js#L2639-L2674) retains the separate once-per-cruiser, per-element pass within 4 NM. Target fire uses surviving aircraft × 0.12 for a ship or × 0.09 for Midway, plus 0.20. Each other surviving friendly cruiser within 8 NM adds 0.32 for a ship only. One draw per loss assigns it in proportion to remaining strength, without replacement. Later members read their allocated share even when it is zero.

The [differential test](https://github.com/Eskivoski/Core/blob/6ff64716060dcceabb94807a1f35541b673a48e2/tests/midway-v07-antiaircraft.cjs) compares the pinned HTML helper to complete Core ticks. Every individual loss, subsequent hit draw and final random state matched for both 13-aircraft Enterprise SBD groups attacking Akagi with seeds 1–500 per row. It reverses the Core roster on even seeds.

| Tone / Chikuma distance from Akagi in NM | HTML losses | Core losses | Mean |
| --- | ---: | ---: | ---: |
| 8.01 / 20 | 1,645 | 1,645 | 3.290 |
| 8 / 20 | 1,811 | 1,811 | 3.622 |
| 7 / 8 | 1,978 | 1,978 | 3.956 |

With seed 1 at 7 / 8 NM, the input 6/5 engine charged 3 + 3. The output charges 1 + 4. The two hit rolls use 12 and 9 survivors. Akagi has 10 HP left and RNG state is `2967354760`. The 4/3 control still starts with 12 + 12, loses 3 + 3, leaves 40 HP and ends the step at `1767624617`.

### Deterministic step and recovery

- The HTML collects members when its first attacker fires. The [6/5 step](https://github.com/Eskivoski/Core/blob/6ff64716060dcceabb94807a1f35541b673a48e2/engine/modules/aeronaval/midway-engine.js#L3434-L3486) freezes release eligibility before air movement, after launch and level updates. It requires an armed, unspent attacker ready to release, a valid load and altitude, a live naval fix or Midway, completed approach, range at most 1.6 NM and no engagement or required return. Crossing into range during movement waits for the next 15-second step.
- The step owns a temporary map by side, package or independent flight ID, and target. All such targets fire before any impact. If the first hit sinks a ship, allocated losses stand and pending survivors hold. A split element that dropped cannot attack twice when its group receives another order. No active resolution cache enters recovery. The server's existing roll audit carries the initial counts and shares for final replay. Live seats receive neither that audit nor the random stream.
- Stable scenario order and element IDs remove traversal dependence. An equidistant escort could previously burn different fuel following a Dauntless or a Devastator at release. The preview breaks that tie by group ID. Both selection orders now match. This covers formation speed and leaves interception policy to [M07-14](Midway-v07-14-ai.md).
- With seed 1642 the M07-12 Akagi and Kaga Vals plus an Akagi Zero leave the meeting at minute 21. Via (90,95) and (120,115), both bombers reach Midway at 86.50, suffer one loss each from one roll and return. Direct flight splits their releases between 84 and 84.25, with one roll each. The escort draws no target fire.
- In 12 runs (both passive seats, full and demo, seeds 1642, 7 and 28) the test advanced 18,720 steps and validated 497 checkpoints. It replayed all 87 target-fire steps in reverse roster order with identical complete state, including reports, RNG and fuel. There were 89 rolls and 197 losses. The [binary recovery test](https://github.com/Eskivoski/Core/blob/6ff64716060dcceabb94807a1f35541b673a48e2/tests/midway-v07-antiaircraft.test.cjs) compared uninterrupted and reloaded final replays at 419.50, 419.75 and 420.

### Regression results

Batches overlap. No checks were skipped.

| Run | Passed | Coverage |
| --- | ---: | --- |
| AA | 21/21 | Target fire, 4 NM pass, independent and coordinated groups, split losses, exhaustion, later arrivals, multiple targets, seat filtering, recovery and replay |
| Focused | 153/153 | M07-12 engine and HTTP, search, decks, flight, profiles, roster, reference, map, board protocol and transport |
| Compatibility | 46/46 | Archived rooms, both catalog orders, replay, pre-appointment 4/3 checkpoints, isolated 5/4 packages, historical and organization readers |
| Midway | 238/238 | Exported Library and verified private runtime |
| V05 | 7/7 | Reproducible source, private runtime and asset inventory |

The export contains 643 source files, manifest SHA-256 `804d52d5ba0a87647513740ca66712fa329048fc2a6cda338a1457b5a83a5fd4`, and 143 runtime files, manifest SHA-256 `c96257c479418defec44a7cc46fda5c5cd71a55ccac333c354fecef73729c4ea`.

A direct run against the Core input with seed 1642 matched the E01 server state at all 1,680 steps per seat and both complete 421-frame replays. Full E01 results remain JP 28 / US 0 with a passive US seat and JP 0 / US 37 with a passive Japanese seat. In 6/5 the first result stays JP 28 / US 0. The second changes from JP 0 / US 48 to JP 0 / US 45. The new loss distribution and random sequence matter for [M07-14](Midway-v07-14-ai.md) and [M07-26](../Scenarios/Midway-v07-26-balance.md). No AI policy or balance constants were adjusted.

### Combined checks with M07-19

The first isolated tree `a79872ab1cc2834cbe338d7e2f61cc8948411914` combines Core #201 first with [M07-19, Core #200](https://github.com/Eskivoski/Core/pull/200) at `2102aa980aabd1c30d603fc263c58d8a325493a2`. Protocol, coordination and AA passed 39/39. Local HTTPS sessions passed 4/4. Cards, chart and stacks passed 17/20 on two runs. The two 390 px seat cases and their parent failed at [the list visibility assertion](https://github.com/Eskivoski/Core/blob/2102aa980aabd1c30d603fc263c58d8a325493a2/tests/midway-v07-stacks.cjs#L292-L295).

The same failure reproduced on both seats in three runs of #200 alone. Click a badge, press Tab and replace the room epoch while leaving the mouse over the badge. A local event trace showed a new hidden list and map focus immediately after reset. A mouse `pointerenter` on the replacement badge opened the list again within two animation frames. The immediate assertion can race that event. The [M07-19 correction](https://github.com/Eskivoski/Core/commit/c72e4acc85cd7c9fe22c0cd17f80965d410e1ccc) switches the hover trigger to mouse movement. This task changes no stack code.

**Retest.** The new tree `70260e1ca8faf2b34f79f13b2cc6067cf6b801e6` combines Core #201 first with `c72e4acc85cd7c9fe22c0cd17f80965d410e1ccc`. Protocol, coordination and AA passed 39/39. Cards, chart and stacks passed 20/20, including both 390 px cases with a stationary mouse through six frames and repeated seat updates. The four HTTPS session tests also passed. The list reset passed on both seats. A subsequent central review identified a separate label overlap and an incomplete order observer in the stack tests.

### Reproduce

From the Core output revision, use Node 24, Git, PowerShell 7 and the sibling checkouts above. The first run requires only Library and the Coordination Git object. Use [the M07-09 setup](Midway-v07-09-flight.md#reproduce) for the historical fixtures, baseline, Playwright and Chrome before the broader runs.

```powershell
$env:CORE_DIR = $PWD.Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_COORDINATION_DIR = $env:COORDINATION_DIR
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
node --test --test-concurrency=2 tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs
```

Run the [M07-12 focused and compatibility commands](Midway-v07-12-coordination.md#reproduce) through the archive check. Follow [M07-15](../Library/Midway-v07-15-assets.md#reproduce) through runtime verification and [M07-09](Midway-v07-09-flight.md#reproduce) for V05 and the Midway suite using the exported Library.

To repeat the combination, use the [M07-12 isolated archive and session setup](Midway-v07-12-coordination.md#reproduce) in a fresh shell. Fetch `refs/pull/200/head` and run `git merge-tree --write-tree HEAD c72e4acc85cd7c9fe22c0cd17f80965d410e1ccc` before extracting the tree above. Set the protocol list to `tests/midway-board-protocol.test.cjs`, `tests/midway-v07-coordination.test.cjs` and `tests/midway-v07-antiaircraft.test.cjs`. With its new model directory and the Library checkout run

```powershell
node --test --test-concurrency=1 tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs tests/midway-v07-stacks.cjs
```

To reproduce the earlier failure independently, extract `2102aa980aabd1c30d603fc263c58d8a325493a2` alone, regenerate the models using the board protocol test, then run `node --test tests/midway-v07-stacks.cjs`. Use the one-scenario Library copy and unset `M07_BOARD_FIXTURES` for the HTTPS session suite.

### Limits

6/5 remains an offline preview. E01 4/3 stays active. Earlier readers, private media and the v.08 palette are unchanged. E02 5/4 was used only as an archived reference. Live promotion, user-facing replay controls, physical device testing, human acceptance and deployment remain separate.

### Central verification

[Core #201](https://github.com/Eskivoski/Core/pull/201) at [`67e73e2f`](https://github.com/Eskivoski/Core/commit/67e73e2ff59045acdcdcbb50d4ab652b098c81ee) and [Coordination #63](https://github.com/Eskivoski/Coordination/pull/63) at [`24167aa0`](https://github.com/Eskivoski/Coordination/commit/24167aa02722ae4a1813cc517332e1942829ebc2) are on main. The 1,500 HTML comparisons matched loss allocation, later hit draws and the random stream. The isolated head passed 21 target fire, 25 coordination, 44 focused and 20 compatibility checks. For E01, central review compared the integrated M07-12 and M07-18 baseline with this change across both seats, full and demo, with seeds 1642, 11 and 400. The random state matched after all 18,720 steps. All 468 ten-minute state comparisons matched. Rebuilding the merged revision reproduced all 643 source and 143 runtime files.

For the offline 6/5 score comparison, see [M07-26](../Scenarios/Midway-v07-26-balance.md#target-fire-control). The separate list reset and badge display checks belong to [M07-19](Midway-v07-19-stacks.md).
