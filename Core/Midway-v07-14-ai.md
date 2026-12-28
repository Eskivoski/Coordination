# M07-14 · Reconcile opening raids, reserve and combat interactions

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #16](https://github.com/Eskivoski/Coordination/issues/16) |
| Work area | Core · C |
| Scope | Core · adapters/midway-1942/computer.cjs, midway-engine.js and Library balance.json |
| Requires | [13](../Core/Midway-v07-13-antiaircraft.md) |
| Unlocks | [22](../Core/Midway-v07-22-reports.md) · [26](../Scenarios/Midway-v07-26-balance.md) |
| Related work | [Core #167](https://github.com/Eskivoski/Core/pull/167) · [Library #42](https://github.com/Eskivoski/Library/pull/42) · [Core #169](https://github.com/Eskivoski/Core/pull/169) |

## Goal

Apply the prototype's Japanese assignments and audit interactions with search, interception and damage.

## Implementation

Use origin for Akagi/Kaga Vals and Soryu/Hiryu Kates. Keep complementary strike groups in anti-carrier reserve, exclude scouts, inspect the first eight minutes, six-group ceiling and 16-minute report window. Trace US responses, contact expiry, escort choice, ammo, altitude, anti-scout modifiers, payload and target switching. Separate existing combat design proposals from this port.

## Acceptance criteria

- [ ] Run fixed seeds for each opening plan, a lost carrier report, damaged base and a diversion.
- [ ] Show actual assignments and launch times.
- [ ] Permute escort order and log any dependency with a minimized case.
- [ ] Check same-level interception, Zero versus Catalina and torpedo restrictions.
- [ ] No new penetration formula or unrelated balance change.

## Regression case from deck integration

Repeat the full offline game with seed 1642 and a passive Japanese seat. The [deck comparison](../Core/Midway-v07-10-decks.md) changed the US score from 35 to 48. At minute 56.25 two Yorktown SBD groups attacked Tone. The first group had −71.766 equivalent NM at home and +17.636 with Midway available. Compare target choice, recovery options and launch timing before adjusting AI policy.

After [target fire](Midway-v07-13-antiaircraft.md#central-verification), seed 1642 scores 45 instead of 48 for the US. Seed 42 scores 35 instead of 48. Compare opening assignments and the first changed draw against the [paired runs](../Scenarios/Midway-v07-26-balance.md#target-fire-control) before attributing later differences to AI policy.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
