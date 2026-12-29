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

### Partial work in progress

[Core #210](https://github.com/Eskivoski/Core/pull/210) is a draft, not a completed quality review. Its input Core revision is `d5f4240ea5c582ad03f2f414c408977ddac7c2a0`, candidate `af8a4a9eeac63665834b4f434142af5d874ef379`; Coordination input `65489221f2063cfaedc98bf35326281ada079d06`, Library `95942306e248660e406ca36d28827ab69d23c0a6`, Website `cdb67e4d90c20491d0d97bba1c306a83522e0d06`. E01 4/3 remains selected; 6/5 is isolated.

The fighter-first three-group planner passed a keyboard traversal of the time fields, confirmation and back actions in five languages at 390, 849, 850, 1024, 1119, 1120, 1440 and 1920 CSS px, and at 390 × 500. The tested view is only the planner. The test captures five 390 × 844 images locally; these are not an automated proof of caption legibility. The caption placement avoids known marks and badges, but can omit the caption on a crowded chart when no free position is found; the order panel still identifies the point. Additional coverage and a decision on that fallback are required.

An isolated HTTPS test passed the first guest email submission at 390 × 844 with the replay link visible and two other browser pages reloading; it checked the response and completed verified guest entry. It does not explain the two earlier central timeouts. One local run passed 11/11 planner and guest cases before the matrix expansion, and the expanded planner case passed separately. These are emulated Chrome results, not physical touch or screen-reader results.

From Core, configure `NODE_PATH` for Playwright, `CHROME_BIN`, `OPENSSL_BIN`, `COORDINATION_DIR`, `WEBSITE_DIR` and `LIBRARY_DIR` for a single-scenario copy whose assets retain Git bytes, then run `node --test --test-concurrency=1 tests/midway-v07-planner.cjs tests/midway-v07-guest-quality.cjs`. The test uses disposable local rooms, a synthetic identity provider and the isolated 6/5 fixture. Do not use real accounts or publish screenshots containing private information.

The full language and size matrix for all screens, clock, save, order cancellation, end and read-only viewer remains to be verified, as do missing keys, localized help and alternatives to pointer gestures. Physical touch, actual screen reader and human acceptance are not recorded. No acceptance criterion is marked complete.
