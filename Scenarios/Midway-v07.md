# Midway Dec 27 v.07 · Migration itinerary

**Complete · deployed 2026-12-30** · [Migration tracker](https://github.com/Eskivoski/Coordination/issues/2) · [Engineering audit and evidence](Midway-v07-audit.md) · [Reference HTML](../Midway%20Dec%2027%20v.07.html) · [Approved color palette](Midway-v08-palette.md)

## Player validation on the production website

On 2026-12-30 the project owner moved human validation to the production website. M07-26 and M07-28 close on the recorded technical evidence. The [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) tracks real player decisions, independent networks, physical input and accessibility on the deployed build. No human acceptance has been recorded.

The owner authorized [M07-29](../Core/Midway-v07-29-release.md#production-decision) and confirmed [media ownership](../Library/Midway-v07-15-assets.md#production-use) on 2026-12-30. The [verified production build](../Core/Midway-v07-29-release.md#production-rollout) uses 6/5 for new rooms and retains the original rules for existing rooms. The earlier rehearsal used E01 4/3 with the v.07 board.

## Start here

Use v.07 for the entire in-game experience. Remove the former Midway interface and its later presentation changes. Preserve server authority, existing rooms and other scenarios. The audit identifies which Edition 2 draft changes can be reused. No implementation PR is approved by this plan.

1. Begin with [01](../Scenarios/Midway-v07-01-baseline.md) to capture comparative evidence. Make [02](../Core/Midway-v07-02-cleanup.md) the first code change. Complete [03](../Core/Midway-v07-03-protocol.md) and [04](../Core/Midway-v07-04-versions.md) before importing data, UI or rule changes.
2. Follow the dependency links. After [07](../Units/Midway-v07-07-profiles.md), the art and interface work can run alongside the simulation. Tasks sharing the engine, server or board entry point must agree on an integration order before editing those files.
3. Converge at [20](../Core/Midway-v07-20-orders.md)–[24](../Core/Midway-v07-24-persistence.md). Retire the last legacy renderer in [27](../Core/Midway-v07-27-retirement.md). Promotion depends on combined evidence in [28](../Scenarios/Midway-v07-28-acceptance.md) and reversible packaging in [29](../Core/Midway-v07-29-release.md). Production activation is separate.

**Highest risks** include loading old saves with new units of measure, exposing an opponent's plans, losing a search waypoint and rolling target AA more than once. Start with the [reproductions and measured deltas](Midway-v07-audit.md#findings-that-change-implementation).

## Work areas

- [Core](../Core/README.md) · [02](../Core/Midway-v07-02-cleanup.md) · [03](../Core/Midway-v07-03-protocol.md) · [04](../Core/Midway-v07-04-versions.md) · [09](../Core/Midway-v07-09-flight.md) · [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) · [12](../Core/Midway-v07-12-coordination.md) · [13](../Core/Midway-v07-13-antiaircraft.md) · [14](../Core/Midway-v07-14-ai.md) · [16](../Core/Midway-v07-16-shell.md) · [17](../Core/Midway-v07-17-chart.md) · [18](../Core/Midway-v07-18-cards.md) · [19](../Core/Midway-v07-19-stacks.md) · [20](../Core/Midway-v07-20-orders.md) · [21](../Core/Midway-v07-21-planner.md) · [22](../Core/Midway-v07-22-reports.md) · [23](../Core/Midway-v07-23-sessions.md) · [24](../Core/Midway-v07-24-persistence.md) · [25](../Core/Midway-v07-25-quality.md) · [27](../Core/Midway-v07-27-retirement.md) · [29](../Core/Midway-v07-29-release.md)
- [Library](../Library/README.md) · [05](../Library/Midway-v07-05-sources.md) · [15](../Library/Midway-v07-15-assets.md)
- [Units](../Units/README.md) · [07](../Units/Midway-v07-07-profiles.md) · [08](../Units/Midway-v07-08-roster.md)
- [Scenarios](../Scenarios/README.md) · [01](../Scenarios/Midway-v07-01-baseline.md) · [06](../Scenarios/Midway-v07-06-map.md) · [26](../Scenarios/Midway-v07-26-balance.md) · [28](../Scenarios/Midway-v07-28-acceptance.md)

## Execution order

The letters group work by outcome. A task can start once all prerequisites in its row pass central review. The [milestone](https://github.com/Eskivoski/Coordination/milestone/1) tracks open work. Each task file records its status and integration evidence.

All 29 migration tasks are complete. [Target fire](../Core/Midway-v07-13-antiaircraft.md#central-verification) matched 1,500 controlled rolls. [Stack selection](../Core/Midway-v07-19-stacks.md#central-verification) passed combined review. [Opening raids and reserves](../Core/Midway-v07-14-ai.md#central-verification) matched the seven sampled opening plans. [Ordinary orders](../Core/Midway-v07-20-orders.md#central-verification) passed on both seats. [Intelligence and chat](../Core/Midway-v07-22-reports.md#central-verification) passed with the [saved-room check](../Core/Midway-v07-23-sessions.md#my-games-follow-up). The [strike planner](../Core/Midway-v07-21-planner.md#central-verification) passed with both private timeout choices. [Save, load and replay](../Core/Midway-v07-24-persistence.md#central-verification) matched 240 recovery checkpoints. [Interface quality](../Core/Midway-v07-25-quality.md#central-verification) passed 39 automated checks. [Board retirement](../Core/Midway-v07-27-retirement.md#central-verification) leaves one v.07 renderer for E01 and 6/5. The [original 480 measurements](Midway-v07-26-balance.md#central-verification) predate the AA and interception fixes. [Combat review after board retirement](../Core/Midway-v07-14-ai.md#central-verification-after-board-retirement) matched 20 passive full-game scores and 33,600 paired checks of random state, aircraft counts and damage. [Two 480-game repeats](Midway-v07-26-balance.md#central-review-of-the-return-cases) identified differences in return timing, availability and escort scope. [Combined return checks](Midway-v07-26-balance.md#combined-return-checks) cover reserve, strike movement, withdrawal and replay status. [Redirect and sample verification](Midway-v07-26-balance.md#redirect-and-sample-verification) passed. [Human review of outliers](Midway-v07-26-balance.md#human-play-record) remains open. Existing E01 rooms retain their original definition. The owner confirmed [website media rights](../Library/Midway-v07-15-assets.md#production-use).

### A · Protect current behaviour and clean up first

| Task | Work area | Requires |
| --- | --- | --- |
| [01 · Freeze the playable comparison cases](../Scenarios/Midway-v07-01-baseline.md) | Scenarios | None |
| [02 · Remove obsolete code and isolate the old board](../Core/Midway-v07-02-cleanup.md) | Core | [01](../Scenarios/Midway-v07-01-baseline.md) |
| [03 · Specify the board and room boundary](../Core/Midway-v07-03-protocol.md) | Core | [02](../Core/Midway-v07-02-cleanup.md) |
| [04 · Separate rule identities and save readers](../Core/Midway-v07-04-versions.md) | Core | [03](../Core/Midway-v07-03-protocol.md) |

### B · Prepare scenario data

| Task | Work area | Requires |
| --- | --- | --- |
| [05 · Separate source archives from runtime content](../Library/Midway-v07-05-sources.md) | Library | [04](../Core/Midway-v07-04-versions.md) |
| [06 · Move the scenario to 385 × 280 NM](../Scenarios/Midway-v07-06-map.md) | Scenarios | [05](../Library/Midway-v07-05-sources.md) |
| [07 · Map the 16 aircraft profiles and seven decks](../Units/Midway-v07-07-profiles.md) | Units | [05](../Library/Midway-v07-05-sources.md) |
| [08 · Reconcile the 57 groups and their identities](../Units/Midway-v07-08-roster.md) | Units | [06](../Scenarios/Midway-v07-06-map.md) · [07](../Units/Midway-v07-07-profiles.md) |

### C · Port the simulation rules

| Task | Work area | Requires |
| --- | --- | --- |
| [09 · Unify fuel, speed, route and return forecasts](../Core/Midway-v07-09-flight.md) | Core | [07](../Units/Midway-v07-07-profiles.md) · [08](../Units/Midway-v07-08-roster.md) |
| [10 · Enforce deck space and service queues](../Core/Midway-v07-10-decks.md) | Core | [09](../Core/Midway-v07-09-flight.md) |
| [11 · Port the search fan and preserve the route endpoint](../Core/Midway-v07-11-search.md) | Core | [09](../Core/Midway-v07-09-flight.md) |
| [12 · Implement coordinated strikes and private decisions](../Core/Midway-v07-12-coordination.md) | Core | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) |
| [13 · Resolve target AA once per wave and tick](../Core/Midway-v07-13-antiaircraft.md) | Core | [12](../Core/Midway-v07-12-coordination.md) |
| [14 · Reconcile opening raids, reserve and combat interactions](../Core/Midway-v07-14-ai.md) | Core | [13](../Core/Midway-v07-13-antiaircraft.md) |

### D · Rebuild the reference interface

| Task | Work area | Requires |
| --- | --- | --- |
| [15 · Extract the reference art and detection sound](../Library/Midway-v07-15-assets.md) | Library | [05](../Library/Midway-v07-05-sources.md) · [07](../Units/Midway-v07-07-profiles.md) |
| [16 · Build the v.07 board from a clean entry point](../Core/Midway-v07-16-shell.md) | Core | [03](../Core/Midway-v07-03-protocol.md) · [15](../Library/Midway-v07-15-assets.md) |
| [17 · Rebuild chart, camera and deployment controls](../Core/Midway-v07-17-chart.md) | Core | [06](../Scenarios/Midway-v07-06-map.md) · [16](../Core/Midway-v07-16-shell.md) |
| [18 · Replace counters, unit lists and aircraft reference](../Core/Midway-v07-18-cards.md) | Core | [08](../Units/Midway-v07-08-roster.md) · [17](../Core/Midway-v07-17-chart.md) |
| [19 · Replace visual stacks and contact hit testing](../Core/Midway-v07-19-stacks.md) | Core | [18](../Core/Midway-v07-18-cards.md) |

### E · Connect the playable flows

| Task | Work area | Requires |
| --- | --- | --- |
| [20 · Reconnect deployment and ordinary orders](../Core/Midway-v07-20-orders.md) | Core | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) · [19](../Core/Midway-v07-19-stacks.md) |
| [21 · Rebuild the v.07 coordinated strike editor](../Core/Midway-v07-21-planner.md) | Core | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| [22 · Connect intelligence, reports, alarm and live chat](../Core/Midway-v07-22-reports.md) | Core | [14](../Core/Midway-v07-14-ai.md) · [19](../Core/Midway-v07-19-stacks.md) |
| [23 · Integrate the lobby, room controls and Website](../Core/Midway-v07-23-sessions.md) | Core | [04](../Core/Midway-v07-04-versions.md) · [16](../Core/Midway-v07-16-shell.md) |
| [24 · Adapt save, load, endgame and replay](../Core/Midway-v07-24-persistence.md) | Core | [13](../Core/Midway-v07-13-antiaircraft.md) · [21](../Core/Midway-v07-21-planner.md) · [22](../Core/Midway-v07-22-reports.md) · [23](../Core/Midway-v07-23-sessions.md) |

### F · Verify quality and remove the old board

| Task | Work area | Requires |
| --- | --- | --- |
| [25 · Validate five languages and input accessibility](../Core/Midway-v07-25-quality.md) | Core | [24](../Core/Midway-v07-24-persistence.md) |
| [26 · Measure outcomes before promotion](../Scenarios/Midway-v07-26-balance.md) | Scenarios | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| [27 · Delete the former board and its obsolete tests](../Core/Midway-v07-27-retirement.md) | Core | [25](../Core/Midway-v07-25-quality.md) |

### G · Review the combined result

[Central technical results](Midway-v07-28-technical.md) cover the seed comparison, timing, memory, regression suites and the remaining player checks.

| Task | Work area | Requires |
| --- | --- | --- |
| [28 · Review the combined candidate with two seats](../Scenarios/Midway-v07-28-acceptance.md) | Scenarios | [26](../Scenarios/Midway-v07-26-balance.md) · [27](../Core/Midway-v07-27-retirement.md) |

### H · Prepare the release

| Task | Work area | Requires |
| --- | --- | --- |
| [29 · Rehearse release, recovery and rollback](../Core/Midway-v07-29-release.md) | Core | [28](../Scenarios/Midway-v07-28-acceptance.md) |

## Review and handoff

The responsible task chat opens or updates its own PR in the owning repository, links this file and records exact dependencies. Use English for repository work. Reuse an existing draft only after checking its head, base and scope. Report any proposed change to the prototype separately from faithful migration.

The central review checks exact commits, tests the combined Core, Library and Website revisions in isolation and returns findings to the responsible task. Merge ready changes in dependency order after rechecking heads and results. Record the merged commit, evidence and outstanding limits in the task file. Synchronization and deployment have separate decisions.
