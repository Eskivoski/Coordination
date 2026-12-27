# M07-06 · Move the scenario to 385 × 280 NM

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #8](https://github.com/Eskivoski/Coordination/issues/8) |
| Work area | Scenarios · B |
| Scope | Library · scenarios/midway-1942/{map.json,deployment/units.json}, Core · scenario loader and deployment |
| Requires | [05](../Library/Midway-v07-05-sources.md) |
| Unlocks | [08](../Units/Midway-v07-08-roster.md) · [17](../Core/Midway-v07-17-chart.md) |
| Related work | [Library #38](https://github.com/Eskivoski/Library/pull/38) · [Core #161](https://github.com/Eskivoski/Core/pull/161) |

## Goal

Match the v.07 operational space and deployment while preserving the original coordinate system for old rooms.

## Implementation

Use anchor (192.5, 140), sector radii 91–161, original side axes and ±45° openings. Scale placement radii by 1.4 exactly once. Audit AI stations, patrol starts, generated search routes and scenario-specific offsets individually. Keep sensor ranges, AA, ship speeds and fuel in physical units. Define demo positions explicitly.

## Acceptance criteria

- [x] Round-trip corners and anchor through click, pan, zoom and command.
- [x] Reject a deployment just outside each sector.
- [x] Compare all nine ship starts and both opening searches against v.07 and replay E01 at (137.5, 100).
- [x] A saved point never moves on reload.

## Handoff

[Core #189](https://github.com/Eskivoski/Core/pull/189) and [Library #52](https://github.com/Eskivoski/Library/pull/52) carry the implementation for [Eskivoski/Coordination#8](https://github.com/Eskivoski/Coordination/issues/8). [Central review](Midway-v07.md#review-and-handoff) verified the evidence in [Coordination #45](https://github.com/Eskivoski/Coordination/pull/45) at [630a4dc](https://github.com/Eskivoski/Coordination/commit/630a4dc9b3106065d96b924d7f2ec879fc3a403b). The active E01 package excludes both candidate data sets.

| Repository | Integrated input | Tested output |
| --- | --- | --- |
| Core | `d08736205f5ccefd249636d31e03ff9e9eb0481d` | [`b1ad527ac088a84bf956dfa44b242880048d7a73`](https://github.com/Eskivoski/Core/commit/b1ad527ac088a84bf956dfa44b242880048d7a73) |
| Library | `702993b3eedf8ecd177de1eaebfd1761b26f9143` | [`f20f318175b59a12ae0c70b2045ae1ecc51d54b8`](https://github.com/Eskivoski/Library/commit/f20f318175b59a12ae0c70b2045ae1ecc51d54b8) |
| Coordination | `0060cd841d01e2ac77c95ce0f2e2f8ded20fd990` including [#43](https://github.com/Eskivoski/Coordination/pull/43) | Evidence only. Reference blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Unchanged |

Central review integrated [Core #189 as 9fbdbf9](https://github.com/Eskivoski/Core/commit/9fbdbf9c87e5ba36230c848769d273eb458d6be7) and [Library #52 as 97dde95](https://github.com/Eskivoski/Library/commit/97dde95b477acba6059a7cc6c0101ebf07adfe0f). Both merge trees match the tested heads exactly. Use the tested heads above when reproducing the export hashes because the manifest includes commit IDs.

### Identity and scope

The [offline loader](https://github.com/Eskivoski/Core/blob/b1ad527ac088a84bf956dfa44b242880048d7a73/server/adapters/midway-1942/simulation.cjs) exposes `createMapPreview(library)`. It selects the [v07 manifest](https://github.com/Eskivoski/Library/tree/f20f318175b59a12ae0c70b2045ae1ecc51d54b8/scenarios/midway-1942/v07) explicitly. The frozen scenario 6 / rules 5 preview resolves to `4ac8392ecd9530741eaf088b64e3ad7d29cbfbf2709b8f2110df197047c2cbc0`. This is a geometry checkpoint. It has no catalog entry, recovery adapter or room writer. Recompute the digest as later tasks change the inputs. [M07-04](../Core/Midway-v07-04-versions.md) still requires review before persisting any candidate room.

The active manifest, 4/3 readers, palette and existing balance data remain in place. E01 retains `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. The two drafts [Core #161](https://github.com/Eskivoski/Core/commit/4aa482c0763045f043315e28679597dffe6863da) and [Library #38](https://github.com/Eskivoski/Library/commit/bfd3c3ef5e3c2b7d4474c2c8f25e86c7686955c4) target `edition/m42-e02`. They informed the separation of stored radii from generated routes. Their 5/4 identity, roster changes and UI were excluded. The preview still uses 558 aircraft and the current fuel model. [08](../Units/Midway-v07-08-roster.md), [09](../Core/Midway-v07-09-flight.md), [11](../Core/Midway-v07-11-search.md), [14](../Core/Midway-v07-14-ai.md) and [17](../Core/Midway-v07-17-chart.md) own roster, flight, ordinary search splitting, raid policy and chart integration respectively.

### Geometry evidence

The [reference comparison](https://github.com/Eskivoski/Core/blob/b1ad527ac088a84bf956dfa44b242880048d7a73/tests/midway-v07-reference.cjs) verifies the Git blob SHA-256 before running its engine in isolation. Coordinate tolerance is 1e-9 NM.

| Placement | Verified result |
| --- | --- |
| Initial fleet | Anchor (192.5, 140), axes 180° and 0°, half-angle 45°, radii 91–161 NM. Absolute radii for Akagi, Kaga, Sōryū, Hiryū, Tone, Chikuma, Enterprise, Hornet and Yorktown are 130.2, 134.4, 144.2, 154, 120.4, 121.8, 133, 154 and 137.2 NM. Both coordinates and speeds match by ID. |
| Fixed demo policy | The prototype has no service demo. Use E01 demo lanes and scale the four radii once. Akagi 98, Kaga 100.8, Tone 91 and Yorktown 102.2 NM. The island stays at the anchor. Demo and PvP do not draw a computer formation. |
| Opening scouts | Tone's delayed scout aims at US fraction 0.25, 114.8 NM. Both Catalina patrols start at 24.5 NM (98 knots for 15 minutes). Each aims another 133 NM, clipped at the map edge. Both sets of three dispersed elements match positions, headings and routes. The separate M07-07 cruise value also yields 24.5 NM. |
| Generated placements | Seeds 1–12 and 1642 for each human side cover all seven computer formations, station lanes, RNG state and first-tick search routes. Compare inner and outer stations at minutes 0 and 76. Apply 1.4 after the cruiser offset of 9. Scale generated 112, 108, 82 and 70 NM destinations once. Sensor, AA, speed and fuel inputs stay in physical units. |

The [map checks](https://github.com/Eskivoski/Core/blob/b1ad527ac088a84bf956dfa44b242880048d7a73/tests/midway-v07-map.test.cjs) use a Chrome canvas with the public projection and server command handler. All four corners and the anchor round-trip before and after cursor zoom and pan. Fractional CSS transforms at 697 × 753 and 214 × 275 could turn a boundary into 280.00000000000006. The inverse projection now snaps only floating-point noise at the edge. A point 0.000001 NM outside still fails. On both sides all four sector corners pass. Just beyond either radius or angular limit the server rejects the command without moving the ship. Invalid content fails at load.

The E01 checkpoint passes through catalog recovery and server replay with the island at (137.5, 100). A manual ship position and course survive unchanged. The preview checks the same property by serializing state in memory and reattaching it to a fresh engine, without writing a 6/5 room. The archive matrix also compares 80 ticks, final state and replay across catalog orders. Seed 1642 still ends at minute 420 with JP 28 / US 0 (421 frames) and JP 0 / US 37 (422 frames).

### Inventories and parallel work

The 85 existing [M07-05](../Library/Midway-v07-05-sources.md) entries and hashes are unchanged. The three v07 inputs are source-only until activation. The [88-entry inventory](https://github.com/Eskivoski/Library/blob/f20f318175b59a12ae0c70b2045ae1ecc51d54b8/scenarios/midway-1942/content-inventory.json) hashes to `bb14196950d88cd72f78fb734c12827cc6598c7f51b095209a2d8e4e0d76c207`. The approved palette retains `8ea92a15fb83bf63eb928e30661bac540f2fa456e79b75c5b149c0fd1a321286`. Two independent exports matched.

| Export | Files | Manifest SHA-256 |
| --- | ---: | --- |
| Source | 585 | `09ef4e3964f764719fd7b3d9afaacb6de3634ae1bb93973b0958c7ecfc175cdf` |
| Runtime | 123 | `e06d14c3d4e41b41204388055e6a85f9da1eb1698e7cb6ab6e28ecfb94e7d064` |

The only shared path with [M07-07](../Units/Midway-v07-07-profiles.md) is Library's `content-inventory.json`. A temporary combination with [Core #188](https://github.com/Eskivoski/Core/pull/188) at `1c0b9ee160eedcf43de90b19dded9d9c862c1cd2` and [Library #51](https://github.com/Eskivoski/Library/pull/51) at `d1cd7a80eee87f7f522cc44fb226344b561b55eb` produced clean Core tree `4ffac3cfa5380a3f3adc6ae0ad1bd332ebf4afe4` and Library tree `663f82883aeb70d20127d3a58fc95a16d13a03fe`. All 89 paths and raw hashes matched, including the independent profiles file. The 14 combined checks passed, including Battle of Britain and E01 controls. The [combined review](../Units/Midway-v07-07-profiles.md#central-verification) confirmed these trees and all 89 inventory entries after both merges.

### Test results

The final runs passed with zero skips. The focused set includes six geometry tests and five version tests also covered in the full Midway run. The archive and reference tests require the separate command below.

| Run | Passed |
| --- | ---: |
| Map, v.07 reference, versions and archive readers | 18/18 |
| V05 export and asset checks | 7/7 |
| Catalog, room format, scenario maps, colors, room isolation and performance | 32/32 |
| Full Midway suite | 164/164 |
| Separate combined map and profile check | 14/14 |

An earlier Midway run passed 163/164. Windows rejected a temporary test clock rename with `EPERM` in the embedded renewal warning test. The isolated retry and the complete rerun passed without changes to the session code or test. The browser check uses a standalone canvas fixture. Full board interaction and physical-device acceptance remain outside this task.

### Reproduce

Use adjacent checkouts at the tested revisions with PowerShell 7, Git 2.55, Node 24.22.3, Playwright 1.57.0 and Chrome 159.0.8154.113. Follow the [M07-04 setup](../Core/Midway-v07-04-versions.md#reproduce) for the archived fixtures, Chrome, Playwright and OpenSSL. Set `M07_ARCHIVES`, `M05_ORIGINAL_LIBRARY` and `MIDWAY_LEGACY_SERVER` as there. From Core run

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$env:V05_CORE_GIT = (Get-Location).Path
$env:V05_LIBRARY_GIT = $env:LIBRARY_DIR
$env:V05_WEBSITE_GIT = $env:WEBSITE_DIR
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=2 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
node --test --test-concurrency=1 tests/t05d-catalog.test.cjs tests/room-format.test.cjs tests/m06-scenario-maps.test.cjs tests/scenario-colors.test.cjs tests/scenario-rooms.test.cjs tests/a10-room-performance.test.cjs
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
```

For the combined check, run `git merge-tree --write-tree HEAD <profile-head>` in each implementation checkout. Export the two resulting trees and Library input `702993b3eedf8ecd177de1eaebfd1761b26f9143` to fresh directories using `git -c core.autocrlf=false archive` and tar. Set `LIBRARY_DIR` to the combined Library and `M07_BASELINE_LIBRARY_DIR` to the exported input. Set both `COORDINATION_DIR` and `M07_COORDINATION_DIR` to the Coordination checkout. From the exported Core run

```powershell
node --test --test-concurrency=1 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-profiles.cjs
```
