# M07-12 · Implement coordinated strikes and private decisions

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #14](https://github.com/Eskivoski/Coordination/issues/14) |
| Work area | Core · C |
| Scope | Core · midway-engine.js, server/server.cjs, adapters/midway-1942/{simulation,recovery}.cjs |
| Requires | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) |
| Unlocks | [13](../Core/Midway-v07-13-antiaircraft.md) · [21](../Core/Midway-v07-21-planner.md) |
| Related work | [Core #165](https://github.com/Eskivoski/Core/pull/165) · [Library #41](https://github.com/Eskivoski/Library/pull/41) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Provide the complete multi-base mission from forecast to release or recall.

## Implementation

Port the two-base eligibility check, rendezvous point, onward route, live target, earliest common time, individual launches, runway slots and positive recovery margins. Compare v.07 first arrival default with the draft buffer. Resolve ready groups and escorts deterministically. Keep the five-minute decision interval, private timeout policy for PvP and pending solo decision distinct. Validate launch edits on the server.

## Acceptance criteria

- [x] Run both selection orders with fighters and bombers, late deck, missing member, invalid target, insufficient reserve, repeated wait, proceed, cancel and timeout.
- [x] Check presence within 1.5 NM, escort attachment, speed limits and cleanup of stale orders.
- [x] Retrying or reloading a decision resolves once.
- [x] The opposing seat sees neither plan nor unilateral pause.

## Handoff

[Core #199](https://github.com/Eskivoski/Core/pull/199) implements Eskivoski/Coordination#14. The [command contract](https://github.com/Eskivoski/Core/blob/d624cfe4e83c07a3f9e01ec53311b321ab99a72d/docs/midway-board-actions.md) describes the interface for [M07-21](Midway-v07-21-planner.md).

| Revision | Commit |
| --- | --- |
| Core prerequisites | [#195](https://github.com/Eskivoski/Core/pull/195) `52e08f44fcaba71b6f70aa9b1ac88474f0159940` and [#194](https://github.com/Eskivoski/Core/pull/194) `5c21f96a3e0671f80d7ab4f1af32fcee62fdc9bb` |
| Core input | Started from `9b0a08e0076d701af0857d202b5ff8e322f2688e`. Tested on `c4fb25f046c36b2d070c0e3fb3fee90f572e3618` including [#197](https://github.com/Eskivoski/Core/pull/197). |
| Core output | `a699eabf6b0890d503f49ca1bd91930c2368e297` then [d624cfe](https://github.com/Eskivoski/Core/commit/d624cfe4e83c07a3f9e01ec53311b321ab99a72d) `d624cfe4e83c07a3f9e01ec53311b321ab99a72d` |
| Coordination input | `7b8994c3ee65e742d17928c62ef4a9332fcde56c` including [#57](https://github.com/Eskivoski/Coordination/pull/57) `12849d52c13a2247a5a426c9ab21622339a1195d` |
| Library and Website, unchanged | `703a20c1b8e474d693e0a86c2919531f7015532c` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

### Timing and recovery

Reviewed the draft diffs against their respective bases before adapting duplicate checks, attacker-first dispatch and private decisions. Core #165 runs from `a36a366cc4ff1f713061b798e9117958471aec09` to `04cf6994238fb3012dec36eea563de354d84d618`, Library #41 from `d331a5139c47fbee146221210d07646bfea42bb1` to `88eeeac01ca05687dfcbf0cea9fe47ef3e95e3ea` and Core #172 from `74f3006a649678f8ee14d94ffa13f7dff027a33b` to `9d659ab6430a77f5a438f47d6ff44ca116cfdf82`. E02 5/4 remains a read-only comparison.

With seed 1642, order `akagi-val-1` and `kaga-val-1` to meet 12 NM east of Akagi and attack Midway. Cancel Kaga's queued order to exercise the incomplete wave. Times are simulation minutes. The overdue case injects one extra tick before choosing to wait.

| Model | First feasible | Meeting / deadline | Akagi / Kaga takeoff | Overdue decision → new deadline |
| --- | ---: | --- | --- | --- |
| Archived 5/4 | 22 | 25 / 30 | 18.50 / 9.75 | 30.25 → 35 |
| v.07 HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` | 22 | 22 / 27 | 15.50 / 6.75 | 27.25 → 32.25 |
| Offline 6/5 | 22 | 22 / 27 | 15.50 / 6.75 | 27.25 → 32.25 |

HTML and 6/5 predict arrival at 21.871681 and 21.829521. Both stop for solo decisions at 27, 32 and 37 after two waits. With `akagi-zero-1` and both bombers present, both release at 21 for the 22 appointment. Setting all launches to 7 and meeting to 29 releases both at 21.25. A group counts inside or on the 1.5 NM boundary only while airborne, unengaged and holding at the rendezvous.

**Recovery difference.** After the planned hold and reserve, HTML reports 93.6278 / 75.5007 equivalent NM and 6/5 reports 93.6278 / 70.8807. M07-10 keeps Kaga as the assigned deck when feasible. Assigning Akagi instead reproduces 75.5007. Members share projected deck space in stable ID order. Two groups of nine cannot both use 13 free places. Each departure frees space once. Actual landing still checks surviving capacity.

### Authority and decisions

- The server checks unique eligible groups at two or more physical bases, at least one strike group, the seat's live naval handle or fixed Midway target, route and all submitted 15-second launch times. It recomputes service, moving decks, damaged runway slots, assembly, onward flight at formation speed and a strictly positive margin per member. The local preview cannot authorize an order.
- Release installs attack orders before escorts in either selection order. Slower escorts constrain the wave until they leave. Missing or ineligible members lose queued orders or return. A still-valid remembered fix can support proceeding using its last reported position. A new plan or extension requires live contact. Expired targets and loss of all attackers cancel the mission.
- Solo play waits for every pending decision. PvP opens decisions at the appointment, extends the existing deadline by five minutes on wait and uses the private proceed/cancel policy at timeout. A strike without a viable bomber cancels. No coordination pause or vote reaches the other seat.
- Two authenticated loopback seats scheduled wave 1 independently with opaque handles. The shared transport retried a lost response after commit with the same receipt. Three server restarts covered the pending decision, wait and release. A fresh command carrying an obsolete deadline was rejected. The audit contained one wait and one release, with one sortie. Recovery also rejects orphaned plans and mismatched escort bindings.

### Checks

All batches passed without skips. The batches overlap.

| Run | Passed | Coverage |
| --- | ---: | --- |
| [Engine](https://github.com/Eskivoski/Core/blob/d624cfe4e83c07a3f9e01ec53311b321ab99a72d/tests/midway-v07-coordination.test.cjs) and [reference / HTTP](https://github.com/Eskivoski/Core/blob/d624cfe4e83c07a3f9e01ec53311b321ab99a72d/tests/midway-v07-coordination.cjs) | 25/25 | Includes the optional archived 5/4 case |
| Focused | 153/153 | Coordination, search, decks, flight, profiles, roster, reference, map, board protocol and transport |
| Compatibility | 46/46 | Archived and current rooms, replay, reader isolation, H02, L04, C01, M06 and 88 + 73 control names |
| Midway | 221/221 | `tests/midway-*.test.cjs` using the exported Library and verified runtime |
| V05 | 7/7 | Reproducible source and private runtime, asset inventory |
| Combined with [Core #198](https://github.com/Eskivoski/Core/pull/198) | 58/58 + 4/4 + 10/10 | Engine and protocol, HTTPS sessions, then cards, headings and chart for both seats |

The combined tree `1f467b04ea369c6df2ec4f0fe6fdeadc173ab482` used Core #199 first and M07-18 `3cd9775c92376c56940579defc44bc6817d0593f` second. The simulation adapter changes to the runway interval and fighter ammunition combine cleanly. The independent Core #199 export produced 639 source files with manifest SHA-256 `33f61000c7e1b2585e445ea49f2e0a2a67c262d5eebb05c2acc5a22385f1f778` and 143 runtime files with `185e83a5db42c3914f1cfddeedb71725054fafb15e407afee3a1c094081eaa09`.

### Reproduce

From Core at the output commit, use sibling checkouts at the listed revisions, Node 24, PowerShell 7, Git and tar. Follow the [M07-09 environment and archive setup](Midway-v07-09-flight.md#reproduce) for the original fixtures, `M07_ARCHIVES`, baseline and browser. For the combined checks also use [M07-23](Midway-v07-23-sessions.md#reproduce) for OpenSSL and the single-scenario copy.

```powershell
$env:CORE_DIR = $PWD.Path
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$env:M07_COORDINATION_DIR = $env:COORDINATION_DIR
$env:WEBSITE_DIR = (Resolve-Path ../Website).Path
$coord = @('tests/midway-v07-coordination.test.cjs','tests/midway-v07-coordination.cjs')
$protocol = $coord + @('tests/midway-board-protocol.test.cjs','tests/midway-v07-decks.test.cjs',
    'tests/midway-v07-search.test.cjs','tests/midway-room-transport.test.cjs')
$focused = $protocol + @('tests/midway-v07-decks.cjs','tests/midway-v07-flight.cjs',
    'tests/midway-v07-flight.test.cjs','tests/midway-v07-reference.cjs','tests/midway-v07-map.test.cjs',
    'tests/midway-v07-profiles.cjs','tests/midway-v07-roster.test.cjs','tests/midway-v17-flight.test.cjs',
    'tests/midway-v17-missions.test.cjs','tests/midway-air-rendezvous.test.cjs')
node --test --test-concurrency=2 @coord
node --test --test-concurrency=2 @focused
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
```

Run the [M07-15 export and verify steps](../Library/Midway-v07-15-assets.md#reproduce) at these heads and the [M07-09 V05 and Midway commands](Midway-v07-09-flight.md#reproduce) with those source and runtime paths. Start the combined run in a fresh shell without asset overrides. Reuse the environment setup above and the variable definitions through `$protocol`, with `LIBRARY_DIR` pointing to the Library checkout.

```powershell
git fetch origin refs/pull/198/head
$tree = git merge-tree --write-tree HEAD 3cd9775c92376c56940579defc44bc6817d0593f
if ($LASTEXITCODE -or $tree -ne '1f467b04ea369c6df2ec4f0fe6fdeadc173ab482') { throw 'Unexpected combination' }
$lab = Join-Path ([IO.Path]::GetTempPath()) ('m07-12-' + [guid]::NewGuid())
$env:CORE_DIR = (New-Item -ItemType Directory -Force -Path "$lab/Core").FullName
$env:L02_SCRATCH = $lab
$env:L05_DEFINITION_SHA256 = 'e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279'
$env:M07_BOARD_OUTPUT = "$lab/screens"
$models = (New-Item -ItemType Directory -Path "$lab/models").FullName
$one = (New-Item -ItemType Directory -Path "$lab/Library").FullName
git -c core.autocrlf=false archive --format=tar --output="$lab/Core.tar" $tree
tar -xf "$lab/Core.tar" -C $env:CORE_DIR
git -C ../Library -c core.autocrlf=false archive --format=tar --output="$lab/library.tar" HEAD units scenarios/midway-1942
tar -xf "$lab/library.tar" -C $one
$library = $env:LIBRARY_DIR
Set-Location $env:CORE_DIR
$env:M07_BOARD_FIXTURES = $models
node --test --test-concurrency=2 @protocol
$env:M07_BOARD_FIXTURES = $null
$env:LIBRARY_DIR = $one
node --test --test-concurrency=1 tests/midway-v07-sessions.cjs
$env:LIBRARY_DIR = $library
$env:M07_BOARD_FIXTURES = $models
node --test --test-concurrency=1 tests/midway-v07-cards.cjs tests/midway-v07-chart.cjs
```

### Limits

The 6/5 room fixture is injected only in disposable tests. E01 4/3 remains active, older readers retain their original definitions, and the v.08 palette and private media are unchanged. The planner UI, AA and end-to-end save and replay work remain with M07-21, M07-13 and M07-24 respectively. These checks cover local test seats. Human acceptance, central integration, activation and deployment remain separate.

### Central verification

[Core #199](https://github.com/Eskivoski/Core/pull/199) at [`04c3ab49`](https://github.com/Eskivoski/Core/commit/04c3ab490277c0a0deb52b7248f0d17f62069768) and [Coordination #60](https://github.com/Eskivoski/Coordination/pull/60) at [`74ea6f82`](https://github.com/Eskivoski/Coordination/commit/74ea6f822206d2eda1ea41c1bb1631048090e7c4) are on main. The isolated revision passed 25 coordination and 44 focused checks. The combined tree with [M07-18](Midway-v07-18-cards.md) passed 221 Midway tests, 25 coordination checks and 7 packaging checks. The suites overlap. An extra 16 runs varied selection order, Kaga closure and solo or PvP mode. All 2,768 sampled checkpoints passed recovery and each run produced one terminal decision.

Rebuilding the merged commits reproduced the 641 source files (manifest SHA-256 `f7ae69f31526d42e50adcddada23258e4a2217ca4233ffe29abb9d5a196f0650`) and 143 runtime files (manifest SHA-256 `ee4c3e0bec90c3d9a0798ef02032bd8f84720b6d3f75722c045426562c104d05`). E01 remains active. The 6/5 editor still requires [M07-20](Midway-v07-20-orders.md).
