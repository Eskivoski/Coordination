# M07-21 · Rebuild the v.07 coordinated strike editor

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #23](https://github.com/Eskivoski/Coordination/issues/23) |
| Work area | Core · E |
| Scope | Core · board planning, status and urgent decisions |
| Requires | [12](../Core/Midway-v07-12-coordination.md) · [20](../Core/Midway-v07-20-orders.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #165](https://github.com/Eskivoski/Core/pull/165) · [Core #171](https://github.com/Eskivoski/Core/pull/171) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Expose the new rule through the reference interaction from multi-selection to resolution.

## Implementation

Implement coordPoint, coordTarget and coordPlan, route editing, individual time inputs in 15-second steps, common meeting, deadline, margin, per-row reasons, confirmation and location. Render the private status and proceed, wait and cancel decisions. Provide the PvP fallback through this flow. Discard the draft E02 planner markup.

Use the [integrated order panel](Midway-v07-20-orders.md#central-verification) and keep the exact contact and revision through confirmation. Share the selection and room port with ordinary orders. Coordinate common board entry points with [M07-22](Midway-v07-22-reports.md).

## Acceptance criteria

- [ ] Walk through two bases with a fighter and strike groups in either selection order.
- [ ] A runway delay and invalid launch block confirmation with the right reason.
- [ ] Time advances during drafting.
- [ ] An incomplete solo wave can be decided and resumed.
- [ ] A disconnected PvP player cannot stall the opponent.
- [ ] Rejoin restores committed status exactly once.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
