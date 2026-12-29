# M07-27 · Delete the former board and its obsolete tests

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #29](https://github.com/Eskivoski/Coordination/issues/29) |
| Work area | Core · F |
| Scope | Core · interface/web, static routes, test inventory, release manifest and master docs |
| Requires | [25](../Core/Midway-v07-25-quality.md) |
| Unlocks | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Related work | [Core #155](https://github.com/Eskivoski/Core/pull/155) · [Core #163](https://github.com/Eskivoski/Core/pull/163) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Finish with a single playable presentation and no hidden fallback UI.

## Implementation

Switch all supported room versions to the v.07 renderer. Remove the quarantined DOM, CSS, JS, listeners, old painters, previews, icon toolbar, retired dialogs, unused assets and flags. Replace selector-specific checks with v.07 behaviour and visual checks, keeping protocol and recovery assertions. Update L05 and release inventories. Retain archived evidence and shared consumers.

## Acceptance criteria

- [ ] Demonstrate one board bootstrap, one event handler per action and zero old board requests.
- [ ] Search source, dynamic lookup tables, built assets and network logs for retired selectors.
- [ ] Load an E01 save via the new renderer.
- [ ] Run non-Midway smoke tests.
- [ ] Rollback uses a prior package, with no second renderer bundled.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
