# M07-23 · Integrate the lobby, room controls and Website

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #25](https://github.com/Eskivoski/Coordination/issues/25) |
| Work area | Core · E |
| Scope | Core · server/server.cjs and session client, Website · pilot-access.js and tests/scenario-routes.test.mjs |
| Requires | [04](../Core/Midway-v07-04-versions.md) · [16](../Core/Midway-v07-16-shell.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Website #42](https://github.com/Eskivoski/Website/pull/42) · [Website #43](https://github.com/Eskivoski/Website/pull/43) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Keep real online sessions functional through the v.07 toolbar and setup.

## Implementation

Bind start to server readiness, side to the assigned seat, clock and speeds to authorized mode, and reset to a safe new-game path. Adapt invitations, resume, My Games, switching, session warning, control transfer and pause consent. Show the authoritative edition in Website and Core. Keep account and billing flows outside the board.

## Acceptance criteria

- [ ] Use two isolated accounts to create, join, decline a pause, accept a pause, reconnect and transfer control.
- [ ] Confirm an expired seat cannot issue an order.
- [ ] Switch between old and new saves and verify edition labels, host side and access rights.
- [ ] Test demo and AI without simulated chat or a second local clock.

## Handoff

Use isolated local accounts. Integrate shared board changes after M07-17 and shared server changes after M07-10. Preserve the active E01 service and the M07-04 reader boundary.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
