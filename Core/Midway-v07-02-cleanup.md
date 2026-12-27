# M07-02 · Remove obsolete code and isolate the old board

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified |
| Work area | Core · A |
| Scope | Core · interface/web/{index.html,game.js,interface.js,text.js}, tests |
| Requires | [01](../Scenarios/Midway-v07-01-baseline.md) |
| Unlocks | [03](../Core/Midway-v07-03-protocol.md) |
| Related work | [Core #163](https://github.com/Eskivoski/Core/pull/163) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Clear the old presentation out of the migration path before adding any v.07 code.

## Implementation

Trace CSS selectors, DOM reads, dynamic strings, listeners, timers, sprites, generated assets and test hooks to their consumers. Separate receive, remote, retryPost, session renewal, chat sequence and replay transport from rendering. Remove proven dead code, stale diagnostics, duplicate overrides and orphan fixtures in small commits. Quarantine still-used presentation behind a single entry until cutover. List each survivor and its deletion owner.

## Acceptance criteria

- [x] Show a before/after reachability inventory including dynamic references and non-Midway consumers.
- [x] Repeat baseline commands and reconnect with the same results.
- [x] The cleanup diff contains no new UI or rule changes.
- [x] No reference HTML, history, translations in use or recovery fixture is deleted.

## Handoff

Central review closed [issue #4](https://github.com/Eskivoski/Coordination/issues/4). [Core #184](https://github.com/Eskivoski/Core/pull/184) merged [after #183](https://github.com/Eskivoski/Core/commit/f1b6a4ec0c9e018f319cc7174e27a13da5788a27). The [integrated commit](https://github.com/Eskivoski/Core/commit/733db032284e7753efb9f0ba5cbb7c9789fd3e9c) matches the isolated tree `9e3c11d749545ab4124e5536070b3bc1ab9b1404`. [Coordination #36](https://github.com/Eskivoski/Coordination/pull/36) recorded this inventory in [22211b0](https://github.com/Eskivoski/Coordination/commit/22211b080b100712eb97413c968fb2bcc11aed5b).

The combined run passed 148/148 Midway checks with Chrome and IC 004 enabled, 50/50 shared checks and 10/10 historical checks, with zero skips. The first two suites used the current Library and Website inputs below. Historical checks used Library `e908087` and M04 `93a0511` for the original colors. The remaining E01 views stay behind the existing entry point until their replacements pass review.

| Input | Commit |
| --- | --- |
| M07-01 and harness | [Coordination #34](https://github.com/Eskivoski/Coordination/pull/34) · `a182f3cb990ada9ccd2760fc27234cafddcce7ab` |
| Core before | `be8d6501ad71182b0c849014c2063789731de29b` |
| Core after | [a8f8594](https://github.com/Eskivoski/Core/commit/a8f8594b558d44a3226c3d881ed36da736417cfe) · `a8f8594b558d44a3226c3d881ed36da736417cfe` |
| Current Library | `0ae80b8113df100ea99782e37b8d35a1bcfecb45` |
| Website package reference | `023d234273c25721e750d068a12b8ad660513848` |

The [Core diff](https://github.com/Eskivoski/Core/compare/be8d6501ad71182b0c849014c2063789731de29b...a8f8594b558d44a3226c3d881ed36da736417cfe) keeps the existing game script and one board mount. `createMidwayRoomTransport` owns response validation, snapshot order, epoch changes, polling, command and chat retries, renewal storage and replay requests. It uses no DOM or engine. `mountLegacyBoard` owns the E01 controls, rendering, focus, routing and account screens. The existing HTTP protocol, release allowlist and simulation are unchanged. No Edition 2 draft code was used. M07-01 evidence is integrated. Its [tracking issue](https://github.com/Eskivoski/Coordination/issues/3) and [separate IC 004 test PR](https://github.com/Eskivoski/Core/pull/183) were still open when these checks ran.

### Reachability inventory

These are distinct literal names or source sites in the [web client](https://github.com/Eskivoski/Core/tree/a8f8594b558d44a3226c3d881ed36da736417cfe/interface/web). A registration inside a loop can have multiple instances. Static counts alone cannot establish that a name is unused.

| Surface | Before | After | Evidence and disposition |
| --- | ---: | ---: | --- |
| Double-quoted HTML IDs including SVG | 190 | 188 | Removed `chart-point-start` and `fleet-order-status`. Their only producers required the constant-false extended control branch. |
| Distinct literal `$("id")` targets | 169 | 165 | Those two IDs plus `chart-measure` and `historical-inset-open` left the lookup set. The latter two and four directional buttons are disabled in markup. The server inserts `share-games` for installed rooms. |
| CSS class tokens | 132 | 129 | Removed `.map-return`, `.base-order` and `.reset-panel`. No producer for the reset panel. Consolidated header, grid, chart, actions and list rules while retaining the effective muted report time. |
| Catalog entries with five translations | 646 | 637 | Only `backToMap`, `chartBack`, `baseMoveUp`, `baseMoveDown`, `baseMoved`, `deployCoordinates`, `measurementStart`, `measurementEnd` and `measureApply` lost their last consumers. |
| HTML localization attributes | 238 | 235 | Removed the hidden start fieldset with its legend and two axis labels. The end fields still use both axis labels. |
| Listener sites / event names | 106 / 23 | 103 / 23 | Removed click registrations for the pan loop, hidden measurement dialog and inactive inset opener. The live measurement clear button, keyboard pan, drag placement, drag reordering, patrol and waypoint dialogs remain. |
| Timeout / interval / animation frame call sites | 7 / 1 / 3 | 7 / 1 / 3 | Room polling at 500/1600 ms, lobby check at 2000 ms, chart announcements and download URL cleanup. One 250 ms warning countdown and one presentation frame loop. |
| Sprite push sites / Path2D builders / script tags | 6 / 2 / 8 | 6 / 2 / 8 | Keep live and replay markers, icons, stack controls, generated art and the server-generated public engine projection. No additional resource request. |
| Private note persistence methods | 3 | 0 | The closed-over note object has no consumer for `snapshot`, `restore` or `reset`. Editing, placement, display and clearing placement remain. No server save or recovery reader used these methods. |

### Surviving consumers and removal owners

| Consumer | Dynamic edges and test dependencies | Owner |
| --- | --- | --- |
| Shell, controls, typography and icons | `pane-` and `tab-` plus units/contacts, `pane-` and `open-` plus controls/help, pause/resume/withdraw action states, SVG and favicon. The disabled control selectors remain in chart, navigation, pointer and desktop tests. | M07-16 replaces the shell. M07-25 checks access. M07-27 removes old markup, styles and disabled hooks. |
| Chart and notes | `zoom-in/out`, `data-pan`, `map-zoom-level`, `map-zoom-label`, `map-preview`, measure result, coordinates, contrast storage and inset metadata. `interface.js` exposes the viewport, grouping, measurement and chart geometry to map, G01 and T06E tests. | M07-17 replaces the painter and tools. M07-27 retires only helpers without remaining consumers. |
| Cards, sprites and stacks | Scenario configuration and art endpoints supply `MidwayUnitConfiguration` and `MidwayUnitArt`. Profile aliases for SBD and Kate scouts, class exemplars, silhouette paths, generated canvas textures, CSS color variables, visual group membership and hit testing feed both live and replay views. | M07-15/18/19 replace assets, cards and grouping. M07-27 retires the E01 copies after checking release manifests. |
| Roster, selection and orders | Delegated `data-key` values use IDs, `expand-`, mission and organization actions. `organization-source-origin` is generated. Setup, drag, keyboard, patrol, task force and ordinary air orders still send the same commands. | M07-03 inventories actions. M07-20/21 reconnect them. M07-27 removes old editors and selector tests. |
| Reports, guide, chat and translations | Generated `contact-list`, report keys and arguments, `tr.hasKey`, unit roles, `data-guide-type`, `data-text`, label/title attributes and side/mode keys. The installed link changes its label at runtime. Chat sequence is transport state. | M07-22 replaces panels. M07-25 checks all languages. M07-27 removes E01-only strings after checking event readers. |
| Access, renewal, rooms and review | Website owns the frame and bookmark. The server rewrites legacy invitation markup. The board keeps private links, view tags, transfer and renewal prompts, switch, replay controls and download UI. The replay speed, play, position and time IDs are looked up in a loop. | M07-23/24 adapt the views. Keep authority, session and replay transport through M07-27. |
| Other scenarios and test hooks | The synthetic aeronaval catalog also uses the web shell. Historical air imports its own relative `game.js`. Circuit has a separate shell. Website embeds Core. The Midway release and pilot inventories still reference the same files. No orphan recovery fixture or production debug logger was found. | M07-27 rechecks shared consumers and rebuilds L05. M07-29 verifies packaging. Preserve other scenario entry points and archived evidence. |
| Test-only injections | B08, G02/G03, T06F/G, map and contact tests instrument functions including `init`, `renderMap`, `drawMarkers` and counter paint. The T06G isolated shell lacked the zoom label and preview elements on both builds. Adding those two inert targets restores both browser paths. The room tests load the client before the mount. | M07-27 replaces renderer-specific hooks and keeps protocol, private history and recovery checks. |

### Reproduction and limits

Use the [M07-01 environment and pinned archives](../Scenarios/Midway-v07-baseline/README.md#reproduce-on-windows) including the [IC 004 setup](../Scenarios/Midway-v07-baseline/README.md#ic-004-recovery-and-parity). Node 24.22.3, Playwright 1.57.0 and Chrome 159.0.8154.113 ran on Windows.

1. Run both capture scripts on the original pins and again with only the Core archive changed to the candidate. Both runs passed **3/3**. Each pair of seeded AI JSON files, the comparison trace and the cases file were byte-identical across builds. Both PvP seats within each new room returned identical replays with 421 frames. Fresh PvP games need not share seeds.
2. With the current Library, the original raw AI hash check already fails at the US replay on the unchanged Core base. The approved [palette](../Scenarios/Midway-v08-palette.md) changes `counter.profile.face` and `ink`. Verify each original replay against the pinned digest first. In a disposable expected copy, replace only those two fields of `jp-surface` and `us-surface` profiles with `counterPalettes.surface`, `jp-naval-air` with `jpAir`, and `us-naval-air` and `us-army-air` with `usAir`. Preserve JSON order and final LF. Use the resulting two digests for a separate in-memory comparison. Both builds matched every byte and all other expectations. No reference was updated.
3. For visual comparisons use the same local origin and seat, wait for the icon, fonts and a successful poll, then compare settled setup views. US PvP and Japanese AI matched in all five languages at 1440 × 900 and 1024 × 768 (**20/20 PNG pairs**). Independent JPEG runs include a random invitation port, and some header pixels varied. Unsettled PNG captures differed by up to two channel levels in two pixels on the language selector. No physical device or production service was used.
4. Run the [Core PR commands](https://github.com/Eskivoski/Core/pull/184). The browser reconnect test passed on both builds. To repeat on the base, copy only the new test into a disposable base and use `node --test --test-name-pattern="A PvP seat" tests/midway-room-transport.test.cjs`. Lost acknowledgements preserve both IDs and produce one ready change and no duplicate messages.
5. The candidate passed **147/148** Midway checks. The sole failure is the existing IC 004 native start mismatch in `demo/us`. With only the [Core #183 test](https://github.com/Eskivoski/Core/commit/634f3512103806a2ab6012b17b1a8e7afe1e2dcf) in a separate archive the candidate passed **148/148**. The five baseline suites passed **35/35** on the base and the candidate before its final timestamp color correction with that test. The complete candidate run includes those suites. The candidate does not include #183. Shared checks passed **50/50**. Historical revision and T06E checks passed **10/10** with Library `e908087` and M04 `93a0511`. On the current Library, T06E expects the old colors on both builds.

| Current palette replay | SHA-256 for both builds |
| --- | --- |
| US | `e8cf525e7ca33db42f259a61a380cde50598aac6029ac754611a7f7fd39f4e34` |
| Japan | `3e258340e0b73c65e5b7731d2a3b9dc5b811d27cddd67b6381dfefb56d139c1a` |
