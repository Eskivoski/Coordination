# M07-04 · Separate rule identities and save readers

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #6](https://github.com/Eskivoski/Coordination/issues/6) |
| Work area | Core · A |
| Scope | Core · server/{room-format,scenario-catalog,scenario-capabilities}.cjs and adapters/midway-1942/recovery.cjs |
| Requires | [03](../Core/Midway-v07-03-protocol.md) |
| Unlocks | [05](../Library/Midway-v07-05-sources.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Related work | [Core #160](https://github.com/Eskivoski/Core/pull/160) · [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Library #38](https://github.com/Eskivoski/Library/pull/38) |

## Goal

Make behavioural changes opt-in by immutable scenario and rules identity.

## Implementation

Inventory 4/3 saves, the draft 5/4 catalog and any persisted candidate fixtures. Assign a distinct revision for changed outcomes before writing a candidate save. Bind units, balance, rules, replay and content hashes together. Select by saved identity on resume and by catalog on creation. Keep old readers reachable independently of board selection.

## Acceptance criteria

- [ ] Load archived and generated rooms with each supported catalog order.
- [ ] Compare the next 80 ticks and final results against uninterrupted controls.
- [ ] Reject an unknown tuple or altered digest before mutation.
- [ ] Document which draft fixtures are supported and how unsupported ones remain recoverable with their original package.

## Handoff

The [board contract](Midway-v07-03-protocol.md) now checks the bound scenario, definition and format versions. Exercise those checks when recovering each supported room. Keep the 4/3 control and draft 5/4 fixtures distinct.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
