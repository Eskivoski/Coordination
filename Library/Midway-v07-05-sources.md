# M07-05 · Separate source archives from runtime content

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #7](https://github.com/Eskivoski/Coordination/issues/7) |
| Work area | Library · B |
| Scope | Library · scenarios/midway-1942 and units, Core · scripts/pilot-release.cjs |
| Requires | [04](../Core/Midway-v07-04-versions.md) |
| Unlocks | [06](../Scenarios/Midway-v07-06-map.md) · [07](../Units/Midway-v07-07-profiles.md) · [15](../Library/Midway-v07-15-assets.md) |
| Related work | [Library #45](https://github.com/Eskivoski/Library/pull/45) · [Library #46](https://github.com/Eskivoski/Library/pull/46) · [Core #173](https://github.com/Eskivoski/Core/pull/173) |

## Goal

Give the candidate a reproducible manifest without shipping prototype or documentation files.

## Implementation

Enumerate scenario data, palette, symbols and derived assets with hashes and owners. Keep the v.07 HTML in Coordination. Classify the archived v.06 and master illustrations as source-only. Reconcile the exporter inventory with current main and the paired release tooling. Do not ignore arbitrary extra files by extension.

## Acceptance criteria

- [x] Two clean exports produce identical lists.
- [x] An unexpected source file fails validation.
- [x] The runtime excludes reference HTML, documentation images and local tools.
- [x] Run tests/v05-pilot-release.cjs with the actual candidate checkouts and no external script patch.

## Handoff

Keep the [reviewed save identities](../Core/Midway-v07-04-versions.md) intact when classifying source files and runtime inputs. Preserve the [approved palette](../Scenarios/Midway-v08-palette.md) in the export.

[Core #187](https://github.com/Eskivoski/Core/pull/187), [Library #50](https://github.com/Eskivoski/Library/pull/50) and [Coordination #42](https://github.com/Eskivoski/Coordination/pull/42) passed [combined review](../Scenarios/Midway-v07.md#review-and-handoff). The task tests passed on the following heads.

| Repository | Input | Tested head |
| --- | --- | --- |
| Core | `34a3f6555e73416948e18c1bb6e7484f599ab08c` | `3d26c15693360e3a75ee372a026176020a39c93a` |
| Library | `b1618f396c816f38541f3b52775fe88450ce735e` | `9afb940865ae6319053ad5480ead7284fdbd9717` |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Same revision |
| Coordination | `d403f5cd4ccba6c1728599694e932b4955bb2ee2` | Reference input and base for this evidence |

### Source and runtime inventories

The [Library inventory](https://github.com/Eskivoski/Library/blob/9afb940865ae6319053ad5480ead7284fdbd9717/scenarios/midway-1942/content-inventory.json) lists 85 paths under the scenario and unit directories with owner, use and raw Git SHA-256. It classifies 66 Midway runtime resources (38 JSON files and 28 SVGs), four aircraft resources used outside Midway and 15 source-only files. The full V05 manifest records the inventory's own digest and every file digest for Core, Library and Website.

| Resource | Owner | Use | Raw SHA-256 |
| --- | --- | --- | --- |
| Archived standalone v.06 | Library | Source archive | `016435721fa182b93c407fc61e75d2870295d5b38ca5b684a4d651f8eb6f0705` |
| Standalone v.07 | Coordination | Prototype reference | `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9` |
| Standalone v.08 | Coordination | Palette reference | `3ab23c416c06ddef50d2730bdec5c7f4b072e4b1b340c65e37244b05de4e3597` |
| Midway `colors.json` | Library | Runtime palette | `8ea92a15fb83bf63eb928e30661bac540f2fa456e79b75c5b149c0fd1a321286` |
| `historical-inset.svg` | Library | Runtime derived chart art | `6fa9393684728db9b65ec878843dd50178721474335ba6d5a53969b4dbe84733` |
| `content-inventory.json` | Library | Source inventory | `815e556dbce64a7376ce2b3c518081bb69fddf65b536b12f475b0d9463c5ea27` |

The full source export retains all 23 Core master illustrations, the offline cartography tool and all other tracked scenario material including Battle over Britan v.01. Exact exceptions admit the reviewed archive paths. Existing V05 and L03 inventories still hold for the older pins. The dedicated Midway runtime contains 31 Core, 66 Library and 26 Website files. Its allowlist excludes the prototypes, master illustrations and local tools. V05 still resolves Midway, the glider circuit and Battle of Britain from the full source export.

The Edition 2 comparison used [Core #173 at 0e4a49f](https://github.com/Eskivoski/Core/commit/0e4a49f90de6693a9d821d8e7064324980fdbb91), [Core #174 at c274fd7](https://github.com/Eskivoski/Core/commit/c274fd728b343db25d825f26e0bcfb280d59df08) and the [Library draft at 393ac5e](https://github.com/Eskivoski/Library/commit/393ac5e0ca77b9864486864ec19d758df4e6fe5a). Their paired lab pins refer to 5/4. The Library draft diverges from the archived v.06 and the approved palette. This candidate uses the current single-edition runtime builder, with its released definition checks, and retains the Edition 1 4/3 identity `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` and save/history 1/1.

### Evidence and reproduction

Both independent runs produced identical paths and bytes for each output. The manifests include the exact Git inputs.

| Package | Files | Manifest SHA-256 |
| --- | ---: | --- |
| Full source | 580 | `67f3fb75c0f085d1616166c7f8cea6eaadb341d4b5665617999fa9ab772b5b0d` |
| Midway runtime | 123 | `5ab13624acade678dd4dc240d7e03aa9d8d955e0e42f6e4177ac2babc14bc580` |

From the Core candidate checkout, use Node 24 and Git 2.55 with the three adjacent checkouts at the tested heads. The stores must also contain the historical pins listed in the [V05 instructions](https://github.com/Eskivoski/Core/blob/3d26c15693360e3a75ee372a026176020a39c93a/docs/v05-pilot-release.md#explicit-integration-checks).

```powershell
$env:V05_CORE_GIT = (Get-Location).Path
$env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
$env:V05_WEBSITE_GIT = (Resolve-Path ../Website).Path
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs
node --test --test-concurrency=1 tests/v05-library-assets.cjs
```

The V05 suite passed 5/5 from those checkouts using the checked-in exporter. A tracked extra HTML file in cartography, an extra unit JSON, a stale palette hash and an unexpected master illustration sibling all failed validation. The historical V05 digest checks passed at their original pins. V05 asset compatibility passed 2/2.

The [L03 regression](https://github.com/Eskivoski/Core/blob/3d26c15693360e3a75ee372a026176020a39c93a/docs/l03-midway-release.md#isolated-regression) passed 10/10 with the audited wave 13 export and the historical Draft v17 V05 source (`d84f09ab1abb37cc99df5ee845c5cc5105620e44ee66304aa55cf4da64ec9efc`). The [M07-04 reader regression](../Core/Midway-v07-04-versions.md#reproduce) passed 8/8 using the candidate Library as `LIBRARY_DIR` and the same archived fixtures. `tests/scenario-colors.test.cjs` and `tests/t05d-catalog.test.cjs` passed 10/10 with the candidate Library, Chrome, Playwright and the pinned IC 004 fixtures. The package checks used local Git inputs, and the recovery checks used disposable rooms.

### Integration

Central review verified the trees of [Core d087362](https://github.com/Eskivoski/Core/commit/d08736205f5ccefd249636d31e03ff9e9eb0481d), [Library 702993b](https://github.com/Eskivoski/Library/commit/702993b3eedf8ecd177de1eaebfd1761b26f9143) and [Coordination 36e1100](https://github.com/Eskivoski/Coordination/commit/36e1100c5a48846cf07109413875ea92d7a8213a) against the reviewed heads. All 35 tests passed without skips. A separate raw Git check verified every path and digest in the 85-file Library inventory.

The export from the merge commits preserved all 580 source and 123 runtime file hashes. The new Git identities changed the source manifest digest to `1d24d427886d20fc9d76a93b09688ec2a534400e73725e22701e1aaeb1121148`. The runtime manifest references that source and verified as `589ab2c948c36e768a9a342c37134fc3f1434b61428f4954f9614f43b227de84`. These local checks did not activate a release.
