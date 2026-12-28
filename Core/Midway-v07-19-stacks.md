# M07-19 · Replace visual stacks and contact hit testing

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #21](https://github.com/Eskivoski/Coordination/issues/21) |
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

[Core #200](https://github.com/Eskivoski/Core/pull/200) implements [Eskivoski/Coordination#21](https://github.com/Eskivoski/Coordination/issues/21). [Task 18](Midway-v07-18-cards.md#central-verification) is integrated. [Coordination #61](https://github.com/Eskivoski/Coordination/pull/61) marked this task in progress. [Coordination #62](https://github.com/Eskivoski/Coordination/pull/62) records the task results.

| Input | Tested revision |
| --- | --- |
| Core branch point, including [#198](https://github.com/Eskivoski/Core/pull/198) and [#199](https://github.com/Eskivoski/Core/pull/199) | `04c3ab490277c0a0deb52b7248f0d17f62069768` |
| Core output | [56578cf](https://github.com/Eskivoski/Core/commit/56578cff58130f64eb809f1e5a9f5894f2930d0f) · `56578cff58130f64eb809f1e5a9f5894f2930d0f` · tree `918b217550564a07cd40fae3374084e00b1cd4f3` |
| Core main with [#201](https://github.com/Eskivoski/Core/pull/201) | `67e73e2ff59045acdcdcbb50d4ab652b098c81ee` · combined tree `06e25f92846e8364d03007aa8a590775becf534a` |
| Coordination base | `17c33f460377dce4343efb5c1519cbcfb3e8dd5e` · v.07 HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` · private reference assets |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

### Verification by criterion

1. **Overlap and identity.** The [stack suite](https://github.com/Eskivoski/Core/blob/56578cff58130f64eb809f1e5a9f5894f2930d0f/tests/midway-v07-stacks.cjs) compares the pinned page in memory with the board. A ship chain at x = 100, 136 and 172 CSS px yields three units at x = 136. Air marks at x = 300, 316 and 332 yield two units anchored at x = 332. The unobstructed badge centers match. Extra cases cover the inclusive edge, an offscreen center, separate components with the same pair of unit IDs, a bridge through two elements of one unit, aircraft over a ship and opposing air groups at the same edge. Naval sightings retain individual faces, as in v.07. Stale tracks cannot join an air stack. Confirmed losses stay off the map.
2. **Drawn and operational positions.** At 390 × 844 the 214 × 275 CSS px canvas shows one 36 px face for Enterprise, Hornet and Yorktown, and one mixed face for the six Japanese ships on their own seat. Every member remains named in the list. The tests trace canvas coordinates at device scale factors 1 and 2, click a square corner, reject hidden and old locations, dissolve a chain on zoom and pick the moved face after pan. Centering uses the selected ship's own NM position. A separate deliberate deployment of Akagi from the combined face preserves the grab offset to the exact sector boundary.
3. **Contacts and combat.** Only contacts admitted by the seat enter the chart. The air-group representative is an observed fix. Live combat takes precedence over a later sighting and stale positions ignore combat offsets. Seed 1642, US human with a Japanese computer opponent, produces one interception at minute 44.25 in 4/3 and two at 64.75 in isolated 6/5. Both projected seats agree on the one NM display offset. A controlled escort case checks opposing half-mile offsets. A click at the displayed contact selects its opaque handle and centering still uses the reported position.
4. **Focus and intent.** Mouse hover, face and badge clicks, touch, Tab, Shift+Tab, Enter, Escape, Shift selection, reordered snapshots, disappearing stacks and a new epoch are covered. Focusing a row highlights every displayed element of that unit. Selecting a row or pressing Escape returns focus to the badge. Retiring a focused stack returns focus to the canvas. A guest at 390 px retained Yorktown and badge focus through a local HTTPS poll.
5. **Isolation.** The gesture suite checks the entire seat before and after interaction, records command attempts and rejects nonlocal or non-GET traffic. The three Catalina elements alone create no stack. When overlapping another flight, all three together still contribute just one row in play and replay. The existing five-aircraft search retains its three routes and weighted headings through selection and zoom. No formation, command, mission or movement is derived from the visual component. The engine, save readers, replay format, v.08 palette, production page and Library are unchanged. The 5/4 drafts were not imported.

### Central review findings and fixes

- **Stack reset.** On [2102aa9](https://github.com/Eskivoski/Core/commit/2102aa980aabd1c30d603fc263c58d8a325493a2) and the original combined tree `a79872ab1cc2834cbe338d7e2f61cc8948411914`, replacing a badge beneath a stationary mouse could reopen the list. Chrome emitted `pointerenter` after the immediate assertion. Reproduced on both sides. [c72e4ac](https://github.com/Eskivoski/Core/commit/c72e4acc85cd7c9fe22c0cd17f80965d410e1ccc) opens the list on mouse movement with no button down or on explicit activation. Leave the mouse over the badge, focus a row with Tab and change the seat epoch. The list must close immediately, stay closed through six animation frames and three refreshed snapshots, and leave focus on the canvas. Subsequent hover, Tab, Escape, click and selection must still work.
- **Preview geometry.** On c72e4ac, the 26 × 24 px badge covered most of Kaga's name. The preview began at (67.09, 106.94) and the badge at (67.17, 106.94) in CSS pixels. [56578cf](https://github.com/Eskivoski/Core/commit/56578cff58130f64eb809f1e5a9f5894f2930d0f) considers all badge bounds and the open list together. At 390 × 844, `checkPreview` compares the actual canvas label, text width and panel bounds against the chart and DOM rectangles for all nine ships. It also checks the Catalina label near the edge in play and replay.
- **HTTPS order observation.** The previous full-URL suffix check missed URLs with a query string. The [corrected test](https://github.com/Eskivoski/Core/blob/56578cff58130f64eb809f1e5a9f5894f2930d0f/tests/midway-v07-sessions.cjs#L132-L163) matches the URL pathname. The same guest observer must record zero orders during selection and polling, then exactly one request matching the guest's successful ready POST, including its scenario query and command kind. Earlier negative observations alone are inconclusive. A separate central run of c72e4ac timed out during reconnection. The final runs keep the 10 s wait and the 90 s test timeout unchanged.

### Local results

| Check | Core #200 at `56578cf` | With `67e73e2` |
| --- | --- | --- |
| Protocol and seat fixtures | 4/4 | 4/4 |
| Stacks, cards and chart | 21/21 including the isolated board | 41/41 including M07-13 target fire |
| Three additional stack runs | 10/10 each | 10/10 each |
| Local HTTPS sessions | 4/4 | 4/4 |
| Two additional guest and reconnection runs | 1/1 each | 1/1 each |

Each of the six guest runs passed the zero-order check and its positive control. The earlier reconnection timeout did not recur. These runs do not establish its cause. Both 390 px seats passed the reset and preview assertions on each of four runs per tree. The combined run also checked 1,500 v.07 rolls and per-element allocations (1,645, 1,811 and 1,978 losses across the three distance cases), checkpoints and replays.

On the Core branch the regression matrix passed 97/97, including protocol again, archived readers, E01 4/3 and isolated 6/5. Inventory passed 2/2. V05 release checks passed 7/7 with the pinned inputs. Both builds reproduced the E01 4/3 definition set in the commands below. Source manifest `f21378b156d9f0c588ac28f8cb8a99707a2f09e1df8c07938983020248b1395e` (643 files), runtime manifest `8f113b90b043657e2d6c6eec5468bb4d54b8c30312b0cb0d92e06ffeced5efe2` (143 files). See the separate export limitation for newer Library main.

### Reproduce

Run from the Core revision above with the pinned sibling checkouts. Use PowerShell 7, Git, tar and Node 24.24.0. Set `NODE_PATH` for Playwright 1.62.1, `CHROME_BIN` for Chrome 159.0.8154.113 and `OPENSSL_BIN` for OpenSSL. Prepare [M07_ARCHIVES](https://github.com/Eskivoski/Core/blob/56578cff58130f64eb809f1e5a9f5894f2930d0f/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) and leave `MIDWAY_RUNTIME_DIR` unset. Use raw Git files for the local HTTPS Library.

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
$one = (New-Item -ItemType Directory "$lab/Library").FullName
git -C ../Library -c core.autocrlf=false archive --output="$lab/base.tar" 702993b3eedf8ecd177de1eaebfd1761b26f9143 units scenarios/midway-1942 scenarios/battle-of-britain-1940
tar -xf "$lab/base.tar" -C $env:M07_BASELINE_LIBRARY_DIR
git -C ../Library -c core.autocrlf=false archive --output="$lab/one.tar" HEAD units scenarios/midway-1942
tar -xf "$lab/one.tar" -C $one

function Test-StackView {
  param([string]$Name, [string[]]$Extra)
  $env:CORE_DIR = $PWD.Path
  $env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
  $env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/$Name-models").FullName
  $env:M07_BOARD_OUTPUT = "$lab/$Name-screens"
  node --test tests/midway-board-protocol.test.cjs
  if ($LASTEXITCODE) { throw "Protocol failed for $Name" }
  node --test --test-concurrency=1 @Extra tests/midway-v07-stacks.cjs tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs
  if ($LASTEXITCODE) { throw "Board checks failed for $Name" }
  1..3 | ForEach-Object {
    node --test tests/midway-v07-stacks.cjs
    if ($LASTEXITCODE) { throw "Stack repeat $_ failed" }
  }
  Remove-Item Env:M07_BOARD_FIXTURES
  $env:LIBRARY_DIR = $one
  $env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
  node --test tests/midway-v07-sessions.cjs
  if ($LASTEXITCODE) { throw "Sessions failed for $Name" }
  1..2 | ForEach-Object {
    node --test --test-name-pattern="installed local Website" tests/midway-v07-sessions.cjs
    if ($LASTEXITCODE) { throw "Session repeat $_ failed" }
  }
}

Test-StackView -Name single -Extra 'tests/midway-v07-board.cjs'
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
node --test --test-concurrency=1 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-search.test.cjs tests/midway-v07-coordination.test.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/midway-room-transport.test.cjs tests/h02-historical-air.test.cjs tests/midway-board-protocol.test.cjs
if ($LASTEXITCODE) { throw "Regression checks failed" }
node ../Coordination/Core/Midway-v07-03-inventory.cjs
if ($LASTEXITCODE) { throw "Inventory failed" }
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
if ($LASTEXITCODE) { throw "Release checks failed" }
```

### Combined check with M07-13

[Core #201](https://github.com/Eskivoski/Core/pull/201) is integrated in `67e73e2ff59045acdcdcbb50d4ab652b098c81ee`. The resulting test tree is identical to combining the PR head `6ff64716060dcceabb94807a1f35541b673a48e2` with M07-19. Continue in the same shell with the main commit available. This creates a temporary archive and leaves both branches untouched.

```powershell
$tree = git merge-tree --write-tree HEAD 67e73e2ff59045acdcdcbb50d4ab652b098c81ee
if ($tree -ne '06e25f92846e8364d03007aa8a590775becf534a') { throw 'Unexpected combined tree' }
git -c core.autocrlf=false archive --output="$lab/pair.tar" $tree
$combined = (New-Item -ItemType Directory -Force "$lab/combined/Core").FullName
tar -xf "$lab/pair.tar" -C $combined
Push-Location $combined
Test-StackView -Name combined -Extra 'tests/midway-v07-antiaircraft.test.cjs','tests/midway-v07-antiaircraft.cjs'
Pop-Location
```

### Separate export check against newer Library main

The 7/7 release result uses Library `703a20c`. With Library [9594230](https://github.com/Eskivoski/Library/commit/95942306e248660e406ca36d28827ab69d23c0a6), both Core #200 and Core main without this PR reject the source export with `Unsafe source path in Library` (exit 1). The only added file is `scenarios/Battle of Britain v.2/Battle over Britain Dec 28 v.02.html`. Midway and unit files are unchanged. Both Core commits have the same [exporter](https://github.com/Eskivoski/Core/blob/56578cff58130f64eb809f1e5a9f5894f2930d0f/scripts/pilot-release.cjs#L68-L91) and export successfully with the pinned Library. Review of the new source path is separate from M07-19. No exporter exception was added.

To reproduce the failure separately, return to Core after the combined check. Have both Library revisions available. Expect the diagnostic above on each iteration.

```powershell
$newLibrary = '95942306e248660e406ca36d28827ab69d23c0a6'
git -C ../Library diff --name-status HEAD $newLibrary
foreach ($rev in '56578cff58130f64eb809f1e5a9f5894f2930d0f', '67e73e2ff59045acdcdcbb50d4ab652b098c81ee') {
  node scripts/pilot-release.cjs export --core $PWD.Path --core-sha $rev --library $env:V05_LIBRARY_GIT --library-sha $newLibrary --website $env:V05_WEBSITE_GIT --website-sha 'cdb67e4d90c20491d0d97bba1c306a83522e0d06' --out "$lab/export-$rev"
  "Exit $LASTEXITCODE"
}
```

### Limits

The badge is 26 × 24 CSS px. The list is clamped inside the chart and opens away from the anchor when space allows. These layout adjustments keep edge rows reachable at narrow widths. If no label position clears all badges and the open list, the chart omits the floating label. The list still names each member. A combined setup face only starts a deployment drag after a member has been selected. The board consumes projected samples for replay. Older frames without display positions or opponent links retain their recorded locations. Timeline controls belong to [M07-24](Midway-v07-24-persistence.md). The mobile checks used Chrome emulation. No physical device or human multiplayer acceptance, public media clearance or deployment. Screenshots, fixtures and reference media remain private.

### Central verification

[Core #200](https://github.com/Eskivoski/Core/pull/200) at [`b2e9b585`](https://github.com/Eskivoski/Core/commit/b2e9b585d41053aceebb8d5957cbda30da6d6507) and [Coordination #62](https://github.com/Eskivoski/Coordination/pull/62) at [`64aabeee`](https://github.com/Eskivoski/Coordination/commit/64aabeee0b943bb1a317151d7b8ce18606ade7a0) are on main. The new epoch left the list closed on both seats. Kaga and Hornet were legible beside their badges at 390 px. Three standalone runs passed all 10 stack cases each. Both full local HTTPS runs passed 4/4 with the positive control for the ready request. The earlier reconnect timeout did not recur.

The combined tree `06e25f92846e8364d03007aa8a590775becf534a` passed 238 Midway tests, 21 browser checks, 21 antiaircraft checks, 4 protocol tests, 2 inventory checks and 7 packaging tests. Suites overlap. With Library `703a20c` the integrated build reproduced all 645 source files (manifest SHA-256 `e6515f27356736317b2bae6c11c67f1aab79f550a3f1e6c9295acc6c7cf5e78d`) and 143 runtime files (manifest SHA-256 `2fba3298a37db6265b14f7fa9ce84cf390a64fcae0537fb424e1babc2921b3f9`). The source path introduced in Library `9594230` failed the same export on the preceding Core baseline. The [V05 follow-up](../Library/Midway-v07-15-assets.md#v05-follow-up-for-library-9594230) restored the export and verified the same 143 runtime files with both Library revisions.
