# M07-11 · Port the search fan and preserve the route endpoint

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #13](https://github.com/Eskivoski/Coordination/issues/13) |
| Work area | Core · C |
| Scope | Core · midway-engine.js searchPlan, searchPreview, scouting and route estimates |
| Requires | [09](../Core/Midway-v07-09-flight.md) |
| Unlocks | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| Related work | [Core #161](https://github.com/Eskivoski/Core/pull/161) · [Core #162](https://github.com/Eskivoski/Core/pull/162) |

## Goal

Adopt the v.07 headings and fan while fixing the reproduced central-track loss.

## Implementation

Reproduce the six-aircraft reversal in the audit first. Compute executable tracks and heading in one helper shared by preview, estimates and simulation. Replace only a synthetic offset point. Insert the fan ahead of a real waypoint when needed. Preserve the already-dispersed opening exception, bounds and coverage envelope.

## Acceptance criteria

- [ ] Start at (100,100) heading east with six PBYs and request (50,100).
- [ ] All three tracks retain their intended end, including (50,100) for the centre.
- [ ] Check 1, 2, 4, 5 and 6 aircraft, a second order, no heading, turns, edge clamps and values either side of cosine 0.15.
- [ ] Compare before and after reload.

## Handoff

Reproduce the six-aircraft reversal first. Keep track generation separate from deck logic and integrate shared engine changes after M07-10.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
