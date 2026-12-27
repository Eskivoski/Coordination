# M07-16 · Build the v.07 board from a clean entry point

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #18](https://github.com/Eskivoski/Coordination/issues/18) |
| Work area | Core · D |
| Scope | Core · interface/web/index.html, board stylesheet and startup |
| Requires | [03](../Core/Midway-v07-03-protocol.md) · [15](../Library/Midway-v07-15-assets.md) |
| Unlocks | [17](../Core/Midway-v07-17-chart.md) · [23](../Core/Midway-v07-23-sessions.md) |
| Related work | [Core #156](https://github.com/Eskivoski/Core/pull/156) · [Core #158](https://github.com/Eskivoski/Core/pull/158) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Use the reference hierarchy, spacing and controls throughout the in-game screen.

## Implementation

Extract the final computed design from v.07 lines 8–572. Consolidate its repeated selectors. Rebuild the text toolbar and clock, report and key, central map and side tools, orders, bottom chat and right unit/contact tabs. Implement the 850 and 1120 px transitions and short-height cases. Use the actual edition name and derive speed durations from server limits.

## Acceptance criteria

- [ ] Compare reference and candidate at the three measured sizes plus either side of both breakpoints.
- [ ] Every control remains reachable in long languages.
- [ ] No E01 compact icons, panel lighting, fixed 850 px minimum or old stylesheet is loaded.
- [ ] A read-only fixture renders with no local engine running.

## Handoff

Use the M07-03 read-only fixtures and the [M07-15 local route](../Library/Midway-v07-15-assets.md#delivery-contract). Keep the candidate independent of the simulation work in M07-09.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
