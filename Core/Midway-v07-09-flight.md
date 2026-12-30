# M07-09 · Unify fuel, speed, route and return forecasts

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #11](https://github.com/Eskivoski/Coordination/issues/11) |
| Work area | Core · C |
| Scope | Core · engine/modules/aeronaval/{midway-engine,flight-operations}.js and simulation.cjs |
| Requires | [07](../Units/Midway-v07-07-profiles.md) · [08](../Units/Midway-v07-08-roster.md) |
| Unlocks | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) |
| Related work | [Core #162](https://github.com/Eskivoski/Core/pull/162) · [Library #39](https://github.com/Eskivoski/Library/pull/39) |

## Goal

Match the v.07 distance budget in both forecasts and execution.

## Implementation

Use explicit cruise, maximum, 90% maximum while climbing at high power, level factors 1.10/1/0.90 and a 1.15 fast cost per NM. Derive fuel from distance and the five-minute reserve from applicable performance. Audit speed caps, climb/descent, interception, waiting, torpedo approach, escort and moving-deck recovery. Keep E01's minute budget separate.

## Acceptance criteria

- [x] For every type compare one cruise leg, a sprint and a level transition with a stepped flight.
- [x] Add mixed-speed, missed-intercept, low torpedo run, return with a turning carrier and fuel either side of reserve.
- [x] Explain any forecast error exceeding one 0.25-minute step.
- [x] Re-run E01 flight tests.

## Handoff

Use the staged profiles and 566-aircraft roster for offline 6/5 forecasts. The parallel board work consumes read-only data.

[Core #193](https://github.com/Eskivoski/Core/pull/193) implements [Eskivoski/Coordination#11](https://github.com/Eskivoski/Coordination/issues/11). [Central review](../Scenarios/Midway-v07.md#review-and-handoff) verified the combined trees and both parents of [Core 713de0f](https://github.com/Eskivoski/Core/commit/713de0f88ecb4d62453a30ad956ed1eff14d8e87) and [Coordination #51 at ddd1510](https://github.com/Eskivoski/Coordination/commit/ddd1510464d893de64856ec59e138de7ab2cb10d).

| Input | Integrated revision | Tested output |
| --- | --- | --- |
| Core | `b1b544b10bf88be08ff8a077128159f7b0d6fbe0` | [`21c6380b792bc42f469c4c9785da17be232192e1`](https://github.com/Eskivoski/Core/commit/21c6380b792bc42f469c4c9785da17be232192e1) |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` | Unchanged |
| Coordination | `5d65dae4045bd9e4d87de430ac10e44e6c49f5c1` | Flight evidence only |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Unchanged, used by V05 |

The inputs include M07-07, M07-08 and M07-15. The third script of the [reference HTML](../Midway%20Dec%2027%20v.07.html) comes from Git blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. The loader checks SHA-256 `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9` before exposing private calculation functions inside an isolated test. [Core #162](https://github.com/Eskivoski/Core/pull/162) at `ed5a7d17e4919794d3f054f56b58454e75ed758a` and [Library #39](https://github.com/Eskivoski/Library/pull/39) at `6c757a5751b881efee65f28f7e0439d2fbab68f8` were draft references. Their 5/4 identities, data readers and UI remain separate.

### Flight model

Only `createMapPreview` resolves the 16 profiles against the 57 deployed groups and includes them in the frozen 6/5 definition `c76f8d2a64bc3d146de76f02a8680077aaca888881ce340ba171209d63833b9d`. Full strength is 566 aircraft. Changing one cruise speed changes the digest. Missing profiles fail validation. The active catalog still uses E01 4/3, 558 aircraft and `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. Its Catalina retains 360 medium-cruise minutes. The preview Catalina has 700 equivalent NM and starts its dispersed patrol with 673.05 NM after 15 minutes at 98 knots and low level.

- Cruise uses the profile's cruise knots. Fast flight uses maximum knots, reduced to 90% during a climb. Cost per NM is 1.10, 1 or 0.90 by level, multiplied by 1.15 at high power. Rate per minute uses the effective speed after formation limits. Five minutes of reserve use the arrival rate, including any runway wait.
- Each member pays its own rate before the meeting, including time spent holding. A partial meeting step splits at the departure instant. The shared forecast follows changes in the slowest member's speed. Within three NM, an escort follows its anchor's speed. An ordinary strike paces its strikers. A released coordinated order also respects a slower active escort and drops the cap when it returns or is lost. That last check stages the released order directly. M07-12 owns scheduling and decisions.
- Interception uses visible position, motion and reported level. A failed crossing yields an infinite trip. Patrol and computer fuel checks include combat power and available ammunition. The public script test forecasts a visible order with no hidden aircraft or simulation methods. The two forecast consumers in `computer.cjs` now price fuel in the selected model. Raid policy belongs to M07-14.

### Measured results

[Reference comparisons](https://github.com/Eskivoski/Core/blob/21c6380b792bc42f469c4c9785da17be232192e1/tests/midway-v07-flight.cjs) use a 33.25 NM route, a six-minute launch, the same initial positions and seed 1642. Each type flies once at low cruise, once at low maximum and once climbing two levels at high power. All **48** forecasts match the reference ETA and fuel. Level, position and remaining fuel agree at every 0.25-minute step through the 0.3 NM waypoint tolerance. The largest absolute arrival errors in minutes were 0.1549 in cruise, 0.1383 at maximum and 0.1182 while climbing. The test emits all 16 triples of errors.

| Additional case | Forecast, minutes | Observed, minutes | Check |
| --- | ---: | ---: | --- |
| Wildcat recovery after two carrier turns | 11.82691 | 12 | Same touchdown tick and fuel as v.07, maximum power clears on landing |
| Mixed Wildcat and TBD route including launch | 23.75510 | 24 | Individual holding cost, fractional meeting step, shared 98 knots and stable return margin |
| Visual Zero interception | 0.68504 | 0.75 in range, 1 engagement | Matching altitude, combat fuel and ammunition |
| Interception one level higher | 3 | 3.25 engagement | No early combat, break off at recovery reserve |
| TBD via waypoint against Akagi | 6.97959 | 7 in range, 7.25 release | Both descent levels traversed, torpedo released at level zero |
| Moving transfer from Enterprise to Hornet | 21 | 21 | Preparation projects both decks, the landing tick consumes no airborne fuel |

**Timing differences.** The contact forecast measures entry into the 2.8 NM interception or 1.6 NM strike radius. Both engines test that condition before the next movement. Relative to the forecast, engagement occurs 0.31496 minutes later and torpedo release 0.27041 minutes later. Each includes the 0.25-minute action step after the first in-range sample. Neither flight arrives more than one step late. The transfer's final landing check saves one step of fuel against a continuous leg.

**Reference defect.** On a first Kate route with a torpedo selected and no previous payload, HTML line 2681 passes the state to `strikePayload` as the group. The resulting access to `TYPES[g.type].role` throws. One test reproduces this failure and verifies acceptance in Core. The 48-leg comparison preloads the same torpedo on the Kate in each engine to isolate flight from load selection. The reference file remains untouched.

Additional checks cover a faster receding radar contact, pursuit over 16 steps without engagement, an eight-NM escort join, a blocked runway with 12 minutes to reopening, an unfinished climb and fuel 0.001 NM below, exactly at and 0.001 NM above the return threshold. At or below the threshold both engines return immediately. M07-10 owns deck space and queue rules.

### Compatibility and packaging

- The focused suite passed 83/83 and the compatibility run passed 46/46. The suites overlap. No checks were skipped.
- The first Midway run passed 177/178. Git converted the two SVG flags from LF to CRLF in the Windows checkout. The US flag grew from 2,822 to 2,878 bytes and the Japanese flag from 155 to 159. Removing only CRLF conversion restored both expected byte sequences. The packaged asset checks passed 3/3 with the raw Library export. The full Midway rerun passed 178/178 with that export, Chrome and the IC 004 fixtures.
- Original and organized rooms retained their 1/1 and 2/2 formats through catalog reversal, the first 80 continuation ticks, final state and replay. The three original #136 checkpoints at minutes 2, 8 and 25 matched the released reader. Draft 5/4 checkpoints ran only with their original packages. The historical air scenario also passed.
- With seed 1642 and a passive US then Japanese seat, E01 ended at minute 420 with JP 28 / US 0 and JP 0 / US 37 respectively. Offline 6/5 reached minute 420 after 1,680 steps with JP 28 / US 0 and JP 0 / US 35. Both 6/5 demos reached minute 360 after 1,440 steps with JP 0 / US 20. The four candidate runs checked finite positions and bounded fuel throughout. These runs exercise flight under the current AI. Search, deck policy, coordinated orders, AA and AI still have separate migration tasks.
- V05 passed 7/7. Clean exports reproduced the 612-file source manifest `a0ac5f3537e8f8accf986355b47e69561a2143a35969f3167c0cf3e0ed6db420` and 142-file runtime manifest `607d9e281a19d678af57521b741b3f12c43dd2078d75b06b1cbdb8daf0a092b4`. All 107 inventory hashes and runtime inclusion decisions matched. The packaged catalog loaded E01. Candidate data stayed source-only.
- No paths overlap with [Core #192](https://github.com/Eskivoski/Core/pull/192) at `812b3d2329d8b228fc6dbc58a6a327dccea6fd21`. The isolated combination produced tree `115f615565614934c3ca676106981834d3b3d8d0`. Protocol and flight checks passed 37/37, followed by 1/1 board comparison with 65 language and viewport combinations using detached 4/3 seat models. No board edits, 6/5 room reader or writer, public activation or deployment.

### Central verification

The combination with [M07-16](Midway-v07-16-shell.md) passed 178/178 Midway tests, 73/73 focused checks, 18/18 archive, historical air and transport checks, and 7/7 packaging checks. The suites overlap. Twelve additional offline games across both seats, full and demo modes, and seeds 1642, 1 and 77 reached the end. Airborne positions and fuel stayed finite. Sampling active orders every eight ticks yielded 20,393 estimates without NaN values in ETA, fuel cost or return margin.

The integrated source and runtime exports reproduced every tested file hash. Source had 618 files with manifest SHA-256 `1a4d2a2b736952014f9187f7a4fc943d9864a0b0b9555f3c043ed258a167334a`. Runtime had 142 files with manifest SHA-256 `4d9ec11730bbe5599355271a5c85c5f4e3bc8a65bc0f63bc0a4087c1ac46c28a`. The final flight and asset checks passed 36/36. E01 remains active. No deployment took place.

### Reproduce

Use Node 24, Git and PowerShell 7 from Core at the pins above. Place Library, Coordination and Website alongside it. Set `NODE_PATH` for Playwright and `CHROME_BIN` to Chrome. Use the [profile baseline recipe](../Units/Midway-v07-07-profiles.md#reproduce) for `M07_BASELINE_LIBRARY_DIR` and the [archive recipe](https://github.com/Eskivoski/Core/blob/21c6380b792bc42f469c4c9785da17be232192e1/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) for `M07_ARCHIVES` and `M05_ORIGINAL_LIBRARY`. Point `MIDWAY_LEGACY_SERVER` to the extracted IC 004 server and `M07_WAVE_FIXTURES` to the original three #136 binaries. Omitting the latter regenerates the checkpoints.

```powershell
$env:CORE_DIR = (Get-Location).Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_COORDINATION_DIR = $env:COORDINATION_DIR
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
node --test --test-concurrency=2 tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-map.test.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v17-flight.test.cjs tests/midway-v17-missions.test.cjs tests/midway-air-rendezvous.test.cjs
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
```

Follow the [M07-15 export recipe](../Library/Midway-v07-15-assets.md#reproduce) through `midway-release.cjs verify` at these heads. Set `$website = $env:WEBSITE_DIR` and use two fresh absolute paths for `$source` and `$runtime`. Continue below to use Git checkouts for V05 and the exported Library bytes for Midway. This avoids checkout line-ending conversions on Windows.

```powershell
$env:V05_CORE_GIT = $env:CORE_DIR
$env:V05_LIBRARY_GIT = $env:LIBRARY_DIR
$env:V05_WEBSITE_GIT = $env:WEBSITE_DIR
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = '1'
$env:LIBRARY_DIR = Join-Path $source Library
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
```

For the independent combination, fetch Core #192 and use the exact head above. Keep the same Library and Coordination paths. The combined test uses a temporary archive and writes models and comparison screenshots only to the local lab.

```powershell
$lab = Join-Path ([IO.Path]::GetTempPath()) ("m07-09-" + [guid]::NewGuid())
$env:CORE_DIR = (New-Item -ItemType Directory -Path "$lab/Core" -Force).FullName
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory -Path "$lab/models").FullName
$env:M07_BOARD_OUTPUT = "$lab/screens"
$tree = git merge-tree --write-tree HEAD 812b3d2329d8b228fc6dbc58a6a327dccea6fd21
if ($LASTEXITCODE) { throw 'Combination conflict' }
git -c core.autocrlf=false archive --format=tar --output="$lab/Core.tar" $tree
tar -xf "$lab/Core.tar" -C $env:CORE_DIR
Set-Location $env:CORE_DIR
node --test --test-concurrency=2 tests/midway-board-protocol.test.cjs tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs
if ($LASTEXITCODE) { throw 'Flight or board protocol checks failed' }
node --test tests/midway-v07-board.cjs
```

### Return follow-up

[Core #217](https://github.com/Eskivoski/Core/pull/217) at [`fd045a89`](https://github.com/Eskivoski/Core/commit/fd045a89ae210d400c6810861d49eff388742042) passed the [combined return checks](../Scenarios/Midway-v07-26-balance.md#combined-return-checks). A diverted, armed wave waiting after target loss can use the launch field for its reserve if that field is compatible, available and has capacity. On seed 7 with Japan passive, Yorktown SBD 2 now waits through 396 and returns at 396.25. An automatic diversion still preserves the assigned carrier.
