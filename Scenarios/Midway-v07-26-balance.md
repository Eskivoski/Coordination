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

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
