# M07-20 · Reconnect deployment and ordinary orders

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #22](https://github.com/Eskivoski/Coordination/issues/22) |
| Work area | Core · E |
| Scope | Core · board actions, route editor, order transport and organization |
| Requires | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) · [19](../Core/Midway-v07-19-stacks.md) |
| Unlocks | [21](../Core/Midway-v07-21-planner.md) |
| Related work | [Core #135](https://github.com/Eskivoski/Core/pull/135) · [Core #136](https://github.com/Eskivoski/Core/pull/136) · [Core #162](https://github.com/Eskivoski/Core/pull/162) |

## Goal

Use the v.07 order panel and selection flow for server-authorized actions.

## Implementation

Map select, Shift/multi, partial acceptance, undo, confirm, routes, search, patrol, intercept, follow, shadow, level, speed, payload, attack, escort, retarget, return, transfer and cancellation. Show server-derived ETA, fuel and recovery risks. Implement compatible access to active legacy-only commands identified in task 03 using the new interaction language. Avoid reintroducing old dialogs.

## Acceptance criteria

- [ ] Execute a deployment and an outbound and return mission on each side.
- [ ] Compare displayed and accepted routes.
- [ ] Test an expired contact, rejected order, stale selection after split, lost response and repeated submit.
- [ ] Check organized and standard rooms including task forces.
- [ ] No command silently changes its target or fires twice.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
