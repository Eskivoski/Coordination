# M07-19 · Replace visual stacks and contact hit testing

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #21](https://github.com/Eskivoski/Coordination/issues/21) |
| Work area | Core · D |
| Scope | Core · board unitStacks, stack list, markers and hit regions |
| Requires | [18](../Core/Midway-v07-18-cards.md) |
| Unlocks | [20](../Core/Midway-v07-20-orders.md) · [22](../Core/Midway-v07-22-reports.md) |
| Related work | [Core #153](https://github.com/Eskivoski/Core/pull/153) · [Core #163](https://github.com/Eskivoski/Core/pull/163) |

## Goal

Reproduce v.07 overlap handling instead of carrying forward the current stack picker and previews.

## Implementation

Implement same-side and same-domain connected components, distinct unit IDs, naval centroid, rightmost air anchor, badge positioning, hover, click, focused row preview and Escape. Preserve visible contact rules, stale styling, selection rings and the distinction between combat display offsets and actual locations.

## Acceptance criteria

- [ ] Check a three-unit chain, multiple elements of one unit, mixed ship and air, both sides, a map edge, combat and stale contacts.
- [ ] Hit targets follow drawn faces after pan and zoom.
- [ ] Tab, click and Escape return focus correctly.
- [ ] A visual stack never creates a force, attack group or command.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
