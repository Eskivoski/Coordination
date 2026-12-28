# M07-11 · Port the search fan and preserve the route endpoint

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #13](https://github.com/Eskivoski/Coordination/issues/13) |
| Work area | Core · C |
| Scope | Core · midway-engine.js searchPlan, searchPreview, scouting and route estimates |
| Requires | [09](../Core/Midway-v07-09-flight.md) |
| Unlocks | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| Related work | [Core #161](https://github.com/Eskivoski/Core/pull/161) · [Core #162](https://github.com/Eskivoski/Core/pull/162) |

## Goal

Adopt the v.07 headings and fan while fixing the reproduced central-track loss.

## Implementation

Reproduce the six-aircraft reversal in the audit first. Compute executable tracks and heading in one helper shared by preview, estimates and simulation. Replace only a synthetic offset point. Insert the fan ahead of a real waypoint when needed. Preserve the already-dispersed opening exception, bounds and coverage envelope.

## Acceptance criteria

- [x] Start at (100,100) heading east with six PBYs and request (50,100).
- [x] All three tracks retain their intended end, including (50,100) for the centre.
- [x] Check 1, 2, 4, 5 and 6 aircraft, a second order, no heading, turns, edge clamps and values either side of cosine 0.15.
- [x] Compare before and after reload.

## Handoff

[Core #194](https://github.com/Eskivoski/Core/pull/194) implements [Eskivoski/Coordination#13](https://github.com/Eskivoski/Coordination/issues/13). [M07-10](Midway-v07-10-decks.md) landed first on the shared engine.

| Repository | Input revision | Tested output |
| --- | --- | --- |
| Core | `713de0f88ecb4d62453a30ad956ed1eff14d8e87` including [M07-09 / #193](https://github.com/Eskivoski/Core/pull/193) | [`23b8eb0c9cc715682d10af218dd44ba6a26cc25c`](https://github.com/Eskivoski/Core/commit/23b8eb0c9cc715682d10af218dd44ba6a26cc25c) |
| Coordination | `c619be64748d09b4ff7d867adc5a5fb96a915eee` including [#52](https://github.com/Eskivoski/Coordination/pull/52) | This evidence only |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` | Unchanged |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Unchanged, used by V05 |

### Reproduction and correction

Before changing Core, the [audit reproduction](../Scenarios/Midway-v07-audit.md#p1--lost-central-search-destination--reproduced-open) ran against the original HTML Git blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. With seed 1642, the third US PBY group started as a single six-plane airborne element at (100,100), heading 0, with full fuel. The HTML accepted the order and replaced the centre's only waypoint. The [reference test](https://github.com/Eskivoski/Core/blob/23b8eb0c9cc715682d10af218dd44ba6a26cc25c/tests/midway-v07-reference.cjs) preserves that failure as a control.

| Pair | HTML executed route in NM | Core preview and execution in NM |
| --- | --- | --- |
| First | (102.848,99.056) → (50,110) | (102.848,99.056) → (50,110) |
| Centre | (103,100) | (103,100) → **(50,100)** |
| Last | (102.848,100.944) → (50,90) | (102.848,100.944) → (50,90) |

The v.07 split uses a 3 NM fan up to ±0.32 radians when the first-leg cosine is below 0.15. Only the shifted tracks have a synthetic starting point. Core inserts the fan ahead of a real waypoint, and computes the starting position, route and bearing once per track. The coverage centre, outer boundaries, radius and half-width remain independent of the fan. A dispersed opening starts on its offset. A second order redirects existing pairs from their own positions.

**Forecast correction.** A draft now prices each executable track, including its projected launch position and pair size. Each committed element uses its remaining route, including an empty route in orbit. The group estimate reports the latest arrival, largest fuel cost and smallest return margin. A climbing element holds its bearing until levelling off. If it passes the fan, the forecast includes the return to that point. Movement and deck logic are unchanged.

### Results

The [search tests](https://github.com/Eskivoski/Core/blob/23b8eb0c9cc715682d10af218dd44ba6a26cc25c/tests/midway-v07-search.test.cjs) cover counts 1–6, a missing heading, runway and moving-carrier launches, repeated points, bevels, all four corners, rejected off-map orders, detection at and beyond the corridor edge, a second order, a landed pair, full and demo dispersed patrols, and both a synthetic and a real first point at 0.15 ± 0.0000001. The restricted-seat script produced the same draft without simulation or access to the other seat.

The longest outer route was 56.968923 NM. At low cruise the group forecast used 62.665815 equivalent NM of fuel. All three pairs reached their own endpoints within the 0.3 NM tolerance and entered orbit at minutes 35, 34.25 and 35. After eight ticks, a V8 round trip into a fresh offline engine preserved the pattern, remaining legs and forecast. Every subsequent element state matched through orbit, as did the final saved state.

| Levels climbed | Cruise ETA / arrival, min | Maximum ETA / arrival, min |
| --- | --- | --- |
| 0 | 34.87893 / 34.75 | 21.63377 / 21.75 |
| 1 | 36.70546 / 36.75 | 24.58029 / 24.50 |
| 2 | 42.70546 / 42.75 | 30.28029 / 30.25 |

Arrival measures the first sample in waypoint tolerance. Orbit starts on the following tick. The largest arrival error was 0.12893 minutes. All six fuel errors stayed within one 0.25-minute step at arrival power.

- Core #194 passed 18/18 search and reference checks, 100/100 focused checks, 46/46 compatibility checks, 190/190 Midway tests and 7/7 V05 checks. Suites overlap. No skips. The action inventory covered 88 reference and 73 additional E01 controls. Original and organized recovery, three #136 checkpoints, historical air and draft rejection passed.
- V05 reproduced the 619-file source manifest `65464d4667e35a51fe2887984074e045ef775cd4487c84998248c34a8c57bab7` and 142-file runtime manifest `f912dedee1c5114357b545eeef769cd7945c58e8f51129c524b3470c8a1954d1`. All 107 Library hashes and inclusion decisions matched, with 84 Midway runtime files, 19 source-only and four other-runtime entries. The packaged catalog loaded E01 4/3 with definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` and 360 PBY minutes.
- Combining Core #195 at `9a2487c775dd09a8f2897563d726867b5ce36406` first and #194 second yielded tree `b6450710c9552855222273e8449eff0ee4091f78` without conflicts. The isolated combination passed 90/90 checks. With seed 1642 the combined and #195-only runs matched scores and survivor counts in all four cases. Full games ended at 420 minutes with JP 28 / US 0 (passive US, 447 survivors) and JP 0 / US 48 (passive JP, 474). Both demos ended at 360 minutes with JP 0 / US 20 (196 and 198 survivors). The #194-only passive JP full run scored JP 0 / US 35. The other three scores were unchanged.
- The 6/5 candidate remains offline. No 6/5 room writer or reader, draft 5/4 activation, presentation, palette, media distribution or deployment change. Media rights remain unconfirmed. Combined results apply only to the listed commits. Recheck both heads before integration.

### Reproduce

Use Node 24, Git and PowerShell 7 from Core at the tested head with the pinned sibling repositories. The first command only needs Library and Coordination. For the other suites use the [M07-09 environment and archive instructions](Midway-v07-09-flight.md#reproduce) including Chrome, Playwright, the IC 004 server and the original #136 checkpoints.

```powershell
node --test tests/midway-v07-search.test.cjs tests/midway-v07-reference.cjs
node --test --test-concurrency=2 tests/midway-v07-search.test.cjs tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-map.test.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v17-flight.test.cjs tests/midway-v17-missions.test.cjs tests/midway-air-rendezvous.test.cjs tests/midway-board-protocol.test.cjs
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
```

Follow [M07-15 export and verification](../Library/Midway-v07-15-assets.md#reproduce) with these revisions. Set the three V05 Git paths, use fresh absolute source and runtime paths and run the following from the Core checkout. Use raw exported bytes for the Midway suite to avoid Windows line-ending conversion.

```powershell
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = '1'
$env:LIBRARY_DIR = Join-Path $source Library
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
```

For the independent combination, fetch Core #195 and verify its SHA. Keep the environment paths absolute. Export the tree without updating either branch. Repeat the last test filter on #195 alone for the score control.

```powershell
$lab = Join-Path ([IO.Path]::GetTempPath()) ("m07-11-" + [guid]::NewGuid())
$tree=git merge-tree --write-tree 9a2487c775dd09a8f2897563d726867b5ce36406 23b8eb0c9cc715682d10af218dd44ba6a26cc25c
if ($LASTEXITCODE) {throw 'Conflict in combined tree'}
$combined=Join-Path $lab combined-9a2487c
$env:CORE_DIR=(New-Item -ItemType Directory -Force -Path "$combined/Core").FullName
git -c core.autocrlf=false archive --format=tar --output="$combined/Core.tar" $tree
tar -xf "$combined/Core.tar" -C $env:CORE_DIR
Set-Location $env:CORE_DIR
node --test --test-concurrency=2 tests/midway-v07-search.test.cjs tests/midway-v07-decks.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-roster.test.cjs tests/midway-v07-map.test.cjs tests/midway-board-protocol.test.cjs
$control=Join-Path $lab control-9a2487c
$env:CORE_DIR=(New-Item -ItemType Directory -Force -Path "$control/Core").FullName
git -C $env:V05_CORE_GIT -c core.autocrlf=false archive --format=tar --output="$control/Core.tar" 9a2487c775dd09a8f2897563d726867b5ce36406
tar -xf "$control/Core.tar" -C $env:CORE_DIR
Set-Location $env:CORE_DIR
node --test --test-name-pattern="full and demo runs" tests/midway-v07-flight.test.cjs
```

### Central verification

[Core #194](https://github.com/Eskivoski/Core/pull/194) at [`5c21f96a`](https://github.com/Eskivoski/Core/commit/5c21f96a3e0671f80d7ab4f1af32fcee62fdc9bb) and [Coordination #53](https://github.com/Eskivoski/Coordination/pull/53) at [`6c28b71c`](https://github.com/Eskivoski/Coordination/commit/6c28b71c7f57e94435303e2ef1bbb27007f52bdb) are on main. The isolated search revision passed 67 checks. The combined deck and search tree passed 91 focused checks, 203 Midway tests, 7 packaging checks and 20 archive, historical air and remote organization checks. Suites overlap. The original turn now keeps (50,100) after (103,100). [M07-18](Midway-v07-18-cards.md) checks the displayed heading independently.
