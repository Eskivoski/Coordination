# M07-13 · Resolve target AA once per wave and tick

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #15](https://github.com/Eskivoski/Coordination/issues/15) |
| Work area | Core · C |
| Scope | Core · midway-engine.js waveAA, airstrike, cruiserDefense, recovery and replay |
| Requires | [12](../Core/Midway-v07-12-coordination.md) |
| Unlocks | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #178](https://github.com/Eskivoski/Core/pull/178) · [Core #165](https://github.com/Eskivoski/Core/pull/165) |

## Goal

Replace repeated per-element target fire for new rules with one shared loss allocation.

## Implementation

Collect eligible attackers against the same target at the same tick before mutation. Key by tick, side, package or independent group, and target. Apply the audit coefficients and allocate without replacement by surviving count. Keep the separate 4 NM cruiser pass. Use a bounded resolution record and define deterministic membership when a unit arrives during the step.

## Acceptance criteria

- [ ] Replicate the 1,500 controlled rolls in the audit, verify the second call never deducts again and check zero survivors, split elements, escorts, late arrivals, different targets, independent groups and island strikes.
- [ ] Repeat a whole tick with reversed iteration and after reload.
- [ ] Preserve old outcomes under 4/3.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
