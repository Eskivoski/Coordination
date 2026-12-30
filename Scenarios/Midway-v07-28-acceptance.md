# M07-28 · Review the combined candidate with two seats

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Planned · waiting for prerequisites |
| Work area | Scenarios · G |
| Scope | Core, Library and Website · isolated combined acceptance |
| Requires | [26](../Scenarios/Midway-v07-26-balance.md) · [27](../Core/Midway-v07-27-retirement.md) |
| Unlocks | [29](../Core/Midway-v07-29-release.md) |
| Related work | [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Library #44](https://github.com/Eskivoski/Library/pull/44) · [Website #43](https://github.com/Eskivoski/Website/pull/43) |

## Goal

Verify the exact integrated revisions and collect human evidence.

## Implementation

Run scenario, flight, combat, organization, map, accessibility, recovery, release and Website suites. Rehearse offline, retry, restart and endgame with two clients. Complete solo games on both sides in demo and full and PvP on separate networks with sides and host swapped. Compare performance and memory with the same seeds and hardware.

Carry the [balance outliers](Midway-v07-26-balance.md#human-observations-still-needed) into combined review. Use the [return sample](Midway-v07-26-returns.md), [redirect verification](Midway-v07-26-balance.md#redirect-and-sample-verification) and [player record](Midway-v07-26-balance.md#human-play-record) to check availability, escort scope and replay status. Compare the exact candidate with the pinned HTML on seeds 7, 42 and 1942. Record the first different action, aircraft losses, next random draw and final score separately. A matching winner alone is insufficient. Verify any rules change with the same seeds and both sides before promotion.

Repeat the [interface checks](../Core/Midway-v07-25-quality.md#central-verification) with a physical keyboard, a touch device and a screen reader. Record the device, browser, assistive technology, focus order and actual announcements separately from emulation. Include guest entry at 390 px and the three-group planner.

Inspect the [return orders after combat](../Core/Midway-v07-14-ai.md#central-verification-after-board-retirement) for `kaga-kate-1` with the US passive on 13 at 284.25 and 1642 at 380.25. Compare the order shown to the player with the actual movement of the returning element and the replay. Record whether the difference changes a decision.

## Acceptance criteria

- [ ] Record SHAs, commands, actual pass/fail/skip counts, screenshots, differences, final perspectives and remaining risks.
- [ ] Include report, alarm, chat, mobile layout and physical input results.
- [ ] Block promotion on hidden data, lost saves, duplicate effects, unilateral PvP pause, inaccessible critical actions, different scores or an unexplained simulation divergence.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
