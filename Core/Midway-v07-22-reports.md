# M07-22 · Connect intelligence, reports, alarm and live chat

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · integrated and verified · [issue #24](https://github.com/Eskivoski/Coordination/issues/24) |
| Work area | Core · E |
| Scope | Core · server/server.cjs visibleState, board report filters, contacts and map chat |
| Requires | [14](../Core/Midway-v07-14-ai.md) · [19](../Core/Midway-v07-19-stacks.md) |
| Unlocks | [24](../Core/Midway-v07-24-persistence.md) |
| Related work | [Core #171](https://github.com/Eskivoski/Core/pull/171) · [Library #46](https://github.com/Eskivoski/Library/pull/46) |

## Goal

Give the v.07 information panels only the data the player is allowed to see.

## Implementation

Map filtered events to report tones, locations, urgent actions, contact detail, live and stale state, assessment and losses. Bind the optional alarm to a newly visible contact on the current seat. Use actual chat messages and sequence numbers for preview, history and unread counts. Remove the simulated sender and sample controls.

### Naval contact identification

The [paired games](../Scenarios/Midway-v07-26-balance.md#opening-raid-control) exposed a missing step in the 6/5 intelligence model. Compare `observeShip` in [v.07](../Midway%20Dec%2027%20v.07.html) lines 3408–3432 with Core. The reference checks class at four minutes and name at six. Each eligible check has a 5% chance of a wrong class until the first error for that side. The class is corrected after two minutes and the name is delayed by two minutes. The #203 baseline showed a class after one minute and identified after two without that draw.

Reconcile these stages in the isolated 6/5 simulation and its filtered reports. Keep provisional class, confirmed class and name distinct across broken observation, reacquisition and recovery. Verify what each seat can see and when the computer may act. Never send the hidden truth, the draw or the remaining confusion allowance to a seat. Keep E01 and earlier readers unchanged. Rerun the paired controls and record changed expectations for [M07-24](Midway-v07-24-persistence.md) and [M07-26](../Scenarios/Midway-v07-26-balance.md).

### Integrated server model

[Core #205](https://github.com/Eskivoski/Core/pull/205) at [`a81d0f75`](https://github.com/Eskivoski/Core/commit/a81d0f752616a47d1928687d69866db0e2fd13d6) supplies the first part of [issue #24](https://github.com/Eskivoski/Coordination/issues/24). The isolated model passed 42 identification, AI and target-fire checks. At age 29.75 both kinds of fix remained visible and at 30 they expired. Only confirmed classes qualified the Japanese reserve. Reload retained the private allowance and next draw.

Combined with [M07-20](Midway-v07-20-orders.md#central-verification), tree `b8f194a318eb498b82bf130f12937baaee022972` passed 254 Midway tests, 46 compatibility checks and seven packaging checks. The eight installed order cases passed. A [session assertion](Midway-v07-23-sessions.md#my-games-follow-up) required a separate rerun. E01 matched the preceding tree across 18,720 generator steps and 468 state comparisons. See the [paired results](../Scenarios/Midway-v07-26-balance.md#identification-control). At this checkpoint the board, alarm, chat and end-to-end privacy checks remained open. The board results follow below.

## Acceptance criteria

- [x] Check visibility at 29.75 and 30 minutes for air and sea, radar versus identified targets, sink and lost contact.
- [x] Test reconnect, language change, replay and duplicate snapshots without repeated sound or chat.
- [x] Validate opt-in audio, unavailable audio and private information in DOM, accessibility names and network responses.

## Handoff

[Core #206](https://github.com/Eskivoski/Core/pull/206) completes the board portion of [Eskivoski/Coordination#24](https://github.com/Eskivoski/Coordination/issues/24). See the [integration results](#central-verification). All tests below ran locally. Counts overlap.

| Input or output | Revision |
| --- | --- |
| Core model | `10c0b1254bb325570b54e211b6d51a6a5b0cd637` → [`7c8a86bd21e949c83adcd273d90dbea237c88d56`](https://github.com/Eskivoski/Core/commit/7c8a86bd21e949c83adcd273d90dbea237c88d56) in #205 |
| Core board base | `a81d0f752616a47d1928687d69866db0e2fd13d6` includes #205 and #204 at `0b517185405ee28fa002d45fa8bf5836d842a20c` |
| Core board output | [`97d7fb88ba25e65318ccba41fce203b035752087`](https://github.com/Eskivoski/Core/commit/97d7fb88ba25e65318ccba41fce203b035752087) · tree `ec7d51a1aa1745a51095dade5980b43d384d5d40` |
| Coordination | Model specification `4bb63f44c632eb97087ce7c3ccb5ef2c8ec5f846`, evidence base `a97e99ef37722f3a4e32cec0787098308bd16e51`, HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |
| Library and Website, unchanged | `95942306e248660e406ca36d28827ab69d23c0a6` and `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |

### Observation and recovery

The [checkpoint tests](https://github.com/Eskivoski/Core/blob/7c8a86bd21e949c83adcd273d90dbea237c88d56/tests/midway-v07-identification.test.cjs) use seeds 1 and 7. A controlled close sighting starts at 0.25. At 4.25 seed 1 confirms the class, and at 6.25 the name. On seed 7 the US sees a possible cruiser at 4.25, a confirmed carrier at 6.25 and Akagi at 8.25. The browser test follows one opaque handle through those changes and one identification report. Radar alone never runs the close observation clock. Losing the fix interrupts observation. A used mistake stays spent on reacquisition.

For [M07-24](Midway-v07-24-persistence.md), retain the server's RNG, `visualSince`, `confusionAt`, `idConfusionUsed`, class evidence and name independently. The tests restore before, at and after each threshold and compare the next draw. Neither gameplay seat receives private timers, the allowance, the hidden name or a raw target ID. The 6/5 wire drops expired locations and retains mission eligibility. Confirmed losses stay inspectable and cannot be targeted.

The [42-game control](https://github.com/Eskivoski/Core/blob/7c8a86bd21e949c83adcd273d90dbea237c88d56/tests/midway-v07-identification.cjs) pins #203, current 6/5 and the HTML separately. It checks the missing draw at 57.25 on seed 1642 with Japan passive, 54.25 on 7 and 56 on 28 with the US passive. With only the class change, the third PBY followed Chikuma at 76.25, changing the stream at 121. Restricting scout follow to the base's leading live objective restores the reference result for 1642 at 248.25, six Vindicators and a stale Chikuma fix. The historical deck and AA audit still runs against #203. The new comparison pins the [remaining differences for M07-26](../Scenarios/Midway-v07-26-balance.md#identification-control). With the US passive, the winner differs on 7 and 42 and Japan scores one point less on 1942. These samples do not establish balance.

### Board and permissions

- [Reports and inspection](https://github.com/Eskivoski/Core/blob/97d7fb88ba25e65318ccba41fce203b035752087/tests/midway-v07-reports.cjs) check translations for every emitted event, four filters, urgency through minute 12, dismissal across redraws, friendly and coordinate locations, contact loss, stale notes, assessments, sinking, eliminated aircraft and Japanese runway intelligence. Both seats use projected data. The offline case checks the DOM and accessibility tree before the name becomes available.
- The alarm is off by default. It fetches and decodes the private WAV only on opt-in. The test intercepts playback at the speaker boundary. Group handles prevent multiple alerts for elements of one flight. Stale fixes, identical snapshots, language changes, reconnect, replay and waiting do not announce old contacts. Missing audio leaves the board usable.
- [Installed HTTPS chat](https://github.com/Eskivoski/Core/blob/97d7fb88ba25e65318ccba41fce203b035752087/tests/midway-v07-chat.cjs) uses two separate signed-in browser contexts, including a 390 px guest. After the first receipt is lost, the retry uses the same ID. The guest sees one unread message and literal markup. The server rejects the wrong side and oversized input. Rate limiting preserves the draft. Reconnect and reload retain three sequenced messages without advancing the order revision. Waiting and replay hide chat. Solo and demo do not simulate messages.
- The 4/3 network checks use the installed service and real private seat fixtures. The 6/5 check passes the actual server projection to the local renderer without registering a service room. Replay checks cover suppression on the board. The complete viewer remains with M07-24. No physical device, speaker listening test, public redistribution, promotion or deployment.

### Local verification

| Revision | Checks | Passed |
| --- | --- | --- |
| #205 head | Identification, AI and AA including 1,500 allocations | 42/42 |
| #205 head | Focused simulation and protocol, compatibility, full Midway | 149/149, 46/46, 254/254 |
| #206 | Board, chart, cards, stacks and reports | 28/28 |
| #206 | Installed orders, sessions and chat | 13/13 |
| #206 | V05 export and asset tests | 7/7 |
| #206 | Full Midway with exported Library and verified private runtime | 254/254 |

The E01 comparison against #203 matched all 18,720 generator steps and 468 full state checks. Four protocol checks generated the initial seat fixtures. A fresh run at the #206 head passed all four protocol checks and all seven report tests. The 13 installed checks ran against #206 alone. The [My Games follow-up](Midway-v07-23-sessions.md#my-games-follow-up) recorded in [Coordination #69](https://github.com/Eskivoski/Coordination/pull/69) was resolved separately in [Core #207](https://github.com/Eskivoski/Core/pull/207). The source export covers 659 files with manifest SHA-256 `ba0d6ccb3749cdba2e99f8e89ec886b3510295134285a1e85be4588baf8529d6`. The private runtime covers 143 files with manifest SHA-256 `d423b91ff1e5d8054e9a0aa97bc271d4cb5a878947331b22f2c6b100b210323f`. Its file entries match the model export. The board and its local host stay source-only. The first model suite run lost a test file during a branch switch and skipped one asset check. Running from a fixed checkout with the asset flag enabled passed all 254 checks. The first board comparison caught an unreachable send button on read-only views. The final control retains focus and guards submission with the seat permissions. E01 4/3 remains active, 5/4 is a historical reference and 6/5 remains offline.

### Reproduce

Use the [M07-20 prerequisites and setup](Midway-v07-20-orders.md#reproduce) through extraction of `one.tar` at the pins above. Run from Core with Node 24, PowerShell 7, Git, tar, Chrome, Playwright, OpenSSL and the historical Git objects. Keep the Git Library path for the board and use its raw single-scenario archive for installed HTTPS.

```powershell
node --test --test-concurrency=3 tests/midway-v07-identification.cjs tests/midway-v07-identification.test.cjs tests/midway-v07-ai.cjs tests/midway-v07-ai.test.cjs tests/midway-v07-antiaircraft.test.cjs tests/midway-v07-antiaircraft.cjs
$env:M07_BOARD_FIXTURES = (New-Item -ItemType Directory "$lab/models").FullName
$env:M07_BOARD_OUTPUT = "$lab/screens"
node --test tests/midway-board-protocol.test.cjs
node --test --test-concurrency=1 tests/midway-v07-reports.cjs tests/midway-v07-board.cjs tests/midway-v07-chart.cjs tests/midway-v07-cards.cjs tests/midway-v07-stacks.cjs
Remove-Item Env:M07_BOARD_FIXTURES
$env:LIBRARY_DIR = $one
$env:L05_DEFINITION_SHA256 = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279"
node --test --test-concurrency=1 tests/midway-v07-chat.cjs tests/midway-v07-orders.cjs tests/midway-v07-sessions.cjs
$env:LIBRARY_DIR = $env:V05_LIBRARY_GIT
node --test --test-concurrency=1 tests/v05-pilot-release.cjs tests/v05-library-assets.cjs
```

For the packaged Midway checks, follow [M07-15](../Library/Midway-v07-15-assets.md#reproduce) to export and verify clean trees. Run [M07-09](Midway-v07-09-flight.md#reproduce) with `M07_CHECK_ASSETS=1`, the verified `M07_ASSET_RUNTIME` and the exported Library. Use the [M07-14 commands](Midway-v07-14-ai.md#reproduce) for the historical controls.

### Central verification

[Core #206](https://github.com/Eskivoski/Core/pull/206) at [`277599b1`](https://github.com/Eskivoski/Core/commit/277599b1e725918a07a13b44e35d706c5a5a238d) and [Coordination #70](https://github.com/Eskivoski/Coordination/pull/70) at [`bd725bb7`](https://github.com/Eskivoski/Coordination/commit/bd725bb7cc50c62c10c844dcc862537f81106161) are on main. The combined tree `f43505b843cc56db4f262aaf4ddb5b6b24477a56` includes [Core #207](https://github.com/Eskivoski/Core/pull/207) at [`286372f3`](https://github.com/Eskivoski/Core/commit/286372f3ec148c424b1aa04422b2dfc94557da02). All 28 board checks and four protocol checks passed both on the isolated board revision and on the combination. All 13 installed HTTPS cases and seven packaging checks passed together. Dropping the first chat response produced two requests with the same ID and one displayed message per seat. Alarm checks decoded the private WAV and intercepted playback before speaker output. The merged tree reproduced all 659 source and 143 runtime files. Runtime content still matches the [model integration](#integrated-server-model). No physical device or speaker test, human multiplayer acceptance or deployment.
