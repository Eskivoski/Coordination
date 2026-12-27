# M07-03 · Specify the board and room boundary

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #5](https://github.com/Eskivoski/Coordination/issues/5) |
| Work area | Core · A |
| Scope | Core · server/server.cjs, interface/web/game.js, engine/modules/aeronaval |
| Requires | [02](../Core/Midway-v07-02-cleanup.md) |
| Unlocks | [04](../Core/Midway-v07-04-versions.md) · [16](../Core/Midway-v07-16-shell.md) |
| Related work | [Core #165](https://github.com/Eskivoski/Core/pull/165) · [Core #171](https://github.com/Eskivoski/Core/pull/171) |

## Goal

Give the replacement board a narrow interface for state, commands and previews.

## Implementation

Map every v.07 action to a local view change, a server command or an unavailable capability. Specify snapshots per seat, public contact handles, events, clock, acknowledgements, epoch, revision and retry IDs. Keep projections and previews pure. Inventory E01-only organization, task forces, launch priority and manual rendezvous. Record their server needs and v.07-style entry points for eligible rooms. Retire presentation-only extras.

## Acceptance criteria

- [x] Replay the same command twice with one ID, reject a stale revision and recover on a new epoch.
- [x] Compare both seats' payloads at setup, play and end.
- [x] A client with no opponent state, RNG or simulation tick can render each fixture.
- [x] Include an explicit disposition for every E01-only action.

## Handoff

Start from the isolated transport in [Core 733db03](https://github.com/Eskivoski/Core/commit/733db032284e7753efb9f0ba5cbb7c9789fd3e9c). [M07-02](Midway-v07-02-cleanup.md) records the remaining E01 consumers and their owners. M07-16 also requires M07-15.

[Core #185](https://github.com/Eskivoski/Core/pull/185) [merged as f7e080f](https://github.com/Eskivoski/Core/commit/f7e080fe3d4e087732dc68cc47e8e14187e8a846). [Coordination #38](https://github.com/Eskivoski/Coordination/pull/38) [merged as 360e564](https://github.com/Eskivoski/Coordination/commit/360e564456056234adf1d1135f75d69d04bc9bb8). Both main trees matched the versions tested in isolation. Read the [contract](https://github.com/Eskivoski/Core/blob/55c2c0908f245f9010a017ccb9af6e21a8daeea5/docs/midway-board-protocol.md), [action map](https://github.com/Eskivoski/Core/blob/55c2c0908f245f9010a017ccb9af6e21a8daeea5/docs/midway-board-actions.md) and [test cases](https://github.com/Eskivoski/Core/blob/55c2c0908f245f9010a017ccb9af6e21a8daeea5/tests/midway-board-protocol.test.cjs) together. Central review closed [issue #5](https://github.com/Eskivoski/Coordination/issues/5) after independently passing 152 Midway, 50 shared, 10 historical and 2 inventory tests without skips. A separate transport check confirmed that modifying a board copy leaves the seat intact, replies from two retired epochs are ignored and a change of seat closes the view.

| Input or candidate | Revision |
| --- | --- |
| Core base after [#183](https://github.com/Eskivoski/Core/pull/183) and [#184](https://github.com/Eskivoski/Core/pull/184) | `733db032284e7753efb9f0ba5cbb7c9789fd3e9c` |
| [Core output](https://github.com/Eskivoski/Core/commit/55c2c0908f245f9010a017ccb9af6e21a8daeea5) | `55c2c0908f245f9010a017ccb9af6e21a8daeea5` · tree `cadfa8a5ead18784a9816862d4095a2935993013` |
| Coordination after [#37](https://github.com/Eskivoski/Coordination/pull/37) | `024a6386866edbbbd1e4e05c6131148c7c313503` · v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library including the [approved palette](../Scenarios/Midway-v08-palette.md) | `b1618f396c816f38541f3b52775fe88450ce735e` |
| Website reference | `023d234273c25721e750d068a12b8ad660513848` |

### Evidence by criterion

1. **Receipts and recovery.** Repeated ready and rejected target commands with the same ID each consume one revision. A fresh request at a stale revision returns 409. Losing a committed response retries the original UUID and unchanged body. A real restart rotates both epochs and requires PvP consent. A separate delayed reply from the retired epoch cannot overwrite a newer board, even with a higher version. A partial flight-profile acknowledgement includes only the accepted IDs. Organization retries also check the original digest.
2. **Private seats.** A disposable two-account 4/3 PvP room supplies both HTTP views during setup, at minute 46.5 and at end. With seed 1642 the US observes a naval target and Japan observes an aircraft. In play and at end the tests compare own IDs, event windows and contact fixes against the recovered server simulation. A raw enemy ID and the other seat's handle fail. The US handle succeeds without exposing the target ID to the board. Both authorized finished replays are identical across 421 frames. A separate eligible room exercises split, force creation, launch priority and a private manual appointment.
3. **Read-only rendering.** A separate JavaScript context renders all six models as a minimal SVG chart, roster, clock, report keys and result. It receives JSON, no simulation or preview code, with random draws disabled. Other tests use the actual public scripts on frozen seat snapshots to preview opening patrols, search, ship courses, attacks and confirmed formation timing. All-side replay, sessions, invitations and private writer state stay outside the board port.
4. **Action coverage.** The [inventory check](Midway-v07-03-inventory.cjs) verifies 88 distinct reference control names and 73 additional E01 names in 39 and 20 disposition rows. These counts include control families and editors. The manual map also covers gestures, service operations and retirement owners. The server-only flagship action and Japan's replay island marker have explicit dispositions. M07-20 should use the existing room capabilities for E01 operations. A manual rendezvous does not provide a coordinated strike decision.

### Reproduce

Use the [baseline setup](../Scenarios/Midway-v07-baseline/README.md#reproduce-on-windows) and [IC 004 instructions](../Scenarios/Midway-v07-baseline/README.md#ic-004-recovery-and-parity) with the Core, current Library and Website pins above. Keep the Core Git objects available for the inventory. Tested on Windows with Node 24.22.3, Playwright 1.57.0, Chrome 159.0.8154.113 and the native Git OpenSSL executable. From this Coordination checkout with the candidate Core checkout beside it, run

```powershell
$env:CORE_DIR = (Resolve-Path ../Core).Path
node --test Core/Midway-v07-03-inventory.cjs
Set-Location $env:CORE_DIR
git diff --check 733db032284e7753efb9f0ba5cbb7c9789fd3e9c...HEAD
node --test tests/midway-board-protocol.test.cjs tests/midway-room-transport.test.cjs
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
node --test --test-concurrency=2 tests/scenario-rooms.test.cjs tests/t06g-server.test.cjs tests/t06g-browser.cjs tests/h02-historical-air.test.cjs tests/t05h-circuit-pilot.test.cjs tests/scenario-colors.test.cjs tests/g01-operational-groups.test.cjs
# Separate historical archives for these two suites only.
$env:LIBRARY_DIR = "<archive of e908087c1b9ee622bcddb69b2dbc612216d1e383>"
$env:M04_LIBRARY_DIR = "<archive of 93a05112bcc13f19de65f4ee17c951c7413dfc30>"
node --test tests/scenario-revisions.test.cjs tests/t06e-midway.test.cjs
```

Local results were **2/2 inventory**, **152/152 Midway** including **7/7 focused**, **50/50 shared** and **10/10 historical**, with zero skipped. The browser reconnect case exercises the mounted E01 board. The deterministic two-seat fixture advances a stopped local save with the real recovery, quarter-minute simulation and capture functions. It does not measure live network timing.

### Scope and limits

- No changes to room readers, saved identity, rule outcomes, session policy or palette. The loaded 4/3 definition remains `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. No new rule version has been assigned.
- Examined the private decision and target handling of [Core #165](https://github.com/Eskivoski/Core/pull/165) at `04cf6994238fb3012dec36eea563de354d84d618` and contact alarms and edition labels of [Core #171](https://github.com/Eskivoski/Core/pull/171) at `74f3006a649678f8ee14d94ffa13f7dff027a33b`. No draft code was imported. Scheduling and decision commands remain unavailable until M07-12 and M07-21.
- M07-16 owns the actual replacement renderer. This is contract evidence only. Visual parity, physical-device acceptance and deployment remain separate.
