# M07-05 · Separate source archives from runtime content

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #7](https://github.com/Eskivoski/Coordination/issues/7) |
| Work area | Library · B |
| Scope | Library · scenarios/midway-1942 and units, Core · scripts/pilot-release.cjs |
| Requires | [04](../Core/Midway-v07-04-versions.md) |
| Unlocks | [06](../Scenarios/Midway-v07-06-map.md) · [07](../Units/Midway-v07-07-profiles.md) · [15](../Library/Midway-v07-15-assets.md) |
| Related work | [Library #45](https://github.com/Eskivoski/Library/pull/45) · [Library #46](https://github.com/Eskivoski/Library/pull/46) · [Core #173](https://github.com/Eskivoski/Core/pull/173) |

## Goal

Give the candidate a reproducible manifest without shipping prototype or documentation files.

## Implementation

Enumerate scenario data, palette, symbols and derived assets with hashes and owners. Keep the v.07 HTML in Coordination. Classify the archived v.06 and master illustrations as source-only. Reconcile the exporter inventory with current main and the paired release tooling. Do not ignore arbitrary extra files by extension.

## Acceptance criteria

- [ ] Two clean exports produce identical lists.
- [ ] An unexpected source file fails validation.
- [ ] The runtime excludes reference HTML, documentation images and local tools.
- [ ] Run tests/v05-pilot-release.cjs with the actual candidate checkouts and no external script patch.

## Handoff

Keep the [reviewed save identities](../Core/Midway-v07-04-versions.md) intact when classifying source files and runtime inputs. Preserve the [approved palette](../Scenarios/Midway-v08-palette.md) in the export.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
