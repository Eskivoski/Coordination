# Midway Dec 27 v.07 · Engineering audit

27 December 2026 · [Task order](Midway-v07.md) · [Complete reference](https://github.com/Eskivoski/Coordination/blob/c63b9840e00fbf03c002937f1b09999f8529b400/Midway%20Dec%2027%20v.07.html)

## Decision and scope

Replace the entire Midway in-game presentation with the v.07 interface. Discard local UI changes, including the later draft Edition 2 screens. Start by isolating and cleaning up the existing code. Build the new board against a small room interface. At cutover, remove the old renderer and its tests for obsolete visuals. Keep a previous release available for rollback.

The reference runs a complete solo game inside one page. The production board receives a restricted view of a server game. Transplanting the whole page would give the browser a second clock, both fleets, the random sequence and local authority over results. Transfer the presentation, verified rule changes and data separately. Preserve online services, original room identities and non-Midway consumers. This audit assigns work. It changes no runtime, catalog or deployment.

## Evidence and comparison boundaries

| Input | Exact revision | What was verified |
| --- | --- | --- |
| Coordination | [c63b984](https://github.com/Eskivoski/Coordination/commit/c63b9840e00fbf03c002937f1b09999f8529b400) | Complete v.07 blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`, 1,197,697 Git bytes, SHA-256 `b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9`. Hash the Git blob before Windows line-ending conversion. |
| Previous standalone | [Library v.06](https://github.com/Eskivoski/Library/blob/5947e22108dd25724a437157cfbabfe8da982425/scenarios/midway-1942/Midway%20Dec%2027%20v.06.html) | Blob `cba26b22cf0cda9e59988a6002a48130a4ef5b93`. Diff against v.07 restricted to `scouting`, 16 insertions and 10 deletions. The UI, AA and coordinated planner were already present in v.06. |
| E01 release | [Core e7e5e30](https://github.com/Eskivoski/Core/tree/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41) · [Library 5947e22](https://github.com/Eskivoski/Library/tree/5947e22108dd25724a437157cfbabfe8da982425) · [Website e1cbfe6](https://github.com/Eskivoski/Website/tree/e1cbfe687b015c8551eced4cfb84e36603c8b890) | 34 public URL digests matched the release manifest at [the lab](https://eskivoski.infotec.cc/play/midway/). Checked lobby, public engine projection, scenario configuration, palette and 26 symbols. Unsigned saved games returned 401. No private server binaries or live rooms inspected. |
| Main branches | [Core b7afd1b](https://github.com/Eskivoski/Core/tree/b7afd1bc6261f4cacfcbaeb836f844b9d5655252) · [Library c0c9ca2](https://github.com/Eskivoski/Library/tree/c0c9ca21264c44d3038e731db8960f06fc02f578) · [Website 023d234](https://github.com/Eskivoski/Website/tree/023d234273c25721e750d068a12b8ad660513848) | Each differs from its release pin only by a README link. Use these as the starting points for integration, refreshing them first. |
| E02 draft tips | [Core c274fd7](https://github.com/Eskivoski/Core/tree/c274fd728b343db25d825f26e0bcfb280d59df08) · [Library 393ac5e](https://github.com/Eskivoski/Library/tree/393ac5e0ca77b9864486864ec19d758df4e6fe5a) · [Website 058929b](https://github.com/Eskivoski/Website/tree/058929b58a9c9dd4d360ab7cfb90058ba9439065) | Inspected code, data, prior test records and merge trees. Candidate scenario 5 / rules 4. No integrated candidate was run or accepted in this audit. |

E01 is scenario 4 / rules 3 with definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. The [E02 acceptance record](https://github.com/Eskivoski/Core/blob/c274fd728b343db25d825f26e0bcfb280d59df08/docs/midway-e02-acceptance.md) reports `05b47d1c5059c42a3fa93cc8c4bf6150ed12390839a848dab39a89937f9d6dbd` for its tested candidate. The HTML filename supplies no compatible room identity. Freeze a new rules identity before changing search or AA outcomes. Decide the public edition number separately.

## What changes in play

Line numbers refer to the complete v.07 HTML. Compare [E01 engine](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/engine/modules/aeronaval/midway-engine.js), [draft engine](https://github.com/Eskivoski/Core/blob/c274fd728b343db25d825f26e0bcfb280d59df08/engine/modules/aeronaval/midway-engine.js), [released data](https://github.com/Eskivoski/Library/tree/5947e22108dd25724a437157cfbabfe8da982425/scenarios/midway-1942) and [draft data](https://github.com/Eskivoski/Library/tree/393ac5e0ca77b9864486864ec19d758df4e6fe5a/scenarios/midway-1942).

| Area | E01 | v.07 target and work still needed | Tasks |
| --- | --- | --- | --- |
| Geography and setup, 1842–1859, 1941–2124 | 275 × 200 NM, centre 137.5 / 100, sectors 65–115 NM | 385 × 280 NM, centre 192.5 / 140, sectors 91–161 NM. Same aspect, 1.4× linear size and 1.96× area. E02 has the dimensions. Check generated routes and demo separately. | 06, 17 |
| Air groups, 1969–2049 | 57 groups, 558 aircraft | 57 groups, 566 aircraft. Exactly six strike SBD counts differ. Both Enterprise and Hornet move from 12+12 to 13+13, Yorktown from 12+12 to 14+14. All 57 IDs and counts match the draft. | 07–08 |
| Flight, 1860–1877, 3651–3703, 4200–4320 | Cruise derived from 75% of nominal maximum, fuel in medium-cruise minutes and fast rate ×1.5 | Distinct knots and NM, fast cost ×1.15 per NM. All 16 draft cruise/max/range triples match. Zero is 141/225/560, PBY 98/158/700. Verify speed caps after meeting, reserve conversion and forecast versus actual fuel. | 09 |
| Decks, 1797–1817, 2135–2163, 4422–4470 | Capacity counts groups, including a partial landing once | Count aircraft by actual landing base. E02 has aircraft limits. Recheck transfers, diversions, rearming, runway queues and split groups. | 10 |
| Search, 2481–2547 | E01 and E02 retain the earlier split code | v.07 changes heading initialization and replaces backward or lateral first legs. An odd number of tracks exposes a lost endpoint. See reproduction below. | 11 |
| Orders, 2656–2769, 2819–3005 | Existing multi-selection, routes, rendezvous, escort and withdrawal | Explicit multi-base launch schedule, onward route, time and fuel checks, meeting, proceed/wait/cancel. E02 implements much of the protocol. Keep existing ordinary orders distinct. | 12, 20–21 |
| Target AA, 3276–3310 | E01 and E02 roll per attacking element in airstrike | v.07 rolls once for eligible members by tick, side, package and target, then allocates losses. Applies to ships and island. Cruiser pass remains separate. | 13 |
| AI, 4557–4577, 4660–4703 | Earlier attack policy | Split Japanese land raid and anti-carrier reserve by origin. Draft configuration has the matching assignments and 8/6/16 limits. Verify behavior and balance independently. | 14, 26 |
| Existing mechanics, 3139–3184, 4471–4481, 4731–4750 | Fighter ammo, levels, escort, airfield damage, end by objectives or time | Preserve full 420-minute limit, 0.25-minute steps, scoring including a draw below 5 points, and immediate victory conditions. Demo's 360-minute limit belongs to the service. No new direct speed-based penetration rule follows from this HTML. | 14, 24, 26 |
| Multiplayer and persistence, 7336–7598 | Server rooms, invitations, recovery, limited client views and replay | Standalone has one human side, a local opponent, simulated chat, local JSON and a frame loop. Keep the online contract and adapt the reference controls. | 03–04, 22–24 |

Full-game aircraft by base, with candidate carrier limits in parentheses, are Akagi 61 (72), Kaga 73 (84), Soryu 57 (70), Hiryu 57 (70), Tone 4, Chikuma 2, Enterprise 71 (81), Hornet 72 (81), Yorktown 69 (81) and Midway 100. Verify totals before any opening patrol departs.

## Findings that change implementation

### P0 · Room authority and compatibility

[The HTTP server](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/server/server.cjs) owns visibleState, capture, roomReplay, snapshot and action. Its public engine omits the server simulation. [The current client](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/interface/web/game.js#L5265-L5330) couples snapshot ordering, command IDs, errors and chat sequence to the old DOM. Extract those contracts before replacing the board. Never send full state to render a contact, forecast or alarm. Never trust a locally calculated result.

The HTML saves state, engagements, history, notes, chat, speed and list order under `Midway-Dec-24-12-v01-save`. It can export an all-sides replay. Treat those formats separately from authenticated room saves. An offline reader must have no write path to a live room. Keep one current board with distinct rule readers. Old angles, fuel, capacity and RNG streams must survive recovery without conversion.

### P1 · Lost central search destination · reproduced, open

**Resolution in the offline 6/5 candidate.** [M07-11](../Core/Midway-v07-11-search.md#central-verification) preserves the destination after the lead-in. The original HTML still reproduces the failure below. The separate [silhouette check](../Core/Midway-v07-18-cards.md#catalina-verification) passed in live play and replay.

In v.07 create a US game, start it and place the third PBY group airborne as one six-aircraft element at (100,100), heading 0 radians, full fuel. Call `searchPreview` and then `order` for a single search waypoint at (50,100). The engine accepts the order. The preview's middle track ends at (50,100). Its executable route contains only (103,100). The outer tracks end at (50,110) and (50,90).

At lines 2497–2501 the centre track omits the synthetic origin. At 2526–2535 a cosine below 0.15 replaces the first point with a 3 NM fan at up to ±0.32 rad. For the middle track that point is the destination. Preserve the real waypoint and insert the lead-in. Recompute heading for newly split and existing elements. Keep the opening dispersed patrol exception. The synthetic fixture isolates order logic. It does not imply every normal launch loses a waypoint.

### P2 · Catalina group silhouette · separate follow-up

**Verified on the replacement board.** [M07-18](../Core/Midway-v07-18-cards.md#central-verification) weights the heading by aircraft count. Selecting the group reveals the original pairs. The historical samples and flight paths are unchanged.

The [later v.08 note](https://github.com/Eskivoski/Coordination/commit/ade8b0aa6e94cdd5bb2ceb6fd502aaff2743ce06) reports a count-weighted heading fix awaiting manual browser verification. In v.07 lines 6566–6592 the combined symbol uses the first free pair's heading. The replay snapshot also takes a first airborne heading at line 5241. Check both views in task 18. The note contains no executable v.08 file and provides no evidence that the route loss in task 11 is fixed. Keep v.07 as the requested baseline.

### P1 · AA changes losses and the random stream · verified in isolation

**Verified in Core.** [M07-13](../Core/Midway-v07-13-antiaircraft.md#central-verification) reproduced the isolated totals below and checked complete ticks, reloading and reversed iteration. The [paired game results](Midway-v07-26-balance.md#target-fire-control) separate this change from the earlier deck correction.

The shared roll uses aircraft × 0.12 for a ship or × 0.09 for Midway, plus 0.20, plus 0.32 per other surviving friendly cruiser within 8 NM of a ship. Allocate proportionally without replacement. Keep the separately triggered 4 NM cruiser defence at lines 4053–4062. A package arriving over several ticks can draw several rolls. The HTML collects targets when the first attacker resolves and stores entries in `midwayAAResolved`. Test iteration order and bound that cache by tick.

Repeated the [v.06 control](https://github.com/Eskivoski/Core/blob/51f5187a591054711ff19889350192a40a9e0276/docs/master/HISTORY.md#standalone-midway-prototype) directly against v.07's internal `waveAA` in a temporary in-memory test. Two armed Enterprise SBD groups of 13, one package, both at Akagi. Reset RNG seeds 1–500 for each position pair, reset losses and cache, call once per element. Each pair drew one roll. Group and element counts matched.

| Tone / Chikuma distance from Akagi in NM | Total losses over 500 waves | Mean |
| --- | ---: | ---: |
| 8.01 / 20 | 1,645 | 3.290 |
| 8 / 20 | 1,811 | 3.622 |
| 7 / 8 | 1,978 | 3.956 |

Seed 1 with two escorts gave one and four losses. This isolates target fire. It does not cover approach, simultaneous movement or post-hit behaviour.

### P1 · Planner differences · open

The HTML defaults to the first feasible common time. The draft uses a three-minute buffer bounded by the game limit. The HTML does not pause while drafting, but its frame loop pauses after a tick with a pending human decision. In solo play the five-minute extension is measured from the decision time. The draft can extend the existing deadline and adds a private PvP fallback. Compare both clocks at and after the boundary. Use prototype solo semantics and preserve the online protection against one seat freezing another.

Check the draft's attacker-first dispatch and duplicate-ID guards. v.07 walks selected groups in order and marks released missions with `coordinatedWave`. Its speed cap inspects other coordinated members. The draft's `strikeSpeedLimit` checks attacking package members. Test a slower escort and a lost member before claiming parity. A coordinated mission, a display stack and the proposed named [Attack Group](https://github.com/Eskivoski/Core/blob/b7afd1bc6261f4cacfcbaeb836f844b9d5655252/docs/master/DECISIONS.md) have different lifetimes. Keep pending design questions outside this migration.

## Interface replacement

Compare [the release document](https://github.com/Eskivoski/Core/blob/e7e5e30e2dc72372918aae9e3db6d53ca84ecc41/interface/web/index.html) with the reference. A static scan of quoted HTML IDs found 190 on the service page, 99 in v.07 and 77 shared. This includes service-only UI and SVG IDs. Matching names do not guarantee matching semantics. Resolve each consumer before removal.

| Surface | Retire from the existing Midway presentation | Rebuild from v.07 |
| --- | --- | --- |
| Layout and header | Desktop minimum width, compact icon toolbar and layered panel lighting | Lines 176–257 and 335–399. Text toolbar, clock, alarm, controls, help, languages, restart and persistence. Left report, central chart, side tools, right roster, chat below map. |
| Map | Old header strip, contrast tool, zoom fraction, optional inset, old projected chart paint and overlays | 400–453, 5890–5968, 6930–7065. Compass, atoll, approximate graticule, ruler, centre, anchored zoom, notes, guide, drag and pan. Retain the authoritative NM transform for commands. |
| Markers | 46 px vintage faces, cardboard lighting, old stack picker, hover panels and contact percentages | 4817–4990, 5968–6408. 36-unit ship faces, silhouettes, aircraft heading, selected outlines, stale contacts, naval centroid, rightmost air anchor and interactive badge list. |
| Operations | Old selection body, placeholder mission deadline, original order dialogs and draft E02 planner | 5257–5862, 6667–6930. Status, air controls, route editing, multi-selection, coordinated plan and decisions. Keep existing service capabilities accessible through the new controls where applicable. |
| Intelligence and reference | Old guide, simulated message generator, duplicate alarms | 5036–5096, 5400–5494, 7600–7698. Fourteen distinct JPEG portraits for sixteen profiles, floating detail, optional radar sample, filtered reports, contact inspection and real room chat. |
| Room and end | In-game E01 layout and offline-only direct reset, full-state load or local simulation clock | 7336–7598. Adapt the reference buttons to server operations. Keep login, invitations, saved rooms, pause votes, session renewal, rejoin, final inspection and authorized review. |

**Observed layout.** Local Chrome, Spanish, US setup, five language selections and start/zoom/reset smoke checks. E01 used a disposable AI room with the release source. v.07 ran locally. Measurements are CSS pixels after resizing one browser tab. They are references for review, not fixed production dimensions.

| Viewport | E01 page / canvas | v.07 page / canvas |
| --- | --- | --- |
| 1440 × 900 | 1440 × 900 / 697 × 782 | 1440 × 900 / 697 × 753 |
| 1024 × 768 | 1024 × 768 / 568 × 386 | 1024 × 928 / 568 × 536 |
| 390 × 844 | 850 × 844 / 394 × 462 | 390 × 1171 / 214 × 275 |

**P2 · Reference defects to correct.** The page title and subtitle still advertise Dec 24-12 v.02. The 1× option says two hours. At SCALE 3 the full 420 minutes take 140 real minutes before pauses. Derive durations from the room limit. At 1440 px the Spanish toolbar scrolls horizontally and save actions extend beyond the initial visible area. Keep them discoverable and keyboard reachable. Avoid copying repeated CSS overrides and embedded binary strings into application code.

## Draft integration inventory

All 19 linked E02 PRs were open drafts at inspection. GitHub returned no discussion entries, unresolved inline threads or pull-request workflow runs for these heads. This supplies no passing CI evidence. The chains are stacked. Review the cumulative behaviour against refreshed main, then land only scoped changes through their owning PRs. Do not merge the chains as a batch.

| Draft | Base | Head at inspection | Scope |
| --- | --- | --- | --- |
| [Core #160](https://github.com/Eskivoski/Core/pull/160) | `main` | [fb658b5b5](https://github.com/Eskivoski/Core/commit/fb658b5b56805143737821f976f20f18ffaa3ced) | Preserve Edition 1 and prepare isolated multiplayer recovery |
| [Core #161](https://github.com/Eskivoski/Core/pull/161) | `edition/m42-e02` | [4aa482c07](https://github.com/Eskivoski/Core/commit/4aa482c0763045f043315e28679597dffe6863da) | Load the expanded scenario and scale generated routes |
| [Core #162](https://github.com/Eskivoski/Core/pull/162) | `edition/m42-e02-phase-2` | [ed5a7d17e](https://github.com/Eskivoski/Core/commit/ed5a7d17e4919794d3f054f56b58454e75ed758a) | Use distance-based fuel for forecasts, AI and server flight simulation |
| [Core #164](https://github.com/Eskivoski/Core/pull/164) | `edition/m42-e02-phase-3` | [a36a366cc](https://github.com/Eskivoski/Core/commit/a36a366cc4ff1f713061b798e9117958471aec09) | Count carrier aircraft through launch, split, diversion and recovery |
| [Core #165](https://github.com/Eskivoski/Core/pull/165) | `edition/m42-e02-phase-4` | [04cf69942](https://github.com/Eskivoski/Core/commit/04cf6994238fb3012dec36eea563de354d84d618) | Plan coordinated strikes across bases with private PvP decisions |
| [Core #167](https://github.com/Eskivoski/Core/pull/167) | `edition/m42-e02-phase-5` | [d585582d9](https://github.com/Eskivoski/Core/commit/d585582d989ca94c8bbbef69dc373c6893c445b7) | Separate the Japanese computer raid from the anti-carrier reserve |
| [Core #171](https://github.com/Eskivoski/Core/pull/171) | `edition/m42-e02-phase-6` | [74f3006a6](https://github.com/Eskivoski/Core/commit/74f3006a649678f8ee14d94ffa13f7dff027a33b) | Improve strike planning, contact alerts and edition labels |
| [Core #172](https://github.com/Eskivoski/Core/pull/172) | `edition/m42-e02-phase-7` | [9d659ab64](https://github.com/Eskivoski/Core/commit/9d659ab6430a77f5a438f47d6ff44ca116cfdf82) | Verify mixed saves and private strike recovery, fix zoom overlap |
| [Core #173](https://github.com/Eskivoski/Core/pull/173) | `edition/m42-e02-phase-8` | [0e4a49f90](https://github.com/Eskivoski/Core/commit/0e4a49f90de6693a9d821d8e7064324980fdbb91) | Package both editions and rehearse rollback in isolation |
| [Core #174](https://github.com/Eskivoski/Core/pull/174) | `edition/m42-e02-phase-9` | [c274fd728](https://github.com/Eskivoski/Core/commit/c274fd728b343db25d825f26e0bcfb280d59df08) | Install and rehearse a paired Midway service candidate |
| [Library #38](https://github.com/Eskivoski/Library/pull/38) | `edition/m42-e02` | [bfd3c3ef5](https://github.com/Eskivoski/Library/commit/bfd3c3ef5e3c2b7d4474c2c8f25e86c7686955c4) | Expand Midway to 385 × 280 NM and revise carrier air groups |
| [Library #39](https://github.com/Eskivoski/Library/pull/39) | `edition/m42-e02-phase-2` | [6c757a575](https://github.com/Eskivoski/Library/commit/6c757a5751b881efee65f28f7e0439d2fbab68f8) | Add 16 scenario-specific aircraft performance profiles |
| [Library #40](https://github.com/Eskivoski/Library/pull/40) | `edition/m42-e02-phase-3` | [d331a5139](https://github.com/Eskivoski/Library/commit/d331a5139c47fbee146221210d07646bfea42bb1) | Set aircraft capacity for all seven carriers |
| [Library #41](https://github.com/Eskivoski/Library/pull/41) | `edition/m42-e02-phase-4` | [88eeeac01](https://github.com/Eskivoski/Library/commit/88eeeac01ca05687dfcbf0cea9fe47ef3e95e3ea) | Enable coordinated strike planning and a five-minute wait interval |
| [Library #42](https://github.com/Eskivoski/Library/pull/42) | `edition/m42-e02-phase-5` | [98d96fc20](https://github.com/Eskivoski/Library/commit/98d96fc2095a025c162d3ce5fd490c54bd8602fe) | Define Japanese opening raid and anti-carrier reserve |
| [Library #43](https://github.com/Eskivoski/Library/pull/43) | `edition/m42-e02-phase-6` | [f3cd04536](https://github.com/Eskivoski/Library/commit/f3cd04536f70993f6fdbce2bf36b532dbc0d6a0d) | Document Edition 2 controls and runtime requirements |
| [Library #44](https://github.com/Eskivoski/Library/pull/44) | `edition/m42-e02-phase-7` | [393ac5e0c](https://github.com/Eskivoski/Library/commit/393ac5e0ca77b9864486864ec19d758df4e6fe5a) | Record paired AI outcomes and balance concerns |
| [Website #42](https://github.com/Eskivoski/Website/pull/42) | `main` | [ad18665b4](https://github.com/Eskivoski/Website/commit/ad18665b485df9b73fead972cb418866eb82bb37) | Identify the edition before resuming Midway |
| [Website #43](https://github.com/Eskivoski/Website/pull/43) | `edition/m42-e02-phase-7` | [058929b58](https://github.com/Eskivoski/Website/commit/058929b58a9c9dd4d360ab7cfb90058ba9439065) | Check edition labels for saved games |

A three-way `git merge-tree --write-tree` check of each main against the respective cumulative tip found four Core conflicts in `docs/master/BASELINE.md`, `interface/web/game.js`, `interface/web/index.html` and `tests/midway-chart.test.cjs`. Library and Website produced trees without textual conflicts. Resolve documentation against the current release. Extract tested domain and service behaviour from the draft. Replace both conflicting UI implementations with v.07 and re-author the chart assertions. Treat the draft packaging pins as historical.

The [draft balance record](https://github.com/Eskivoski/Library/blob/393ac5e0ca77b9864486864ec19d758df4e6fe5a/scenarios/midway-1942/README.md) reports three full Japanese AI losses against a passive seat and 36 US diversions. Those samples cannot establish balance. The local E01 release record also reports an external exporter inventory adjustment for 13 master images and v.06, and a desktop workaround for the L05 invitation test. Reproduce both from clean sources before shipping.

## How to repeat the checks

1. Read the pinned HTML blobs with Git. Compare with line endings normalized. The four inline scripts begin at lines 573, 1216, 1781 and 4760. The third contains the engine. Supply `INTERNAL_REPLAY = true` as the page does. Expose private helpers only inside an isolated test copy.
2. Run `Midway.create({human})`, set `randomState = 1642`, call `start` and loop `tick` while playing. With no human commands both v.07 runs ended at 1,680 steps and minute 420. The US human run scored JP 33 / US 20 and the Japanese human run JP 0 / US 51. These are deterministic smoke cases.
3. Join the initial flights by ID to each Library deployment. Compare `TYPES` cruise, speed and fuel to the draft flightProfiles, normalizing the two scout aliases. Use the search and AA cases above independently of the full runs.
4. Use the released Core `tests/scenario-fixture.cjs` with its matching Library and a temporary AI seat. Open the board and the standalone file at the same sizes. Record canvas bounds and document scroll sizes before starting. Exercise start, zoom in and reset.
5. For the live verification compare public bytes against the release manifest. Account for the server simulation section stripped from the browser engine. Compare scenario identity, definition digest, palette and unit colors separately from the page template.

No physical device, real multiplayer session, candidate deployment, exhaustive combat equivalence or human acceptance is claimed. [The itinerary](Midway-v07.md) assigns those remaining checks.

<details>
<summary>Reproduce the search discrepancy and 1,500 shared AA rolls</summary>

Save this example as a temporary CommonJS file and run it with Node 24 from the Coordination repository root. It reads the pinned Git object without modifying the HTML. The first output shows the preview and executed central track. The three following lines must end in 1645, 1811 and 1978.

```js
const { execFileSync } = require("node:child_process")
const { runInNewContext } = require("node:vm")
const assert = require("node:assert/strict")
const blob = "5a5550ce98019eaea69ff3766c5f40f0a3d224cb"
const html = execFileSync("git", ["cat-file", "blob", blob],
  { encoding: "utf8", maxBuffer: 2000000 })
const source = html.split("<script>")[3].split("</script>")[0]
const M = runInNewContext(source.replace("return { FIGHTER_AMMO,",
  "return { element, waveAA, FIGHTER_AMMO,") + "\nMidway",
  { structuredClone, INTERNAL_REPLAY: true })
const s = M.create({ human: "us" })
s.randomState = 1642
M.start(s)
const g = s.flights["midway-pby-3"]
g.state = "air"
g.elements = [{ ...M.element(g, s.bases.midway), pos: { x: 100, y: 100 }, heading: 0 }]
const order = { kind: "search", route: [{ x: 50, y: 100 }] }
const preview = M.searchPreview(s, g, order)
assert.equal(M.order(s, "us", [g.id], order)[0], g.id)
console.log("Central track", preview.tracks[1], g.elements[1].route)

const target = s.bases.akagi
const groups = [s.flights["enterprise-sbd-1"], s.flights["enterprise-sbd-2"]]
for (const [tone, chikuma, expected] of [[8.01, 20, 1645], [8, 20, 1811], [7, 8, 1978]]) {
  for (const [id, d] of [["tone", tone], ["chikuma", chikuma]]) {
    s.bases[id].pos = { x: target.pos.x + d, y: target.pos.y }
  }
  let sum = 0
  for (let seed = 1; seed <= 500; seed++) {
    s.randomState = seed
    s.audit = []
    s.midwayAAResolved = {}
    for (const f of groups) {
      Object.assign(f, { state: "air", count: 13, package: 1, armed: true,
        order: { kind: "attack", target: target.id } })
      f.elements = [{ ...M.element(f, target), ...f.order }]
    }
    const losses = groups.map(f => M.waveAA(s, f, f.elements[0], target))
    assert.equal(s.audit.length, 1)
    assert.equal(losses[0] + losses[1], 26 - groups[0].count - groups[1].count)
    for (const f of groups) assert.equal(f.count, f.elements[0].count)
    sum += losses[0] + losses[1]
  }
  assert.equal(sum, expected)
  console.log(tone, chikuma, sum)
}
```

</details>
