# M07-17 · Rebuild chart, camera and deployment controls

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #19](https://github.com/Eskivoski/Coordination/issues/19) |
| Work area | Core · D |
| Scope | Core · interface/web/interface.js, board canvas, server/map-chart.cjs boundary |
| Requires | [06](../Scenarios/Midway-v07-06-map.md) · [16](../Core/Midway-v07-16-shell.md) |
| Unlocks | [18](../Core/Midway-v07-18-cards.md) |
| Related work | [Core #148](https://github.com/Eskivoski/Core/pull/148) · [Core #150](https://github.com/Eskivoski/Core/pull/150) · [Core #156](https://github.com/Eskivoski/Core/pull/156) |

## Goal

Match v.07 map interaction and drawing independently of the scenario projection.

## Implementation

Port viewport transforms, cursor zoom, button step, centring, edge margins, pan, right-drag ruler, notes, sector drag, PBY bearing/heading and Tone deployment order. Draw the prototype scale, compass, chart frame, grid and enlarged atoll. Keep operational NM authoritative. Remove the old chart furniture, inset, contrast switch and numeric zoom strip from the new board.

## Acceptance criteria

- [ ] For both sides test corner picks, reset, resize, a boundary drag and a cancelled pointer.
- [ ] A ruler of known length agrees with the engine and creates no order.
- [ ] Notes remain private.
- [ ] Compare initial camera, focus and selection after zoom with the reference.
- [ ] Verify old saves use their own extent.

## Handoff

Build on the isolated board. Verify the camera and chart extents with both definitions. Record any remaining close-range overlaps for M07-18 and M07-19. Integrate changes to the shared board entry before M07-23.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
