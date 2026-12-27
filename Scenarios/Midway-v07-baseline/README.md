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

## Keeping evidence independent

The [capture harness](capture.cjs) writes [input and action traces](traces.json) separately from the images. With the standalone clock paused, zooming and resetting the camera left the opening scout projection unchanged. The pinned Core map-representation suite also exercised a change of map-symbol configuration and asserted the original simulation definition and saved bytes were retained, then verified replay equality after restart. The combined map-representation and contact-memory run passed six tests and skipped four browser-only cases.

The separate pilot, roster, and edition run passed 14 tests, skipped two IC 004 cases, and failed one historical fixture setup that requires the original Library `db385da` checkout. It validated Tone's configured first launch at minute 30 in Edition 1. This run does not supply evidence for legacy migration.

## Reproduce

Place the pinned E01 checkouts in sibling `Core`, `Library`, and `Website` directories, and install Playwright in their parent. With Node and Chrome available, run `node --test Scenarios/Midway-v07-baseline/capture.cjs <parent-directory>` from Coordination. The harness launches a loopback service and writes only the captures and traces beside itself plus a temporary instrumented HTML in the fixture directory.

## Complete Edition 1 two-seat session

The follow-up used the same pinned Edition 1 Core and Library with a fresh PvP room and two authenticated seats. Both browsers used English, the default camera, and a 1440 × 900 viewport at device scale factor 1. The server selected its normal game seed. Neither seat received injected contacts, commands, or a modified save.

| Seat | Course order | Contact inspected | Replay |
| --- | --- | --- | --- |
| United States | [Yorktown course draft](e01-match-us-order.jpg), accepted at simulation minute 6 | [Unidentified carrier](e01-match-us-contact.jpg), visual contact at displayed time 05:10 | [US replay view](e01-match-us-replay.jpg) |
| Japan | [Akagi course draft](e01-match-jp-order.jpg), accepted at simulation minute 8.5 | [PBY Catalina No. 1](e01-match-jp-contact.jpg), visual contact inspected at displayed time 05:25 | [Japanese replay view](e01-match-jp-replay.jpg) |

Both players issued their course through the board. The server acknowledged each with one waypoint. The United States opening had both Midway Catalina groups airborne. See the [sanitized trace](e01-match-trace.json) for the acknowledged coordinates, contact details, and replay checks.

The server ran at the supported 4× game setting with the pinned [L05 scheduling helper](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/tests/fixtures/l05/clock.cjs). The helper accelerates wall-clock scheduling while the server executes its usual simulation steps. The run did not assign the simulation time or restore a near-end save.

Both seats retrieved identical replay content under scenario 4 and rules 3. All **421 frames** were present, one for each minute from **0 through 420**. The [complete replay archive](e01-match-replay.json.gz) contains the scenario metadata, definition, frames, reports, and audit. The uncompressed JSON SHA-256 is `80605f115260552c8a3073082f4921290248a682786ff91eb50aa88988ff46dc`.

Run `node --test Scenarios/Midway-v07-baseline/capture-e01-match.cjs <parent-directory>` with the pinned checkouts and Playwright installed as above. The original two-frame AI replay remains a separate recovery fixture. The v.07 incomplete-strike screenshots remain synthetic UI references.
