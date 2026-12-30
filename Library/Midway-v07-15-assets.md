# M07-15 · Extract the reference art and detection sound

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #17](https://github.com/Eskivoski/Coordination/issues/17) |
| Work area | Library · D |
| Scope | Library · runtime assets and metadata, Core · asset routes and policy |
| Requires | [05](../Library/Midway-v07-05-sources.md) · [07](../Units/Midway-v07-07-profiles.md) |
| Unlocks | [16](../Core/Midway-v07-16-shell.md) |
| Related work | [Library #46](https://github.com/Eskivoski/Library/pull/46) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Core #171](https://github.com/Eskivoski/Core/pull/171) |

## Production use

On 2026-12-30 the project owner confirmed that the aircraft portraits are original artwork and that Eskivoski owns the website material. This confirmation covers the v.07 portraits, flags, silhouettes, atoll drawings and radar alarm for the [Midway production release](../Core/Midway-v07-29-release.md). The inventory below describes what could be established from the HTML alone. The owner supplied the missing confirmation separately. No third-party redistribution license is inferred.

## Production update · 2026-12-30

[Core #227](https://github.com/Eskivoski/Core/pull/227) is in the [verified release](../Core/Midway-v07-29-release.md#production-rollout). The installed HTTPS service now serves all 17 approved assets by digest. The local reference switch still requires loopback.

## Goal

Provide the actual v.07 visual and audio resources without importing its monolith.

## Implementation

Use the [approved Midway Dec 27 v.08 palette](../Scenarios/Midway-v08-palette.md) for all colors in the migrated board.

Inventory the 14 embedded JPEG portraits, shared scout mappings, silhouettes, flags, atoll paths, palette tokens and radar PCM. Record origin, digest, dimensions and reuse rights. Extract each unique resource once. Expose a same-origin manifest, retain provenance outside the runtime and map the 26 existing symbols to the new renderer.

## Acceptance criteria

- [x] Resolve all 16 aircraft entries, both flags, ship silhouettes, missing-image fallback and the reference alarm.
- [x] Verify hashes, cache handling, MIME and content policy in a packaged build.
- [x] No duplicate data URIs, speculative substitute art or old textures are loaded by the candidate asset route.

## Handoff

The reference route is disabled by default. [M07-16](../Core/Midway-v07-16-shell.md) can use it in the local board fixture.

[Coordination #17](https://github.com/Eskivoski/Coordination/issues/17) passed [combined review](../Scenarios/Midway-v07.md#review-and-handoff) with the following inputs.

| Repository | Input | Tested head |
| --- | --- | --- |
| [Core #191](https://github.com/Eskivoski/Core/pull/191) | `9bd681197d7141d035cf021396fe260bf4919460` | `d95c2239937c4d41acc0b30171ced6570a99ef99` |
| [Library #54](https://github.com/Eskivoski/Library/pull/54) | `5303ba2ec3460c6fa00933f8dca45444d98dcc57` | `c2eb86a84dc1a1e65fac2f934163f7ff578d4d8e` |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Same revision |
| Coordination | `aae10b36cc8bcf90942fa2584245a3d976aa5265` | Evidence branch based on `6daf22e7ea3709060fafe742fd82a2ea0eb57013` with the central status update |

### Provenance and reuse

The supplied [v.07 Git blob](https://github.com/Eskivoski/Coordination/blob/427afcc/Midway%20Dec%2027%20v.07.html) is `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` with SHA-256 `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9`. The [asset manifest](https://github.com/Eskivoski/Library/blob/c2eb86a84dc1a1e65fac2f934163f7ff578d4d8e/scenarios/midway-1942/v07/assets/manifest.json) records the digests and dimensions of all 17 media files. Its own SHA-256 is `8dd410dc10ba4657a9d813fd8a8af38238cec79a851a1bfedb425fb39600f6e6`, recorded with every output file in the [M07-05 inventory](https://github.com/Eskivoski/Library/blob/c2eb86a84dc1a1e65fac2f934163f7ff578d4d8e/scenarios/midway-1942/content-inventory.json).

| Resource | Immediate source and conversion | Rights evidence |
| --- | --- | --- |
| 14 aircraft portraits | v.07 `aircraftPortraits`, line 7600. Exact decoded JPEG bytes. Avenger, Buffalo, Fortress and TBD are 444 × 296. Marauder, PBY, SBD and Vindicator are 443 × 295. D4Y, E13A, Kate, Val, Wildcat and Zero are 512 × 341. | The prototype gives no photographer, original collection, license or grant. The JPEG headers contain no attribution or license fields. Original provenance and distribution rights are unverified. |
| Two flags | v.07 legend, line 397. Existing drawings separated as static SVG with unchanged colors and viewboxes of 24.7 × 13 and 10 × 7. The v.08 source has the same drawings. | The prototype identifies the national designs. It supplies no separate attribution or reuse terms for its SVG drawings. |
| Silhouettes, fallback and atoll | v.07 `profiles`, `deckDetails`, `iconMarkup` and `atoll*`, lines 4832–4882 and 5891–5917. Paths retain their coordinates. The outline is shared by the atoll and island symbol. Symbol viewbox is −18, −18, 36, 36. | The prototype mentions two reference sheets without identifying them or giving reuse terms. Attribution and rights for the traced art are unverified. |
| Detection alarm | v.07 `createAlarmBuffer`, lines 5036–5047. The mono sample is signed 16-bit little-endian PCM at 44,100 Hz, SHA-256 `7df42fc1812d6568dc81c7de1945cc4900bf22caa22520220c352ba3a0342286`. The WAV has both consecutive copies from prototype playback, 86,436 frames or about 1.960 seconds. | The prototype labels it sample 02, “Eco de radar”. It supplies no creator, recording source or license. Rights are unverified. |
| Palette | Approved [v.08 HTML and palette record](../Scenarios/Midway-v08-palette.md). Runtime tokens come from the v.08 chart, counters, guide, interface and atoll. | The project approved the palette for Midway. That approval does not establish rights for the embedded media. |

The source establishes the bytes supplied for project review. See [Production use](#production-use) for the subsequent ownership confirmation. Library #46 and Core #179 establish the current palette integration. Core #171 is a stacked 5/4 draft with a synthesized two-tone alert and its own UI changes. The extracted PCM and geometry come from the supplied v.07, and the dormant 6/5 candidate remains outside the active scenario manifest.

### Delivery contract

On an isolated Core service, set `MIDWAY_V07_REFERENCE_ASSETS=1` to expose `<Midway base>/midway-v07-assets/manifest.json`. The default service leaves the route disabled. Resolve each `files[*].href` against the manifest URL. All paths stay on the same origin. The manifest uses `no-cache` to revalidate. Digest-addressed media use `public, max-age=31536000, immutable`, a strong ETag and explicit MIME. The existing E01 board and its content policy stay unchanged. Asset responses send `nosniff` and their own restrictive content policy.

The manifest maps the 16 aircraft and ten surface or land symbols by stable Library model ID. `kate-scout` and `sbd-scout` share the underlying portrait and path with their respective base type and still carry the scout mark. A missing portrait uses the known symbol's silhouette. An unknown symbol uses the reference ring and dot. The manifest also exposes generic carrier and cruiser paths and the chart's atoll paths. M07-16 and later tasks can attach this data when they build the new interface and contact alarm.

### Verification

- Chrome decoded 14 portraits and both SVG flags, and read the expected WAV duration from the packaged service. A disposable browser exercised known and unknown missing-image fallbacks and verified cross-origin media was blocked. The loaded E01 page issued zero requests to the candidate route. HTTP checks covered the opt-in, scenario isolation, MIME, strong and weak validators, `304`, `HEAD`, incorrect digest and missing files. The manifest loader rejects a corrupted asset and an external URL. All three asset delivery tests passed.
- All seven V05 package and compatibility checks passed. The two clean source and runtime exports reproduced their respective paths, bytes and manifests. The source export has 608 files and SHA-256 `67e2ac7f43bf0aa748a28c00eeb65e48ee5c2d6bac9e9ef2f974dd0a22b97125`. The runtime has 142 files and SHA-256 `92866cf2644b75eba79d443ef6cf6cd0e3119ba529ea4a68933c33ef43cbbafc`. It includes 18 additional Library files and the HTTP delivery module. All 89 previous inventory entries are unchanged. Prototype HTML and this provenance record stay outside the runtime.
- All 23 profile, version, recovery and historical-air regressions passed, including Battle of Britain parity and archived 1/1 and 2/2 rooms. The packaged E01 definition remains 4/3, SHA-256 `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. Active scenario data, counters, chart colors and interface files matched the preceding package byte for byte. Passive-seat E01 results at minute 420 were JP 28 / US 0 with the US seat and JP 0 / US 37 with the Japanese seat.
- [M07-08](../Units/Midway-v07-08-roster.md) landed first. Three-way checks with Core `2995960e3ef096921ef313d4379d27457a5c62ca` and Library `046267d75523a3432e94595b29df0eddb890a683` produced Core tree `110ca99f6516c55b088ebec5607d0a01467e9316` and Library tree `891f06d3148a34d0efcf7b25f6efb112dace0c8a` with no conflicts. Library's shared inventory retained the M07-08 candidate roster digest and the 18 assets, for 107 entries verified by the exporter. All eight combined roster and asset tests passed against locally packaged trees. The combined source has 609 files and the runtime has 142. Only the three M07-08 Core runtime files differ between the isolated and combined runtime file maps.

### Central verification

Both parents and the combined trees matched [Core b1b544b](https://github.com/Eskivoski/Core/commit/b1b544b10bf88be08ff8a077128159f7b0d6fbe0), [Library 703a20c](https://github.com/Eskivoski/Library/commit/703a20c1b8e474d693e0a86c2919531f7015532c) and [Coordination #48 at 961acd6](https://github.com/Eskivoski/Coordination/commit/961acd66bb9885a24fabd9dfd026ad734cba97a3). The extractor reproduced the 17 media files and manifest against both Library revisions. All 107 inventory hashes matched.

The combined runs passed 172/172 Midway tests, 36/36 reference and shared checks, 3/3 archive checks and 7/7 package checks without skips. The integrated commits reproduced every file hash from the tested combination. The 609-file source manifest has SHA-256 `85d5cb14a07b5b001517943246eb7e918524e9133339299bbd973856d66fc695` and the 142-file runtime manifest has SHA-256 `5967c8951b55f5605ec87c13901476820e70aec9b459a6573150aa9ea86bbf10`. The rebuilt package passed all eight roster and delivery checks. E01 remains active. No public activation or deployment took place.

### Reproduce

Use the listed checkouts with Node 24, Git and PowerShell 7. From Coordination, `node Library/Midway-v07-15-extract.cjs ../Library` compares the extracted bytes and hashes to Library HEAD. It reads the pinned reference and palette from raw Git objects.

From Core, set `$website` to the pinned Website checkout and `$source` and `$runtime` to two new absolute directories outside the checkouts. Make Playwright available on `NODE_PATH` and set `CHROME_BIN` to Chrome.

```powershell
$core = (Get-Location).Path
$library = (Resolve-Path ../Library).Path
$result = node scripts/pilot-release.cjs export --core $core --library $library --website $website --core-sha (git rev-parse HEAD) --library-sha (git -C $library rev-parse HEAD) --website-sha (git -C $website rev-parse HEAD) --out $source
$release = node scripts/midway-release.cjs build --source $source --sha256 ($result | ConvertFrom-Json).manifestSha256 --out $runtime
node scripts/midway-release.cjs verify --dir $runtime --sha256 ($release | ConvertFrom-Json).manifestSha256
$env:LIBRARY_DIR = $library
$env:M07_ASSET_RUNTIME = $runtime
$env:M07_CHECK_ASSETS = '1'
node --test tests/midway-v07-assets.test.cjs
$env:V05_CORE_GIT = $core
$env:V05_LIBRARY_GIT = $library
$env:V05_WEBSITE_GIT = $website
$env:V05_CHECK_CANDIDATE = '1'
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

For save and scenario compatibility, use the [M07-07 baseline setup](../Units/Midway-v07-07-profiles.md#reproduce) and the [pinned recovery archives](../Core/Midway-v07-04-versions.md#reproduce). Then run `node --test --test-concurrency=2 tests/midway-v07-profiles.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/midway-archive-readers.cjs`. For the combined check, use `git merge-tree --write-tree` with M07-08 first, package those trees through local test commits and run the combined Core roster test and asset delivery test with that Library and runtime.

### V05 follow-up for Library 9594230

[Core #202](https://github.com/Eskivoski/Core/pull/202) at [`268cfbea`](https://github.com/Eskivoski/Core/commit/268cfbea5766e5cb7b3231e98cd65fe2439e0315) restored source export with Library `95942306e248660e406ca36d28827ab69d23c0a6`. The exception covers only the regular, non-executable file `scenarios/Battle of Britain v.2/Battle over Britain Dec 28 v.02.html` in the source archive. Checks rejected nearby names, case changes, a different directory, symlinks and executable files. The HTML was never run.

Both Library revisions passed all seven packaging tests with Website `cdb67e4d90c20491d0d97bba1c306a83522e0d06`. After merge, the file lists and hashes matched the reviewed candidate for each revision. All 143 runtime files also matched the [M07-19 package](../Core/Midway-v07-19-stacks.md#central-verification). Repository pins change the manifest hashes. No deployment or change to public media clearance.

| Library | Source files | Source manifest SHA-256 | Runtime manifest SHA-256 |
| --- | ---: | --- | --- |
| `703a20c` | 645 | `962c2497895352a22886e466cf35a623baf180fb85ae70eaab2ebbd6c0866991` | `1fbc313bb2a5b45b3869f6a1f85fa9f5ad7a51d363ba2fd0b2133bb7ed324dc0` |
| `9594230` | 646 | `3bbbbc99c37f49712b9e8a90fd70c39f190958579bf464129b92cfa541ceab36` | `95e40179845788052a5c0494421a1af051a6831030a94351ef438418b5aa62b4` |
