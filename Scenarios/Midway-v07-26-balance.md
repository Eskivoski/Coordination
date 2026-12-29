# M07-26 · Measure outcomes before promotion

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #28](https://github.com/Eskivoski/Coordination/issues/28) |
| Work area | Scenarios · F |
| Scope | Library · Midway scenario notes, Core · scripts/midway-edition-sample.cjs and acceptance fixtures |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| Unlocks | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Related work | [Library #44](https://github.com/Eskivoski/Library/pull/44) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

## Goal

Separate the effects of size, forces, endurance, AI and shared AA before any tuning.

## Implementation

Run paired seeds for both sides, demo and full, with passive controls and active opposition. Vary one factor at a time in disposable fixtures. Track first contact, interception, aircraft arriving, AA per wave, damage, closure, diversions, fuel losses and scores. Include the three failed Japanese full runs reported in the E02 draft as a lead.

Use [the recovery comparison](../Core/Midway-v07-24-persistence.md#central-verification) as a same-rules control. Report differences from the HTML separately from any change caused by restoring a room.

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

## Opening raid control

Compare [Core before M07-14](https://github.com/Eskivoski/Core/commit/268cfbea5766e5cb7b3231e98cd65fe2439e0315), [Core #203](https://github.com/Eskivoski/Core/pull/203) at [`10c0b125`](https://github.com/Eskivoski/Core/commit/10c0b1254bb325570b54e211b6d51a6a5b0cd637) and the [pinned HTML](../Midway%20Dec%2027%20v.07.html). For each full offline game set the seed before start, give the human no orders and tick through minute 420 or game end. Library `9594230`. These 14 seat and seed combinations give 42 runs. With Japan passive the table shows US points alone because Japan scored zero. With the US passive it shows JP / US.

| Seed | US before | US after | US HTML | JP / US before | JP / US after | JP / US HTML |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1642 | 45 | 45 | 51 | 28 / 0 | 33 / 20 | 33 / 20 |
| 7 | 48 | 70 | 70 | 28 / 0 | 20 / 0 | 0 / 20 |
| 28 | 45 | 45 | 62 | 28 / 0 | 22 / 0 | 0 / 20 |
| 13 | 48 | 48 | 48 | 28 / 0 | 57 / 0 | 57 / 0 |
| 42 | 35 | 35 | 42 | 28 / 0 | 24 / 0 | 0 / 20 |
| 371 | 48 | 48 | 48 | 28 / 0 | 16 / 4 | 21 / 0 |
| 1942 | 48 | 48 | 48 | 28 / 0 | 21 / 0 | 21 / 0 |

With Japan passive, seed 7 changes from 48 to 70 when Enterprise attacks Akagi on a 5.5-minute report at 300.25. With the US passive, the candidate and HTML have different winners for 7, 28 and 42. Matching the opening orders does not imply matching combat outcomes.

To isolate the first difference, compare `randomState` after every tick and trace calls to the seeded generator. The HTML draws in `observeShip` at 57.25 on seed 1642 with Japan passive, 54.25 on 7 and 56 on 28 with the US passive. Both Core revisions omit these draws. On 1642 at 248.25 the Midway Vindicator group has ten aircraft and a live Chikuma fix in Core, versus six aircraft and a stale fix in the HTML. Rerun after [M07-22](../Core/Midway-v07-22-reports.md#naval-contact-identification) before attributing remaining differences to AI, AA or balance. Keep the [escort ordering case](../Core/Midway-v07-14-ai.md#minimal-escort-case-and-combat-limits) separate.

## Identification control

[Core #205](https://github.com/Eskivoski/Core/pull/205) at [`a81d0f75`](https://github.com/Eskivoski/Core/commit/a81d0f752616a47d1928687d69866db0e2fd13d6) restores the missing classification draws and aligns scout tracking. Repeat the [42-game comparison](#opening-raid-control) with [the pinned harness](https://github.com/Eskivoski/Core/blob/7c8a86bd21e949c83adcd273d90dbea237c88d56/tests/midway-v07-identification.cjs). With Japan passive all seven final scores match the reference. On seed 371 the first differing random state is at 139.75. Enterprise entered close visual observation at 135.75 in Core and 136 in the HTML.

With the US passive, the scores below use JP / US. The final column compares #205 with the HTML at each quarter minute through 420.

| Seed | #203 | #205 | HTML | First different random state |
| --- | ---: | ---: | ---: | ---: |
| 1642 | 33 / 20 | 33 / 20 | 33 / 20 | 340.75 |
| 7 | 20 / 0 | 17 / 3 | 0 / 20 | 241.75 |
| 28 | 22 / 0 | 0 / 20 | 0 / 20 | 346 |
| 13 | 57 / 0 | 57 / 0 | 57 / 0 | 75 |
| 42 | 24 / 0 | 24 / 0 | 0 / 20 | 340.5 |
| 371 | 16 / 4 | 21 / 0 | 21 / 0 | None |
| 1942 | 21 / 0 | 20 / 0 | 21 / 0 | 331.75 |

Two winners still differ, on 7 and 42. On seed 1942 the winner matches but the Japanese score differs by one. At the first diverging tick the generators were called during strikes on Midway on 7 and 1942 and during air combat on 42. These locations do not establish the root cause. Compare wave membership, strike resolution order and earlier interceptions before any tuning.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
