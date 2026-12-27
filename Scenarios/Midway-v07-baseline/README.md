# Midway v.07 playable baseline

Captured on 27 December 2026 in an isolated local environment. This record supports [task M07-01](../Midway-v07-01-baseline.md) and the [engineering audit](../Midway-v07-audit.md).

## Pinned inputs

| Reference | Revision |
| --- | --- |
| Standalone v.07 | [Coordination c63b984](https://github.com/Eskivoski/Coordination/commit/c63b9840e00fbf03c002937f1b09999f8529b400). Verified SHA-256 `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9`. |
| Standalone v.06 comparison | [Library 5947e22](https://github.com/Eskivoski/Library/blob/5947e22108dd25724a437157cfbabfe8da982425/scenarios/midway-1942/Midway%20Dec%2027%20v.06.html), recorded by the audit. |
| Edition 1 service | [Core e7e5e30](https://github.com/Eskivoski/Core/tree/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41), [Library 5947e22](https://github.com/Eskivoski/Library/tree/5947e22108dd25724a437157cfbabfe8da982425), [Website e1cbfe6](https://github.com/Eskivoski/Website/tree/e1cbfe687b015c8551eced4cfb84e36603c8b890). The disposable rooms ran Core and Library directly. Website is the package reference. |
| Edition 2 draft comparison | [Core c274fd7](https://github.com/Eskivoski/Core/tree/c274fd728b343db25d825f26e0bcfb280d59df08), [Library 393ac5e](https://github.com/Eskivoski/Library/tree/393ac5e0ca77b9864486864ec19d758df4e6fe5a), [Website 058929b](https://github.com/Eskivoski/Website/tree/058929b58a9c9dd4d360ab7cfb90058ba9439065). Comparison pins from the audit. |

## Standalone presentation

Chrome 159.0.8154.113, English, 1440 × 900 CSS pixels, device scale factor 1, default camera. The capture harness adds controls to a temporary copy and steps the original simulation with seed 1642. The pinned HTML was read by hash. Each side ran without human orders through minute 420.

| Moment | United States | Japan | Evidence |
| --- | --- | --- | --- |
| Setup | [Image](v07-us-setup.jpg) | [Image](v07-jp-setup.jpg) | Before start. |
| Live | [Image](v07-us-live.jpg) | [Image](v07-jp-live.jpg) | Minute 0. Both Catalina groups were airborne on search in the US opening. Tone's second scout was on deck with first launch at minute 30. |
| Contact | [Image](v07-us-contact.jpg) | [Image](v07-jp-contact.jpg) | First observed contact at minute 34 US and minute 63 JP. |
| Order | [Image](v07-us-order.jpg) | [Image](v07-jp-order.jpg) | Separate synthetic draft, with Enterprise or Akagi selected and a waypoint 12 NM east. |
| Incomplete strike | [Image](v07-us-incomplete.jpg) | [Image](v07-jp-incomplete.jpg) | Separate synthetic render fixture with two assigned groups, zero assembled and the decision deadline reached. |
| End | [Image](v07-us-end.jpg) | [Image](v07-jp-end.jpg) | US seat run ended JP 33 / US 20. JP seat run ended JP 0 / US 51. |
| Replay | [Image](v07-us-replay.jpg) | [Image](v07-jp-replay.jpg) | Opened the replay at frame zero in both completed runs. |

## Edition 1 server baseline

Created fresh [demo](e01-demo-setup.jpg), [AI](e01-ai-setup.jpg), and [PvP](e01-pvp-setup.jpg) rooms with disposable credentials. All three returned scenario 4, rules 3 and the exact simulation definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. Room captures show the host view during setup.

A separate AI room was started, stopped and recovered in the same disposable fixture after setting the saved clock to 419.75. Its replay endpoint returned frames at minutes 0 and 420 under the identical 4/3 definition. See the [end view](e01-ai-end.jpg), [replay view](e01-ai-replay.jpg), and [sanitized replay frames](e01-ai-replay.json). This fixture checks replay loading and rendering at the original rules identity.

## Matched Edition 1 cases

The [seeded comparison](comparison.json) pairs each standalone opening with a separate Edition 1 AI match. Both use seed 1642, English, the default camera and the same 1440 × 900 viewport at scale 1. The two sides are independent human perspectives against the AI. Compare events at the same stage of play. The rules, deployment geometry, clocks of first contact and scores differ.

| Moment | United States | Japan | Observation |
| --- | --- | --- | --- |
| Setup | [AI host](e01-ai-setup.jpg) | [Akagi](e01-jp-setup.jpg) | The existing US setup shows the 1× host. The matched rooms use 4×. |
| Live | [US](e01-us-live.jpg) | [JP](e01-jp-live.jpg) | Minute 0. Both US Catalinas have three airborne search elements each. Tone's second scout is ready and first flies in frame 30 of both replays. |
| First contact | [E13A](e01-us-contact.jpg) | [PBY](e01-jp-contact.jpg) | Visual sightings at minutes 25 and 52. Each seat's intelligence was empty one quarter-minute earlier. |
| Course | [Enterprise](e01-us-order.jpg) | [Akagi](e01-jp-order.jpg) | In separate rooms at minute 0, plot one point 12 NM east through the coordinate dialog. Capture the draft, confirm it and read the accepted course back from the server. |
| Incomplete strike | No equivalent | No equivalent | See the [decision checks](#coordinated-strike-decisions). |
| End | [US](e01-us-end.jpg) | [JP](e01-jp-end.jpg) | At minute 420, Japan won 28–0 against the US seat. The US won 37–0 against the Japanese seat. |
| Replay | [US](e01-us-replay.jpg) | [JP](e01-jp-replay.jpg) | The images show the opening frame. Chrome played both histories from 04:30:00 through 11:30:00 at the four-minute setting without seeking. |

The only saved-state edit in these AI fixtures sets `randomState` during setup. [The test clock](server-clock.cjs) drives the unmodified Core server at 100 ms intervals. It stops between batches for exact observations. Each match executes 21,000 callbacks, covering 1,680 quarter-minute ticks. Only the ready command is sent in each full run. Course orders have their own rooms. The [checks](e01.cjs) verify all 421 consecutive server samples from minute 0 to 420, the definition, first contact, scout launch, score and whole replay digest. The standalone records 1,681 frames at quarter-minute resolution.

## Coordinated strike decisions

The original 0/2 images above show a synthetic layout. The [new checks](capture.cjs) start fresh games. The harness selects groups from two bases and supplies a rendezvous 12 NM east of the lead carrier and an actual target. It uses the original forecast, clicks the board's confirmation and cancels the second group's order before launch. The simulation reaches the deadline with 1/2 present, logs the missing group count and pauses in its own frame handler. No decision flag or game time is injected.

| Run | Deadline | Actions and observed result |
| --- | --- | --- |
| [Enterprise and Hornet](v07-us-decision.jpg) | Minute 70 | Order at 50.5 against the live Chikuma contact. The last fix is at 59. Waiting is disabled at the deadline, but Proceed still releases Enterprise's SBDs against Chikuma. |
| [Akagi and Kaga](v07-jp-decision.jpg) | Minute 27 | Order at 0 against Midway. Wait extends the deadline to 32. The second pause again shows one group present. Proceed releases Akagi's Vals against Midway. |

Each side also repeats the plan and clicks Cancel at the first deadline. The assembled aircraft receive a return order. Both terminal choices clear the plan. In the [pinned HTML](https://github.com/Eskivoski/Coordination/blob/c63b9840e00fbf03c002937f1b09999f8529b400/Midway%20Dec%2027%20v.07.html#L2947-L2987), waiting requires a positive recovery margin. For a ship, that estimate needs a live track. Proceed tests whether a present group can accept the attack order. The US case demonstrates the distinction.

[Edition 1's command handler](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/server/server.cjs#L593-L694) supports ordinary attack, escort and withdrawal. It has no matching multi-base schedule, assembly deadline, forced decision pause or proceed/wait/cancel prompt. These states belong to the standalone comparison. The Edition 2 draft remains outside this run.

## Complete Edition 1 two-seat session

The follow-up used the same pinned Edition 1 Core and Library with a fresh PvP room and two authenticated seats. Both browsers used English, the default camera, and a 1440 × 900 viewport at device scale factor 1. The server selected its normal game seed. Neither seat received injected contacts, commands, or a modified save.

| Seat | Course order | Contact inspected | Replay |
| --- | --- | --- | --- |
| United States | [Yorktown course draft](e01-match-us-order.jpg), accepted at simulation minute 6 | [Unidentified carrier](e01-match-us-contact.jpg), visual contact at displayed time 05:10 | [US replay view](e01-match-us-replay.jpg) |
| Japan | [Akagi course draft](e01-match-jp-order.jpg), accepted at simulation minute 8.5 | [PBY Catalina No. 1](e01-match-jp-contact.jpg), visual contact inspected at displayed time 05:25 | [Japanese replay view](e01-match-jp-replay.jpg) |

Both players issued their course through the board. The server acknowledged each with one waypoint. The United States opening had both Midway Catalina groups airborne. See the [sanitized trace](e01-match-trace.json) for the acknowledged coordinates, contact details, and replay checks.

The server ran at the supported 4× game setting with the pinned [L05 scheduling helper](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/tests/fixtures/l05/clock.cjs). The helper accelerates wall-clock scheduling while the server executes its usual simulation steps. The run did not assign the simulation time or restore a near-end save.

Both seats retrieved identical replay content under scenario 4 and rules 3. All **421 frames** were present, one for each minute from **0 through 420**. The [complete replay archive](e01-match-replay.json.gz) contains the scenario metadata, definition, frames, reports, and audit. The uncompressed JSON SHA-256 is `80605f115260552c8a3073082f4921290248a682786ff91eb50aa88988ff46dc`.

The [PvP test](capture-e01-match.cjs) verifies this archive against its recorded digest before running a new two-seat game. A fresh PvP seed and the timing of the browser actions can change the orders, contacts and digest. Within one game the two replays must still be identical.

## Reproduce on Windows

Use Node 24 (tested with 24.22.3), Git, tar, Chrome and Playwright 1.57.0. Run in PowerShell from the Coordination worktree. The example uses the workspace layout `worktrees/M07-01/Coordination`, local clones under `repos` and an existing Playwright installation under `tmp/AISLAR`. Adjust the first paths for other layouts. The archive step needs the commits listed above and [Library db385da](https://github.com/Eskivoski/Library/commit/db385dacc897f311608f9561144e351da6751307) for the historical fixture.

```powershell
$ErrorActionPreference = 'Stop'
$repos = (Resolve-Path ../../../repos).Path
$env:NODE_PATH = (Resolve-Path ../../../tmp/AISLAR/node_modules).Path
$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$env:M07_ROOT = Join-Path (Resolve-Path ../../../tmp).Path ("M07-01/run-" + [guid]::NewGuid())
$env:LIBRARY_DIR = Join-Path $env:M07_ROOT Library
$env:M05_ORIGINAL_LIBRARY = Join-Path $env:M07_ROOT Legacy
$archives = @{
  Core = 'e7e5e30e2dc72372918aae9e3db6d53ca84ecc41'
  Library = '5947e22108dd25724a437157cfbabfe8da982425'
  Legacy = 'db385dacc897f311608f9561144e351da6751307'
  Website = 'e1cbfe687b015c8551eced4cfb84e36603c8b890'
}
foreach ($name in $archives.Keys) {
  $repo = if ($name -eq 'Legacy') { 'Library' } else { $name }
  $folder = Join-Path $env:M07_ROOT $name
  New-Item -ItemType Directory -Path $folder -Force | Out-Null
  $tar = "$folder.tar"
  git -C (Join-Path $repos $repo) -c core.autocrlf=false archive --format=tar --output=$tar $archives[$name]
  if ($LASTEXITCODE) { throw "Cannot archive $name" }
  tar -xf $tar -C $folder
  if ($LASTEXITCODE) { throw "Cannot extract $name" }
}

node --test Scenarios/Midway-v07-baseline/capture.cjs Scenarios/Midway-v07-baseline/capture-e01-match.cjs
if ($LASTEXITCODE) { throw "Capture failed" }
node --test "$env:M07_ROOT/Core/tests/midway-pilot.test.cjs" "$env:M07_ROOT/Core/tests/midway-roster.test.cjs" "$env:M07_ROOT/Core/tests/midway-edition.test.cjs" "$env:M07_ROOT/Core/tests/midway-map-representation.test.cjs" "$env:M07_ROOT/Core/tests/midway-contact-memory.test.cjs"
```

`node --test` treats a trailing directory as another test input. The [fixture loader](fixture.cjs) reads `M07_ROOT` from the environment. The harness reads Git blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` directly and checks the SHA-256 of the original 1,197,697 bytes before instrumenting a temporary copy. CRLF conversion of the working HTML cannot affect it.

Allow about five minutes for the captures including real-time replay playback. Each test file prints its own `captures-*` directory under `M07_ROOT`. The two large AI replays stay there as `e01-us-full.json` and `e01-jp-full.json`. Their SHA-256 values cover UTF-8 JSON with a final LF containing only scenario, definition, frames, reports and audit. The original two-frame recovery case is preserved in [#32](https://github.com/Eskivoski/Coordination/pull/32). The current commands never edit the simulation clock.

## Independent checks

The capture commands write only disposable output. The harness compares observations with the [original traces](traces.json), [seeded comparison](comparison.json) and [PvP archive digest](e01-match-trace.json). In a disposable checkout, replacing the US replay screenshot with the Japanese image left the trace unchanged and the archive check passed. Replacing the expected digest with 64 zeros then failed the same check. Run it alone with `node --test --test-name-pattern="reviewed PvP archive" Scenarios/Midway-v07-baseline/capture-e01-match.cjs` after preparing the environment.

Zoom and reset preserve the opening scout projection while paused. Core's map representation tests also change the visual configuration and verify the same definition, saved bytes and replay after restart.

The initial five-suite run passed 33 tests and skipped the two IC 004 checks. With the verified historical server enabled, **34 passed and one failed on the original E01 pin**. With the [corrected parity test](#historical-deployment-parity), **all 35 passed**. The three capture checks are separate.

## IC 004 recovery and parity

The two [pilot tests](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/tests/midway-pilot.test.cjs#L474-L570) compare different properties. The server comes from `midway-1942/Midway-1942.zip` at Scenarios commit `af72f4a953b284ba62aefb8256557878aa8bd0e6`, Git blob `aa1a956351deba8402f16a26b7a04c93562f17b2`.

| Check | Result with Core e7e5e30 |
| --- | --- |
| Binary save recovery | Passed. IC 004 generated fresh demo, AI and PvP saves. The active Library alone rejected them with HTTP 409 and preserved the bytes. With compatible Library `db385da`, verified accounts resumed their original seats, including both PvP seats. |
| Final state equality | The pilot loads historical Library `db385da` for this comparison. The test stops at `Different final state in demo/us`. A separate seed-1642 check of all five cases found different final states for both sides in demo and AI. The PvP case matched. |

The first differences appear at minute 0 in the computer fleet's positions and station lanes. IC 004 randomizes them. [Core 1249298](https://github.com/Eskivoski/Core/commit/1249298911fecdcd6bac2e49fd31098227b92e07) preserves the configured historical starts. With `db385da` as the active Library on both sides of that change, the two checks passed on [parent 20d7245](https://github.com/Eskivoski/Core/commit/20d72450ce4d47c73991ba5feab50bd4bec10bba) and parity failed on `1249298`. All three [deployment tests](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/tests/midway-deployment.test.cjs) passed separately on the E01 pins.

To reproduce, use the same PowerShell environment and archives as above. Point `$zip` at the local historical ZIP if stored elsewhere. The focused command exits with status 1 on the pinned Core. Rerun the five-suite command above with `MIDWAY_LEGACY_SERVER` still set for the full count.

```powershell
$zip = (Resolve-Path ../../../tmp/cierre-library-93a0511/Archive/midway-1942/Midway-1942.zip).Path
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne '4987e4deab53bec606ddd96a7945ca7a576b6242b7f794be016ec257853fa5ad') {
  throw "Unexpected IC 004 ZIP"
}
tar -xf $zip -C $env:M07_ROOT Midway-1942/Server
if ($LASTEXITCODE) { throw "Cannot extract IC 004" }
$env:MIDWAY_LEGACY_SERVER = (Resolve-Path "$env:M07_ROOT/Midway-1942/Server/server.cjs").Path
node --test --test-name-pattern="IC 004" "$env:M07_ROOT/Core/tests/midway-pilot.test.cjs"
```

### Historical deployment parity

[Core #183](https://github.com/Eskivoski/Core/pull/183) changes [one test file at 634f351](https://github.com/Eskivoski/Core/blob/634f3512103806a2ab6012b17b1a8e7afe1e2dcf/tests/midway-pilot.test.cjs#L546-L605). It checks the original setup states and the exact number of deployment draws. In demo and AI only, it gives the IC 004 reference fleet the configured historical positions and station lanes using IC 004 geometry, then restarts its random stream at seed 1642. The pilot and PvP run without adjustments.

Both demo seats, both AI seats and PvP must match at minute zero and every tick through the final state. The test compares every state field except the RNG function and checks its draw count separately. This establishes parity from a shared historical start. The native starting policies still differ.

The five suites passed **35/35** with zero skips on both the E01 pins with this test file and Core `634f351` with [Library 0ae80b8](https://github.com/Eskivoski/Library/commit/0ae80b8113df100ea99782e37b8d35a1bcfecb45). The three deployment tests passed separately on both. Seven deliberate errors in disposable test copies were detected, including a final-state change and a PvP position change.

Keep the environment above, including `MIDWAY_LEGACY_SERVER`. The Core clone needs the commit from PR #183, available with `git -C (Join-Path $repos Core) fetch origin refs/pull/183/head`. Extract a fresh copy from the original E01 archive and replace only the test file. The original baseline stays intact.

```powershell
$check = Join-Path $env:M07_ROOT ("E01-parity-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $check | Out-Null
tar -xf "$env:M07_ROOT/Core.tar" -C $check
if ($LASTEXITCODE) { throw "Cannot extract E01" }
$fix = '634f3512103806a2ab6012b17b1a8e7afe1e2dcf'
git -C (Join-Path $repos Core) -c core.autocrlf=false archive --format=tar --output="$check.tar" $fix tests/midway-pilot.test.cjs
if ($LASTEXITCODE) { throw "Cannot archive parity test" }
tar -xf "$check.tar" -C $check
if ($LASTEXITCODE) { throw "Cannot extract parity test" }
node --test "$check/tests/midway-pilot.test.cjs" "$check/tests/midway-roster.test.cjs" "$check/tests/midway-edition.test.cjs" "$check/tests/midway-map-representation.test.cjs" "$check/tests/midway-contact-memory.test.cjs"
```
