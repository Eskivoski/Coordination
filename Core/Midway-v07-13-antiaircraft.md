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

### M07-26 follow-up · release order in 6/5

[Core #213](https://github.com/Eskivoski/Core/pull/213) follows up on [Coordination #28](https://github.com/Eskivoski/Coordination/issues/28) and [#15](https://github.com/Eskivoski/Coordination/issues/15). The original handoff above records the #201 behavior. The [M07-26 sample](../Scenarios/Midway-v07-26-samples.csv) and [historical measurements](../Scenarios/Midway-v07-26-balance.md) remain pinned to their original inputs.

| Input | Revision |
| --- | --- |
| Core #211 investigation | `3646d13e599d81933496ccdbb3168105d1d43f79`, integrated as `27027504ec900cc264de6d78a59c36063c5d4f36` with the same tree |
| Core #210 base and proposed engine | `661f593f215dfae4bb97e1e57aaef7106c38fcd4` → [`fbd386e648c08f6f5385c198e686130d92738d75`](https://github.com/Eskivoski/Core/commit/fbd386e648c08f6f5385c198e686130d92738d75) |
| Library #56 | `756fb4254fc48a981fe9a844769a2a8247d23631`, same tree as `59a87ad76de853a6f14dfd5cab5e57b266fa46b3` |
| Coordination test inputs and audited HTML | `e552aa515aa00e30685b7922e1343bc70b646e8a` and `e2352fb8f7e02937f19d846008c321efe6b1e811`, blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Evidence base after #79 | `a6845075d91f853b7d4da455f1333869bb287383` |

**Cause.** In both full passive US games, the first four draws of the affected tick resolve the first wave's target fire and allocate two losses. Draw five starts the second AA roll in #211 and the first hit roll in the HTML. The [6/5 release schedule](https://github.com/Eskivoski/Core/blob/fbd386e648c08f6f5385c198e686130d92738d75/engine/modules/aeronaval/midway-engine.js#L3514-L3565) now requests AA on first use of each wave and draws hits in stable flight order. A later member reads the same allocation even if another wave attacked in between. The roster is fixed before movement, after the separate 4 NM passes. Damage is applied after all exposed waves receive AA. A projected sinking skips further hit draws against that target. Initial cruiser support and the spent-element guard survive. No additional cache enters a save.

| Seed | Matched HTML checkpoints, hits / AA losses | Final JP / US in #211 → proposed and HTML |
| --- | --- | --- |
| 7 | At 241.75 the independent Sōryū and Hiryū Kates change from 3/2, 3/2 to 2/2, 2/1. Midway retains 55 installation points instead of 45. The step uses 11 draws, down from 12. | 17/3 → 0/20. Five points remain at 420 and there is no closure. |
| 1942 | At 85.50 both sequences take 16 draws and end at `3279486386`. The two Kaga allocation draws move from positions 7–8 to 11–12. Survivors change from 8 and 8 to 9 and 7. The four Vals score 2/1, 2/1, 2/0, 2/2. Midway has 140 points, then 75 at 230. At 304.25 the assessed percentage is 30 and four groups are committed. All four attack at 331.75, leaving 20 points. | 20/0 → 21/0. Destruction at 361.75 leaves 58.25 minutes closed. |

**Remaining differences.** The first later random state differences occur when a Zero engages a Midway Catalina at 345.50 on 7 and 343.75 on 1942. Two zero-result combat rolls use four draws in Core. At 344.25 on 1942 a Kate scores 2/2 in Core versus 3/1 in the HTML, leaving 10 versus 5 installation points. The end scores agree even though that game's final random states differ. The [balance checks](https://github.com/Eskivoski/Core/blob/fbd386e648c08f6f5385c198e686130d92738d75/tests/midway-v07-balance.cjs) retain those observations and the separate seed 42 control. The [identification comparison](https://github.com/Eskivoski/Core/blob/fbd386e648c08f6f5385c198e686130d92738d75/tests/midway-v07-identification.cjs#L24-L32) updates only the current-engine fields of the two passive US rows. Patrol, drift, coefficients and versions are unchanged.

**Boundary.** With five installation points and three independent groups already exposed, the first release can destroy Midway. The prototype stops after one AA roll. The [regression cases](https://github.com/Eskivoski/Core/blob/fbd386e648c08f6f5385c198e686130d92738d75/tests/midway-v07-antiaircraft.test.cjs) require three target rolls, one drop, one destruction and two holds. A cruiser sunk during the same step still covers a second target. The two observed scores do not establish full simulation parity. Combined review and a new M07-26 measurement are separate.

#### Follow-up verification

The three new AA tests and the strengthened simultaneous cruiser check all failed against #211. The first focused run with the proposed engine passed 78/79. The passive US comparison stopped at seed 7 because it still expected the old score and first random difference. After updating the two current-engine rows, the following checks passed without skips. Batches overlap.

| Local checks | Passed |
| --- | ---: |
| Balance and historical controls on the #211 base | 8/8 |
| AA, decks, identification, AI and binary recovery | 79/79 |
| Coordination and authenticated local rooms | 25/25 |
| Archived readers, versions, organization, room format, capabilities, maps and inventory | 46/46 |
| Local room recovery and browser replay before #210 | 4/4 |
| On [fbd386e](https://github.com/Eskivoski/Core/commit/fbd386e648c08f6f5385c198e686130d92738d75), balance and identification including 14 passive comparisons | 6/6 |
| On the same commit, AA and binary persistence | 34/34 |
| On the same commit, expanded local room and browser replay suite from #210 | 4/4 |

The #210 rebase left all four proposed files byte-identical. The 1,500 individual reference comparisons retain loss totals of 1,645, 1,811 and 1,978. In 12 full and demo games, 18,720 steps included 510 recovery checks, 93 reversed firing steps, 94 target rolls and 183 losses. For the two passive US cases, 16 additional binary checkpoints spanning the corrected attacks and later interceptions matched uninterrupted play and both complete 421-frame replays. Seed 1642 under E01 4/3 matched #211 at every step and all 421 frames per seat, JP/US 28/0 and 0/37.

Use Node 24.24.0, Git with the archived objects, tar, Playwright and local Chromium. From the proposed Core commit, use the [M07-12 environment](Midway-v07-12-coordination.md#reproduce) with the sibling Git checkouts above and the original archive fixtures. The commands below include the focused rechecks on the #210 base.

```powershell
$env:CORE_DIR = $PWD.Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
node --test --test-concurrency=2 tests/midway-v07-balance.cjs tests/midway-v07-balance-history.cjs
node --test --test-concurrency=2 tests/midway-v07-identification.cjs tests/midway-v07-identification.test.cjs tests/midway-v07-ai.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs tests/midway-v07-decks.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-persistence.test.cjs
node --test --test-concurrency=2 tests/midway-v07-coordination.test.cjs tests/midway-v07-coordination.cjs
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
node --test tests/midway-v07-persistence.cjs
node --test --test-concurrency=2 tests/midway-v07-balance.cjs tests/midway-v07-identification.cjs
node --test --test-concurrency=2 tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs tests/midway-v07-persistence.test.cjs
```

#### Central follow-up verification

[Core #213](https://github.com/Eskivoski/Core/pull/213) at [`93c9e6ca`](https://github.com/Eskivoski/Core/commit/93c9e6caba5388c78e5ee35731db774d19a330af) and [Coordination #80](https://github.com/Eskivoski/Coordination/pull/80) at [`aff47eef`](https://github.com/Eskivoski/Coordination/commit/aff47eef1d46c75c8a96d2e2e165a9f6232f5875) are integrated. The reviewed engine ran against Library `756fb425`, Website `cdb67e4d` and Coordination `e2352fb8`. All 272 Midway tests and 13 balance, identification and recovery checks passed. The additional AA, coordination and archive run passed 13 of 14. The local service missed its eight-second start deadline during catalog reversal. All three archived reader checks passed in isolation with the original deadline. The timeout remains unexplained. All 679 source files and 143 runtime files matched the reviewed exports after integration. See the [combined comparison](Midway-v07-14-ai.md#central-follow-up-verification).

### Return follow-up

[Core #219](https://github.com/Eskivoski/Core/pull/219) at [`fac02cbf`](https://github.com/Eskivoski/Core/commit/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6) passed the [combined return checks](../Scenarios/Midway-v07-26-balance.md#combined-return-checks). A group that moves before the lethal release now finishes its approach before learning of the sinking. With Japan passive the 26 Hornet SBDs entered service at Midway at 214.50 on 2026 and 214.75 on 1642. The two Yorktown groups retained their initial AA losses of one and two aircraft.
