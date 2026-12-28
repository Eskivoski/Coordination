# M07-10 · Enforce deck space and service queues

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #12](https://github.com/Eskivoski/Coordination/issues/12) |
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

- [ ] Exercise a full deck, one free place, simultaneous diversions, partial landings, split/merge, parked losses and a restart during service.
- [ ] Count each survivor once, never exceed capacity and never award a departure twice.
- [ ] Verify delayed Midway slots against actual launches.

## Handoff

Own deck capacity, queues and occupancy projections. Integrate first on engine paths shared with M07-11 and server paths shared with M07-23.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
