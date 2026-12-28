# M07-19 · Replace visual stacks and contact hit testing

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #21](https://github.com/Eskivoski/Coordination/issues/21) |
| Work area | Core · D |
| Scope | Core · board unitStacks, stack list, markers and hit regions |
| Requires | [18](../Core/Midway-v07-18-cards.md) |
| Unlocks | [20](../Core/Midway-v07-20-orders.md) · [22](../Core/Midway-v07-22-reports.md) |
| Related work | [Core #153](https://github.com/Eskivoski/Core/pull/153) · [Core #163](https://github.com/Eskivoski/Core/pull/163) |

## Goal

Reproduce v.07 overlap handling instead of carrying forward the current stack picker and previews.

## Implementation

Implement same-side and same-domain connected components, distinct unit IDs, naval centroid, rightmost air anchor, badge positioning, hover, click, focused row preview and Escape. Preserve visible contact rules, stale styling, selection rings and the distinction between combat display offsets and actual locations.

## Acceptance criteria

- [x] Check a three-unit chain, multiple elements of one unit, mixed ship and air, both sides, a map edge, combat and stale contacts.
- [x] Hit targets follow drawn faces after pan and zoom.
- [x] Tab, click and Escape return focus correctly.
- [x] A visual stack never creates a force, attack group or command.

## Handoff

[Core #200](https://github.com/Eskivoski/Core/pull/200) implements [Eskivoski/Coordination#21](https://github.com/Eskivoski/Coordination/issues/21). [Task 18](Midway-v07-18-cards.md#central-verification) is integrated. [Coordination #61](https://github.com/Eskivoski/Coordination/pull/61) marked this task in progress. Central review is pending.

| Input | Tested revision |
| --- | --- |
| Core base, including [#198](https://github.com/Eskivoski/Core/pull/198) and [#199](https://github.com/Eskivoski/Core/pull/199) | `04c3ab490277c0a0deb52b7248f0d17f62069768` |
| Core output | [2102aa9](https://github.com/Eskivoski/Core/commit/2102aa980aabd1c30d603fc263c58d8a325493a2) · `2102aa980aabd1c30d603fc263c58d8a325493a2` · tree `61f10d783abcf656f02a9655988d644ab1ddda4b` |
| Coordination | `17c33f460377dce4343efb5c1519cbcfb3e8dd5e` · v.07 HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` · private reference assets |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

### Verification by criterion

1. **Overlap and identity.** The [stack suite](https://github.com/Eskivoski/Core/blob/2102aa980aabd1c30d603fc263c58d8a325493a2/tests/midway-v07-stacks.cjs) compares the pinned page in memory with the board. A ship chain at x = 100, 136 and 172 CSS px yields three units at x = 136. Air marks at x = 300, 316 and 332 yield two units anchored at x = 332. The unobstructed badge centers match. Extra cases cover the inclusive edge, an offscreen center, separate components with the same pair of unit IDs, a bridge through two elements of one unit, aircraft over a ship and opposing air groups at the same edge. Naval sightings retain individual faces, as in v.07. Stale tracks cannot join an air stack. Confirmed losses stay off the map.
2. **Drawn and operational positions.** At 390 × 844 the 214 × 275 CSS px canvas shows one 36 px face for Enterprise, Hornet and Yorktown, and one mixed face for the six Japanese ships on their own seat. Every member remains named in the list. The tests trace canvas coordinates at device scale factors 1 and 2, click a square corner, reject hidden and old locations, dissolve a chain on zoom and pick the moved face after pan. Centering uses the selected ship's own NM position. A separate deliberate deployment of Akagi from the combined face preserves the grab offset to the exact sector boundary.
3. **Contacts and combat.** Only contacts admitted by the seat enter the chart. The air-group representative is an observed fix. Live combat takes precedence over a later sighting and stale positions ignore combat offsets. Seed 1642, US human with a Japanese computer opponent, produces one interception at minute 44.25 in 4/3 and two at 64.75 in isolated 6/5. Both projected seats agree on the one NM display offset. A controlled escort case checks opposing half-mile offsets. A click at the displayed contact selects its opaque handle and centering still uses the reported position.
4. **Focus and intent.** Mouse hover, face and badge clicks, touch, Tab, Shift+Tab, Enter, Escape, Shift selection, reordered snapshots, disappearing stacks and a new epoch are covered. Focusing a row highlights every displayed element of that unit. Selecting a row or pressing Escape restores the badge. Retiring a focused stack restores the canvas. A local HTTPS guest selected Yorktown at 390 px and retained selection and focus through a poll with zero order requests.
5. **Isolation.** The gesture suite checks the entire seat before and after interaction, records command attempts and rejects nonlocal or non-GET traffic. Selecting the three Catalina pairs alone creates no stack. With another flight in range those pairs still account for one row, in play and replay. The existing five-aircraft search retains its three routes and weighted headings through selection and zoom. No formation, command, mission or movement is derived from the visual component. No engine, save reader, replay format, palette, production page or Library change. The 5/4 drafts were not imported.

### Reproduce

Use the sibling checkouts above and run from Core with PowerShell 7, Git, tar and Node 24.22.3. Set `NODE_PATH` for Playwright 1.62.1, `CHROME_BIN` for Chrome 159.0.8154.113 and `OPENSSL_BIN` for OpenSSL. Prepare [M07_ARCHIVES](https://github.com/Eskivoski/Core/blob/2102aa980aabd1c30d603fc263c58d8a325493a2/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) and leave `MIDWAY_RUNTIME_DIR` unset. Use raw Git files for the local HTTPS Library.

```powershell
$env:CORE_DIR = $env:V05_CORE_GIT = $PWD.Path
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = $env:V05_WEBSITE_GIT = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = $env:M07_COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M05_ORIGINAL_LIBRARY = "$env:M07_ARCHIVES/Legacy"
$env:V05_CHECK_CANDIDATE = '1'
$lab = Join-Path ([IO.Path]::GetTempPath()) ("stacks-" + [guid]::NewGuid())
$env:L02_SCRATCH = (New-Item -ItemType Directory -Force "$lab/lab").FullName
$env:M07_BASELINE_LIBRARY_DIR = (New-Item -ItemType Directory "$lab/baseline").FullName
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/models").FullName
$env:M07_BOARD_OUTPUT = "$lab/screens"
$one = (New-Item -ItemType Directory "$lab/Library").FullName
git -C ../Library -c core.autocrlf=false archive --output="$lab/base.tar" 702993b3eedf8ecd177de1eaebfd1761b26f9143 units scenarios/midway-1942 scenarios/battle-of-britain-1940
tar -xf "$lab/base.tar" -C $env:M07_BASELINE_LIBRARY_DIR
git -C ../Library -c core.autocrlf=false archive --output="$lab/one.tar" HEAD units scenarios/midway-1942
tar -xf "$lab/one.tar" -C $one
node --test tests/midway-board-protocol.test.cjs
node --test --test-concurrency=1 tests/midway-v07-stacks.cjs tests/midway-v07-cards.cjs tests/midway-v07-board.cjs tests/midway-v07-chart.cjs
Remove-Item Env:M07_BOARD_FIXTURES
node --test --test-concurrency=1 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-search.test.cjs tests/midway-v07-coordination.test.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/midway-room-transport.test.cjs tests/h02-historical-air.test.cjs tests/midway-board-protocol.test.cjs
node ../Coordination/Core/Midway-v07-03-inventory.cjs
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
$env:LIBRARY_DIR = $one
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
node --test tests/midway-v07-sessions.cjs
```

All final local checks passed. The protocol export ran 4 checks. The browser and geometry run passed 21 including 10 in the stack suite. The regression matrix passed 97 including the protocol checks again. Inventory passed 2, V05 release checks passed 7 and isolated HTTPS sessions passed 4.

The candidate package reproduced twice with the E01 4/3 definition above. Source manifest `bad9b428f56527fa53fc6d67d8f3184559b752c8e2f484ca69d081417f688f4b` (643 files), runtime manifest `8ad199deb8581a5e30d0b665263f20941c307454ba3a4de7cca7337cd4c1ef30` (143 files).

### Combined check with M07-13

The separate [M07-13 revision](https://github.com/Eskivoski/Core/commit/6ff64716060dcceabb94807a1f35541b673a48e2) and the Core output above share the same base. An isolated archive of tree `a79872ab1cc2834cbe338d7e2f61cc8948411914` passed 41 checks across target fire, stacks, cards and chart, including the 1,500 shared-roll comparisons, checkpoints and both seat projections. All four protocol checks and four isolated HTTPS session checks also passed on this tree. Neither branch was changed by this check. Continue from Core in the same shell with both objects available.

```powershell
$tree = git merge-tree --write-tree HEAD 6ff64716060dcceabb94807a1f35541b673a48e2
if ($tree -ne 'a79872ab1cc2834cbe338d7e2f61cc8948411914') { throw 'Unexpected combined tree' }
git -c core.autocrlf=false archive --output="$lab/combined.tar" $tree
$env:CORE_DIR = (New-Item -ItemType Directory -Force "$lab/combined/Core").FullName
tar -xf "$lab/combined.tar" -C $env:CORE_DIR
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
$env:M07_BOARD_FIXTURES = "$lab/models"
$env:M07_BOARD_OUTPUT = "$lab/combined-screens"
Push-Location $env:CORE_DIR
node --test --test-concurrency=1 tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs tests/midway-v07-stacks.cjs tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs
Pop-Location
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/combined-models").FullName
Push-Location $env:CORE_DIR
node --test tests/midway-board-protocol.test.cjs
Remove-Item Env:M07_BOARD_FIXTURES
$env:LIBRARY_DIR = $one
node --test tests/midway-v07-sessions.cjs
Pop-Location
```

### Limits

The badge is 26 × 24 CSS px. The list is clamped inside the chart and opens away from the anchor when space allows. These layout adjustments keep edge rows reachable at narrow widths. A combined setup face only starts a deployment drag after a member has been selected. The board consumes projected samples for replay. Older frames without display positions or opponent links retain their recorded locations. Timeline controls belong to [M07-24](Midway-v07-24-persistence.md). The mobile checks used Chrome emulation. No physical device or human multiplayer acceptance, public media clearance or deployment. Screenshots, fixtures and reference media remain private.
