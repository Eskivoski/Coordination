# M07-07 · Map the 16 aircraft profiles and seven decks

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #9](https://github.com/Eskivoski/Coordination/issues/9) |
| Work area | Units · B |
| Scope | Library · units/air, units and scenarios/midway-1942/deployment/balance.json |
| Requires | [05](../Library/Midway-v07-05-sources.md) |
| Unlocks | [08](../Units/Midway-v07-08-roster.md) · [09](../Core/Midway-v07-09-flight.md) · [15](../Library/Midway-v07-15-assets.md) |
| Related work | [Library #39](https://github.com/Eskivoski/Library/pull/39) · [Library #40](https://github.com/Eskivoski/Library/pull/40) |

## Goal

Represent aircraft performance and deck limits as typed Midway data.

## Implementation

Crosswalk all TYPES entries to stable unit IDs, including kateScout and sbdScout. Record cruise and maximum in knots, range in equivalent NM, service, detection, role, damage and defence. Map carrier limits by ship and distinguish groups from aircraft explicitly. Keep reusable unit defaults intact where Midway differs.

## Acceptance criteria

- [x] Compare all 16 triples and seven limits to the audit reference by ID.
- [x] Reject a missing profile, duplicate alias, non-positive speed and mixed capacity units.
- [x] Load another scenario with no Midway override and compare it to baseline.

## Handoff

Profile and deck data remain separate from the [map changes](../Scenarios/Midway-v07-06-map.md). The shared inventory includes both sets of inputs.

[Library #51](https://github.com/Eskivoski/Library/pull/51) and [Core #188](https://github.com/Eskivoski/Core/pull/188) passed [combined review](../Scenarios/Midway-v07.md#review-and-handoff) after M07-06. [Coordination #44](https://github.com/Eskivoski/Coordination/pull/44) records the task evidence.

| Repository | Input | Tested head |
| --- | --- | --- |
| Core | `d08736205f5ccefd249636d31e03ff9e9eb0481d` | `1c0b9ee160eedcf43de90b19dded9d9c862c1cd2` |
| Library | `702993b3eedf8ecd177de1eaebfd1761b26f9143` | `d1cd7a80eee87f7f522cc44fb226344b561b55eb` |
| Coordination | `0060cd841d01e2ac77c95ce0f2e2f8ded20fd990` | Input to this evidence and v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Same revision for V05 |

### Candidate data

`scenarios/midway-1942/deployment/balance-v07-profiles.json` is an explicit preflight input. Keeping the candidate separate from the active `balance.json` lets existing Core versions continue to read the same 4/3 definition from Library. The profile object uses stable aircraft type IDs and retains the prototype alias in each entry. In particular, `kateScout` maps to `ww2-pacific.kate-scout` and `sbdScout` maps to `ww2-pacific.sbd-scout`. Speed fields are in knots. Full fuel is the equivalent nautical-mile range at medium altitude and cruise power. Service is in minutes, detection ranges in nautical miles, and defense and damage are the prototype coefficients. Role values translate the prototype roles into English identifiers.

Deck limits count aircraft. By carrier instance ID, the limits are `akagi` 72, `kaga` 84, `soryu` 70, `hiryu` 70, `enterprise` 81, `hornet` 81 and `yorktown` 81. E01 still counts groups using the active balance. [Library #39](https://github.com/Eskivoski/Library/pull/39) at `6c757a5751b881efee65f28f7e0439d2fbab68f8` and [Library #40](https://github.com/Eskivoski/Library/pull/40) at `d331a5139c47fbee146221210d07646bfea42bb1` match all 16 flight triples and seven ceilings. The candidate uses the audited v.07 HTML as the source for every profile field and adds its own schema. The old 5/4 drafts remain tied to their original readers.

### Verification

- The four focused tests passed. They read the pinned HTML object literals and compare every field by stable ID. The rejected cases cover a missing profile, duplicate alias, zero cruise, negative maximum, a numeric string, cruise above maximum, group capacity, mixed units, a missing carrier and an unexpected capacity entry for a cruiser. The test also exercises the CLI exit status and diagnostics.
- E01 retained 4/3, its reviewed definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`, 558 aircraft, the v.08 palette and group limits. Both seeded passive-seat runs matched the complete M07-05 end state at minute 420. With the US seat passive, the result was JP 28 / US 0. With the Japanese seat passive, it was JP 0 / US 37.
- Battle of Britain loaded through its own adapter without a Midway override. The resolved inputs, metadata, actions, views and final state matched the M07-05 Library export through a complete game.
- The focused tests, archived-room matrix, version checks and historical-air regressions passed **23/23** with no skips. The matrix checked the next 80 ticks, final results, replay and private board binding through catalog reversal, including the supported 1/1 and 2/2 formats. Original-package 5/4 continued only on its pinned readers.
- V05 export and asset tests passed **7/7** with no skips. Both clean source exports matched at 583 files and manifest SHA-256 `7b6eed870c7da298a247d367b3e0fb3c21f83d78e558c9003343218620d4ef43`. Both 4/3 runtime exports matched at 123 files and manifest SHA-256 `97d37e19a3f1210c0bf2ae4686eac93303e661b83b29e0e66616d67f4c1e3556`. The complete source retains the candidate as `source-only` with raw Git SHA-256 `67a7d4af687b3b4936aee10bb2e798aa8d9f37e3cf0a2c6f28b7cfac49ac62e8`. All 85 entries from M07-05 were preserved.
- The only shared file with M07-06 is `scenarios/midway-1942/content-inventory.json`. A three-way merge of Library M07-06 `f20f318175b59a12ae0c70b2045ae1ecc51d54b8` and Library M07-07 `d1cd7a80eee87f7f522cc44fb226344b561b55eb` produced tree `663f82883aeb70d20127d3a58fc95a16d13a03fe` without conflicts. All 89 scoped paths and raw Git hashes matched, including M07-06's three candidate files. The four focused tests passed on that Library tree with Core M07-07.
- Combining Core M07-06 `b1ad527ac088a84bf956dfa44b242880048d7a73` with Core M07-07 yielded tree `4ffac3cfa5380a3f3adc6ae0ad1bd332ebf4afe4` without conflicts. With the combined Library tree, the profile, map, reference and active reader tests passed **19/19** with no skips, including Chrome automation for canvas controls.

### Central verification

The reviewed heads and both merge parents were verified for [Core 9bd6811](https://github.com/Eskivoski/Core/commit/9bd681197d7141d035cf021396fe260bf4919460), [Library 5303ba2](https://github.com/Eskivoski/Library/commit/5303ba2ec3460c6fa00933f8dca45444d98dcc57) and [Coordination aae10b3](https://github.com/Eskivoski/Coordination/commit/aae10b36cc8bcf90942fa2584245a3d976aa5265). Each tree matched its isolated combination. All 89 inventory hashes matched, including the 85 original entries.

The central runs passed with no skips. Results by suite were 14/14 for map and profile comparisons, 164/164 for Midway, 50/50 for shared regressions, 3/3 for historical readers and 7/7 for packaging. Some suites overlap.

The local rebuild from the integrated commits produced 588 source files (manifest SHA-256 `dedefa05d56653057c9becfbe9444ace78652e26aa1d9f8a934deb355e75cd57`) and 123 runtime files (`3a28cfc8897f3a5bf4cde055aefd43155d55d8ff338a95f55da490c59dc22200`). The four new Library inputs remain source-only. The runtime package retains E01 4/3. No deployment took place.

### Reproduce

Use the paired Core, Library and Coordination checkouts above. The baseline must be a separate archive of Library M07-05. From Core, with Node 24 and PowerShell 7, run

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:M07_COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_BASELINE_LIBRARY_DIR = Join-Path ([IO.Path]::GetTempPath()) ("m07-07-baseline-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $env:M07_BASELINE_LIBRARY_DIR | Out-Null
$baselineTar = $env:M07_BASELINE_LIBRARY_DIR + ".tar"
git -C ../Library -c core.autocrlf=false archive --format=tar --output=$baselineTar 702993b3eedf8ecd177de1eaebfd1761b26f9143
if ($LASTEXITCODE) { throw 'Baseline archive failed' }
tar -xf $baselineTar -C $env:M07_BASELINE_LIBRARY_DIR
if ($LASTEXITCODE) { throw 'Baseline extraction failed' }
node scripts/validate-midway-v07-profiles.cjs $env:LIBRARY_DIR
node --test tests/midway-v07-profiles.cjs
```

For the full compatibility run, prepare `M07_ARCHIVES` and `M05_ORIGINAL_LIBRARY` with the [room reader recipe](https://github.com/Eskivoski/Core/blob/1c0b9ee160eedcf43de90b19dded9d9c862c1cd2/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24), then point `LIBRARY_DIR` back to the candidate.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
node --test --test-concurrency=2 tests/midway-v07-profiles.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/midway-archive-readers.cjs
$env:V05_CORE_GIT = (Get-Location).Path
$env:V05_LIBRARY_GIT = $env:LIBRARY_DIR
# Point V05_WEBSITE_GIT to the Website checkout at the tested head.
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

To repeat the combined check, run `git merge-tree --write-tree` on each pair of heads above and archive the resulting trees into fresh directories. Use raw Git blob bytes when comparing inventory hashes. From the combined Core directory, keep the baseline and archive variables above, set `LIBRARY_DIR` to the combined Library export and point both `COORDINATION_DIR` and `M07_COORDINATION_DIR` to the pinned Coordination checkout. Set `NODE_PATH` to a Node directory containing Playwright and `CHROME_BIN` to the Chrome executable.

```powershell
node --test --test-concurrency=2 tests/midway-v07-profiles.cjs tests/midway-v07-map.test.cjs tests/midway-v07-reference.cjs tests/midway-versions.test.cjs
```

Flight consumption, deck queues and rules activation remain assigned to later tasks. This handoff used local fixtures and synthetic rooms.
