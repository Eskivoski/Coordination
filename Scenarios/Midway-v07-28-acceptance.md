# M07-28 · Review the combined candidate with two seats

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · technical review · [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) pending |
| Work area | Scenarios · G |
| Scope | Core, Library and Website · isolated combined acceptance |
| Requires | [26](../Scenarios/Midway-v07-26-balance.md) · [27](../Core/Midway-v07-27-retirement.md) |
| Unlocks | [29](../Core/Midway-v07-29-release.md) |
| Related work | [Core #172](https://github.com/Eskivoski/Core/pull/172) · [Library #44](https://github.com/Eskivoski/Library/pull/44) · [Website #43](https://github.com/Eskivoski/Website/pull/43) |

## Production update · 2026-12-30

[Core #230](https://github.com/Eskivoski/Core/pull/230) is in the [verified release](../Core/Midway-v07-29-release.md#production-rollout). The browser tests passed solo, demo and mixed PvP recovery in both save formats. Chrome displayed the 6/5 sign-in page in production. Human play remains open in [#97](https://github.com/Eskivoski/Coordination/issues/97).

## Goal

Verify the exact integrated revisions and hand off player checks for the production website.

## Implementation

Run scenario, flight, combat, organization, map, accessibility, recovery, release and Website suites. Rehearse offline, retry, restart and endgame with two clients. Complete solo games on both sides in demo and full and automate PvP with sides and host swapped. Two players on separate networks will repeat the exercise on the production website. Compare performance and memory with the same seeds and hardware.

Carry the [balance outliers](Midway-v07-26-balance.md#human-observations-still-needed) into the production website review. Use the [return sample](Midway-v07-26-returns.md), [redirect verification](Midway-v07-26-balance.md#redirect-and-sample-verification) and [player record](Midway-v07-26-balance.md#human-play-record) to check availability, escort scope and replay status. Compare the exact candidate with the pinned HTML on seeds 7, 42 and 1942. Record the first different action, aircraft losses, next random draw and final score separately. A matching winner alone is insufficient. Verify any rules change with the same seeds and both sides before promotion.

After rollout, repeat the [interface checks](../Core/Midway-v07-25-quality.md#central-verification) with a physical keyboard, a touch device and a screen reader. Record the device, browser, assistive technology, focus order and actual announcements separately from emulation. Include guest entry at 390 px and the three-group planner.

Inspect the [return orders after combat](../Core/Midway-v07-14-ai.md#central-verification-after-board-retirement) for `kaga-kate-1` with the US passive on 13 at 284.25 and 1642 at 380.25. Compare the order shown to the player with the actual movement of the returning element and the replay. Record whether the difference changes a decision.

## Automated browser evidence

[Issue #30](https://github.com/Eskivoski/Coordination/issues/30) · [Commands and prerequisites](Midway-v07-28-reproduce.md) · [Two clients](Midway-v07-28-browser.cjs) · [Return cards](Midway-v07-28-returns.cjs) · [Central simulation, suites and performance](https://github.com/Eskivoski/Coordination/blob/b415fa03c452f44b7979acd5d366bf9fcb5f9b02/Scenarios/Midway-v07-28-technical.md)

**Decision on 2026-12-30.** The project owner moved human checks to the [production website review #97](https://github.com/Eskivoski/Coordination/issues/97). The automated evidence below completes the technical scope of [#30](https://github.com/Eskivoski/Coordination/issues/30). The [release requirements](../Core/Midway-v07-29-release.md#activation-and-abort-procedure) still apply. These checks used disposable accounts and loopback on one machine. Nobody played or evaluated a physical device as part of this run. E01 4/3 remains selected. Only isolated fixtures loaded 6/5.

### Tested revisions

| Input or change | Revision |
| --- | --- |
| Core input | `04a118cbdca6793ae6da2f886d401df335c7565d` |
| Library | `756fb4254fc48a981fe9a844769a2a8247d23631` |
| Website | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| Coordination reference | `c8ff8ab72828bc40eb901527640adaa02eba1525` · HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| [Core #221](https://github.com/Eskivoski/Core/pull/221) · interception test | `4da4584f7c2acd24326e1567633f8373198a80cf` → `92e02e438a2ec20379042ab4e8bbde542b72c7e5` |
| [Core #225](https://github.com/Eskivoski/Core/pull/225) · urgent actions | `0a28ef0bb5a2fdcb7ca792a95b2176d1d1d31256` → `86b8730404f72ae1cb845b7935fb411efaa5be96` |
| Eight browser runs | #225 on `946cbb315a8ab28c04c5adb99b25947e2205e0ae` · tree `2292d3d597b32254fb031a67251beb2afa8cf17e` |
| Two additional organized rooms | #225 merge with [#224](https://github.com/Eskivoski/Core/pull/224) · tree `e8c1f442ed647248e4fe82d67c3a11d500df8b83` |
| Browser and return programs | `292e9880c19f784ae8350aed6586249156c11a4a` |

The second tree adds release tests, instructions and support for the organized checkpoint header in the test server. Its game, server and interface files match the first tree. See the [central checks](https://github.com/Eskivoski/Coordination/blob/b415fa03c452f44b7979acd5d366bf9fcb5f9b02/Scenarios/Midway-v07-28-technical.md#inputs) for the diagnostic and test changes in Core #222 and Website #46.

| Original input | SHA-256 |
| --- | --- |
| Source manifest · 654 files | `ea536a2bed693e9471d180fa8d6f09c91c14d59a7e6d2d5765f03467384da249` |
| Verified runtime manifest · 170 files | `b6f663c133876a665d8e27b2267a62981dd01d3a614a32d4aa704b5c9e9face6` |
| Active E01 definition | `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` |
| Private 6/5 definition | `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2` |

The two manifest digests above apply only to the original input. Central review verified the package after #225 and independently passed all ten browser cases on [Core #226](https://github.com/Eskivoski/Core/pull/226) at `6fad869c74d182e9a73202bbc253783e0956e15d`. The browser program's Git blob content has SHA-256 `c5371116b23bc21aec7adcfdad8e21097c15f4a810ff10ca4de905ade5501c23`, matching that independent run. [M07-29](../Core/Midway-v07-29-release.md) and central review track package evidence separately.

### Browser results

These are Node test counts per invocation or group. The targeted checks after #225 overlap earlier board tests. The broader suites, seed comparisons and the 480-game sample have separate records.

| Group | Passed | Failed | Skipped | Observation |
| --- | ---: | ---: | ---: | --- |
| #221 protocol and detached board | 4 + 30 | 0 | 0 | Private views, retries, cards, maps, stacks, language coverage, reports and alarms |
| 6/5 source preview | 15 | 0 | 0 | Three-group planner, captions, stale commands, missed decisions, recovery, replay import and export |
| E01 disposable HTTPS copies | 15 | 0 | 0 | Mobile guest sign-in, chat, sessions, control transfer, expired leases, both sides' orders and 3/2 switching |
| E01 immutable package | 2 | 0 | 0 | One board and session, 25 distinct module/style requests, nine single handlers, checkpoint after restart |
| E01 Website to replay, organization and grouping off / on | 1 + 1 | 0 | 0 | US host, Japanese guest, equal results and replay digests per room at 420, 421 / 422 frames |
| Historical German reflow probe | 1 | 0 | 0 | Seven Midway measurements among fourteen, including CSS zoom and coarse pointer emulation |
| #225 reports / layout / return cards | 8 + 3 + 3 | 0 | 0 | Urgent actions in 50 configurations, reference geometry, live and replay statuses |
| 6/5 combined board | 8 | 0 | 0 | Four solo games and four two-client games with crossed hosts and mobile seats |
| 6/5 integrated organized rooms | 2 | 0 | 0 | Each side hosted once with a mobile guest, format 2/2 restart and an additional setup frame |

### Final views in the 6/5 rehearsal

The existing M07-12 fixture sets seed 1642. In PvP it moves Hiryu to (158, 140) to provide a radar contact. Solo seats gave no tactical orders. The server processed the normal intervals in batches at speed 4. Network and authentication timers stayed on real time. These scores check the fixture and replay paths only.

| Mode | Host | Mobile seat | Games | Minute | JP / US | Winner | Frames | Reports |
| --- | --- | --- | ---: | ---: | ---: | --- | ---: | ---: |
| Demo | US | None | 1 | 360 | 50 / 20 | JP | 361 | 123 |
| Demo | JP | JP | 1 | 360 | 0 / 20 | US | 361 | 76 |
| Full solo | US | None | 1 | 420 | 33 / 20 | JP | 421 | 321 |
| Full solo | JP | JP | 1 | 420 | 0 / 51 | US | 421 | 226 |
| PvP | US and JP | Each side with each host | 4 | 420 | 0 / 20 | US | 421 | 29 |
| Organized PvP | US and JP | Guest | 2 | 420 | 0 / 20 | US | 422 | 29 |

- **Private views.** Each sampled response contained the seat's own flights, events and intelligence. Contact handles were opaque. The probes checked for private simulation fields and opposing notes. Replay access returned 403 before completion. Both clients agreed on final results and a digest of the complete replay in each room. Each client opened its own view first, then inspected both sides and the combined view at the last frame. Orders and chat were unavailable there.
- **Interaction and recovery.** Both sides exchanged chat and routed a fighter. A proposed pause left the clock running until the guest declined. The offline guest lost pause, save and chat input. After reconnecting, both clients saved distinct map notes. A server restart changed the epoch and preserved each game digest, revision and private chart. Both clients read back only their own note. Chat stayed empty until both agreed to resume, then returned in sequence. The isolated HTTPS tests also covered a lost chat receipt with one effect, escaped markup, unread status, permissions, rate limiting, agreed pause, deployment, repeated orders, escort, retarget, payload and recovery. The planner preserved a private plan beyond a 12.5-second disconnect.
- **Map, reports and alarms.** Both map extents covered pan, zoom, touch emulation, keyboard focus, stack badges and selection without moving observed positions. Reports covered filters, locating units, the 12-minute boundary, radar, identification and lost contacts. The local WAV decoded with playback intercepted at the speaker boundary. Tests checked opt-in, grouped sightings, duplicate and reconnect suppression, replay silence and missing audio. They did not measure audibility.
- **Layout and accessibility.** Five languages across 13 viewports gave 65 geometry comparisons against the pinned HTML. Header, map, aircraft guide and chat bounds matched. Six other areas matched in x and width. Setup, play, final controls, live orders and the planner covered nine sizes per language including 390 × 844 and 390 × 500. The first mobile identification POST returned 200 during concurrent reloads. The setup probe checked button and select names, labels, contrast and ARIA attribute values with axe, plus status semantics and page width. The separate historical Midway probe found no measured contrast violations, horizontal overflow or visible targets below 24 CSS pixels. This is limited automated evidence.

### Findings and negative controls

1. **Interception on 1642.** The original board run passed 29/30. The same test failed alone. E01 first engaged once at 44.25. In 6/5 two engagements began at 64.75. The US Catalina moved 0.40833 NM after detection. Japan saw x = 74.154285 while the US saw x = 73.782128. #221 now checks the private fix, actual drift and equal one-NM display offsets. The stack group passed 10/10 with no engine change.
2. **Clipped urgent action.** The seed 13 Japanese card exposed a long-history layout defect. At 1120 × 510, Tab focused Locate in an 18-pixel panel around a 24.375-pixel button in Spanish. Its center still received hits. The regression failed before #225. The same card now has 109 pixels for 109 pixels of content, with 78 pixels of scrollable history when filters are open. Tab reached both actions at five sizes in five languages with filters open and closed. Dismissal restored log focus.
3. **Return decisions.** With the US passive, the spent `kaga-kate-1` attack kept a masked target while the element returned to Kaga. The second Kate switched from orbit to return. At 284 / 284.25 / 285 on 13 the first element's distance fell from 159.915 to 159.361 to 157.701 NM. At 380 / 380.25 / 381 on 1642 it fell from 180.018 to 179.671 to 178.632 NM. Every quarter-minute moved closer. The Japanese card and both bracketing replay frames said “Returning”. The US projection lacked that flight. These were paired samples. With Japan passive on 1642, 21 Enterprise SBDs were returning at 401.25 and in service at 420 until 458.25. The card rounded up to “Rearming · 39 min”. The [HTML comparison](Midway-v07-26-returns.md#passive-reference-and-recovery) found them ready at Midway at 401.25. The decision impact of those extra 18.75 minutes remains open.
4. **Harness corrections.** Initial mixed inputs produced 2/15 and 2/17 passes. The preview needs the full source definition, and the HTTPS instrumentation needs disposable copies. A first replay probe passed 2/6 when DevTools evicted large bodies. Reading a second authenticated response in the same context while still checking the UI gave 6/6. Return probes went from 0/3 to 2/3 to 3/3 after separating live and review documents and matching the card's minute rounding. There were no skips in those attempts.

Local PNG evidence includes 64 captures from the eight combined runs, 24 from the two organized rooms and eight return samples. The [recipe](Midway-v07-28-reproduce.md) regenerates them. Reference images, transient stores and browser data stay outside Git.

### Human review on the production website

After authorized rollout, record two players on separate networks with sides and host reversed, solo choices, physical keyboard and touch, screen reader announcements, actual alarm audibility, language review and player decisions on the [outliers](Midway-v07-26-balance.md#human-observations-still-needed). Recheck the urgent actions, guest entry and planner on the final package. Keep human acceptance open until those records and the impact of simulation differences on player decisions receive central review.

## Central review of the integrated build

[Coordination #95](https://github.com/Eskivoski/Coordination/pull/95) merged at `a076ac31ba67aa4ecb0c4082d43b8383c9f0a2c2`. Central review verified both programs byte for byte against the tested copies and ran all ten preview sessions on the [final Core tree and pinned inputs](../Core/Midway-v07-29-release.md#central-verification-after-the-report-fix). The four solo games and six PvP games reproduced all outcomes and frame counts in the table above. The three return checks and eight report checks passed on the #225 tree. The later export-only change did not alter the board. The private evidence includes 88 session captures and eight return captures.

The [regression commands](Midway-v07-28-technical.md#repeat-the-tests) passed again with the integrated pins, 511 Core tests and 46 Website tests. The [browser checks](Midway-v07-28-reproduce.md) also passed the ten planner cases, two guest cases, two board quality cases and eight report cases, all with zero skips. For these focused runs use the source Library for the planner, the runtime Library with disposable source instrumentation for guest checks and the pinned Library checkout with fresh protocol models for board quality and reports. The [installed checks](../Core/Midway-v07-29-release.md#results-and-reproduction) ran separately against the immutable package.

Track [player observations](Midway-v07-26-balance.md#human-play-record), separate-network play and physical input in #97. The browser probes cannot establish whether a player understood a diversion, could hear the correct announcement or could use the touch targets on a real device.

## Acceptance criteria

- [x] Record SHAs, commands, actual pass/fail/skip counts, screenshots, differences, final perspectives and remaining risks.
- [x] Record automated report, alarm, chat and mobile layout results and transfer physical input checks to the production website review.
- [x] Block promotion on hidden data, lost saves, duplicate effects, unilateral PvP pause, inaccessible critical actions, different scores or an unexplained simulation divergence.

## Handoff

[Coordination #95](https://github.com/Eskivoski/Coordination/pull/95) submits the [programs](https://github.com/Eskivoski/Coordination/commit/292e9880c19f784ae8350aed6586249156c11a4a) and [browser evidence](https://github.com/Eskivoski/Coordination/commit/c93425072b151d1321c99bbbd614bd549241074b) for [central review](../Scenarios/Midway-v07.md#review-and-handoff). The [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) tracks player records and human acceptance separately.
