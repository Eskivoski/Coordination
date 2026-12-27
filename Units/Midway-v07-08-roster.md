# M07-08 · Reconcile the 57 groups and their identities

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #10](https://github.com/Eskivoski/Coordination/issues/10) |
| Work area | Units · B |
| Scope | Library · deployment/units.json and Core · historical names and organization adapters |
| Requires | [06](../Scenarios/Midway-v07-06-map.md) · [07](../Units/Midway-v07-07-profiles.md) |
| Unlocks | [09](../Core/Midway-v07-09-flight.md) · [18](../Core/Midway-v07-18-cards.md) |
| Related work | [Library #38](https://github.com/Eskivoski/Library/pull/38) · [Core #164](https://github.com/Eskivoski/Core/pull/164) |

## Goal

Reproduce the full force and preserve identity through organization and replay.

## Implementation

Change the two strike SBD groups on Enterprise and Hornet from 12 to 13 each and those on Yorktown from 12 to 14. Keep scout detachments separate. Check historical designations, sections, home, origin, stable IDs, two airborne PBY groups and Tone No. 4 second launch at minute 30 or later. Compare demo overrides separately.

## Acceptance criteria

- [ ] Assert the complete ID-to-strength map, 566 aircraft and the per-base counts in the audit.
- [ ] Demonstrate 558 for E01.
- [ ] Verify split, recombination, diversion and replay preserve lineage and count.
- [ ] Demo must use its explicit groups and counts.

## Handoff

Use the integrated map and profile inputs. Keep the 566-aircraft candidate separate from E01 and the explicit demo roster.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
