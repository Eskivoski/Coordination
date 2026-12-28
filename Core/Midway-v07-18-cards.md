# M07-18 · Replace counters, unit lists and aircraft reference

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #20](https://github.com/Eskivoski/Coordination/issues/20) |
| Work area | Core · D |
| Scope | Core · board sprites, roster, selection and guide, Library asset manifest |
| Requires | [08](../Units/Midway-v07-08-roster.md) · [17](../Core/Midway-v07-17-chart.md) |
| Unlocks | [19](../Core/Midway-v07-19-stacks.md) |
| Related work | [Core #155](https://github.com/Eskivoski/Core/pull/155) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Library #46](https://github.com/Eskivoski/Library/pull/46) |

## Goal

Render the v.07 symbols and information hierarchy consistently across the board.

## Implementation

Use shipCardSize 36 in canvas space, silhouette orientation and scaling, historical card labels, flags, active selection, deck/service timers, status rows, collapsible bases and reorder behaviour. Implement the floating aircraft card with portrait, role, recon variant and performance from the active definition. Replace E01 cardboard, texture, custom faces and duplicate selection furniture.

## Acceptance criteria

- [ ] Reproduce the [Catalina silhouette report](https://github.com/Eskivoski/Coordination/commit/ade8b0aa6e94cdd5bb2ceb6fd502aaff2743ce06) in live play and replay. Compare a count-weighted group heading with individual pair headings after a turn, including unequal counts and directions across north. Changing the symbol must leave every pair's route intact. Track browser verification separately from the task 11 route fix.

- [ ] Compare each silhouette and both sides in setup and live play.
- [ ] Check a delayed scout, diverted section, rearming timer, closed deck and damaged runway.
- [ ] Zoom and selection do not change simulation position or historical identity.
- [ ] Guide can be opened, switched and closed without losing the order draft.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
