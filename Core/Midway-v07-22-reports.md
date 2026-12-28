# M07-22 · Connect intelligence, reports, alarm and live chat

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #24](https://github.com/Eskivoski/Coordination/issues/24) |
| Work area | Core · E |
| Scope | Core · server/server.cjs visibleState, board report filters, contacts and map chat |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [19](../Core/Midway-v07-19-stacks.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #171](https://github.com/Eskivoski/Core/pull/171) · [Library #46](https://github.com/Eskivoski/Library/pull/46) |

## Goal

Give the v.07 information panels only the data the player is allowed to see.

## Implementation

Map filtered events to report tones, locations, urgent actions, contact detail, live and stale state, assessment and losses. Bind the optional alarm to a newly visible contact on the current seat. Use actual chat messages and sequence numbers for preview, history and unread counts. Remove the simulated sender and sample controls.

### Naval contact identification

The [paired games](../Scenarios/Midway-v07-26-balance.md#opening-raid-control) exposed a missing step in the 6/5 intelligence model. Compare `observeShip` in [v.07](../Midway%20Dec%2027%20v.07.html) lines 3408–3432 with Core. The reference checks class at four minutes and name at six. Each eligible check has a 5% chance of a wrong class until the first error for that side. The class is corrected after two minutes and the name is delayed by two minutes. Core currently shows a class after one minute and identifies after two without that draw.

Reconcile these stages in the isolated 6/5 simulation and its filtered reports. Keep provisional class, confirmed class and name distinct across broken observation, reacquisition and recovery. Verify what each seat can see and when the computer may act. Never send the hidden truth, the draw or the remaining confusion allowance to a seat. Keep E01 and earlier readers unchanged. Rerun the paired controls and record changed expectations for [M07-24](Midway-v07-24-persistence.md) and [M07-26](../Scenarios/Midway-v07-26-balance.md).

### Integrated server model

[Core #205](https://github.com/Eskivoski/Core/pull/205) at [`a81d0f75`](https://github.com/Eskivoski/Core/commit/a81d0f752616a47d1928687d69866db0e2fd13d6) supplies the first part of [issue #24](https://github.com/Eskivoski/Coordination/issues/24). The isolated model passed 42 identification, AI and target-fire checks. At age 29.75 both kinds of fix remained visible and at 30 they expired. Only confirmed classes qualified the Japanese reserve. Reload retained the private allowance and next draw.

Combined with [M07-20](Midway-v07-20-orders.md#central-verification), tree `b8f194a318eb498b82bf130f12937baaee022972` passed 254 Midway tests, 46 compatibility checks and seven packaging checks. The eight installed order cases passed. A [session assertion](Midway-v07-23-sessions.md#my-games-follow-up) required a separate rerun. E01 matched the preceding tree across 18,720 generator steps and 468 state comparisons. See the [paired results](../Scenarios/Midway-v07-26-balance.md#identification-control). The board, alarm, chat and end-to-end privacy checks remain open.

## Acceptance criteria

- [ ] Check visibility at 29.75 and 30 minutes for air and sea, radar versus identified targets, sink and lost contact.
- [ ] Test reconnect, language change, replay and duplicate snapshots without repeated sound or chat.
- [ ] Validate opt-in audio, unavailable audio and private information in DOM, accessibility names and network responses.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
