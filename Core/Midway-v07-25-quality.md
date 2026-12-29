# M07-25 · Validate five languages and input accessibility

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #27](https://github.com/Eskivoski/Coordination/issues/27) |
| Work area | Core · F |
| Scope | Core · interface/web/text.js, localized help, interactions and browser tests |
| Requires | [24](../Core/Midway-v07-24-persistence.md) |
| Unlocks | [27](../Core/Midway-v07-27-retirement.md) |
| Related work | [Core #124](https://github.com/Eskivoski/Core/pull/124) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Make the whole replacement usable in all five reference languages.

## Implementation

Start with English source keys. Reconcile ES, EN, DE, zh-CN and pt-BR, localized names, reports, controls, help, guide, duration and units. Remove obsolete v.02 labels and unused legacy keys. Check tab order, focus return, live announcements, non-colour cues and alternatives to drag, hover and right-click within v.07 styling.

For the [strike planner](Midway-v07-21-planner.md#central-verification), check the narrow order panel with a focused time input and a three-group wave. At 390 px the rendezvous label can overlap a stack and the panel scrolls. Verify that chart labels remain distinguishable, all decisions are reachable and tabbing reveals the full action label in every language.

### Invited player entry

During [persistence review](Midway-v07-24-persistence.md#central-verification), the guest login at 390 × 844 reached the ten-second wait with the code field still hidden. Repeat the first send in the [chat test](https://github.com/Eskivoski/Core/blob/eb871c42ab850a2334211c31d7a6356d0e486e64/tests/midway-v07-chat.cjs#L18) while the board tests run. Observe whether the form submitted, whether the request completed or was canceled, and the visible lobby status. Do not log addresses or codes. Check keyboard access and layout with the replay link visible. The timeout alone does not establish a regression.

## Acceptance criteria

- [ ] Run each language at 390, 849, 850, 1024, 1119, 1120, 1440 and 1920 px, including a short window.
- [ ] Verify clock, save, order confirmation and cancellation remain reachable.
- [ ] Record keyboard, touch and screen-reader results separately from emulation.
- [ ] No clipped action or missing key passes.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
