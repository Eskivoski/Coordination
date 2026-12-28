# M07-26 · Measure outcomes before promotion

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Planned · waiting for prerequisites |
| Work area | Scenarios · F |
| Scope | Library · Midway scenario notes, Core · scripts/midway-edition-sample.cjs and acceptance fixtures |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| Unlocks | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Related work | [Library #44](https://github.com/Eskivoski/Library/pull/44) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Separate the effects of size, forces, endurance, AI and shared AA before any tuning.

## Implementation

Run paired seeds for both sides, demo and full, with passive controls and active opposition. Vary one factor at a time in disposable fixtures. Track first contact, interception, aircraft arriving, AA per wave, damage, closure, diversions, fuel losses and scores. Include the three failed Japanese full runs reported in the E02 draft as a lead.

## Acceptance criteria

- [ ] Publish seed list, sample sizes, inputs, paired distributions and unresolved differences.
- [ ] Check victory by objectives, draw and time limit.
- [ ] Explain the effect of each isolated change and review outliers with human games.
- [ ] Keep coefficient proposals separate from migration commits.

## Regression case from deck integration

Repeat the full offline game with seed 1642 and a passive Japanese seat. The [deck comparison](../Core/Midway-v07-10-decks.md) changed the US score from 35 to 48. At minute 56.25 two Yorktown SBD groups attacked Tone. The first group had −71.766 equivalent NM at home and +17.636 with Midway available. Pair the before and after results across seeds and report the spread before drawing balance conclusions.

## Target fire control

Central review paired the offline 6/5 full game before and after [target fire](../Core/Midway-v07-13-antiaircraft.md#central-verification) with a passive Japanese seat. Compare Core [04c3ab49](https://github.com/Eskivoski/Core/commit/04c3ab490277c0a0deb52b7248f0d17f62069768) with [67e73e2f](https://github.com/Eskivoski/Core/commit/67e73e2ff59045acdcdcbb50d4ab652b098c81ee). Set the seed before starting. Compare the random state after each tick and record the first divergence. Japan scored zero throughout.

| Seed | US before | US after | First differing draw, minute and target |
| --- | ---: | ---: | --- |
| 1642 | 48 | 45 | 123 · Akagi |
| 7 | 45 | 48 | 123 · Akagi |
| 28 | 48 | 45 | 123 · Akagi |
| 13 | 48 | 48 | 133 · Tone |
| 42 | 48 | 35 | 133 · Tone |
| 371 | 45 | 48 | 133 · Tone |
| 1942 | 45 | 48 | 133 · Tone |

The result moves in both directions. Keep seed 42 for outlier review. These seven passive games cannot establish balance for two human players.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
