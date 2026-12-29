# M07-27 · Delete the former board and its obsolete tests

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #29](https://github.com/Eskivoski/Coordination/issues/29) |
| Work area | Core · F |
| Scope | Core · interface/web, static routes, test inventory, release manifest and master docs |
| Requires | [25](../Core/Midway-v07-25-quality.md) |
| Unlocks | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Related work | [Core #155](https://github.com/Eskivoski/Core/pull/155) · [Core #163](https://github.com/Eskivoski/Core/pull/163) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Finish with a single playable presentation and no hidden fallback UI.

## Implementation

Switch all supported room versions to the v.07 renderer. Remove the quarantined DOM, CSS, JS, listeners, old painters, previews, icon toolbar, retired dialogs, unused assets and flags. Replace selector-specific checks with v.07 behaviour and visual checks, keeping protocol and recovery assertions. Update L05 and release inventories. Retain archived evidence and shared consumers.

## Acceptance criteria

- [x] Demonstrate one board bootstrap, one event handler per action and zero old board requests.
- [x] Search source, dynamic lookup tables, built assets and network logs for retired selectors.
- [x] Load an E01 save via the new renderer.
- [x] Run non-Midway smoke tests.
- [x] Rollback uses a prior package, with no second renderer bundled.

## Handoff

### Task evidence for central review

[Core #214](https://github.com/Eskivoski/Core/pull/214) starts at `a57cfce926f5d234c0738eec92c3f4ce4b5d02d3` (including #213 and #212). The retirement commit is `21d9a3ecb801ff9edf18098dc51b5742d84c97b0` and the admission and touch follow-up is `df35c5cc1d45ada43924c7eb5e231e05c5f3519e`. The [inventory, commands and recovery procedure](https://github.com/Eskivoski/Core/blob/df35c5cc1d45ada43924c7eb5e231e05c5f3519e/docs/master/BOARD-RETIREMENT.md) accompany the change. Coordination input is `7717adab45c8f0c3919222cd448b5ba3c1bdfef2`. [Coordination #85](https://github.com/Eskivoski/Coordination/pull/85) records the package evidence in `4b3d9c3a050917dac56dba64703b8cd8e8dc2a38` and the final documentation revision in the PR description. M07-25 was integrated in [Core #210](https://github.com/Eskivoski/Core/pull/210) and [Coordination #76](https://github.com/Eskivoski/Coordination/pull/76).

The Web inventory contains 29 v.07 files and four shared files. The former root template, generated unit art, legacy scripts, implicit static aliases, board switch and retired visual fixtures are gone. Lobby, room and review use one presentation. The detached reviewer has no room transport. The approved v.08 palette, Library data, historical readers and E01 4/3 definition remain unchanged. No data migration is required. The 6/5 candidate remains offline and Edition 2 stays reference-only.

### Private package

Website `cdb67e4d90c20491d0d97bba1c306a83522e0d06` and Library `756fb4254fc48a981fe9a844769a2a8247d23631` were used for both packages. Two exports and builds of the proposed Core commit reproduced both manifest digests.

| Core | Source SHA-256 | Verified runtime SHA-256 |
| --- | --- | --- |
| `df35c5cc` | `299d9475ea1b71e3acb99cff45af146b9b369600a9a15e0882f3577a97f72b68` (651 files) | `648cfd1340693d8d93bcaddc807f5204312cb94c74ebc52f213f89603ab7582e` (170 files) |
| `a57cfce9` | `ac712b9399bb542f5a48976bc4f6a0ee5cfab5bf5944429a73876e10491cbc91` (679 files) | `4ea77a5f0db738c3c6db885b35c6b854c4f0dd9276ec12cc9d9342af2d262335` (143 files) |

Use separate output paths and trusted tools from each matching Core revision. The prior verifier accepted the prior package. The new verifier rejected that package with `Unexpected runtime path`. For rollback, stop the rehearsal, preserve the current stores and subsequent writes, verify the prior bundle, restore the matching backup in isolation and check both seats, saved identity, consent and replay. No live restore, activation or deployment occurred.

### Reproduction

Use Node 24, Playwright 1.57, Chrome 159 and OpenSSL 3. From the proposed Core checkout with sibling Library and Website repositories, choose a private scratch path outside the repositories. Set the test browser, Node module path and OpenSSL paths as in the linked guide. The commands below use the proposed commit and new destinations.

```powershell
$src = Join-Path $scratch "source"
$runtime = Join-Path $scratch "runtime"
node scripts/pilot-release.cjs export --core (Get-Location).Path --core-sha df35c5cc1d45ada43924c7eb5e231e05c5f3519e --library (Resolve-Path ../Library).Path --library-sha 756fb4254fc48a981fe9a844769a2a8247d23631 --website (Resolve-Path ../Website).Path --website-sha cdb67e4d90c20491d0d97bba1c306a83522e0d06 --out $src
$sourceHash = "299d9475ea1b71e3acb99cff45af146b9b369600a9a15e0882f3577a97f72b68"
$runtimeHash = "648cfd1340693d8d93bcaddc807f5204312cb94c74ebc52f213f89603ab7582e"
node scripts/midway-release.cjs build --source $src --sha256 $sourceHash --out $runtime
node scripts/midway-release.cjs verify --dir $runtime --sha256 $runtimeHash
$env:LIBRARY_DIR = Join-Path $src "Library"
$env:MIDWAY_RUNTIME_DIR = $env:M07_ASSET_RUNTIME = $runtime
$env:MIDWAY_RUNTIME_SHA256 = $runtimeHash
$env:M07_CHECK_ASSETS = $env:L05_FAST = $env:L05_V17 = "1"
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
node --test --test-concurrency=1 tests/midway-v07-assets.test.cjs tests/midway-v07-retirement.cjs
foreach ($flag in "0", "1") {
  $env:MIDWAY_REMOTE_ORGANIZATION = $env:MIDWAY_REMOTE_GROUPING = $flag
  node --test --test-concurrency=1 tests/l05-web-pvp.cjs
  if ($LASTEXITCODE) { throw "L05 failed" }
}
```

### Checks and limits

- The installed package passed the six checks with remote switches off, including 421 identical replay frames from the two seats. A separate L05 run with both switches on passed and matched all 422 frames, including the additional deployment frame. Both runs completed 420 simulated minutes and used an assisted clock after restart only. The Wildcat's target level and time to the next level appeared in `#selection-detail` after reconnection. Kate's payload was private and orders stayed disabled until resume.
- The retirement probe found 33 web files, zero retired tokens in 65 source and 55 runtime files, 25 distinct module and style requests per lobby and room, one board and one session bootstrap, nine single event handlers and no foreign or retired requests. A checkpoint survived a service restart and new sign-in with the same room, side, chart revision and time. One ready action advanced the revision exactly once.
- L03 passed ten checks including the E01 build on the initial package. Its E01 and re-pinned balance rejection case passed again on the final export. For this check supply the audited wave 13 export as `L03_SOURCE`, `$src` as `L03_V17_SOURCE` and `$sourceHash` as `L03_V17_SHA256` to `node --test tests/l03-midway-release.cjs`.
- The delayed CSS probe reproduced a premature form on `21d9a3e`. The session stylesheet could override the HTML hidden state before the board stylesheet and handlers arrived. The original invitation timeout did not identify which POST was missing. The follow-up keeps admission explicit and reports only the fixed POST operation on failure. No timeout or assertion was relaxed.
- P02 opened a valid Midway replay from both lobbies, both room paths and the direct secondary review URL. All used the main media allowlist. A synthetic archive was rejected without replacing the valid view. Unsupported synthetic replay actions were hidden and disabled. Home returned to index zero with exactly the authorized `evStart` event and no later loss.
- Source checks during integration included 52 session and Website cases, 30 detached presentation cases, seven map and history cases, both P01 variants and T06G. After touch changes V03 verified target size, center hits, keyboard focus, reflow and contrast. At 320 px both toolbar arrows and both zoom controls measured 24 px wide. The multi-select checkbox measured 24 × 24 px and the live chat toggle met the 44 px target. The detached board matched all 65 reference layouts in five languages. The two quality checks passed. For V03 and the family browser suites use historical Library `00ed36102d7815570edfbf25724b50d47bd74ef4` with the reviewed `scenarios/midway-1942/v07` media added to a disposable copy and axe-core available.
- Earlier integration runs included 29 live cases with mixed 3/2 and 4/3 entry and 50 non-Midway smoke cases on the #213 base. F01, T07, H06 and five V08 Air checks also passed on the #212 base. Historical readers passed 3/3 in isolation on the #210 task base. Concurrent load had also produced an empty start failure at the existing eight-second fixture deadline on a separate #213 checkout. The reader timeout and assertions remain unchanged.
- Library `9200f30a214ca0bdeb5b7f50bfca2a6fe7bd1f4a` adds only the Battle over Britain v.06 HTML. The pilot exporter rejects that path on both base and candidate. The earlier Library pin has identical Midway inputs. No exporter exception was added.
- Media remain opt-in for private loopback use. Without permission the playable board stays unavailable. No public media clearance, physical device, human two-player acceptance, live store restoration or release approval is implied.

### Central verification

[Core #214](https://github.com/Eskivoski/Core/pull/214) at [`b99e55eb`](https://github.com/Eskivoski/Core/commit/b99e55ebb24e096c3a14b85b8bae062fb589b5d6) and [Coordination #85](https://github.com/Eskivoski/Coordination/pull/85) at [`45ecf1a7`](https://github.com/Eskivoski/Coordination/commit/45ecf1a7bb737afc493381d63c780b21a3ec9a7e) are on main. Central review tested Core `df35c5cc` against Library `756fb425`, Website `cdb67e4d` and Coordination `5d36d7e3`. Both merge trees matched the reviewed trees. All 32 checks passed without skips. The 24 shared service, scenario, map and palette checks and one P02 browser test passed. Six installed checks passed with remote organization and grouping off. L05 passed again with both on. The two seats matched across 421 and 422 frames respectively. A delayed stylesheet exposed a premature form on the earlier draft. The final package kept it hidden until admission, reopened an E01 checkpoint and showed one handler per tested control and zero retired requests.

The integrated private source and runtime reproduced all 651 and 170 reviewed files respectively. Their manifest digests are `1b45168c03307b559987e8e53cabd587a72f999b4d467c0e0a25a1724ad0adb2` and `ed3e6f542fcc2ff994706d229e8e771dace2844058bbf0baa02e9795d9164a2b`. The previous tools validated the previous 143-file package and the new inventory rejected it. Rollback uses that separate package.

The source exporter rejected Library `15769484` on both Core `a57cfce9` and `df35c5cc`. The only additions since the verified Library pin are three Battle over Britain HTML files. Retain the verified input for [release rehearsal](Midway-v07-29-release.md) until the exporter and Library agree. Media remain restricted to explicit private loopback tests. No production service changed.
