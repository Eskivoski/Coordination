# M07-08 · Reconcile the 57 groups and their identities

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #10](https://github.com/Eskivoski/Coordination/issues/10) |
| Work area | Units · B |
| Scope | Library · deployment/units.json and Core · historical names and organization adapters |
| Requires | [06](../Scenarios/Midway-v07-06-map.md) · [07](../Units/Midway-v07-07-profiles.md) |
| Unlocks | [09](../Core/Midway-v07-09-flight.md) · [18](../Core/Midway-v07-18-cards.md) |
| Related work | [Library #38](https://github.com/Eskivoski/Library/pull/38) · [Core #164](https://github.com/Eskivoski/Core/pull/164) |

## Goal

Reproduce the full force and preserve identity through organization and replay.

## Implementation

Change the two strike SBD groups on Enterprise and Hornet from 12 to 13 each and those on Yorktown from 12 to 14. Keep scout detachments separate. Check historical designations, sections, home, origin, stable IDs, two airborne PBY groups and Tone No. 4 second launch at minute 30 or later. Compare demo overrides separately.

## Acceptance criteria

- [x] Assert the complete ID-to-strength map, 566 aircraft and the per-base counts in the audit.
- [x] Demonstrate 558 for E01.
- [x] Verify split, recombination, diversion and replay preserve lineage and count.
- [x] Demo uses its explicit groups and counts.

## Handoff

[Core #190](https://github.com/Eskivoski/Core/pull/190) and [Library #53](https://github.com/Eskivoski/Library/pull/53) implement [Eskivoski/Coordination#10](https://github.com/Eskivoski/Coordination/issues/10). Central review integrated the roster before M07-15. Both parents and each tested tree matched [Core c200b80](https://github.com/Eskivoski/Core/commit/c200b8027cd5dfff43a1996a23e679de4609f5d0), [Library 114ba52](https://github.com/Eskivoski/Library/commit/114ba526d544d1b00c31736379f7c05f8d0231ae) and [Coordination #47 at 51a955a](https://github.com/Eskivoski/Coordination/commit/51a955ad86b866b7e1cbf2a52b6e6903432d555a). All 25 focused checks and seven packaging checks passed independently.

| Repository | Integrated input | Tested head |
| --- | --- | --- |
| Core | `9bd681197d7141d035cf021396fe260bf4919460` | `2995960e3ef096921ef313d4379d27457a5c62ca` |
| Library | `5303ba2ec3460c6fa00933f8dca45444d98dcc57` | `046267d75523a3432e94595b29df0eddb890a683` |
| Coordination | `6daf22e7ea3709060fafe742fd82a2ea0eb57013` | Reference input and base for this evidence |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Same revision |

### Roster and identity

The comparison executes the independently pinned v.07 inline engine from Git blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` after verifying its SHA-256 `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9`. The 57 entries match by ID, strength, type, side, home, origin, designation, section, qualifier and display number. Absent optional name fields are equivalent to null. The Library counts also agree with the six relevant changes in [Library #38](https://github.com/Eskivoski/Library/commit/bfd3c3ef5e3c2b7d4474c2c8f25e86c7686955c4). The deck policy from [Core #164](https://github.com/Eskivoski/Core/commit/a36a366cc4ff1f713061b798e9117958471aec09) belongs to M07-10.

| Base | E01 4/3 aircraft | Offline 6/5 aircraft |
| --- | ---: | ---: |
| Akagi | 61 | 61 |
| Kaga | 73 | 73 |
| Sōryū | 57 | 57 |
| Hiryū | 57 | 57 |
| Tone | 4 | 4 |
| Chikuma | 2 | 2 |
| Enterprise | 69 | 71 |
| Hornet | 70 | 72 |
| Yorktown | 65 | 69 |
| Midway | 100 | 100 |
| **Total** | **558** | **566** |

- The 6/5 preview exposes the reference designation, section and detachment qualifier on the flight name. A diverted part carries the original roster entry and the immediate parent instance. The existing counter palette and classification resolve from the roster entry. A completed transfer changes both home and effective base while retaining the original group ID and origin.
- The replay projection retains all 566 aircraft and summed initial strength across four frames. The test splits a Yorktown fighter group into eight and five, rejects recombination with the other section, and recombines into the original ID. It stages two scout elements after touchdown at Yorktown and Enterprise and exercises the engine's recovery reconciliation. The replay retains the scout's name, parent, original entry, home and both actual landing bases. The transfer to Hornet is flown in a separate test.
- Two Catalina groups start airborne in both full-game openings, with three elements of two aircraft per group. Tone No. 4 section 2 departs no earlier than minute 30 under both human/computer side assignments. The service demo is verified independently of the HTML. It retains 23 explicit groups and 210 aircraft under both seat choices in each definition, with two four-aircraft Catalina patrols and both Yorktown strike groups at 12.
- The candidate digest is `707054222e008a6e2d7651793658ac66b88460e2e4e4810640f78b7ffb3a21c1`. Its source-only roster Git SHA-256 is `3d057795d0713129114719fcbe60df35533a6f9e4c6d55e6490a874c619bba3f`. E01 retains `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` and the v.08 palette. Its seeded passive-seat runs finish at minute 420, JP 28 / US 0 with the US passive and JP 0 / US 37 with Japan passive. Battle of Britain matched its baseline through a complete game.

### Verification

The 53 focused and regression tests passed without skips, including Chrome map controls, the 1/1 and 2/2 archive readers, ordered continuation to results and replay, original IC 004 binary saves, and remote organization after restart. The 5/4 draft checkpoints remained tied to their pinned readers. Candidate replay was projected from disposable in-memory state. The offline preview has no catalog entry or persistent room reader or writer.

V05 passed 7/7 without skips. Both raw Git source exports matched and both E01 runtime packages matched. The package excludes the candidate roster. The historical exports and all 89 scoped Library inventory entries were checked by the V05 suite.

| Package | Files | Manifest SHA-256 |
| --- | ---: | --- |
| Full source | 589 | `1dae985ade849018cd1778257a00c2345e0e2e9fb90d4bab681e0da2353be596` |
| E01 runtime | 123 | `3b4a2415773cba2fb16b4bdaa91b1137f4378b3dc17b3f2156f9bfbc50b74700` |

M07-15 also edits the Library content inventory. A three-way merge of the above heads with M07-15 Core `b38f87bb00a31d54d3c29bc79cb6bed28e672734` and Library `c2eb86a84dc1a1e65fac2f934163f7ff578d4d8e` produced Core tree `810c015ef0bb0cf3c1fc21ba1f6cb9e0eeb829e0` and Library tree `891f06d3148a34d0efcf7b25f6efb112dace0c8a` without conflicts. The merged Library archive matched all 107 inventory hashes. The 16 focused map, reference and roster tests passed on those trees with Chrome enabled. That rehearsal used an earlier Core revision. The [final combined review](../Library/Midway-v07-15-assets.md#central-verification) used Core `d95c223` and retained all 89 roster inventory entries.

### Reproduce

Use Node 24 and the paired checkouts. Point `LIBRARY_DIR` to the Library head and `COORDINATION_DIR` to the Coordination checkout. Set `CHROME_BIN` to Chrome and `NODE_PATH` to a Node directory containing Playwright for the canvas check.

```powershell
node --test tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-roster.test.cjs
```

For the full regression, set `M07_BASELINE_LIBRARY_DIR` to the separate M07-05 Library archive at `702993b3eedf8ecd177de1eaebfd1761b26f9143`. Prepare `M07_ARCHIVES`, `M05_ORIGINAL_LIBRARY`, `M07_WAVE_FIXTURES` and `MIDWAY_LEGACY_SERVER` as described in the [room reader recipe](https://github.com/Eskivoski/Core/blob/1c0b9ee160eedcf43de90b19dded9d9c862c1cd2/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24). Keep `LIBRARY_DIR` on the candidate and run from Core.

```powershell
node --test --test-concurrency=2 tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-roster.test.cjs tests/midway-v07-profiles.cjs tests/midway-versions.test.cjs tests/midway-archive-readers.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/midway-pilot.test.cjs
$env:V05_CORE_GIT = (Get-Location).Path
$env:V05_LIBRARY_GIT = (Resolve-Path ../Library).Path
# Set V05_WEBSITE_GIT to the Website checkout at the tested head.
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

For the combination, run `git merge-tree --write-tree` on the pairs of heads above, archive each result with Git and rerun the three focused test files against those archives. Compare every inventory entry against the raw bytes in the archived Library.
