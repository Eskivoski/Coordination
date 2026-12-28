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
