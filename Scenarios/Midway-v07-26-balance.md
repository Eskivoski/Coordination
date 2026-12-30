# M07-26 · Measure outcomes before promotion

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · technical review · [issue #28](https://github.com/Eskivoski/Coordination/issues/28) |
| Work area | Scenarios · F |
| Scope | Library · Midway scenario notes, Core · scripts/midway-edition-sample.cjs and acceptance fixtures |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [24](../Core/Midway-v07-24-persistence.md) |
| Unlocks | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Related work | [Library #44](https://github.com/Eskivoski/Library/pull/44) · [Core #172](https://github.com/Eskivoski/Core/pull/172) |

[Repeat after Core #213 and #212](#repeat-after-core-213-and-212) · [AA and interception sample](Midway-v07-26-followup.csv) · [Return sample](Midway-v07-26-returns.md) · [Human play record](#human-play-record). The original handoff and its controls below document the earlier revisions.

## Goal

Separate the effects of size, forces, endurance, AI and shared AA before any tuning.

## Implementation

Run paired seeds for both sides, demo and full, with passive controls and active opposition. Vary one factor at a time in disposable fixtures. Track first contact, interception, aircraft arriving, AA per wave, damage, closure, diversions, fuel losses and scores. Include the three failed Japanese full runs reported in the E02 draft as a lead.

Use [the recovery comparison](../Core/Midway-v07-24-persistence.md#central-verification) as a same-rules control. Report differences from the HTML separately from any change caused by restoring a room.

## Acceptance criteria

- [x] Publish seed list, sample sizes, inputs, paired distributions and unresolved differences.
- [x] Check victory by objectives, draw and time limit.
- [x] Explain the measured effects of each isolated change and list the outliers for the production website review.
- [x] Keep coefficient proposals separate from migration commits.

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

Two winners still differ, on 7 and 42. On seed 1942 the winner matches but the Japanese score differs by one. At the first diverging tick the generators were called during strikes on Midway on 7 and 1942 and during air combat on 42. These locations do not establish the root cause. See the [subsequent wave and interception traces](#standalone-and-recovery-differences).

## Handoff

[Core #211](https://github.com/Eskivoski/Core/pull/211) and [Library #56](https://github.com/Eskivoski/Library/pull/56) passed [central review](#central-verification) under [Eskivoski/Coordination#28](https://github.com/Eskivoski/Coordination/issues/28). [All 480 games by seed](Midway-v07-26-samples.csv) · [Sampler](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/scripts/midway-edition-sample.cjs) · [Paired report](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/scripts/midway-balance-report.cjs)

**Finding.** In the full game the US computer won all ten passive controls and lost all ten games against the Japanese script. The Japanese computer went from seven wins to one against the US script. Neither comparison estimates human win rates. Keep the coefficients unchanged and review the outliers with people. Central review assigned the AA sequence to [M07-13](../Core/Midway-v07-13-antiaircraft.md) and the post-interception patrol to [M07-14](../Core/Midway-v07-14-ai.md) for separate investigation. This record measures the inputs above. Rerun it after any simulation changes.

| Input | Exact revision |
| --- | --- |
| Core | `d5f4240ea5c582ad03f2f414c408977ddac7c2a0` (#209) → `3646d13e599d81933496ccdbb3168105d1d43f79` |
| Library | `95942306e248660e406ca36d28827ab69d23c0a6` → `59a87ad76de853a6f14dfd5cab5e57b266fa46b3` (notes and their source-only inventory digest) |
| Coordination | `65489221f2063cfaedc98bf35326281ada079d06` including #75. Reference HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06`, unchanged |
| Definitions | Active 4/3 `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. Offline 6/5 `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2`. |

### Design and outcomes

Use **1642, 7, 28, 13, 42, 371, 1942, 2026, 627, 91** in that order. The first seven preserve prior regression controls, 2026 completes the draft sample, and 627 and 91 extend coverage to the recovery sweep. This is a fixed diagnostic set with a known draw. Each seed runs both modes, both computer sides and both opponent policies for the unchanged candidate and five disposable variants. That gives 80 baseline games and 400 paired comparisons. Repeating all six files produced identical bytes. Repeats and historical controls do not increase the sample size.

Set the seed before start. Advance by 0.25 minutes until the engine ends play. Passive means no orders from the human seat. Active uses the same deterministic opponent script before the first tick and every four minutes thereafter. From stationary bases it sends scouts into lanes, intercepts the nearest live air contact, attacks the nearest live naval contact when valid with positive projected return margin, escorts and patrols. In the absence of a live naval contact Japan targets Midway. The script uses friendly data and its own contacts. It never moves the fleet, edits a coordinated plan or adapts to a human. Every active opponent issued orders. Changing the computer side also changes the deployment and which seat uses this script.

The following table covers the unchanged **computer side**, ten games per row. Outcomes are computer wins / draws / losses. Margin is computer points minus opponent points, shown as minimum / median / maximum. Times are median first reports in elapsed minutes. Interception uses completed engagements initiated by that side, with the number of games reporting one in parentheses.

| Mode | Computer | Opponent | W/D/L | Margin | Contact | First intercept | Intercepts |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Demo | JP | Passive | 10/0/0 | 30/47/80 | 23.75 | — | 0 |
| Demo | JP | Active | 0/3/7 | −26/−16.5/3 | 23.75 | 117.25 (10) | 271 |
| Demo | US | Passive | 10/0/0 | 20/20/20 | 34.75 | 135.25 (10) | 10 |
| Demo | US | Active | 10/0/0 | 20/20/20 | 21.75 | 54 (10) | 96 |
| Full | JP | Passive | 7/1/2 | −20/17/57 | 34.25 | 70.5 (9) | 272 |
| Full | JP | Active | 1/1/8 | −45/−20/14 | 34.25 | 70.5 (10) | 1,039 |
| Full | US | Passive | 10/0/0 | 33/48/70 | 53.25 | 138.75 (6) | 19 |
| Full | US | Active | 0/0/10 | −28/−22/−12 | 32.5 | 71.25 (10) | 178 |

#### Candidate scores by seed

Each score is **JP/US**. The country in the header identifies the computer side. P means a passive opponent and A means an active script. A difference of one to four points still counts as a draw.

| Seed | Demo JP P | Demo JP A | Demo US P | Demo US A | Full JP P | Full JP A | Full US P | Full US A |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1642 | 50/20 | 33/54 | 0/20 | 0/20 | 33/20 | 22/31 | 0/51 | 28/0 |
| 7 | 50/20 | 33/47 | 0/20 | 0/20 | 17/3 | 0/20 | 0/70 | 28/3 |
| 28 | 67/20 | 33/52 | 0/20 | 0/20 | 0/20 | 17/3 | 0/62 | 28/16 |
| 13 | 100/20 | 50/54 | 0/20 | 0/20 | 57/0 | 0/20 | 0/48 | 28/6 |
| 42 | 50/20 | 33/54 | 0/20 | 0/20 | 24/0 | 0/24 | 0/42 | 28/9 |
| 371 | 67/20 | 33/59 | 0/20 | 0/20 | 21/0 | 0/20 | 0/48 | 28/6 |
| 1942 | 67/20 | 50/47 | 0/20 | 0/20 | 20/0 | 0/23 | 0/48 | 28/6 |
| 2026 | 67/20 | 50/61 | 0/20 | 0/20 | 0/20 | 0/20 | 0/45 | 28/6 |
| 627 | 67/20 | 33/54 | 0/20 | 0/20 | 10/10 | 0/45 | 0/48 | 28/3 |
| 91 | 67/20 | 50/47 | 0/20 | 0/20 | 21/0 | 16/20 | 0/33 | 28/3 |

#### Engagements and damage

Totals over the same ten games per row. Arrivals count aircraft at target fire after approach losses, including repeat sorties. AA gives aircraft lost / target rolls. Each JSONL wave carries the minute, side, target, package, supporting cruisers and allocation by element. Cruiser losses below count the independent pass only. Damage is opposing carrier hull points lost. Closure counts games with Midway unavailable and total engine-scored minutes for both players' common airfield state. Diversions count reports, fuel counts aircraft.

| Mode | Computer | Opponent | Arrivals | AA | Cruiser | Hits | Damage | Closure | Diversions | Fuel |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Demo | JP | Passive | 870 | 99/80 | 0 | 163 | 793 | 0/0 | 0 | 0 |
| Demo | JP | Active | 770 | 90/79 | 0 | 147 | 504 | 0/0 | 62 | 3 |
| Demo | US | Passive | 512 | 61/20 | 28 | 75 | 0 | 0/0 | 30 | 0 |
| Demo | US | Active | 513 | 63/20 | 27 | 76 | 0 | 0/0 | 30 | 0 |
| Full | JP | Passive | 2,005 | 203/124 | 0 | 369 | 200 | 7/380.5 | 4 | 0 |
| Full | JP | Active | 1,793 | 195/150 | 0 | 318 | 147 | 1/47.75 | 34 | 20 |
| Full | US | Passive | 1,500 | 203/77 | 38 | 196 | 1,242 | 0/0 | 60 | 0 |
| Full | US | Active | 835 | 110/50 | 44 | 115 | 291 | 10/1,460.75 | 45 | 162 |

The Japanese script destroyed Midway in all ten full games against the US computer, reaching the 28-point airfield cap each time. All 162 US fuel losses were PBYs between 358.25 and 395.75, after destruction. In demo the same script never closed the airfield. Against the US script the Japanese computer's only full win was seed 28 at 17/3. Seed 91 was a 16/20 draw. The full passive US draw on 627 was 10/10 with 27 minutes closed.

The CSV uses JP and US prefixes for **both** sides. Orders count audit entries. Contact is the first air or naval radar or sighting report. A blank time means no report or closure. Strikes count group reports, hits sum their hit fields. The JSONL also gives the first closure of each affected carrier. The log can count several engagements with the same scout and several diversions of one group. Scored carrier damage also depends on deck condition and availability. Midway earns Japan 0.36 points per closed minute up to 28 and contributes the positive remainder of 20 minus that credit to the US before rounding.

### Paired changes

Each cell gives the **change in computer margin** (variant minus unchanged candidate) for the same seed, mode, computer and opponent. Values are minimum / median / maximum in points. Parentheses count changed winners or transitions to or from a draw out of ten. Seeds pair initial randomness. Later draws can change order or number, so effects cannot be added.

| Mode | Computer | Opponent | Size | Forces | Range | Policy | Individual AA |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Demo | JP | Passive | -35/-9.5/16 (0) | 0/0/0 (0) | -100/-67/-50 (10) | -100/-67/-50 (10) | 0/0/0 (0) |
| Demo | JP | Active | -24/1.5/20 (3) | 0/0/0 (0) | -23/-10.5/6 (3) | -50/-29.5/-18 (3) | -18/1/35 (4) |
| Demo | US | Passive | 50/50/50 (0) | 0/0/0 (0) | 6/16.5/21 (0) | 0/0/0 (0) | 0/0/0 (0) |
| Demo | US | Active | -7/21/50 (0) | 0/0/0 (0) | 0/0/8 (0) | 0/0/0 (0) | 0/0/0 (0) |
| Full | JP | Passive | 4/48.5/80 (3) | 0/0/0 (0) | -77/-6/32 (7) | -29/11/48 (3) | -44/0/45 (4) |
| Full | JP | Active | 11/43.5/64 (8) | -4/0/3 (0) | -50/-36.5/0 (2) | 14/48/73 (9) | -34/0/43 (4) |
| Full | US | Passive | 25/60.5/87 (0) | -3/0/0 (0) | -46/-24/-9 (0) | -30/-1.5/15 (0) | -6/0/12 (0) |
| Full | US | Active | 9/28/50 (10) | 0/0/0 (0) | 36/43.5/48 (10) | -7/0/0 (0) | -6/3.5/10 (0) |

- **Size.** Restore 275 × 200 NM, original sectors, starts, patrol radius and Tone destination, and scale generated routes accordingly. Computer contact moved earlier by 6.25–18.75 minutes (median 9.25). Computer arrivals increased from 8,798 to 13,138 over 80 games. In full games against the Japanese script the US earned 25–53 points even though Japan still earned 28. With Japan passive, seeds 371, 2026 and 91 ended by US objectives at 383.75, 380.5 and 408.5 respectively.
- **Forces.** Revert only six full strike SBD counts to 12, removing eight aircraft. All 40 demo controls matched the complete baseline records. Full margins moved by −4 to +3 points with no winner change. This comparison says little about unsampled human tactics.
- **Range.** Substitute each E01 medium cruise range in NM (nominal knots × 0.75 × fuel minutes / 60) while retaining 6/5 speed, fuel costs and reserve rules. The SBD has 270 instead of 400 NM. Computer arrivals fell to 5,771. The Japanese script never closed Midway against the US computer in full games, and US fuel losses there fell to zero. This measures the effect of range on decisions as well as flights.
- **Policy.** Disable the engine's `splitRaids` switch in memory. This affects the opening ceiling, reserve, report eligibility and scout assignment together. Japan committed 13 groups instead of six on full seed 7. Against the US script the Japanese computer won all ten full games 28/0. Demo Japanese wins against a passive opponent fell to zero. Individual policy branches remain confounded within this switch.
- **Individual AA.** Add element identity to the target roll key alone. Preserve pre-impact staging, allocation draws and cruiser passes. Across both sides over 80 games target rolls rose from 862 to 1,399 and losses from 1,574 to 1,744. Full seed 2026 with the US passive changed from 0/20 to 25/0 with 68.5 minutes closed. Results move both ways. This differs from reverting the whole historical AA commit.

**End conditions.** All 80 unchanged games reached 360 or 420 minutes. The [boundary tests](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/tests/midway-v07-balance.cjs) also isolate both modes at 0.25. Sinking all Japanese carriers wins for the US. Japan requires all US carriers and Midway destroyed. Simultaneous objectives override the point lead with a draw. At the limit a gap below five is a draw. The tests cover gaps of four and six and one tick before each limit.

### Historical comparisons

The [historical tests](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/tests/midway-v07-balance-history.cjs) use Git archives. The deck pair is `713de0f88ecb4d62453a30ad956ed1eff14d8e87` → `52e08f44fcaba71b6f70aa9b1ac88474f0159940`. The [target fire](#target-fire-control) pair uses the two separate pins above. All 28 full games had Japan passive with zero Japanese points.

| Seed | US before decks | US after decks | First different RNG minute | US change across target fire |
| --- | ---: | ---: | ---: | ---: |
| 1642 | 35 | 48 | 176.75 | −3 |
| 7 | 37 | 45 | 204.75 | +3 |
| 28 | 29 | 48 | 197.25 | −3 |
| 13 | 29 | 48 | 174.25 | 0 |
| 42 | 32 | 48 | 176 | −13 |
| 371 | 33 | 45 | 177.75 | +3 |
| 1942 | 34 | 45 | 197.25 | +3 |

Deck changes added 8–19 US points (median 13). At 56.25 on 1642 the Yorktown SBD forecast against Tone changed from −71.766 to +17.636 equivalent NM, with outbound ETA 121.639 and fuel 239.565 unchanged. Removing Midway from a detached forecast restored the earlier margin. The two SBD groups now had orders at 56.25. The first random difference came later. The deck suite also exercised competing diversions, one free place, partial landings and service recovery.

Target fire changed the US score by −13 to +3 (median 0). All seven first differences matched the Akagi and Tone rows above. Seed 42 lost five aircraft in the Tone target roll at 133. The independent 500-wave samples with zero, one and two supporting cruisers reproduced 1,645, 1,811 and 1,978 losses. Keep the 4 NM cruiser pass separate from 8 NM support.

**Draft 5/4.** Reviewed the still separate phase 8 drafts [Core #172](https://github.com/Eskivoski/Core/pull/172) (`74f3006a649678f8ee14d94ffa13f7dff027a33b` → `9d659ab6430a77f5a438f47d6ff44ca116cfdf82`) and [Library #44](https://github.com/Eskivoski/Library/pull/44) (`f3cd04536f70993f6fdbce2bf36b532dbc0d6a0d` → `393ac5e0ca77b9864486864ec19d758df4e6fe5a`). The original sampler ran from the archived Core head with Library `c0cb026538b1a98df7b2f97f14c5c42c451cce0c` and the draft Library head. Draft definition `05b47d1c5059c42a3fa93cc8c4bf6150ed12390839a848dab39a89937f9d6dbd`. All 24 original records matched a second run with a diversion observer inserted only in the temporary archive.

Full Japanese computer against passive US, scores JP/US. Each cell gives score, first Midway closure and group strike count. The first computer contact was 26 in E01 and 31.75 in E02 for each seed.

| Seed | E01 4/3 | Draft 5/4 | Candidate 6/5 |
| --- | --- | --- | --- |
| 1642 | 28/0 · 299.5 · 20 | 0/20 · none · 19 | 33/20 · none · 20 |
| 1942 | 28/0 · 80.25 · 18 | 1/19 · 416 · 18 | 20/0 · 363.25 · 17 |
| 2026 | 28/0 · 80.25 · 18 | 1/19 · 416 · 18 | 0/20 · none · 18 |

E02 lost all three. Four minutes of closure were worth only one rounded Japanese point. On 1642 the candidate sank Enterprise, allowing Japan to win without closing Midway. The US computer sank Soryu in all three full draft games. Its 36 draft diversion reports (nine demo and 27 full) all selected Midway because the original deck was beyond remaining range, with space available and the deck open. They originated from Enterprise 12, Hornet six and Yorktown 18. E01 had zero. Neither edition reported computer fuel losses. The candidate logged 27 US diversions on the same six US computer runs. This cross-version comparison changes several factors at once.

### Standalone and recovery differences

The original 42 [opening runs](#opening-raid-control) and 42 [identification runs](#identification-control) reproduced their tables. The current engine and computer sources are unchanged from #205. The [identification test](https://github.com/Eskivoski/Core/blob/3646d13e599d81933496ccdbb3168105d1d43f79/tests/midway-v07-identification.cjs) compares generator state after every tick. With Japan passive all seven final scores match the HTML despite the earlier observation difference on 371. With the US passive three scores differ. The earlier completed air combats matched by minute, attacker, defender and escort through the tick before each listed divergence.

| Seed | Earlier combats | First different RNG minute | JP/US Core → HTML | Midway closed minutes Core → HTML |
| --- | ---: | ---: | --- | --- |
| 7 | 2 | 241.75 | 17/3 → 0/20 | 47.75 → 0 |
| 42 | 6 | 340.5 | 24/0 → 0/20 | 67.75 → 0 |
| 1942 | 4 | 331.75 | 20/0 → 21/0 | 56.75 → 58.25 |

- **7.** Two independent 16-aircraft Kate groups from Soryu and Hiryu arrive together at Midway. Core stages both AA rolls first (2 and 2 losses), then hits (3 and 3). The HTML resolves each group before the next, producing 2 losses and 2 hits, then 1 loss and 2 hits. Both have the same attackers in the same order. Allocation consumes random draws per loss.
- **42.** At 332.5 Kaga Zero 2 engages `midway-pby-1-1-1`. At 333 the fighter has 9.25 ammunition minutes in each engine. Core resumes patrol on the element while the HTML enters orbit. The scout selection loop considers patrol and route. At 340.25 Core also intercepts `midway-pby-1-1-0`. At 340.5 Core resolves Kaga and Hiryu while HTML resolves Hiryu alone. All four versus two combat rolls return zero, but they move the streams apart. This difference precedes later bombing.
- **1942.** Equal random states concealed an earlier change at 85.5. Core stages the Akagi and Kaga AA rolls before impacts. Both Kaga Vals lose one aircraft. The HTML alternates fire and hits by wave, assigning Kaga zero and two losses. Total hits on Midway are nine versus eight. At 304.25 assessed installations are 20 versus 30, giving ceilings of three versus five. Core orders three Vals while HTML orders four. At 331.75 Kaga Val 2 is ready on deck in Core and striking in HTML. The first difference in random state therefore occurs with different wave membership.

These traces identify observable differences and their timing. Full simulation equivalence remains unresolved. The HTML retained five installation points on seeds 7 and 42. The [escort traversal dependency](../Core/Midway-v07-14-ai.md#minimal-escort-case-and-combat-limits) remains a separate case. No combat order, coefficients or presentation were edited.

**Recovery control.** Repeated the [central same-rules sweep](../Core/Midway-v07-24-persistence.md#central-verification) with all ten seeds and both passive seats. At 0.25, 4.25, 6.25, 54.25, 64.75, 119.75, 154.25, 210, 270, 340.75, 419.75 and 420, binary recovery matched uninterrupted state and the next draw from a detached copy. All 240 checkpoints and 20 completed recordings passed. The score, frame, report and audit summaries matched the central log. The HTML comparisons use continuous play, independently of recovery.

### Human observations still needed

The [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) owns the observations from human games after rollout. No human games or physical device observations were collected here.

1. Repeat demo and full on both sides, then swap sides and host in two-seat games. Record actual fleet movement, search lanes, timing of carrier identification, raids held in reserve, interceptions, damage, closure, diversions, fuel and final perspectives. Keep the exact revisions and seed with each record.
2. On 1642 and 42 inspect Yorktown's return choice and whether players can distinguish Midway availability from home-deck range. Watch for PBY losses after the field is destroyed. Contrast the scripted Japanese mass attack with a player keeping a carrier reserve.
3. Review the 7, 42 and 1942 timelines above, the 2026 AA sensitivity and the narrow results on 627 and 91. Compare what each player actually knew and ordered against the replay. Distinguish rules differences from tactical choices. Keep any later tuning proposal separate.

### Verification and reproduction

| Suite | Passed |
| --- | ---: |
| M07-26 balance, historical controls and differences | 8/8 |
| Identification, AI, AA, decks and binary persistence | 76/76 |
| Historical readers, organization, capabilities, maps, format and inventory | 46/46 |
| V05 reproducibility and Library assets | 7/7 |
| Full Midway suite with exported Library, private runtime and IC 004 | 268/268 |

These local suites overlap. No skips. The source manifest SHA-256 was `da0560f58954833543e2fe6fc25e63248bcbc8508d44e2a46bb48f3c00a1f091` (675 files). The verified private runtime manifest was `78d7e2ba7803cd56f6c29a47eca433cc5d41409453df0b9aef0c799af464be52` (143 files). All 143 runtime file paths and digests matched the integrated M07-24 package. No catalog, save reader, UI, v.08 palette, media distribution or deployment change.

Central review independently reproduced the eight balance checks, six JSONL files and 480-row CSV on these heads. The CSV SHA-256 is `f829ff0e0f9859234aa8f09ac3fd1936cb139449bee906e4c0e0062c1ab70cd6` with LF. The six JSONL files concatenated in the order below have SHA-256 `986d70059d1a071dc5907e69f87c013419b70c6e369ca519caba32d3fc8a6f35` with LF. This is a reproducibility check. Human review moved to the production website on 2026-12-30.

Use Node 24.24.0, Git with the archived objects, tar and PowerShell 7.4 or newer with native byte redirection. Start from Core with sibling Library and Coordination Git checkouts at the revisions above. Use the actual Git store for Library in the historical tests. Compare the CSV with Git bytes or normalize checkout CRLF to LF first.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$lab = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ("balance-" + [guid]::NewGuid()))).FullName
node --test --test-concurrency=2 tests/midway-v07-balance.cjs tests/midway-v07-balance-history.cjs
if ($LASTEXITCODE) { throw "Balance controls failed" }
node --test --test-concurrency=2 tests/midway-v07-identification.cjs tests/midway-v07-identification.test.cjs tests/midway-v07-ai.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs tests/midway-v07-decks.cjs tests/midway-v07-decks.test.cjs tests/midway-v07-persistence.test.cjs
if ($LASTEXITCODE) { throw "Focused controls failed" }
$files = foreach ($factor in 'candidate','size','forces','range','policy','individual') {
  node scripts/midway-edition-sample.cjs $factor > "$lab/$factor.jsonl"
  if ($LASTEXITCODE) { throw "Failed $factor" }
  "$lab/$factor.jsonl"
}
node scripts/midway-balance-report.cjs @files > "$lab/samples.csv"
if ($LASTEXITCODE) { throw "Incomplete sample" }
if ((Get-FileHash "$lab/samples.csv").Hash -ne 'f829ff0e0f9859234aa8f09ac3fd1936cb139449bee906e4c0e0062c1ab70cd6') { throw "Different CSV" }
```

To inspect the 162 losses separately, run the following from the same directory.

```powershell
@'
const { fixtures, sample, seeds } = require("./scripts/midway-edition-sample.cjs")
const M = fixtures()("candidate")
for (const seed of seeds) {
  const events = []
  const traced = { ...M, tick(s) {
    const n = s.reports.length
    M.tick(s)
    for (const r of s.reports.slice(n)) if (r.side === "us" && r.key === "evFuelLoss") {
      const g = Object.values(s.flights).find(g => g.name === r.args[0])
      events.push([s.time, g.id, r.args[1], M.facility(s, s.bases.midway), s.bases.midway.hp])
    }
  } }
  sample(traced, { seed, demo: false, human: "jp", active: true })
  console.log(seed, JSON.stringify(events))
}
'@ | node
```

For the remaining suites follow the [M07-20 environment and archive setup](../Core/Midway-v07-20-orders.md#reproduce) and [M07-24 compatibility, V05 and full suite commands](../Core/Midway-v07-24-persistence.md#reproduce) at the heads above. Run the exporter against the Git checkouts before pointing `LIBRARY_DIR` at the exported source.

### Central verification

[Core #211](https://github.com/Eskivoski/Core/pull/211) at [`27027504`](https://github.com/Eskivoski/Core/commit/27027504ec900cc264de6d78a59c36063c5d4f36), [Library #56](https://github.com/Eskivoski/Library/pull/56) at [`756fb425`](https://github.com/Eskivoski/Library/commit/756fb4254fc48a981fe9a844769a2a8247d23631) and [Coordination #77](https://github.com/Eskivoski/Coordination/pull/77) at [`ac35fccc`](https://github.com/Eskivoski/Coordination/commit/ac35fccc3d0923904c437e3504aa85fc1ea54a21) are on main. The independently generated CSV matched the Git blob exactly. Separate checks reproduced the 80 baseline score pairs, all 16 outcome and engagement rows, and each side’s arrival and loss totals from individual wave members across all 480 games. The reducer rejected a missing shard and a duplicated shard. All eight balance checks and seven packaging checks passed. The integrated package reproduced 675 source files and 143 runtime files. All runtime hashes matched M07-24.

The [human review](#human-observations-still-needed) will take place on the production website. Neither a script nor another run with the same seeds can verify how players interpret the contacts and return choices. Retain the current sample as the baseline if combat behavior changes.

## Repeat after Core #213 and #212

[New 480 games](Midway-v07-26-followup.csv) · [Original 480 games](Midway-v07-26-samples.csv) · [Comparison and reference checks](Midway-v07-26-followup.cjs) · [Open human review](#human-play-record)

**The full passive scores now match the HTML in 20 of 20 games, up from 15.** This agreement does not extend to every event. Eleven games diverged in random state and one diverged in installation damage. Against the opposing script the Japanese computer won two of ten full games, up from one. The US computer again lost all ten. These fixed seeds and scripted decisions cannot estimate human win rates.

### Inputs and scope

| Input | Revision |
| --- | --- |
| Historical control | [Original handoff](#handoff), integrated in [Core #211](https://github.com/Eskivoski/Core/commit/27027504ec900cc264de6d78a59c36063c5d4f36). The original CSV and its revision references remain unchanged. |
| Intermediate | [Core #213](https://github.com/Eskivoski/Core/pull/213) `93c9e6caba5388c78e5ee35731db774d19a330af` · AA and hit draws by wave |
| Rerun | [Core #212](https://github.com/Eskivoski/Core/pull/212) `a57cfce926f5d234c0738eec92c3f4ce4b5d02d3` · includes #213 and the armed interceptor orbit change |
| Scenario | [Library #56](https://github.com/Eskivoski/Library/commit/756fb4254fc48a981fe9a844769a2a8247d23631) `756fb4254fc48a981fe9a844769a2a8247d23631` |
| Reference | Coordination `1adf89906e6e4a52cc8088d0fd04aabda1841184` for sampling, `d6b8c41dd6d7dc4d258257312f87e2be65f65c08` including [#82](https://github.com/Eskivoski/Coordination/pull/82) for reporting. Same HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |

The [design](#design-and-outcomes), [sampler](https://github.com/Eskivoski/Core/blob/a57cfce926f5d234c0738eec92c3f4ce4b5d02d3/scripts/midway-edition-sample.cjs) and [reducer](https://github.com/Eskivoski/Core/blob/a57cfce926f5d234c0738eec92c3f4ce4b5d02d3/scripts/midway-balance-report.cjs) are unchanged. Each row pairs the same factor, seed, mode, computer and opponent. The 80 candidate games and 400 single-factor variants all use offline 6/5. E01 4/3 stays selected. The E02 5/4 losses remain historical controls. No coefficient, simulation, interface, catalog, reader or deployment change.

### Changes since the first sample

Across **480 pairs**, 221 changed at least one recorded field, 109 changed the JP/US score and 35 changed the outcome, including transitions to or from a draw. The comparison excludes `aiMarginChange`, which depends on the candidate in the same sample. Each margin below is the change in computer lead from the old to the new revision. The median of zero hides large changes in both directions.

| Factor | Rows changed / 80 | Scores changed | Outcomes changed | Margin change, min / median / max |
| --- | ---: | ---: | ---: | ---: |
| Candidate | 29 | 19 | 9 | −44 / 0 / 45 |
| Size | 39 | 19 | 3 | −41 / 0 / 16 |
| Forces | 29 | 19 | 9 | −44 / 0 / 45 |
| Range | 34 | 11 | 2 | −41 / 0 / 13 |
| Policy | 21 | 5 | 0 | −6 / 0 / 7 |
| Individual AA | 69 | 36 | 12 | −41 / 0 / 44 |

**Candidate results.** Ten games per row. W/D/L is from the computer side. The two change counts refer to scores and outcomes. Remaining columns describe the rerun, using the [engagement definitions](#engagements-and-damage), median first contact and total interceptions.

| Mode | Computer | Opponent | Old W/D/L | New W/D/L | Scores Δ | Outcomes Δ | Margin min/median/max | Contact | Intercepts | Arrivals | AA | Damage | Closure | Diversions | Fuel |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Demo | JP | Passive | 10/0/0 | 10/0/0 | 0 | 0 | 30/47/80 | 23.75 | 0 | 870 | 99/80 | 793 | 0/0 | 0 | 0 |
| Demo | JP | Active | 0/3/7 | 1/2/7 | 8 | 4 | -28/-17.5/5 | 23.75 | 453 | 771 | 82/78 | 483 | 0/0 | 41 | 3 |
| Demo | US | Passive | 10/0/0 | 10/0/0 | 0 | 0 | 20/20/20 | 34.75 | 10 | 512 | 61/20 | 0 | 0/0 | 30 | 0 |
| Demo | US | Active | 10/0/0 | 10/0/0 | 0 | 0 | 20/20/20 | 21.75 | 96 | 513 | 63/20 | 0 | 0/0 | 30 | 0 |
| Full | JP | Passive | 7/1/2 | 7/0/3 | 5 | 4 | -20/21/57 | 34.25 | 198 | 2006 | 210/123 | 200 | 6/366.25 | 4 | 0 |
| Full | JP | Active | 1/1/8 | 2/1/7 | 5 | 1 | -53/-21.5/20 | 34.25 | 776 | 1773 | 194/148 | 147 | 2/102 | 40 | 21 |
| Full | US | Passive | 10/0/0 | 10/0/0 | 0 | 0 | 33/48/70 | 53.25 | 19 | 1500 | 203/77 | 1242 | 0/0 | 60 | 0 |
| Full | US | Active | 0/0/10 | 0/0/10 | 1 | 0 | -28/-23.5/-19 | 32.5 | 158 | 811 | 107/47 | 225 | 10/1472.25 | 45 | 162 |

**All 80 candidate scores, JP/US.** The header gives the computer side. P is passive and A is scripted. Arrows mark old → **new** scores. Fourteen scores and five outcomes changed against scripts, five scores and four outcomes against passive seats. Ten more games changed observations without changing points.

| Seed | Demo JP P | Demo JP A | Demo US P | Demo US A | Full JP P | Full JP A | Full US P | Full US A |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1642 | 50/20 | 33/54 → **33/59** | 0/20 | 0/20 | 33/20 | 22/31 | 0/51 | 28/0 |
| 7 | 50/20 | 33/47 → **50/47** | 0/20 | 0/20 | 17/3 → **0/20** | 0/20 → **0/23** | 0/70 | 28/3 |
| 28 | 67/20 | 33/52 → **33/59** | 0/20 | 0/20 | 0/20 | 17/3 | 0/62 | 28/16 → **28/3** |
| 13 | 100/20 | 50/54 | 0/20 | 0/20 | 57/0 | 0/20 → **0/24** | 0/48 | 28/6 |
| 42 | 50/20 | 33/54 | 0/20 | 0/20 | 24/0 → **0/20** | 0/24 | 0/42 | 28/9 |
| 371 | 67/20 | 33/59 → **50/45** | 0/20 | 0/20 | 21/0 | 0/20 | 0/48 | 28/6 |
| 1942 | 67/20 | 50/47 → **33/54** | 0/20 | 0/20 | 20/0 → **21/0** | 0/23 → **0/32** | 0/48 | 28/6 |
| 2026 | 67/20 | 50/61 → **33/47** | 0/20 | 0/20 | 0/20 → **25/0** | 0/20 → **20/0** | 0/45 | 28/6 |
| 627 | 67/20 | 33/54 → **33/61** | 0/20 | 0/20 | 10/10 → **21/0** | 0/45 → **0/53** | 0/48 | 28/3 |
| 91 | 67/20 | 50/47 → **33/47** | 0/20 | 0/20 | 21/0 | 16/20 | 0/33 | 28/3 |

Replaying just the **19 changed scores** through #213 gave the final score in three cases (full JP passive 7 and 1942, full JP active 13). Fifteen retained the old score until #212. Full JP active 1942 changed twice, 0/23 → 0/26 → 0/32. An independent check of all 80 intermediate scores confirmed the other 61 stayed unchanged through both stages. This describes the merge order. It does not isolate interactions between the changes.

Three scripted cases merit review alongside the passive controls.

- **371, demo JP.** A US win became a Japanese win by exactly five points. Carrier damage inflicted by Japan rose from 42 to 63 and US damage fell from 81 to 60. The second attack on Akagi moved from 190 to 186.5 and the attack at 358.5 disappeared.
- **2026, full JP.** The old run left Midway with five installation points. The rerun destroyed it at 365.75, leaving 54.25 minutes closed. Neither side damaged a carrier in either run. The same seed against passive US closed Midway earlier, at 351.5.
- **28, full US.** Japan still won. Midway first closed at 286 instead of 297.5 and the three late attacks on Soryu were absent. US carrier damage inflicted fell from 81 to 15. Across this cell the Japanese script destroyed Midway ten times and the US lost 162 aircraft to fuel exhaustion.

### Comparison with the HTML

The [pinned reference](https://github.com/Eskivoski/Core/blob/a57cfce926f5d234c0738eec92c3f4ce4b5d02d3/tests/midway-v07-reference-engine.cjs) was checked at every quarter minute through 420 for both passive seats. The two full P columns above give the matching scores. The table below covers the requested **passive US** cases. Times are elapsed minutes. Ticks count snapshots with unequal random states out of 1,680. Combats count air combat events in Core / HTML.

| Seed | First RNG difference | Ticks | Final RNG equal | Combats | Midway closed in both | Observation |
| --- | ---: | ---: | --- | ---: | ---: | --- |
| 7 | 345.5 | 7 | Yes | 7/7 | 0 | At 241.75 the two Kate groups now score 2/2 and 2/1 hits/AA in both engines. Five installation points remain. |
| 42 | 341.75 | 301 | No | 35/31 | 0 | Kaga Zero 2 enters orbit at 333. Only Hiryu fights at 340.5. Its next combat occurs at 341.75 in Core and 342.25 in HTML. Five points remain. |
| 1942 | 343.75 | 306 | No | 55/30 | 58.25 | Kaga Val survivors match at 9 and 7 at 85.5. Four groups attack at 331.75. At 344.25 a Kate still scores 2/2 against 3/1, leaving 10 versus 5 installation points. |
| 1642 | None | 0 | Yes | 5/5 | 0 | The old RNG difference at 340.75 disappears. Kaga Kate 1 still has a different order target at 380.25. Enterprise sinks. Core ends with 10 installation points, down from 15 on #211. |
| 627 | 337.5 | 2 | Yes | 9/9 | 58.25 | Midway closes at 361.75. The former 27-minute closure and 10/10 draw become a 21/0 Japanese win. |
| 2026 | 74.5 | 14 | Yes | 25/25 | 68.5 | The first count difference involves Midway PBY 1. Japan now wins 25/0, with 18 strike reports. |

For the other passive US games, first RNG differences occurred on 28 at 346, 13 at 75 and 91 at 342.5. Seed 371 matched throughout. With **Japan passive**, only 371, 2026 and 627 diverged, first at 139.75, 142 and 140.5 respectively. All ten final RNG states matched in that seat. Only US-passive 1942 showed any difference in hull or installation points, first at 344.25. See the [AA trace](../Core/Midway-v07-13-antiaircraft.md#central-follow-up-verification) and [orbit trace](../Core/Midway-v07-14-ai.md#central-follow-up-verification). This reference check covers continuous passive games only.

The [three Japanese E02 defeats](#historical-comparisons) on 1642, 1942 and 2026 now correspond to candidate wins at 33/20, 21/0 and 25/0. With Japan passive the 1642 and 42 return controls still give 0/51 and 0/42, eight and two US diversion reports, and no US fuel losses. A score match cannot establish what a player would have understood about returning to Midway.

### Single-factor effects in the rerun

Here the comparison is **within the new revision**. Each cell gives the minimum / median / maximum change in computer margin from the new candidate for the same ten inputs. Parentheses count changed outcomes. The [original factor definitions](#paired-changes) still apply.

| Mode | Computer | Opponent | Size | Forces | Range | Policy | Individual AA |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Demo | JP | Passive | -35/-9.5/16 (0) | 0/0/0 (0) | -100/-67/-50 (10) | -100/-67/-50 (10) | 0/0/0 (0) |
| Demo | JP | Active | -16/5/21 (4) | 0/0/0 (0) | -25/-6/8 (3) | -52/-26/-17 (3) | -17/9/37 (5) |
| Demo | US | Passive | 50/50/50 (0) | 0/0/0 (0) | 6/16.5/21 (0) | 0/0/0 (0) | 0/0/0 (0) |
| Demo | US | Active | -14/21/50 (0) | 0/0/0 (0) | 0/0/8 (0) | 0/0/0 (0) | 0/0/0 (0) |
| Full | JP | Passive | 4/43/95 (3) | 0/0/0 (0) | -77/-1.5/28 (5) | -29/7/48 (3) | -41/0/45 (3) |
| Full | JP | Active | 10/28/60 (5) | 0/0/6 (0) | -56/-35.5/2 (3) | 8/49.5/81 (8) | -43/3.5/44 (5) |
| Full | US | Passive | 25/60.5/87 (0) | -3/0/0 (0) | -46/-24/-9 (0) | -30/-1.5/15 (0) | -12/0/12 (0) |
| Full | US | Active | 21/29.5/44 (10) | 0/0/0 (0) | 39/45/49 (10) | -3/0/6 (0) | -6/-3/3 (0) |

- **Size** brought computer contact forward by 6.25–18.75 minutes (median 9.25). Computer arrivals rose from 8,756 to 13,127. The only objective finishes in 480 games were again US wins with Japan passive in full size controls, on 371 at 383.75, 2026 at 380.5 and 91 at 408.5.
- **Forces** left all 40 demo records identical and changed full margins by −3 to +6 points without changing any outcome.
- **Range** reduced computer arrivals to 5,765. Against the Japanese script in full games, Midway stayed open, US fuel losses fell to zero and the US computer won all ten.
- **Policy** still produced ten full Japanese computer wins at 28/0 against the US script. The switch changes several decisions together, including reserve and scout assignment.
- **Individual AA** increased target rolls across both sides from 848 to 1,390 and losses from 1,562 to 1,680. With the US passive in full games, 2026 now remains a Japanese win (25/0 → 20/0), while 1942 flips from 21/0 to 0/20. The change is sensitive to the order of later draws.

All 80 candidate games reached their time limit. Three ended in draws, including 91 at 16/20 with the US script. The ten seeds were selected for diagnosis. Replays, reference games and independent repeats do not add independent observations.

### Reproduce the repeat

Use Node 24.24.0, Git with historical objects, tar and PowerShell 7.4 or newer. From Core at the rerun commit, use sibling Library at the pinned revision and Coordination containing this report. The verifier checks the LF digests and complete keys of both CSVs. The optional switches can run separately. The following commands run serially.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$check = "../Coordination/Scenarios/Midway-v07-26-followup.cjs"
$lab = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ("balance-repeat-" + [guid]::NewGuid()))).FullName
node --test --test-concurrency=1 tests/midway-v07-balance.cjs tests/midway-v07-identification.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs
if ($LASTEXITCODE) { throw "Focused controls failed" }
$files = foreach ($factor in 'candidate','size','forces','range','policy','individual') {
  node scripts/midway-edition-sample.cjs $factor > "$lab/$factor.jsonl"
  if ($LASTEXITCODE) { throw "Failed $factor" }
  "$lab/$factor.jsonl"
}
node scripts/midway-balance-report.cjs @files > "$lab/followup.csv"
if ($LASTEXITCODE) { throw "Incomplete sample" }
if ((Get-FileHash "$lab/followup.csv").Hash -ne 'cc177a0289e2f2d16bc830c1dfdc83e34fb0891b61151b06bad3bba5e726bac3') { throw "Different CSV" }
$archive = (New-Item -ItemType Directory "$lab/after-aa").FullName
git -c core.autocrlf=false archive --output="$lab/after-aa.tar" 93c9e6caba5388c78e5ee35731db774d19a330af engine server scripts
if ($LASTEXITCODE) { throw "Missing intermediate revision" }
tar -xf "$lab/after-aa.tar" -C $archive
if ($LASTEXITCODE) { throw "Cannot extract intermediate revision" }
node $check --html --intermediate $archive
if ($LASTEXITCODE) { throw "Reference comparison failed" }
node $check --recovery
if ($LASTEXITCODE) { throw "Recovery comparison failed" }
```

The 38 focused tests passed without skips. The six JSONL files matched the independent central run byte for byte. Their concatenated SHA-256 in the order above is `a7c19636ae17f512e6b19fcfe10401a469968a5f1af08c777c02b60e43b9ce89` with LF. The independent CSV matched the digest in the command. Reducing the archived #211 inputs again reproduced the [original hash](#verification-and-reproduction). Member counts and losses reconciled to both sides' arrival and target AA totals for all 480 games.

**Recovery is a separate control.** The [same-rules comparison](../Core/Midway-v07-24-persistence.md#central-verification) passed all 240 binary restores and next-draw probes against uninterrupted 6/5 on the new revision. All 20 completed recordings validated with 421 frames each. No restored room was involved in the HTML differences.

### Central review of the return cases

[Coordination #83](https://github.com/Eskivoski/Coordination/pull/83) records the first repeat on Core `a57cfce9`. [Coordination #88](https://github.com/Eskivoski/Coordination/pull/88) records the [480 games after combat movement changed](Midway-v07-26-motion.md) on Core `a85ad47c`. Both use Library `756fb425`. Central review verified both merge trees, reproduced the CSV digests and checked the tables against their respective inputs. The later passive control matched all 20 HTML outcomes and passed 240 recovery checks. None of these games involved a human player.

Across all six configurations 81 score pairs and 14 outcomes changed between the two runs. Among the 80 candidate games, all 40 passive score pairs held. Scripted opposition changed 14 score pairs and two outcomes. With the Japanese computer, demo 28 went from 33/59 to 67/45 and full 91 went from 16/20 to 16/27. The four-point draw on 91 in the earlier sample became a US win. Keep the two revisions separate when recording a decision.

| Passive seat and seed | Observation on Core #215 | Check before acceptance |
| --- | --- | --- |
| Japan 1642 | After a diversion, 21 Enterprise SBDs were ready at Midway in the HTML at 401.25. Core kept their assignment and they reached Enterprise at 418. Both games ended 0/51. | Distinguish the [assigned base](../Core/Midway-v07-10-decks.md) from the physical deck and check when a new sortie is possible. |
| Japan 7 | Yorktown SBD 2 began returning at 394 in Core and 396.25 in the HTML after Sōryū sank. | Check the [reserve](../Core/Midway-v07-09-flight.md) against feasible recovery options before a waiting group turns. |
| Japan 1642 and 2026 | The timing of Tone's sinking changed the approach by Hornet SBDs. On 1642, 26 aircraft became ready half a minute early. | Check the movement order separately from [wave AA eligibility](../Core/Midway-v07-13-antiaircraft.md). |
| US 13 and 1642 | The first Kaga Kate group was already returning. Withdrawing the remaining attackers changed its order and the scope of a subsequent escort in Core. | Compare the [withdrawal preview](../Core/Midway-v07-20-orders.md), escort scope and [replay status](../Core/Midway-v07-24-persistence.md) at 284–285 and 380–381. Preserve each seat's visibility. |

[Issue #28](https://github.com/Eskivoski/Coordination/issues/28#issuecomment-8199248543) records the earlier review. Repeat affected controls after any correction and record human decisions separately.

### Combined return checks

The following changes were merged in order on Core `a85ad47c`. Central review verified each pair of parents and the resulting Git tree. Inputs were Library `756fb425`, Website `cdb67e4d` and Coordination `fb7ec1fb`.

| Change | Reviewed head | Merge | Tree |
| --- | --- | --- | --- |
| [Core #216](https://github.com/Eskivoski/Core/pull/216) | `bdeeb8967ec5` | [`d7caabf6`](https://github.com/Eskivoski/Core/commit/d7caabf6fda1e17ef2732128c9efb0d3516a9e42) | `231175c929cd` |
| [Core #218](https://github.com/Eskivoski/Core/pull/218) | `506e63802959` | [`338fdbc7`](https://github.com/Eskivoski/Core/commit/338fdbc7d3c4b3afa090fe98c7f8487a49973fc1) | `409ded4f5a1e` |
| [Core #217](https://github.com/Eskivoski/Core/pull/217) | `24c5ead56c78` | [`fd045a89`](https://github.com/Eskivoski/Core/commit/fd045a89ae210d400c6810861d49eff388742042) | `01d10fbe766e` |
| [Core #219](https://github.com/Eskivoski/Core/pull/219) | `f7eed6dc90c4` | [`fac02cbf`](https://github.com/Eskivoski/Core/commit/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6) | `8e660f22967e` |

The final combination passed 132 engine, persistence and replay checks, four board protocol checks, five card checks, eight order checks, two board retirement checks and three asset checks. No tests were skipped. Use the pinned Library bytes without checkout line conversion for SVG validation, a Git checkout for card fixtures and the isolated Midway scenario for order tests. After integration all 654 source and 170 runtime file hashes matched the tested exports.

Twenty full passive games matched the HTML on scores, winners, combat counts and closure. Random state, aircraft counts, HP, installations and closure time agreed over 33,600 paired steps. All 240 restores and next-draw probes matched continuous play, with 421 frames per replay. Seed 7 now reports one VB-3 diversion at 394.25. Both Kaga return intervals retained the original mission and target. The remaining order differences occurred on Japan-passive 1642, 13, 2026 and 627 while Core aircraft were still returning and the HTML groups were already in service or ready. Keep the [home assignment rule](../Core/Midway-v07-10-decks.md) visible during player review.

**Separate ordering check.** On a disposable copy of seed 13 with Japan passive, make Kaga a viable replacement at 340.25. Reversing the insertion order of flights and bases changed the order of the Hornet and Yorktown IDs in the retarget audit and notifications. Aircraft states and random draws agreed. With no replacement the two traces matched. The correction is verified below.

### Redirect and sample verification

[Core #220](https://github.com/Eskivoski/Core/pull/220) at [`04a118cb`](https://github.com/Eskivoski/Core/commit/04a118cbdca6793ae6da2f886d401df335c7565d) merged head `22e5a95a1a13` into `fac02cbf`. The [wave redirect test](https://github.com/Eskivoski/Core/blob/04a118cbdca6793ae6da2f886d401df335c7565d/tests/midway-v07-holding.test.cjs) places Kaga five NM west of the holding Hornet group at minute 340. At 340.25, reversing both dictionaries now preserves events, reports, audit IDs and the flight state. The same check passed without a live replacement and after recovery. Central review passed 97 tests without skips. The integrated tree `219f81f32c3e` matched the preview. All 654 source and 170 runtime hashes matched after integration.

[Coordination #91](https://github.com/Eskivoski/Coordination/pull/91) at [`32da9355`](https://github.com/Eskivoski/Coordination/commit/32da9355206916fa72968903063e2e19307f1074) contains the [480-game report](Midway-v07-26-returns.md) and [per-seed CSV](Midway-v07-26-returns.csv) for **Core #219**. Central review independently regenerated all six batches and verified every byte of the CSV and 27 result rows. Compared with #215, the 80 candidate records were unchanged. Thirteen score pairs and four outcomes changed in the variants.

The [passive and recovery probe](Midway-v07-26-returns.md#reproduce-the-sample-and-comparison) from that report also passed on **Core #220** for both seats. The 20 full games covered 33,600 paired steps, 240 restores and 20 completed recordings. The four documented differences in return and service status remain. The full 480-game sample is pinned to #219.

### Human play record

[Central comparison](Midway-v07-28-technical.md#six-passive-games) · [Return cards and browser review](Midway-v07-28-acceptance.md#central-review-of-the-integrated-build) · [Package verification](../Core/Midway-v07-29-release.md#central-verification-after-the-report-fix). All ten seed choices are available for private observation in demo and full with either side. Automated play does not establish player acceptance.

**Deferred to the production website.** The project owner moved these observations to #97 on 2026-12-30. Record the served scenario and rules versions with each entry. If seeds are unavailable, describe the observed situation. Keep 6/5-only questions open until that edition is actually available. Use one entry per decision and seat. Keep private recordings outside the repository. Record the information visible before an order separately from what the replay later reveals.

| Build, mode, seed or anonymous session ID | Seat and minute | Visible contacts, reserve and return options | Order and expected effect | Observed event, replay time and JP/US score | Player explanation and unresolved question |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Prioritize the release and interception sequences on 7, 42 and 1942, the diversion decision on 1642 and 42, and the changed Midway outcomes on 627 and 2026. Compare reserve choices with the scripted mass strike. Include the five-point win on 371 and the four-point draw on 91 when reviewing score interpretation. Keep any later tuning decision separate.
