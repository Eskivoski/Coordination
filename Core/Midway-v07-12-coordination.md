# M07-12 · Implement coordinated strikes and private decisions

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #14](https://github.com/Eskivoski/Coordination/issues/14) |
| Work area | Core · C |
| Scope | Core · midway-engine.js, server/server.cjs, adapters/midway-1942/{simulation,recovery}.cjs |
| Requires | [10](../Core/Midway-v07-10-decks.md) · [11](../Core/Midway-v07-11-search.md) |
| Unlocks | [13](../Core/Midway-v07-13-antiaircraft.md) · [21](../Core/Midway-v07-21-planner.md) |
| Related work | [Core #165](https://github.com/Eskivoski/Core/pull/165) · [Library #41](https://github.com/Eskivoski/Library/pull/41) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Provide the complete multi-base mission from forecast to release or recall.

## Implementation

Port the two-base eligibility check, rendezvous point, onward route, live target, earliest common time, individual launches, runway slots and positive recovery margins. Compare v.07 first arrival default with the draft buffer. Resolve ready groups and escorts deterministically. Keep the five-minute decision interval, private timeout policy for PvP and pending solo decision distinct. Validate launch edits on the server.

## Acceptance criteria

- [ ] Run both selection orders with fighters and bombers, late deck, missing member, invalid target, insufficient reserve, repeated wait, proceed, cancel and timeout.
- [ ] Check presence within 1.5 NM, escort attachment, speed limits and cleanup of stale orders.
- [ ] Retrying or reloading a decision resolves once.
- [ ] The opposing seat sees neither plan nor unilateral pause.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
