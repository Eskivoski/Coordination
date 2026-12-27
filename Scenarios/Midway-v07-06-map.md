# M07-06 · Move the scenario to 385 × 280 NM

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #8](https://github.com/Eskivoski/Coordination/issues/8) |
| Work area | Scenarios · B |
| Scope | Library · scenarios/midway-1942/{map.json,deployment/units.json}, Core · scenario loader and deployment |
| Requires | [05](../Library/Midway-v07-05-sources.md) |
| Unlocks | [08](../Units/Midway-v07-08-roster.md) · [17](../Core/Midway-v07-17-chart.md) |
| Related work | [Library #38](https://github.com/Eskivoski/Library/pull/38) · [Core #161](https://github.com/Eskivoski/Core/pull/161) |

## Goal

Match the v.07 operational space and deployment while preserving the original coordinate system for old rooms.

## Implementation

Use anchor (192.5, 140), sector radii 91–161, original side axes and ±45° openings. Scale placement radii by 1.4 exactly once. Audit AI stations, patrol starts, generated search routes and scenario-specific offsets individually. Keep sensor ranges, AA, ship speeds and fuel in physical units. Define demo positions explicitly.

## Acceptance criteria

- [ ] Round-trip corners and anchor through click, pan, zoom and command.
- [ ] Reject a deployment just outside each sector.
- [ ] Compare all nine ship starts and both opening searches against v.07 and replay E01 at (137.5, 100).
- [ ] A saved point never moves on reload.

## Handoff

Coordinate the candidate geometry and identity with [M07-07](../Units/Midway-v07-07-profiles.md). Integrate the map first and preserve the original 4/3 reader.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
