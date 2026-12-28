# M07-18 · Replace counters, unit lists and aircraft reference

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #20](https://github.com/Eskivoski/Coordination/issues/20) |
| Work area | Core · D |
| Scope | Core · board sprites, roster, selection and guide, Library asset manifest |
| Requires | [08](../Units/Midway-v07-08-roster.md) · [17](../Core/Midway-v07-17-chart.md) |
| Unlocks | [19](../Core/Midway-v07-19-stacks.md) |
| Related work | [Core #155](https://github.com/Eskivoski/Core/pull/155) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Library #46](https://github.com/Eskivoski/Library/pull/46) |

## Goal

Render the v.07 symbols and information hierarchy consistently across the board.

## Implementation

Use shipCardSize 36 in canvas space, silhouette orientation and scaling, historical card labels, flags, active selection, deck/service timers, status rows, collapsible bases and reorder behaviour. Implement the floating aircraft card with portrait, role, recon variant and performance from the active definition. Replace E01 cardboard, texture, custom faces and duplicate selection furniture.

## Acceptance criteria

- [x] Reproduce the [Catalina silhouette report](https://github.com/Eskivoski/Coordination/commit/ade8b0aa6e94cdd5bb2ceb6fd502aaff2743ce06) in live play and replay. Compare a count-weighted group heading with individual pair headings after a turn, including unequal counts and directions across north. Changing the symbol must leave every pair's route intact. Track browser verification separately from the task 11 route fix.

- [x] Compare each silhouette and both sides in setup and live play.
- [x] Check a delayed scout, diverted section, rearming timer, closed deck and damaged runway.
- [x] Zoom and selection do not change simulation position or historical identity.
- [x] Guide can be opened, switched and closed without losing the order draft.

## Handoff

[Core #198](https://github.com/Eskivoski/Core/pull/198) implements [Eskivoski/Coordination#20](https://github.com/Eskivoski/Coordination/issues/20). [Coordination #57](https://github.com/Eskivoski/Coordination/pull/57) activated this task. [#58](https://github.com/Eskivoski/Coordination/pull/58) records the integrated sessions used below.

| Input | Tested revision |
| --- | --- |
| Core base, including [roster](https://github.com/Eskivoski/Core/pull/190), [chart](https://github.com/Eskivoski/Core/pull/196) and [sessions](https://github.com/Eskivoski/Core/pull/197) | `c4fb25f046c36b2d070c0e3fb3fee90f572e3618` |
| Core output | [3cd9775](https://github.com/Eskivoski/Core/commit/3cd9775c92376c56940579defc44bc6817d0593f) · `3cd9775c92376c56940579defc44bc6817d0593f` · tree `74599e6d861c8a2a6b5b39c8c8ea54954aefbeb6` |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` · unchanged private manifest |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` including [#45](https://github.com/Eskivoski/Website/pull/45) |
| Coordination | Tests at `1fca3726f2e62aeb0611b267774afae16bc456ec` including [#57](https://github.com/Eskivoski/Coordination/commit/12849d52c13a2247a5a426c9ab21622339a1195d), handoff based on `7b8994c3ee65e742d17928c62ef4a9332fcde56c` (only the itinerary and session report changed) · v.07 HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |

### Catalina verification

The [browser test](https://github.com/Eskivoski/Core/blob/3cd9775c92376c56940579defc44bc6817d0593f/tests/midway-v07-cards.cjs) observes the pinned HTML in memory. It issues a real 6/5 search for five aircraft, preserves the resulting three routes, then assigns controlled post-turn headings to isolate the renderer. In the first case v.07 paints the unselected group at 180° and caches 180° in its snapshot. The selected view and the multi-element reference replay show each pair separately.

The new chart sums the direction vectors of free airborne elements weighted by aircraft count. It keeps the original unweighted position centroid, draws engaged pairs separately and falls back to the first free heading if the vectors cancel. Selecting a scout exposes individual headings. The replay renderer reads the frame's airborne samples, ignoring the legacy first-heading shortcut. Existing history and capture formats are unchanged.

| Pair bearings, counts 2 / 2 / 1 | Live group | Replay group |
| --- | --- | --- |
| 180°, 350°, 10° | 349.688° | 349.688° |
| 350°, 10°, 10° | 2.020° | 2.020° |
| 260°, 280°, 280° | 272.020° | 272.020° |

Chrome recorded the actual canvas transforms for each group and all three selected elements. The projected models, original pair routes and roster identity survived selection, zoom and reset. The tests use side-filtered server replay frames. Timeline and import controls belong to [M07-24](Midway-v07-24-persistence.md). The [M07-11 route endpoint check](Midway-v07-11-search.md) runs separately.

### Results

The browser, HTTPS, regression, inventory, media and packaging suites passed 106 tests in total. The combined run with M07-12 is counted separately.

| Check | Evidence |
| --- | --- |
| Board, chart and cards · 11 passed | Both sides in setup and live play. All 57 groups and ten bases matched the reference SVG paths, scout marks, codes and footers. Canvas checks covered ship faces at 36 units, per-type aircraft scaling and direction. The shell still matched 65 viewport and language combinations. |
| Roster and guide | Drag and Alt + arrow reordering, expansion and selection, Tone at 05:00, a real recovery split from Yorktown to Enterprise, a closed deck, rearming at 4 min 15 s then 4 min, and two of three runways open after damage. All 16 profiles and 14 distinct portraits checked for both definitions. Switching from Kate to its scout variant and closing with Escape preserved the pending Tone route through confirmation. |
| Local HTTPS · 4 passed | The explicit module list includes `cards.js`. Chrome loaded the room-bound guide and decoded the Catalina portrait in AI and demo. E01 shows 105 knots and 360 minutes. The offline preview shows 98 / 158 knots and 700 nmi. Mixed 3/2 and 4/3 seats, consent, expiry and reconnection passed. |
| Regression and inventory · 79 + 2 passed | Replay and archive readers, transport, protocol, historical air, profiles, map, roster, flight, deck, search and versions. The inventory covers 88 reference and 73 additional E01 control names. The existing v.08 palette remains in use. No Edition 2 draft code imported. Only the 6/5 public fighter profile adds ammunition duration. |
| Media and packaging · 3 + 7 passed | Use raw Git bytes. A CRLF checkout failed the existing flag-us.svg digest guard. The original blob passed without a media edit. Two exports reproduced 638 source files (`5ef420d629208f115c4eb4e2ffd124f80939035f5489eee287cfe9d23098d159`) and 143 runtime files (`4ee9986aed5a9664a7da431ee1f31f07d3b9ebf97c047799dfcc272a5921fff8`). Runtime retained E01 4/3 definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` and excluded the v.07 board. |

The separate combined check used M07-12 `d624cfe4e83c07a3f9e01ec53311b321ab99a72d` with the Core output above. Git produced tree `1f467b04ea369c6df2ec4f0fe6fdeadc173ab482` without conflicts. The two edits in the simulation adapter affect different fields. The combined tree passed 28 coordination, chart and card tests and four local HTTPS session tests.

### Narrow views and limits

At 390 × 844 the canvas remains 214 × 275 CSS pixels. Adjacent faces can overlap and the opening Catalinas remain close to the atoll. External labels fit for all three US carriers, but not for Akagi, Kaga and Hiryū in the Japanese setup. The roster retains every name. At 320 and 390 CSS pixels selecting each ship from the roster brings its face forward. The floating card moves left on narrow screens so the guide stays usable. [M07-19](Midway-v07-19-stacks.md) owns stack grouping, badges and overlap picking. No physical device, human multiplayer acceptance, public media clearance or deployment. Screenshots remain local.

### Reproduce

Use the sibling repositories at the revisions above, PowerShell 7, Git, tar, Node 24.22.3, Playwright 1.62.1 on `NODE_PATH`, Chrome 159 on `CHROME_BIN` and OpenSSL on `OPENSSL_BIN`. Prepare [M07_ARCHIVES](https://github.com/Eskivoski/Core/blob/3cd9775c92376c56940579defc44bc6817d0593f/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) and leave `MIDWAY_RUNTIME_DIR` unset. Run from Core.

```powershell
$env:CORE_DIR = $env:V05_CORE_GIT = $PWD.Path
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:WEBSITE_DIR = $env:V05_WEBSITE_GIT = (Resolve-Path ../Website).Path
$env:COORDINATION_DIR = $env:M07_COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M05_ORIGINAL_LIBRARY = "$env:M07_ARCHIVES/Legacy"
$env:V05_CHECK_CANDIDATE = '1'
$lab = Join-Path ([IO.Path]::GetTempPath()) ("cards-" + [guid]::NewGuid())
$env:L02_SCRATCH = (New-Item -ItemType Directory -Path "$lab/lab" -Force).FullName
$env:M07_BASELINE_LIBRARY_DIR = (New-Item -ItemType Directory -Path "$lab/baseline").FullName
$one = (New-Item -ItemType Directory -Path "$lab/Library").FullName
git -C ../Library -c core.autocrlf=false archive --output="$lab/base.tar" 702993b3eedf8ecd177de1eaebfd1761b26f9143 units scenarios/midway-1942 scenarios/battle-of-britain-1940
tar -xf "$lab/base.tar" -C $env:M07_BASELINE_LIBRARY_DIR
git -C ../Library -c core.autocrlf=false archive --output="$lab/one.tar" HEAD units scenarios/midway-1942
tar -xf "$lab/one.tar" -C $one
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory -Path "$lab/models").FullName
$env:M07_BOARD_OUTPUT = "$lab/screens"
node --test tests/midway-board-protocol.test.cjs
node --test --test-concurrency=1 tests/midway-v07-cards.cjs tests/midway-v07-board.cjs tests/midway-v07-chart.cjs
$models = $env:M07_BOARD_FIXTURES
Remove-Item Env:M07_BOARD_FIXTURES
node --test --test-concurrency=1 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-search.test.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/midway-room-transport.test.cjs tests/h02-historical-air.test.cjs tests/midway-board-protocol.test.cjs
node ../Coordination/Core/Midway-v07-03-inventory.cjs
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
$env:LIBRARY_DIR = $one
node --test tests/midway-v07-sessions.cjs
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
$source = node scripts/pilot-release.cjs export --core $PWD.Path --library $env:LIBRARY_DIR --website $env:WEBSITE_DIR --core-sha (git rev-parse HEAD) --library-sha (git -C ../Library rev-parse HEAD) --website-sha (git -C ../Website rev-parse HEAD) --out "$lab/source"
$env:M07_ASSET_RUNTIME = "$lab/runtime"
$runtime = node scripts/midway-release.cjs build --source "$lab/source" --sha256 ($source | ConvertFrom-Json).manifestSha256 --out $env:M07_ASSET_RUNTIME
node scripts/midway-release.cjs verify --dir $env:M07_ASSET_RUNTIME --sha256 ($runtime | ConvertFrom-Json).manifestSha256
$env:LIBRARY_DIR = $one
$env:M07_CHECK_ASSETS = '1'
node --test tests/midway-v07-assets.test.cjs
```

For the M07-12 comparison, continue in the same shell with both commits available.

```powershell
$tree = git merge-tree --write-tree HEAD d624cfe4e83c07a3f9e01ec53311b321ab99a72d
if ($tree -ne '1f467b04ea369c6df2ec4f0fe6fdeadc173ab482') { throw 'Unexpected combined tree' }
git -c core.autocrlf=false archive --output="$lab/combined.tar" $tree
$env:CORE_DIR = (New-Item -ItemType Directory -Path "$lab/combined/Core" -Force).FullName
tar -xf "$lab/combined.tar" -C $env:CORE_DIR
Push-Location $env:CORE_DIR
node --test tests/midway-v07-sessions.cjs
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
$env:M07_BOARD_FIXTURES = $models
$env:M07_BOARD_OUTPUT = "$lab/combined-screens"
node --test --test-concurrency=1 tests/midway-v07-coordination.test.cjs tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs
Pop-Location
```

### Central verification

[Core #198](https://github.com/Eskivoski/Core/pull/198) at [`bd6a59ce`](https://github.com/Eskivoski/Core/commit/bd6a59ce35e1e5e2e1017c1579fdc11ddbb513a4) and [Coordination #59](https://github.com/Eskivoski/Coordination/pull/59) at [`ca14f085`](https://github.com/Eskivoski/Coordination/commit/ca14f08597a46cc8f1778448ab97cb0af52dbc43) are on main. The standalone and combined trees each passed 4 protocol, 11 browser and 2 inventory tests. Four local HTTPS cases also passed on the combined board. The weighted Catalina heading matched in live play and replay, including the 2.020° result across north. Individual pair routes stayed intact. The 390 px US setup still showed overlapping carrier faces. [M07-19](Midway-v07-19-stacks.md) covers grouping and picking. No physical device or human match was used.
