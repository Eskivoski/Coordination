# M07-24 · Adapt save, load, endgame and replay

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #26](https://github.com/Eskivoski/Coordination/issues/26) |
| Work area | Core · E |
| Scope | Core · server/room-format.cjs, server/server.cjs capture and roomReplay, recovery and replay controls |
| Requires | [13](../Core/Midway-v07-13-antiaircraft.md) · [21](../Core/Midway-v07-21-planner.md) · [22](../Core/Midway-v07-22-reports.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Unlocks | [25](../Core/Midway-v07-25-quality.md) · [26](../Scenarios/Midway-v07-26-balance.md) |
| Related work | [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Core #173](https://github.com/Eskivoski/Core/pull/173) · [Website #43](https://github.com/Eskivoski/Website/pull/43) |

## Goal

Provide v.07 save and review interactions with server-owned state.

## Implementation

Route save/load and final save through authorized room persistence. Separate standalone JSON from room data. Specify compatibility for offline replay import/export in a validated, read-only viewer. Never upload full-state prototype saves into live play. Preserve private notes, histories, timers, flight state, RNG, engagements, pending decisions and authorized perspectives. Document frame cadence and end conditions.

Include the [M07-22 observation clocks](Midway-v07-22-reports.md#naval-contact-identification), private per-side confusion state and [M07-14 reserve preparation](Midway-v07-14-ai.md#report-window-readiness-and-target-switching) in the checkpoint comparisons. Reload before and after each identification threshold and check the next random draw, filtered history and replay.

Include the [M07-21 decision cases](Midway-v07-21-planner.md#observed-behavior). Check the solo deadline, private PvP fallback, an interrupted room awaiting both players and the next tick after recovery. Compare plan identity and the audit log against an uninterrupted control to detect duplicate commands.

## Acceptance criteria

- [ ] Resume during a split search, deck queue, engagement and pending plan.
- [ ] Compare final scores, reports and deterministic events with uninterrupted controls.
- [ ] Test replay scrub, speed, side switching and final inspection.
- [ ] Reject malformed or wrong-version files without replacing a room.
- [ ] No live opponent data enters an export.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
