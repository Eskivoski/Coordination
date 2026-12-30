# M07-14 · Reconcile opening raids, reserve and combat interactions

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #16](https://github.com/Eskivoski/Coordination/issues/16) |
| Work area | Core · C |
| Scope | Core · adapters/midway-1942/computer.cjs, midway-engine.js and Library balance.json |
| Requires | [13](../Core/Midway-v07-13-antiaircraft.md) |
| Unlocks | [22](../Core/Midway-v07-22-reports.md) · [26](../Scenarios/Midway-v07-26-balance.md) |
| Related work | [Core #167](https://github.com/Eskivoski/Core/pull/167) · [Library #42](https://github.com/Eskivoski/Library/pull/42) · [Core #169](https://github.com/Eskivoski/Core/pull/169) |

## Goal

Apply the prototype's Japanese assignments and audit interactions with search, interception and damage.

## Implementation

Use origin for Akagi/Kaga Vals and Soryu/Hiryu Kates. Keep complementary strike groups in anti-carrier reserve, exclude scouts, inspect the first eight minutes, six-group ceiling and 16-minute report window. Trace US responses, contact expiry, escort choice, ammo, altitude, anti-scout modifiers, payload and target switching. Separate existing combat design proposals from this port.

## Acceptance criteria

- [x] Run fixed seeds for each opening plan, a lost carrier report, damaged base and a diversion.
- [x] Show actual assignments and launch times.
- [x] Permute escort order and log any dependency with a minimized case.
- [x] Check same-level interception, Zero versus Catalina and torpedo restrictions.
- [x] No new penetration formula or unrelated balance change.

## Regression case from deck integration

Repeat the full offline game with seed 1642 and a passive Japanese seat. The [deck comparison](../Core/Midway-v07-10-decks.md) changed the US score from 35 to 48. At minute 56.25 two Yorktown SBD groups attacked Tone. The first group had −71.766 equivalent NM at home and +17.636 with Midway available. Compare target choice, recovery options and launch timing before adjusting AI policy.

After [target fire](Midway-v07-13-antiaircraft.md#central-verification), seed 1642 scores 45 instead of 48 for the US. Seed 42 scores 35 instead of 48. Compare opening assignments and the first changed draw against the [paired runs](../Scenarios/Midway-v07-26-balance.md#target-fire-control) before attributing later differences to AI policy.

## Handoff

[Core #203](https://github.com/Eskivoski/Core/pull/203) implements [Eskivoski/Coordination#16](https://github.com/Eskivoski/Coordination/issues/16). See the [integration results](#central-verification). All measurements are local.

| Input or output | Revision |
| --- | --- |
| Core input | `268cfbea5766e5cb7b3231e98cd65fe2439e0315` includes [#201](https://github.com/Eskivoski/Core/pull/201), [#200](https://github.com/Eskivoski/Core/pull/200) at `b2e9b585d41053aceebb8d5957cbda30da6d6507` and [#202](https://github.com/Eskivoski/Core/pull/202) |
| Core output | [ebc24cf](https://github.com/Eskivoski/Core/commit/ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99) · `ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99` |
| Coordination | Tested with [#64](https://github.com/Eskivoski/Coordination/pull/64) at `476d20833f2274c001734fecf3c3a673d2f83946`. Evidence based on `1f6667a016e70a730cb47c9257767b08b631aa57`. Unchanged v.07 HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |
| Library and Website, unchanged | `95942306e248660e406ca36d28827ab69d23c0a6` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| Offline 6/5 definition | `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2` |

### Opening orders and actual departures

The [differential run](https://github.com/Eskivoski/Core/blob/ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99/tests/midway-v07-ai.cjs) samples every quarter minute and prints each observed transition. Attack, escort, search, follow and interception orders and launches matched the HTML through minute 30 for Japan and 66.25 for the US. The human seat issued no orders.

| Computer plan | Seeds | Orders and departures in elapsed minutes |
| --- | --- | --- |
| JP concentrated, attack-reserve, divided, search-first | 7, 28, 1642, 371 respectively | Order at 0.25, launch at 6.25. Akagi and Kaga send Val groups 1 and 2. Soryu and Hiryu send Kate group 1 with bombs. Each deck sends Zero group 1 as escort. |
| US concentrated and two-one | 7 and 28 | At 56.25 Midway PBY 1 follows Tone. Midway SBD, Vindicator, Avenger, Marauder and Wildcat escort leave for Tone at 62.25. Both Fortress groups receive Akagi at 60.25 and depart at 66.25. |
| US separated and two-one | 1642 and 42 | Same Midway response. Both Yorktown SBDs also receive Tone at 56.25 and depart at 62.25. |

- The Japanese search groups leave separately at 6.25 from Akagi, Kaga, Soryu, Tone and Chikuma. Tone's second E13A waits until 30. The US starts with two PBY groups airborne. The third and Enterprise's scout depart at 6.25. Hornet and Yorktown send their scouts at 66.25.
- During the first eight minutes the ceiling counts existing commitments. A seventh eligible section cannot slip through. At exactly 8 the damage assessment applies. Seven assessed installation points permit two groups. A destroyed field draws none. The 4/3 control commits all 13 Japanese strike groups.
- The [computer adapter](https://github.com/Eskivoski/Core/blob/ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99/server/adapters/midway-1942/computer.cjs) uses origin even after a diversion. With Akagi closed, an Akagi Val lands on Soryu at 0.25, completes service and departs for Midway at 66. Soryu's own Vals remain in reserve.

### Report window, readiness and target switching

A naval report starts six minutes of preparation on an operational deck. A ready reserve needs at least one minute to launch. Only an identified carrier qualifies for the reserve. Both computer seats can evaluate an ordinary strike from the reported position and velocity through age 16. At 16.25 the AI ignores the report. Contact memory independently expires at 30. A holding wave needs a live replacement and must return if none qualifies. A remembered position alone cannot trigger weapon release.

**Seed 1642, US passive.** Japan starts preparation at 148.25. The Enterprise report becomes a carrier fix at 149.50 and goes stale after 164.25. At 172.25 Akagi orders its Kate and first Zero to Enterprise. The Kate leaves at 173.25, the Zero at 178.25. At 280.25 the carrier is live again. Both Kaga Kates and both Val groups from each of Soryu and Hiryu leave at 286.25. The first Kate drops at level zero at 281.25. These reserve orders and departures match the HTML. Both games finish JP 33 / US 20. The prior 6/5 input scored JP 28 / US 0.

**Failure controls.** A disabled deck clears preparation. Reopening at 8.25 schedules a fresh departure for 14.25. A confirmed sinking during preparation cancels that order. The private preparation clock survives a valid checkpoint and is absent from both seat projections and the public engine. Malformed clocks fail recovery. A firing tick at 336.25 on seed 7 exposed different AI orders after the roster was reversed. Computer decisions now consume the same scenario order as detection and launch.

### Deck and AA controls with Japan passive

| Seed | US before #201 | US after #201 | US after #203 | First RNG divergence across #201 |
| --- | ---: | ---: | ---: | --- |
| 1642 | 48 | 45 | 45 | 123 at Akagi, two Midway Fortress groups, three losses |
| 42 | 48 | 35 | 35 | 133 at Tone, Midway SBD, Vindicator, Avenger and Marauder, five losses |

- The deck control replays `713de0f88ecb4d62453a30ad956ed1eff14d8e87` and `52e08f44fcaba71b6f70aa9b1ac88474f0159940`. At 56.25 the first Yorktown SBD's margin changes from −71.766 to +17.636 equivalent NM. Removing Midway from a detached forecast restores −71.766. Outbound ETA stays 121.639 minutes and fuel cost 239.565 equivalent NM. Neither group launched on the earlier revision. With the new recovery option both launch at 62.25. The US score changes from 35 to 48.
- In the current run the two Yorktown groups enter service at Midway at 241 and 241.50 for 1642. For 42 both hold at 133, receive return orders at 136.25 and enter service on Yorktown at 204.25.
- The AA control uses `04c3ab490277c0a0deb52b7248f0d17f62069768` and `67e73e2ff59045acdcdcbb50d4ab652b098c81ee`. The latter and #203 have identical RNG states after every step on both seeds. The entire audit matches on 42. On 1642 the only changed order is at 312.25. Both Enterprise SBDs select a 3.25-minute Soryu report instead of Chikuma, matching v.07. The HTML finishes with US 51, so this is not full-game equivalence.
- **Carry seed 7 to [M07-26](../Scenarios/Midway-v07-26-balance.md).** At 300.25 the two Enterprise SBDs switch from Chikuma to a 5.5-minute Akagi report. The US result changes from 48 to 70, matching the HTML. This is a consequence of the common report window. No scoring, combat or balance coefficient changed.

### Minimal escort case and combat limits

The [six-element fixture](https://github.com/Eskivoski/Core/blob/ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99/tests/midway-v07-ai.test.cjs) uses seed 42. At level zero, place a Val and Kate in the same package at (150,140) and (158,140), one Wildcat interceptor on each, Akagi's Zero at (154,140) and Kaga's Zero at (146,140). Reverse only the two escort entries in the flight collection.

| First escort | Val cover | Kate cover |
| --- | --- | --- |
| Akagi | Akagi | None |
| Kaga | Kaga | Akagi |

The mirrored US SBD/TBD case gives the same one-versus-two coverage. Two interceptors targeting the same element start one engagement. A high or empty escort cannot join. The first-eligible resolver remains order-dependent. [COMBAT](https://github.com/Eskivoski/Core/blob/ebc24cfb1321c5c92f4d83b4cb2395c17e0f5d99/docs/master/COMBAT.md) owns allocation and penetration proposals.

The Zero must reach the Catalina's level. With 1.5 minutes of ammunition it fights for 1.5 and returns empty. The tests exercise the existing 0.6 matchup factor and 60% scout cap separately. A Kate cannot exchange bombs and torpedoes in flight. Its torpedo requires a live ship fix and level zero.

### Verification

Local suites overlap. No checks were skipped.

| Run | Passed | Coverage |
| --- | ---: | --- |
| M07-14 | 15/15 | 11 focused tests and four comparisons with the HTML and historical Core revisions |
| M07-13 | 21/21 | 1,500 allocations, 18,720 steps, 516 checkpoint checks, 96 firing ticks repeated with reversed traversal, 97 rolls and 184 losses |
| Focused | 153/153 | Coordination, flight, deck, search, map, roster, mission, protocol and transport |
| Compatibility | 46/46 | Archived rooms, organization, replay, historical and isolated 5/4 readers |
| V05 | 7/7 | Reproducible source, private runtime and asset inventory |
| Midway | 249/249 | Exported Library and verified private runtime |

The source contains 648 files, manifest SHA-256 `5ea6a3c57d817754a1c10b7b9762164fffe6ff721032e66dd2a436ebc0a273c5`. The private runtime contains 143 files, manifest SHA-256 `f608d9403921f380bff3b6d81af80a11da41aea25e9e668c010e147c93e7e61c`.

A separate full E01 comparison with #201 at seed 1642 matched every state across 1,680 steps per seat and both complete 421-frame replays. Results remain JP 28 / US 0 with the US passive and JP 0 / US 37 with Japan passive.

### Reproduce

Use Node 24, PowerShell 7, Git with the four historical Core commits above, tar and the sibling checkouts at the listed revisions. Run from Core.

```powershell
$env:CORE_DIR = $PWD.Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_COORDINATION_DIR = $env:COORDINATION_DIR
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
node --test --test-concurrency=2 tests/midway-v07-ai.test.cjs tests/midway-v07-ai.cjs
node --test --test-concurrency=2 tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs
```

To repeat the landing trace for both seeds, run the following from the same directory.

```powershell
@'
const M = require("./server/adapters/midway-1942/simulation.cjs").createMapPreview(process.env.LIBRARY_DIR).engine
for (const seed of [1642, 42]) {
  const s = M.create({ human: "jp", computerSide: "us" })
  s.randomState = seed
  M.start(s)
  const previous = {}
  while (s.phase === "play") {
    M.tick(s)
    for (const id of ["yorktown-sbd-1", "yorktown-sbd-2"]) {
      const g = s.flights[id]
      const key = [g.state, g.order?.kind, g.order?.target, g.base].join("/")
      if (key !== previous[id]) console.log(seed, s.time, id, key)
      previous[id] = key
    }
  }
}
'@ | node
```

Follow [M07-09](Midway-v07-09-flight.md#reproduce) for archive and browser prerequisites, [M07-12](Midway-v07-12-coordination.md#reproduce) for focused and compatibility runs, then [M07-15](../Library/Midway-v07-15-assets.md#reproduce) and M07-09 for verification, V05 and the exported Midway suite.

### Boundaries

The reviewed E02 drafts remain references. The shared Library balance file supplies active E01 data, so the new assignment table stays in the server adapter behind rules 5. The 6/5 preview stays isolated. No changes to the room catalog, live data, earlier formats, UI, v.08 palette, media distribution or deployment. Passive games and controlled fixtures do not establish balance or human acceptance.

### Central verification

[Core #203](https://github.com/Eskivoski/Core/pull/203) at [`10c0b125`](https://github.com/Eskivoski/Core/commit/10c0b1254bb325570b54e211b6d51a6a5b0cd637) and [Coordination #66](https://github.com/Eskivoski/Coordination/pull/66) at [`c5a6f0d3`](https://github.com/Eskivoski/Coordination/commit/c5a6f0d3243e90fe31f894c005de1db87e99951a) are on main. The combined tree `2b562c1e5607f5ed6089bd2f0231c4c4cb507c69` passed all 249 Midway tests, eight explicit AI and target-fire comparisons and seven packaging tests. The E01 demo and full games on both seats matched the preceding tree across 18,720 generator steps and 468 full-state comparisons for seeds 1642, 7 and 42. The [full-game comparison](../Scenarios/Midway-v07-26-balance.md#opening-raid-control) identified a pre-existing [naval classification difference](Midway-v07-22-reports.md#naval-contact-identification). The first-eligible escort dependency remains open for combat design. E01 remains active. No deployment.

### M07-26 follow-up · Armed interceptors after a kill

[Core #212](https://github.com/Eskivoski/Core/pull/212) at [`bce187f1`](https://github.com/Eskivoski/Core/commit/bce187f138cd77e4bac122bd8f0334b7349a7192) follows up on [#16](https://github.com/Eskivoski/Coordination/issues/16) and [#28](https://github.com/Eskivoski/Coordination/issues/28). It brings [Core #213](https://github.com/Eskivoski/Core/commit/93c9e6caba5388c78e5ee35731db774d19a330af) into the [orbit branch](https://github.com/Eskivoski/Core/commit/edaeddab9e5adc48f70c7167ae443b5989fee52c). The conflict resolution keeps the release checks for 7 and 1942 alongside the orbit checks for 42 and 627 in balance, and preserves all four updated identification rows (7, 42, 1642, 1942). Both files match the isolated rehearsal. The comparisons use [Library #56](https://github.com/Eskivoski/Library/commit/756fb4254fc48a981fe9a844769a2a8247d23631) and the [pinned HTML](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/tests/midway-v07-reference-engine.cjs). [Core #211](https://github.com/Eskivoski/Core/commit/27027504ec900cc264de6d78a59c36063c5d4f36) and the [published sample](../Scenarios/Midway-v07-26-balance.md) remain the historical baseline.

**Cause.** With the US passive on seed 42, `kaga-zero-2` leaves patrol at 332.25 to intercept `midway-pby-1-1-1`. At 333 the Catalina is lost. Both engines have rolled 1 and 0, and the Zero has 9.25 minutes of ammunition. The [inherited branch](https://github.com/Eskivoski/Core/blob/27027504ec900cc264de6d78a59c36063c5d4f36/engine/modules/aeronaval/midway-engine.js#L2526-L2548) restored the element to patrol while the group still targeted the lost aircraft. This made the Zero eligible for another [computer assignment](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/server/adapters/midway-1942/computer.cjs#L161-L188). No documented exception to the HTML rule was found. The [one-line change](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/engine/modules/aeronaval/midway-engine.js#L2526-L2548) lets rules 5 put the element and group in orbit. A surviving target keeps the interception active while ammunition lasts. An empty fighter returns. E01 retains the earlier behavior.

**Trace.** Kaga now stays in orbit at 340.25. Only Hiryu fights at 340.5 in both engines, with two zero rolls instead of four on #211. The generators match through 341.5. Hiryu fights `midway-pby-2` at 341.75 here and 342.25 in the HTML, with rolls 1 and 0. The random states agree again at 342.25. Midway takes one hit from `hiryu-kate-1` at 344.25 instead of two. It retains five installation points at 420 and never closes. Core records 35 air combats and the HTML records 31. The orbit change leaves movement, pursuit cleanup, coefficients and versions untouched. The only AA changes come from #213.

| Full game, US passive | #211 JP / US | Orbit only JP / US | HTML JP / US | First different random state after the change |
| --- | ---: | ---: | ---: | ---: |
| 42 | 24 / 0 | 0 / 20 | 0 / 20 | 341.75 |
| 627 | 10 / 10 | 21 / 0 | 21 / 0 | 337.5 |
| 2026 | 0 / 20 | 25 / 0 | 25 / 0 | 74.5 |
| 1642 | 33 / 20 | 33 / 20 | 33 / 20 | None through 420 |

The orbit change alone increased exact score matches from five to eight in ten full games with the US passive. Seeds 7 and 1942 retain their #211 differences in this isolated change. The [balance checks](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/tests/midway-v07-balance.cjs) preserve the separate draw-margin and shared-wave assertions. The [direct interception test](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/tests/midway-v07-ai.test.cjs#L316-L343) fails on the original engine and passes with the change.

**Identification.** The explicit [14-game comparison](https://github.com/Eskivoski/Core/blob/bce187f138cd77e4bac122bd8f0334b7349a7192/tests/midway-v07-identification.cjs#L24-L32) initially stopped on US-passive 1642. The old 340.75 difference disappears. The test now requires matching random states at every quarter minute through 420. The first different order target is still at 380.25 for `kaga-kate-1`. On 42 the historical, current and HTML scores are 24 / 0, 0 / 20 and 0 / 20. Both rows keep the original historical and HTML columns. All 14 comparisons passed.

**Combined checks.** The first different random states occur at 345.5 for 7, 341.75 for 42 and 343.75 for 1942. Final scores match the HTML at 0 / 20, 0 / 20 and 21 / 0 respectively. At 344.25 on 1942, the combined engine still records two hits and two AA losses against three hits and one loss in the HTML, leaving 10 vs 5 installation points. Both games close Midway for 58.25 minutes.

**Verification on `bce187f1`.** The five commands below passed 38, 67, 22, 46 and 3 tests respectively. The first includes all 14 identification comparisons in one test. On seed 42, binary recovery at 332.75, 333, 340.25, 340.5, 341.75, 342.25 and 420 reproduced the full 421-frame replay. Both E01 seats on 1642 matched #211 across 3,360 full-state comparisons and two replays. Historical checks include older readers and draft 5/4 isolation. E01 4/3 remains active. Central review owns the next measurement run.

#### Reproduce the interception checks

Run from Core on Node 24 with the [M07-24 prerequisites](Midway-v07-24-persistence.md#reproduce). Use a Library Git checkout at `756fb4254fc48a981fe9a844769a2a8247d23631`, set `LIBRARY_DIR` to it and `COORDINATION_DIR` to the adjacent Coordination checkout. The HTML reference is blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. Keep the history objects and archive fixtures available.

```powershell
node --test --test-concurrency=2 tests/midway-v07-balance.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-identification.cjs
node --test --test-concurrency=2 tests/midway-v07-ai.cjs tests/midway-v07-antiaircraft.cjs tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs tests/midway-v17-missions.test.cjs tests/midway-v17-flight.test.cjs tests/midway-v07-identification.test.cjs
node --test --test-concurrency=1 tests/midway-v07-persistence.test.cjs tests/midway-v07-persistence.cjs tests/v02-midway-recovery.test.cjs tests/t06b-recovery.test.cjs tests/midway-edition.test.cjs
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
node --test --test-concurrency=1 tests/midway-v07-balance-history.cjs
```

#### Central follow-up verification

[Core #212](https://github.com/Eskivoski/Core/pull/212) at [`a57cfce9`](https://github.com/Eskivoski/Core/commit/a57cfce926f5d234c0738eec92c3f4ce4b5d02d3) and [Coordination #81](https://github.com/Eskivoski/Coordination/pull/81) at [`1adf8990`](https://github.com/Eskivoski/Coordination/commit/1adf89906e6e4a52cc8088d0fd04aabda1841184) are integrated. Central review tested `bce187f1` with the [AA change](Midway-v07-13-antiaircraft.md#central-follow-up-verification), Library `756fb425`, Website `cdb67e4d` and Coordination `aff47eef`. All 85 focused checks passed. The 679 source and 143 runtime files matched the reviewed builds after integration.

For each of the ten [sample seeds](../Scenarios/Midway-v07-26-balance.md) on both passive sides, we advanced the full game and pinned HTML by quarter minutes through minute 420. We compared both final scores, the first different random state and the first difference in ship health or installation points. Exact score matches rose from 15 of 20 on Core #211 to 20 of 20. Eleven games still differed in random state at some point. US-passive 1942 still had 10 installation points versus 5 at 344.25. These runs do not establish full simulation parity or replace human review.

#### Combat movement and scout pursuit follow-up

[Core #215](https://github.com/Eskivoski/Core/pull/215) follows up on [#28](https://github.com/Eskivoski/Coordination/issues/28), [#16](https://github.com/Eskivoski/Coordination/issues/16) and [#11](https://github.com/Eskivoski/Coordination/issues/11). The baseline is Core `a57cfce9` with Library `756fb425`. The two rules 5 transitions belong together. Each element already engaged on its flight turn drifts once. Combat resolution charges elapsed fuel and ammunition. An armed interceptor that fought a surviving scout keeps the target and discards its temporary diversion. Without a saved order the six-minute pursuit clock cannot restart.

On US-passive 42, changing movement alone restores the earlier patrol at 350.5 and misses the HTML encounter at 351.25. On the paired change Soryu Zero 2 keeps its target and resolves that encounter at 351.25. The measurements above remain historical evidence.

The ten [sample seeds](../Scenarios/Midway-v07-26-balance.md) on both passive sides now match the pinned HTML on every quarter-minute random state, aircraft count per group, base HP and installation count through minute 420. The number of games with matching random states throughout rose from 9/20 to 20/20. All 20 final scores, winners and Midway closure times agree. This checks 33,600 paired steps. No 480-game sample or historical measurements were replaced.

| US passive | No combat rolls at | Next resolution and control | Air combats | Final RNG state | JP/US |
| --- | --- | --- | ---: | ---: | ---: |
| 7 | 345.5 | Kaga Zero 2 at 346, rolls 0 and 0 | 7 | 1944295614 | 0/20 |
| 42 | 341.75 | Hiryu Zero 1 at 342.25, rolls 1 and 0. Soryu Zero 2 at 351.25, rolls 0 and 0 | 31 | 1680954561 | 0/20 |
| 1942 | 343.75 and 344 | At 344.25, rolls 0, 0, 1 and 3. Soryu Kate 1 takes one AA loss and scores three hits, leaving 5 installation points | 30 | 4208299141 | 21/0 |

Two order targets still differ in the 14-game identification check. In both `a57cfce9` and this branch, US-passive 13 at 284.25 and 1642 at 380.25 show `kaga-kate-1` ordered to return while the HTML retains its attack order on Enterprise. The group has already struck at 281.5 and 379.75 respectively. All three simulations mark the load spent, the element returning and the carrier sunk. The order difference ends at service at 385.75 on 13 and lasts through 420 on 1642. The measured agreement does not imply identical orders or cover active play.

Verified [Core `55ed30af`](https://github.com/Eskivoski/Core/commit/55ed30afe0b1a78d3029ca65ac986659f1163630) on `a57cfce9` with Library `756fb425` and Coordination `7717adab`. The engine is unchanged since `fb2bd3c7`. This branch starts before Core #214. Central review owns the combined check.

The [five commands above](#reproduce-the-interception-checks) also apply to this revision. Running those files sequentially on Node 24.24.0 passed 43 focused checks, 67 flight and AI checks, 22 persistence and recovery checks, 46 compatibility checks and 3 historical sample tests (181/181). The focused checks include fuel on entry and exit, the exact reserve threshold, a surviving scout, the six-minute limit without combat, contact loss before and after combat and the E01 transitions. One AA test used an empty engagement. Giving that stationary test engagement zero velocity restored the original eligibility assertion. No AA behavior or expected losses changed.

Local binary reloads at 12 checkpoints on 42 and 5 on 1942 reproduced uninterrupted play and both 421-frame replays. Against the base, E01 4/3 on 1642 matched both seats over 3,360 full-state comparisons and two replays. The historical #211 and #212 packages remain available at their recorded revisions. The [#83 comparison](https://github.com/Eskivoski/Coordination/pull/83) is separate.

<details>
<summary>Repeat the 20 passive games from Core using the same prerequisites and Node 24</summary>

```powershell
@'
const assert = require("node:assert/strict");
const { seeds } = require("./scripts/midway-edition-sample.cjs");
const { createMapPreview } = require("./server/adapters/midway-1942/simulation.cjs");
const engines = [createMapPreview(process.env.LIBRARY_DIR).engine, require("./tests/midway-v07-reference-engine.cjs")];
assert.equal(seeds.length, 10);
for (const human of ["us", "jp"]) for (const seed of seeds) {
  const games = engines.map(m => {
    const s = m.create({ human, computerSide: m.other(human) });
    s.randomState = seed;
    assert.ok(m.start(s));
    return s;
  });
  const [a, b] = games;
  for (let step = 1; step <= 1680; step++) {
    engines.forEach((m, i) => m.tick(games[i]));
    assert.equal(a.time, step / 4);
    assert.equal(b.time, a.time);
    assert.equal(a.randomState, b.randomState);
    for (const id of Object.keys(a.flights)) assert.equal(a.flights[id].count, b.flights[id].count);
    for (const id of Object.keys(a.bases)) {
      assert.equal(a.bases[id].hp, b.bases[id].hp);
      assert.equal(a.bases[id].installations, b.bases[id].installations);
    }
  }
  const outcome = s => [s.results.jp, s.results.us, s.results.winner, s.bases.midway.closedTime];
  assert.equal(a.phase, "end");
  assert.equal(b.phase, "end");
  assert.deepEqual(outcome(a), outcome(b));
  console.log(human, seed, outcome(a));
}
'@ | node -
```

</details>

#### Central verification after board retirement

[Core #215](https://github.com/Eskivoski/Core/pull/215) at [`a85ad47c`](https://github.com/Eskivoski/Core/commit/a85ad47cfb24962fbace1760f52209eeea56dfa1) and [Coordination #84](https://github.com/Eskivoski/Coordination/pull/84) at [`9fe52d49`](https://github.com/Eskivoski/Coordination/commit/9fe52d49205e94e43cacd87853f4881e5bede6ec) are integrated. Central review combined Core `55ed30af` with [the single board](Midway-v07-27-retirement.md#central-verification) at `b99e55eb`, Library `756fb425` and Website `cdb67e4d`. All 90 focused checks and five installed package checks passed without skips. The integrated tree matched the tested combination. All 651 source files and 170 runtime files matched the reviewed exports. Only the engine changed in the runtime relative to Core #214.

The 20 passive games matched the reference on final scores, winners and Midway closure time. Across 33,600 paired steps, random state, aircraft counts by group, base HP and installations matched. The return order differences on US-passive 13 and 1642 above remain visible. Review those orders with the two seats. [Balance measurements](../Scenarios/Midway-v07-26-balance.md) are complete. Record player decisions during the [production website review](https://github.com/Eskivoski/Coordination/issues/97). E01 remains selected.

### Return follow-up

[Core #218](https://github.com/Eskivoski/Core/pull/218) at [`338fdbc7`](https://github.com/Eskivoski/Core/commit/338fdbc7d3c4b3afa090fe98c7f8487a49973fc1) passed the [combined return checks](../Scenarios/Midway-v07-26-balance.md#combined-return-checks). An ordinary wave recall leaves a spent group already returning eligible for wave escort. A plotted withdrawal can still include that group. Kaga Kate 1 retained its original attack order while returning on 13 and 1642. See the redirect check below.

### Redirect verification

[Core #220](https://github.com/Eskivoski/Core/pull/220) at [`04a118cb`](https://github.com/Eskivoski/Core/commit/04a118cbdca6793ae6da2f886d401df335c7565d) uses simulation order for the selected 6/5 wave, including the command receipt, audit IDs and AI reports. It leaves the stored flight dictionary intact. The manual check selects each of two members in turn, distinguishes deployment order from ID order and retains the old E01 behavior. The [combined evidence](../Scenarios/Midway-v07-26-balance.md#redirect-and-sample-verification) includes the private recovery case.
