# M07-22 · Connect intelligence, reports, alarm and live chat

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Planned · waiting for prerequisites |
| Work area | Core · E |
| Scope | Core · server/server.cjs visibleState, board report filters, contacts and map chat |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [19](../Core/Midway-v07-19-stacks.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #171](https://github.com/Eskivoski/Core/pull/171) · [Library #46](https://github.com/Eskivoski/Library/pull/46) |

## Goal

Give the v.07 information panels only the data the player is allowed to see.

## Implementation

Map filtered events to report tones, locations, urgent actions, contact detail, live and stale state, assessment and losses. Bind the optional alarm to a newly visible contact on the current seat. Use actual chat messages and sequence numbers for preview, history and unread counts. Remove the simulated sender and sample controls.

## Acceptance criteria

- [ ] Check visibility at 29.75 and 30 minutes for air and sea, radar versus identified targets, sink and lost contact.
- [ ] Test reconnect, language change, replay and duplicate snapshots without repeated sound or chat.
- [ ] Validate opt-in audio, unavailable audio and private information in DOM, accessibility names and network responses.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
