# M07-09 · Unify fuel, speed, route and return forecasts

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #11](https://github.com/Eskivoski/Coordination/issues/11) |
| Work area | Core · C |
| Scope | Core · engine/modules/aeronaval/{midway-engine,flight-operations}.js and simulation.cjs |
| Requires | [07](../Units/Midway-v07-07-profiles.md) · [08](../Units/Midway-v07-08-roster.md) |
| Unlocks | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) |
| Related work | [Core #162](https://github.com/Eskivoski/Core/pull/162) · [Library #39](https://github.com/Eskivoski/Library/pull/39) |

## Goal

Match the v.07 distance budget in both forecasts and execution.

## Implementation

Use explicit cruise, maximum, 90% maximum while climbing at high power, level factors 1.10/1/0.90 and a 1.15 fast cost per NM. Derive fuel from distance and the five-minute reserve from applicable performance. Audit speed caps, climb/descent, interception, waiting, torpedo approach, escort and moving-deck recovery. Keep E01's minute budget separate.

## Acceptance criteria

- [ ] For every type compare one cruise leg, a sprint and a level transition with a stepped flight.
- [ ] Add mixed-speed, missed-intercept, low torpedo run, return with a turning carrier and fuel either side of reserve.
- [ ] Explain any forecast error exceeding one 0.25-minute step.
- [ ] Re-run E01 flight tests.

## Handoff

Use the staged profiles and 566-aircraft roster for offline 6/5 forecasts. The parallel board work consumes read-only data.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
