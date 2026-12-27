# M07-07 · Map the 16 aircraft profiles and seven decks

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #9](https://github.com/Eskivoski/Coordination/issues/9) |
| Work area | Units · B |
| Scope | Library · units/air, units and scenarios/midway-1942/deployment/balance.json |
| Requires | [05](../Library/Midway-v07-05-sources.md) |
| Unlocks | [08](../Units/Midway-v07-08-roster.md) · [09](../Core/Midway-v07-09-flight.md) · [15](../Library/Midway-v07-15-assets.md) |
| Related work | [Library #39](https://github.com/Eskivoski/Library/pull/39) · [Library #40](https://github.com/Eskivoski/Library/pull/40) |

## Goal

Represent aircraft performance and deck limits as typed Midway data.

## Implementation

Crosswalk all TYPES entries to stable unit IDs, including kateScout and sbdScout. Record cruise and maximum in knots, range in equivalent NM, service, detection, role, damage and defence. Map carrier limits by ship and distinguish groups from aircraft explicitly. Keep reusable unit defaults intact where Midway differs.

## Acceptance criteria

- [ ] Compare all 16 triples and seven limits to the audit reference by ID.
- [ ] Reject a missing profile, duplicate alias, non-positive speed and mixed capacity units.
- [ ] Load another scenario with no Midway override and compare it to baseline.

## Handoff

Keep profile and deck data separate from the [map changes](../Scenarios/Midway-v07-06-map.md). Reconcile shared inventory entries after the map merges.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
