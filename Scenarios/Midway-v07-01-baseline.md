# M07-01 · Freeze the playable comparison cases

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · baseline evidence recorded |
| Work area | Scenarios · A |
| Scope | Core tests and Library fixtures |
| Requires | None |
| Unlocks | [02](../Core/Midway-v07-02-cleanup.md) |
| Related work | [Core #160](https://github.com/Eskivoski/Core/pull/160) · [Library #38](https://github.com/Eskivoski/Library/pull/38) |

## Goal

Capture the behaviour that must survive the change and the v.07 screens that will replace today's board.

## Implementation

Pin the four references from the audit. Capture setup, live, contact, order, incomplete strike, end and replay for both sides. Use matching scenario moments and record seed, camera, language, viewport and any intentional fixture edits. Save sanitized input and action traces separately from screenshots.

## Acceptance criteria

- [x] Rebuild the US opening with two active Catalina groups and a delayed Tone scout for Japan.
- [x] Record a 4/3 replay and a fresh room for each mode.
- [x] Demonstrate that replacing a visual reference cannot silently update a simulation expectation.

## Results

See the [capture record, screenshots, traces, and replay](Midway-v07-baseline/README.md). The three acceptance checks were demonstrated in isolation. The [complete Edition 1 two-seat session](Midway-v07-baseline/README.md#complete-edition-1-two-seat-session) adds both contact and order views and all 421 replay frames without a simulation-clock jump.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
