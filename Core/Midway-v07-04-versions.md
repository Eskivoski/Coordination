# M07-04 · Separate rule identities and save readers

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #6](https://github.com/Eskivoski/Coordination/issues/6) |
| Work area | Core · A |
| Scope | Core · server/{room-format,scenario-catalog,scenario-capabilities}.cjs and adapters/midway-1942/recovery.cjs |
| Requires | [03](../Core/Midway-v07-03-protocol.md) |
| Unlocks | [05](../Library/Midway-v07-05-sources.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Related work | [Core #160](https://github.com/Eskivoski/Core/pull/160) · [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Library #38](https://github.com/Eskivoski/Library/pull/38) |

## Production update · 2026-12-30

[Core #229](https://github.com/Eskivoski/Core/pull/229) is in the [verified release](../Core/Midway-v07-29-release.md#production-rollout). The installed catalog selects 6/5 for new games and retains 4/3 by digest. Older reports below describe the initial version boundary.

## Goal

Make behavioural changes opt-in by immutable scenario and rules identity.

## Implementation

Inventory 4/3 saves, the draft 5/4 catalog and any persisted candidate fixtures. Assign a distinct revision for changed outcomes before writing a candidate save. Bind units, balance, rules, replay and content hashes together. Select by saved identity on resume and by catalog on creation. Keep old readers reachable independently of board selection.

## Acceptance criteria

- [x] Load archived and generated rooms with each supported catalog order.
- [x] Compare the next 80 ticks and final results against uninterrupted controls.
- [x] Reject an unknown tuple or altered digest before mutation.
- [x] Document which draft fixtures are supported and how unsupported ones remain recoverable with their original package.

## Handoff

The [board contract](Midway-v07-03-protocol.md) now checks the bound scenario, definition and format versions. Exercise those checks when recovering each supported room. Keep the 4/3 control and draft 5/4 fixtures distinct.

[Core #186](https://github.com/Eskivoski/Core/pull/186) [merged as 34a3f65](https://github.com/Eskivoski/Core/commit/34a3f6555e73416948e18c1bb6e7484f599ab08c). [Coordination #40](https://github.com/Eskivoski/Coordination/pull/40) [merged as a973603](https://github.com/Eskivoski/Coordination/commit/a973603a2250337791d1119a852e49044dd03d86). Both main trees matched the versions tested in isolation. Central review closed [issue #6](https://github.com/Eskivoski/Coordination/issues/6) after reproducing the 276 checks below and passing 35 additional scenario comparison, draft creation and mixed-room access tests. The first Midway run passed 157/158 because Windows blocked a temporary test clock rename. Without code changes, the expiry case passed three isolated retries and the session suite passed all 35 tests. The chart comparison used Pilot and V1. The original three Core #136 checkpoints also passed. Draft 5/4 saves still require their matching historical packages.

| Input or candidate | Revision |
| --- | --- |
| Core after [#185](https://github.com/Eskivoski/Core/pull/185) | `f7e080fe3d4e087732dc68cc47e8e14187e8a846` |
| [Core output](https://github.com/Eskivoski/Core/commit/9b9648530479a2d60796ba73221da330a6ec7b38) | `9b9648530479a2d60796ba73221da330a6ec7b38` · tree `836e5a74ac971c27d4d68821496720fc6fd84484` |
| Coordination after [#38](https://github.com/Eskivoski/Coordination/pull/38) and [#39](https://github.com/Eskivoski/Coordination/pull/39) | `a9f70966b6d4c4c59df5c7a319f6d4a8068e0b8f` · v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library with the [approved palette](../Scenarios/Midway-v08-palette.md) | `b1618f396c816f38541f3b52775fe88450ce735e` |
| Website reference | `023d234273c25721e750d068a12b8ad660513848` |

### Evidence by criterion

1. **Reader selection.** The [archive matrix](https://github.com/Eskivoski/Core/blob/9b9648530479a2d60796ba73221da330a6ec7b38/tests/midway-archive-readers.cjs) uses `Library, V3, V2, V1, Legacy, Pilot` and `V3, Library, V2, V1, Legacy, Pilot`. Creation follows the first root. Both orders recovered all 13 checkpoints from the current and archived server writers, covering scenario/rules 1/1, 2/1, 3/2 and 4/3. Standard save/history 1/1 and authorized organized 2/2 ran wherever counters support organization. Each checkpoint passed the private M07-03 transport in play and at end in both orders. The checks cover bound identity, seat, epoch change across restarts, capabilities, private fields, replay access and the E01 palette. The local T05E writer now records the flight and mission fields expected by each reader. E01 retains 558 aircraft and definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`.
2. **Continuation.** The seed 1642 controls run without interruption from creation. After saving at minute 8, the suite compares every state field except the RNG function for each of the next 80 ticks, including the RNG state, then final state, scores, seats and all replay samples. E01 finished at minute 420 with JP 28, US 0 and 421 frames for the passive US seat, or JP 0, US 37 and 422 frames for the passive Japanese seat. Three [#136](https://github.com/Eskivoski/Core/pull/136) cases at minutes 2, 8 and 25 also passed with regenerated and original binaries. They match released E01 exactly. Only the separate comparison with uninterrupted #136 accounts for [#153](https://github.com/Eskivoski/Core/pull/153) adding `observedClass` and omitting expired naval sightings from new frames. The saved prefix is compared unchanged.
3. **Rejection before mutation.** [Identity tests](https://github.com/Eskivoski/Core/blob/9b9648530479a2d60796ba73221da330a6ec7b38/tests/midway-versions.test.cjs) reject eight unsupported pairs in both catalog positions and 16 header changes per save format, including unknown digests and partial headers. The archive matrix also crosses a valid installed digest with the wrong tuple. Failed recovery leaves the room intact. A rejected IC 004 replay gains no default mode, header or RNG. [Transport tests](https://github.com/Eskivoski/Core/blob/9b9648530479a2d60796ba73221da330a6ec7b38/tests/midway-room-transport.test.cjs) reject six further mismatches with the digest held constant. The digest covers resolved content and excludes the approved presentation overlay. It cannot authenticate the file or identify its writer.
4. **Draft disposition.** [Recovery instructions and exact source pairs](https://github.com/Eskivoski/Core/blob/9b9648530479a2d60796ba73221da330a6ec7b38/docs/midway-room-versions.md#recovering-draft-fixtures) cover five distinct 5/4 definitions with 566 aircraft. All ten synthetic draft checkpoints continued against their controls in both catalog orders on the matching original packages. Current Core rejects each draft root in either position. For every draft save, owner state, order and replay requests returned 409, outsider state returned 404 and the stored bytes remained unchanged. Retain the original package, private settings and save directory. Recover on an isolated copy with a single writer after verifying the full digest and source pair. Leave unmatched files offline. Reserve **6/5** for the first changed v.07 outcomes, pending review of the rules and resolved content. This task enables no 6/5 reader or writer.

An additional read-only local check recovered 31 synthetic files in each order, including nine unversioned IC 004 and nine E01 files (five standard and four organized). Two older 2/1 files required their own provisional definition. The inspected samples contained no existing 5/4 saves. These local files are outside the reproducible suite. No live room inventory, gameplay changes, new UI, human acceptance or deployment is included.

### Reproduce

Use the [Windows setup](../Scenarios/Midway-v07-baseline/README.md#reproduce-on-windows) and [IC 004 archive](../Scenarios/Midway-v07-baseline/README.md#ic-004-recovery-and-parity) for `NODE_PATH`, `CHROME_BIN` and `MIDWAY_LEGACY_SERVER`. Use the Website revision above for `WEBSITE_DIR` and Git's native OpenSSL for `OPENSSL_BIN`. From the candidate Core worktree, run the [PowerShell recipe](https://github.com/Eskivoski/Core/blob/9b9648530479a2d60796ba73221da330a6ec7b38/docs/midway-room-versions.md#reproduce-with-powershell-7-git-tar-and-node-24) in the same shell to create `$lab`, set the Library roots and run the eight focused tests. Keep the Coordination worktree beside Core. Then run

```powershell
git diff --check f7e080fe3d4e087732dc68cc47e8e14187e8a846...HEAD
$env:CORE_DIR = (Resolve-Path .).Path
node --test ../Coordination/Core/Midway-v07-03-inventory.cjs
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
node --test --test-concurrency=2 tests/scenario-rooms.test.cjs tests/t06g-server.test.cjs tests/t06g-browser.cjs tests/h02-historical-air.test.cjs tests/t05h-circuit-pilot.test.cjs tests/scenario-colors.test.cjs tests/g01-operational-groups.test.cjs
node --test --test-concurrency=2 tests/t05d-catalog.test.cjs tests/t05e-room-lifecycle.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/v02-midway-recovery.test.cjs tests/t06h-midway-organization.test.cjs tests/l04-remote-organization.test.cjs tests/m06-scenario-maps.test.cjs tests/a10-room-performance.test.cjs
$env:M04_LIBRARY_DIR = Join-Path $lab V1
$env:LIBRARY_DIR = Join-Path $lab Pilot
node --test --test-concurrency=2 tests/scenario-revisions.test.cjs tests/t06e-midway.test.cjs
```

Windows, Node 24.22.3, Playwright 1.57.0 and Chrome 159.0.8154.113 passed **276 distinct tests** without skips. The total includes 158 Midway, 50 shared, 53 catalog and recovery, 10 historical, three archive and two inventory tests. Five of the eight focused tests are already in the Midway set. The three archive tests also passed with the original synthetic #136 files. Repeating `tests/t05e-room-lifecycle.test.cjs` with `LIBRARY_DIR` set to each of V1, V2 and V3 passed five tests per root.
