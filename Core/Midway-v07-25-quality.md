# M07-25 · Validate five languages and input accessibility

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #27](https://github.com/Eskivoski/Coordination/issues/27) |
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

- [x] Run each language at 390, 849, 850, 1024, 1119, 1120, 1440 and 1920 px, including a short window.
- [x] Verify clock, save, order confirmation and cancellation remain reachable.
- [x] Record keyboard, touch and screen-reader results separately from emulation.
- [x] No clipped action or missing key passes.

## Handoff

### Technical submission

[Core #210](https://github.com/Eskivoski/Core/pull/210) was submitted for central review. Core base `27027504ec900cc264de6d78a59c36063c5d4f36` → candidate `6928a8352ee7c6dfddf2e6a815a8a7f3136a84ee`; Coordination base `e552aa515aa00e30685b7922e1343bc70b646e8a`; Library `756fb4254fc48a981fe9a844769a2a8247d23631`; Website `cdb67e4d90c20491d0d97bba1c306a83522e0d06`. The merged balance work changes no runtime inputs used here. E01 4/3 remains selected; 6/5 is isolated. The checkboxes remain for central review.

The localized help now covers the board, orders, saving and read-only replay instead of showing only the deployment hint. A coordinate-based measurement form supplies a keyboard and touch alternative to right-drag; it validates chart bounds and reports the distance through a status output. English source keys, the four translations, session and report dictionaries have non-empty values and matching substitution slots. Literal board and session keys are checked; dynamically selected content and translation quality still need human review.

The 390 px rendezvous caption avoids stack badges, visible symbols and all rendezvous rings, including its own. Placement examines at most 144 sampled positions per caption and checks each against the obstacles. If no sampled position is free, the map retains the ring; draft details and committed wave status provide the point coordinates, and the wave has a center action. This bounded sampling does not guarantee finding every possible gap. Geometry tests cover a clear point, multiple points, scaled rings, edges, badges and a fully blocked chart. The fighter-first browser case asserts the actual caption avoids the badge and its ring in each language.

On this Windows machine, a synthetic 600 × 400 chart with 200 scattered obstacles took 25.67 ms for the earlier search and 0.54 ms for the bounded search in one local run; 200 off-chart obstacles took 45.64 ms and 0.23 ms. These are illustrative single measurements, not frame-rate guarantees. The reproducible benchmark is `node tests/midway-v07-label-benchmark.cjs`.

### Browser and input results

- Five languages and eight widths (390, 849, 850, 1024, 1119, 1120, 1440, 1920 CSS px), plus 390 × 500, were exercised in Chrome for detached setup, play and final views. The test checks the clock, visible control bounds and focus, help and controls dialogs, focus return, guide entries, keyboard scrolling of long help, accessible names and keyboard coordinate measurement. It does not establish semantic quality of every translation.
- In a disposable installed 4/3 AI room, the same matrix opened an ordinary route, reached confirmation and back, canceled each draft and saved 45 checkpoints. One real route was then confirmed and canceled. A finished 6/5 fixture saved 45 times; the local read-only replay matrix exercised timeline keyboard input, perspective selection and the absence of visible order actions and outbound writes. The fighter-first three-group 6/5 planner traversed all five time fields and actions with Tab in the same matrix.
- An isolated HTTPS invitation test at 390 × 844 submitted the first guest email with the replay link visible while two other pages reloaded. The response was 200, the status appeared and the synthetic guest completed code verification. No addresses or codes were recorded. This one successful run does not explain the two earlier ten-second waits.
- The prior integrated candidate `a9bad090e3b5cd290d0df1248b90680bbf74df42` passed 23/23 detached UI, chart, card and stack checks, 17/17 live/planner/persistence checks and a separate 2/2 help matrix. On `6928a8352ee7c6dfddf2e6a815a8a7f3136a84ee`, the focused ring and planner checks passed 2/2, chart and stack checks 15/15, protocol fixtures 4/4 and the quality matrix 2/2 using freshly generated fixtures. The v.07 unit suite ran 110 tests: 108 passed and two opted-in media tests skipped; the media tests subsequently passed 3/3 against the prior #209 runtime package and current Library bytes. These sets overlap.

The stack suite uses Playwright touch emulation and keyboard events; it is not a physical touch test. Accessible names and focus are inspected in Chrome, but no actual screen reader or physical device was used. No human two-seat acceptance or linguistic sign-off is claimed. Private captures stay local. The M07-24 guest-entry timeout cause remains unknown.

### Reproduction

Use Windows, Node 24, Playwright and Chrome; set `NODE_PATH`, `CHROME_BIN`, `OPENSSL_BIN`, `COORDINATION_DIR` and `WEBSITE_DIR` to the corresponding local installations and checkouts. Use a fresh scratch directory outside all checkouts. Export only `units` and `scenarios/midway-1942` from the exact Library commit into a scratch Library; on Windows use `git -c core.autocrlf=false archive` to preserve the manifest-verified media bytes. Set `LIBRARY_DIR` to that single-scenario copy and `M07_BOARD_FIXTURES` to a new empty directory, then run `node --test tests/midway-board-protocol.test.cjs` to generate the detached models. Set `LIBRARY_DIR` to the Library Git checkout for the detached host and run `node --test --test-concurrency=1 tests/midway-v07-quality.cjs tests/midway-v07-board.cjs tests/midway-v07-stacks.cjs tests/midway-v07-chart.cjs tests/midway-v07-cards.cjs`; set `M07_BOARD_OUTPUT` to an existing private scratch directory. Restore `LIBRARY_DIR` to the exported single-scenario copy and run `node --test --test-concurrency=1 tests/midway-v07-guest-quality.cjs tests/midway-v07-persistence.cjs tests/midway-v07-planner.cjs tests/midway-v07-label-layout.test.cjs`. Use only synthetic accounts and disposable rooms. The private runtime and reference media must not be published.

### Central verification

[Core #210](https://github.com/Eskivoski/Core/pull/210) at [`661f593f`](https://github.com/Eskivoski/Core/commit/661f593f215dfae4bb97e1e57aaef7106c38fcd4) and [Coordination #76](https://github.com/Eskivoski/Coordination/pull/76) at [`e2352fb8`](https://github.com/Eskivoski/Coordination/commit/e2352fb8f7e02937f19d846008c321efe6b1e811) are on main. Central review tested Core `6928a835` with Library `756fb425`, Website `cdb67e4d` and Coordination `e552aa51`. All 39 checks passed with no skips (4 protocol, 18 detached UI and 17 live or geometry checks). The five languages covered nine viewport sizes and 45 saves. The planner kept sampled captions clear of badges and rendezvous rings. A crowded chart can omit a caption while keeping the point and order panel available. Guest entry succeeded under concurrent load. Earlier timeouts remain unexplained.

After integration all 679 source files and 143 runtime files matched the reviewed exports. The private runtime also matched Core #211. E01 stays selected. [Combined acceptance](../Scenarios/Midway-v07-28-acceptance.md) will cover physical input and screen reader output. Human language review remains unverified.
