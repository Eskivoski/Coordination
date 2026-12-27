# M07-03 · Specify the board and room boundary

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #5](https://github.com/Eskivoski/Coordination/issues/5) |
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

- [ ] Replay the same command twice with one ID, reject a stale revision and recover on a new epoch.
- [ ] Compare both seats' payloads at setup, play and end.
- [ ] A client with no opponent state, RNG or simulation tick can render each fixture.
- [ ] Include an explicit disposition for every E01-only action.

## Handoff

Start from the isolated transport in [Core 733db03](https://github.com/Eskivoski/Core/commit/733db032284e7753efb9f0ba5cbb7c9789fd3e9c). [M07-02](Midway-v07-02-cleanup.md) records the remaining E01 consumers and their owners. M07-16 also requires M07-15.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
