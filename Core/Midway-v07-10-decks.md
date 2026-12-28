# M07-10 · Enforce deck space and service queues

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #12](https://github.com/Eskivoski/Coordination/issues/12) |
| Work area | Core · C |
| Scope | Core · midway-engine.js, server/server.cjs deckOccupancy, organization and recovery adapters |
| Requires | [09](../Core/Midway-v07-09-flight.md) |
| Unlocks | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| Related work | [Core #164](https://github.com/Eskivoski/Core/pull/164) · [Library #40](https://github.com/Eskivoski/Library/pull/40) |

## Goal

Count individual aircraft under the candidate rules through every launch and landing.

## Implementation

Reconcile aboard, hasLandingSpace, landed portions of airborne groups, departures credited to the same deck, transfer, diversion and losses. Validate queue scheduling on damaged carriers and Midway's three runways. Keep the E01 group counters in the old reader only where required.

## Acceptance criteria

- [x] Exercise a full deck, one free place, simultaneous diversions, partial landings, split/merge, parked losses and a restart during service.
- [x] Count each survivor once, never exceed capacity and never award a departure twice.
- [x] Verify delayed Midway slots against actual launches.

## Handoff

Deck capacity, queues and occupancy projections landed before M07-11 on the shared engine and provides the server baseline for M07-23.

[Core #195](https://github.com/Eskivoski/Core/pull/195) implements [Eskivoski/Coordination#12](https://github.com/Eskivoski/Coordination/issues/12).

| Repository | Input | Tested output |
| --- | --- | --- |
| Core | `713de0f88ecb4d62453a30ad956ed1eff14d8e87` | [`9a2487c775dd09a8f2897563d726867b5ce36406`](https://github.com/Eskivoski/Core/commit/9a2487c775dd09a8f2897563d726867b5ce36406) |
| Library | `703a20c1b8e474d693e0a86c2919531f7015532c` | Unchanged |
| Coordination | `c619be64748d09b4ff7d867adc5a5fb96a915eee` | This evidence only, including the status and integration order from [#52](https://github.com/Eskivoski/Coordination/pull/52) |
| Website | `023d234273c25721e750d068a12b8ad660513848` | Unchanged, used by V05 |

The inputs include [flight](Midway-v07-09-flight.md), [roster](../Units/Midway-v07-08-roster.md) and [profiles](../Units/Midway-v07-07-profiles.md). Reviewed the incremental changes in the E02 drafts [Core #164](https://github.com/Eskivoski/Core/commit/a36a366cc4ff1f713061b798e9117958471aec09) and [Library #40](https://github.com/Eskivoski/Library/commit/d331a5139c47fbee146221210d07646bfea42bb1) against their phase 3 bases. The 5/4 identities, catalog paths and presentation remain separate.

### Inventory and service

Only the offline 6/5 preview resolves the aircraft capacities. Its frozen definition is `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2`. Full-game parked loads before the opening patrols agree with the [reference](../Midway%20Dec%2027%20v.07.html), Git blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`.

| Akagi | Kaga | Sōryū | Hiryū | Enterprise | Hornet | Yorktown |
| --- | --- | --- | --- | --- | --- | --- |
| 61/72 | 73/84 | 57/70 | 57/70 | 71/81 | 72/81 | 69/81 |

- The [deck tests](https://github.com/Eskivoski/Core/blob/9a2487c775dd09a8f2897563d726867b5ce36406/tests/midway-v07-decks.test.cjs) check both starting rosters, a full deck, one place left, simultaneous diversions, no recovery before fuel exhaustion, parking losses on sinking, partial returns, a withdrawing wave, split, reorganization, reunion, cancellation and landing priority. A group in preparation still occupies its deck. Only the actual launch frees it. A forecast credits the departure once at the physical base and accounts for earlier elements within that estimate. Separate orders do not reserve places. The server checks every surviving element again on arrival.
- Organization requires room for the entire reassignment. Ordinary transfer orders retain the prototype's ability to approach a crowded deck and divert. A direct transfer forecast reports no feasible landing if the group cannot fit. The earlier 13-aircraft transfer fixtures now launch a Hornet patrol to clear its nine-place opening margin. The occupied-deck case separately verifies return to Enterprise.
- The server exposes `aboard`, `capacity` and `capacityUnit: "aircraft"` for friendly candidate carriers and records deck totals in replay samples. Opposing contacts and Japanese intelligence about Midway receive no deck inventory. The active 4/3 definition remains `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`, with 558 aircraft and group-based limits.
- A temporary serialized checkpoint at minute 2 contained both a serviced fighter and a partially landed scout on a damaged closed carrier. A fresh Node process restored it through the recovery adapter. At minute 60 the entire state matched uninterrupted play apart from the RNG function. The original bytes were unchanged. A second check validated organized diversion lineage. Invalid counts, duplicate elements, foreign landings, overloads and damaged queue data were rejected. No 6/5 catalog reader or writer was enabled.

### Runway and carrier timing

[Reference tests](https://github.com/Eskivoski/Core/blob/9a2487c775dd09a8f2897563d726867b5ce36406/tests/midway-v07-decks.cjs) compare six independent ordinary orders per case. After the final order or damage event, every candidate slot matched the actual departures in both engines. Times are simulated minutes.

| Runway conditions | Actual departures and corrected 6/5 slots |
| --- | --- |
| Three open | 6.25 × 6 |
| Two open | 6.25 × 4, 9.25 × 2 |
| One open | 6.25 × 2, 9.25 × 2, 12.25 × 2 |
| One open, second cohort ordered one minute later | 6.25, 9.25, 12.25, 15.25, 18.25, 21.25 |
| Second runway repaired between batches | 6.25 × 2, 9.25 × 4 |
| All closed while preparing, then reopened | 9.75 × 6 |

With a 3.125-minute closure followed by 25 minutes of nominal fighter service, decks at 100%, 65%, 35% and 10% produced departures at 34.25, 42.75, 52.50 and 59.25 respectively. Service, state and occupancy matched the HTML every quarter-minute. An additional isolated restart at minute 8 of the overlapping case retained the remaining five slots and matched 56 consecutive ticks.

### Differences and limits

- **Timing correction.** The HTML initially advertises 7.25 for all three later departures in the overlapping case. The candidate runs the existing batch and repair calculation on detached queue records. This corrects the displayed times without changing actual launches. Fresh orders, damage or cancellations can change a projection. Coordinated plan edits and reservations belong to [M07-12](Midway-v07-12-coordination.md).
- **Service and assignment.** A Kate route load change adds 20 nominal minutes up to 45. The candidate uses the actual group for the first selection, avoiding the [reference exception](Midway-v07-09-flight.md#measured-results), and repeated submission of the queued load adds no time. A change during preparation restarts service. Unlike HTML lines 4448–4454, an automatic diversion preserves the existing online home assignment while the physical base follows touchdown. A completed transfer changes both. Server launch priority remains available.
- **Outcome to monitor.** With seed 1642 and a passive Japanese seat, the offline full-game result changed from JP 0 / US 35 on the input commit to JP 0 / US 48. The first differing orders at minute 56.25 were the two Yorktown SBD groups attacking Tone. For the first group the home-only margin was −71.766 equivalent NM. Including Midway produced +17.636 with unchanged outbound ETA and fuel. Removing Midway from the isolated forecast restored the earlier margin. The computer uses this estimate. No AI policy was edited. The passive US case stayed JP 28 / US 0 and both demos stayed JP 0 / US 20. These are regression observations for [M07-14](Midway-v07-14-ai.md) and [M07-26](../Scenarios/Midway-v07-26-balance.md).
- **Boundaries.** No board, room entry, search route, palette, production session, deployment or media rights changes. The v.08 palette remains in place. Reference media remain limited to local testing pending confirmation of reuse rights.

### Verification

| Local check | Result |
| --- | --- |
| Focused suite | 107/107 including 13 deck and 11 reference checks |
| Compatibility and controls inventory | 46/46 including the original #136 checkpoints, historical readers, archived 5/4 packages and the two M07-03 inventories |
| All Midway tests with exported Library bytes | 191/191, no skips |
| V05 reproducibility and packaging | 7/7 |
| Library inventory | 107/107 SHA-256 values and inclusion decisions, 84 Midway runtime entries, 19 source-only and four other runtime |
| Isolated combination with [Core #194](https://github.com/Eskivoski/Core/pull/194) at `23b8eb0c9cc715682d10af218dd44ba6a26cc25c` | 48/48 on tree `b6450710c9552855222273e8449eff0ee4091f78`, no textual conflicts |

The suites overlap. Separate passive-seat runs used both seats, full and demo, with seeds 1642, 7 and 28. Across 18,720 steps the sum of airborne and parked survivors matched the live roster and no carrier exceeded capacity. All 312 isolated state checks at 15-minute intervals passed using a single current capture per checkpoint. Full historical replay checks are in the compatibility suite.

V05 reproduced source manifest `d9f886d1ecd5336eb4aa451e8e70016dec7cb06e6d25986c27a73f0e56424132` (620 files) and runtime manifest `3f7cee65f5dca343cd4f62f5d05b9022b7d4eb2e79b1cf7f23d822cfd2d193f1` (142 files). The packaged catalog loaded E01. Candidate profiles remained source-only.

### Reproduce

Use Node 24, PowerShell 7 and Git. Place the four pinned checkouts alongside each other. From Core, the first command requires only Library and Coordination. For the other commands use the [M07-09 environment and archive paths](Midway-v07-09-flight.md#reproduce) including Chrome, Playwright, the original #136 fixtures and IC 004.

```powershell
node --test tests/midway-v07-decks.test.cjs tests/midway-v07-decks.cjs
node --test --test-concurrency=2 tests/midway-v07-decks.test.cjs tests/midway-v07-decks.cjs tests/midway-v07-flight.cjs tests/midway-v07-flight.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-map.test.cjs tests/midway-v07-profiles.cjs tests/midway-v07-roster.test.cjs tests/midway-v17-flight.test.cjs tests/midway-v17-missions.test.cjs tests/midway-air-rendezvous.test.cjs
node --test --test-concurrency=2 tests/midway-archive-readers.cjs tests/midway-versions.test.cjs tests/h02-historical-air.test.cjs tests/l04-remote-organization.test.cjs tests/room-format.test.cjs tests/c01-scenario-capabilities.test.cjs tests/m06-scenario-maps.test.cjs ../Coordination/Core/Midway-v07-03-inventory.cjs
```

Run the [M07-15 export, verify and V05 commands](../Library/Midway-v07-15-assets.md#reproduce) at these heads using fresh directories. Use the export's raw Library bytes for the full suite. For the independent combined check, fetch Core #194 first and keep `COORDINATION_DIR` and `LIBRARY_DIR` absolute.

```powershell
$env:LIBRARY_DIR = Join-Path $source Library
node --test --test-concurrency=2 "tests/midway-*.test.cjs"
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("m07-10-" + [guid]::NewGuid())
$tree=git merge-tree --write-tree HEAD 23b8eb0c9cc715682d10af218dd44ba6a26cc25c
if ($LASTEXITCODE -or $tree -ne 'b6450710c9552855222273e8449eff0ee4091f78'){throw 'Conflict or changed tree'}
$env:CORE_DIR=(New-Item -ItemType Directory -Path "$tmp/combined/Core" -Force).FullName
git -c core.autocrlf=false archive --format=tar --output="$tmp/combined/Core.tar" $tree
tar -xf "$tmp/combined/Core.tar" -C $env:CORE_DIR
Set-Location $env:CORE_DIR
node --test --test-concurrency=2 tests/midway-v07-decks.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-search.test.cjs tests/midway-v07-reference.cjs tests/midway-v07-flight.test.cjs
```

### Central verification

[Core #195](https://github.com/Eskivoski/Core/pull/195) at [`52e08f44`](https://github.com/Eskivoski/Core/commit/52e08f44fcaba71b6f70aa9b1ac88474f0159940) and [Coordination #54](https://github.com/Eskivoski/Coordination/pull/54) at [`914bce2c`](https://github.com/Eskivoski/Coordination/commit/914bce2c5e26dfdfdd02d4a2271cbe3ba792dd93) are on main. The deck change passed 78 checks in isolation. After search integration, 16 additional games across both seats, full and demo, with seeds 13, 42, 371 and 1942 completed 24,960 steps. Airborne and parked survivors matched the live roster, carriers stayed within capacity and 624 isolated recovery checks passed. The passive-seat result for seed 1642 is recorded above for AI and balance review.
