# M07-26 · Balance and aircraft returns after Core #219

[Task and integration checks](Midway-v07-26-balance.md#combined-return-checks) · [Issue #28](https://github.com/Eskivoski/Coordination/issues/28) · [480 games by seed](Midway-v07-26-returns.csv) · [Core #215 control](Midway-v07-26-motion.md)

**All 80 candidate records matched Core #215 byte for byte.** Across the 400 single-factor variants, 13 score pairs changed. The four changes of outcome all occurred on the smaller map against scripted opposition. Matching scores do not settle aircraft availability. In the full passive controls, 21 Enterprise SBDs were ready in the HTML while still returning in Core on seed 1642.

## Inputs and checks

| Input | Revision |
| --- | --- |
| [Core #219](https://github.com/Eskivoski/Core/commit/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6) | `fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6`, tree `8e660f22967ef82ee2cd680b9724bed97792dbd8`. Includes #216, #218, #217 and #219 in merge order. |
| [Core #215 control](https://github.com/Eskivoski/Core/commit/a85ad47cfb24962fbace1760f52209eeea56dfa1) | `a85ad47cfb24962fbace1760f52209eeea56dfa1`. The [sampler](https://github.com/Eskivoski/Core/blob/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6/scripts/midway-edition-sample.cjs) and [reducer](https://github.com/Eskivoski/Core/blob/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6/scripts/midway-balance-report.cjs) are identical on both commits. |
| [Library](https://github.com/Eskivoski/Library/commit/756fb4254fc48a981fe9a844769a2a8247d23631) | `756fb4254fc48a981fe9a844769a2a8247d23631`. Isolated 6/5 preview. E01 4/3 remains selected. |
| [Coordination](https://github.com/Eskivoski/Coordination/commit/fb7ec1fb17328886df0a7acf8dbf7aaaf2d19326) | `fb7ec1fb17328886df0a7acf8dbf7aaaf2d19326`. The [reference loader](https://github.com/Eskivoski/Core/blob/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6/tests/midway-v07-reference-engine.cjs) reads HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb`. |

The same ten seeds (1642, 7, 28, 13, 42, 371, 1942, 2026, 627, 91) run in demo and full with each computer side. The opposite seat either gives no orders or runs the fixed script at the start and every four minutes. All 480 keys were unique. Both sides' arrivals and target AA losses reconciled to wave members. Each of the six JSONL files and the CSV matched the independent central run byte for byte.

| Artifact, LF | SHA-256 |
| --- | --- |
| Current CSV | `501d056ea85f85fdfac2997dfa9cf221fa82fe9c607ba06bdeee87da21b03ae4` |
| Current JSONL files concatenated in table order | `300873a6954fff2126cf28e8f9e46c11657eecbcc526df0f7428411be458e575` |
| Core #215 CSV | `ca7bcac95e6a507a374d0d2db46a7188c8dac69520be869d1e48af3199147f0e` |
| Core #215 JSONL files in the same order | `49a49594b5681855d4b5a5d26fe5afee3d9cbed6165143f08e8cfc133a7141d3` |

## Outcomes and changes

W/D/L counts computer wins, draws and losses. Each configuration has 40 passive and 40 scripted games. The two middle counts compare all 80 records with #215. JSON includes individual waves. CSV counts changed observations excluding `aiMarginChange`, which measures the variant against the candidate within the same revision. The last two columns count changed score pairs / changed outcomes, including transitions to or from a draw.

| Configuration | Passive W/D/L | Scripted W/D/L | JSON changed | CSV changed | Passive changes | Scripted changes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `candidate` | 37/0/3 | 14/2/24 | 0 | 0 | 0/0 | 0/0 |
| `size` | 40/0/0 | 25/8/7 | 22 | 17 | 1/0 | 9/4 |
| `forces` | 37/0/3 | 14/2/24 | 0 | 0 | 0/0 | 0/0 |
| `range` | 24/0/16 | 20/0/20 | 6 | 6 | 0/0 | 3/0 |
| `policy` | 30/0/10 | 20/0/20 | 2 | 1 | 0/0 | 0/0 |
| `individual` | 37/0/3 | 13/5/22 | 2 | 2 | 0/0 | 0/0 |

The [five variants](Midway-v07-26-motion.md#results-by-configuration) change map geometry, aircraft counts, range, raid policy or the target AA roll key separately. Across 480 pairs, **32 JSON records, 26 CSV observations, 13 scores and four outcomes changed**. All changes were in full games. The 240 passive pairs had one score change and no outcome change. The 240 scripted pairs had 12 score changes and all four outcome changes. These comparisons cover the combined revision. They do not isolate any one merge.

### Candidate by opponent

Ten games per W/D/L cell. All reached the time limit. The sampler records scores, engagements, waves and aggregate observations. It does not record every flight order, service transition or replay field.

| Mode | Computer | Passive | Scripted |
| --- | --- | ---: | ---: |
| Demo | JP | 10/0/0 | 2/2/6 |
| Demo | US | 10/0/0 | 10/0/0 |
| Full | JP | 7/0/3 | 2/0/8 |
| Full | US | 10/0/0 | 0/0/10 |

### Every changed score

Scores are JP/US. The computer column distinguishes the two games on seed 28. At the limit a gap below five is a draw.

| Variant | Seed | Computer | Opponent | #215 | #219 | Outcome |
| --- | ---: | --- | --- | ---: | ---: | --- |
| size | 1642 | US | Scripted | 28/42 | 28/45 | US |
| size | 28 | JP | Scripted | 61/41 | 47/44 | **JP → Draw** |
| size | 28 | US | Scripted | 28/25 | 28/15 | **Draw → JP** |
| size | 13 | JP | Scripted | 53/28 | 57/25 | JP |
| size | 13 | US | Passive | 0/112 | 0/107 | US |
| size | 42 | US | Scripted | 28/47 | 28/50 | US |
| size | 1942 | JP | Scripted | 33/45 | 52/30 | **US → JP** |
| size | 2026 | JP | Scripted | 49/5 | 48/5 | JP |
| size | 2026 | US | Scripted | 40/79 | 28/25 | **US → Draw** |
| size | 627 | US | Scripted | 28/32 | 28/31 | Draw |
| range | 1642 | JP | Scripted | 0/43 | 0/45 | US |
| range | 7 | JP | Scripted | 0/36 | 0/33 | US |
| range | 13 | JP | Scripted | 0/52 | 0/57 | US |

On `size` seed 1942 with the Japanese computer, Midway closure went from zero to 51 minutes. With the US computer against the script on 2026, closure went from 19.75 to 213 minutes and US carrier damage inflicted fell from 278 to 100. The only objective finishes were US computer wins on `size` with Japan passive, on seeds 371, 2026 and 91 at 383.75, 379.5 and 408.5 minutes respectively. On 2026 this was one minute earlier with the same 0/120 score.

## Passive reference and recovery

The [central checks](Midway-v07-26-balance.md#combined-return-checks) were reused after verifying the integration tree, Library and HTML object. All 20 logged full passive results matched the corresponding new candidate rows. Across 33,600 paired quarter-minute steps, random state, aircraft counts by group, base HP, installations and cumulative Midway closure agreed with the HTML. Final scores, winners, closure and air combat totals also agreed. Separately, all 240 same-rules binary restores matched uninterrupted Core state and the next draw. Each of the 20 completed replays validated with 421 frames.

- **Kaga, US passive.** On 13 and 1642, `kaga-kate-1` struck Enterprise once at 281.5 and 379.75 respectively. Both engines retained the spent attack mission and target while the element returned. This held from 284.25 until service at 385.75 on 13 and from 380.25 through 420 on 1642. No active escort was present during those intervals. [Ordinary recall](../Core/Midway-v07-14-ai.md#return-follow-up) preserves escort eligibility. The [replay indicator](../Core/Midway-v07-24-persistence.md#return-follow-up) distinguishes the return leg from a continuing attack.
- **Yorktown and Hornet, Japan passive.** On 7, Core reported one VB-3 diversion at 394.25 and VS-5 at 396.25. [Yorktown SBD 2 waited through 396](../Core/Midway-v07-09-flight.md#return-follow-up). In the [Tone controls](../Core/Midway-v07-13-antiaircraft.md#return-follow-up), both Hornet SBD groups entered service at Midway at 214.50 on 2026 and 214.75 on 1642. They were ready at 254.50 and 254.75 respectively.

### Remaining order and availability differences

At every step, compare each group's order kind and target. Count a group once per step if either differs. Sixteen games had no such differences. In the other four, Japan was passive. Core still had returning US aircraft in flight while the corresponding HTML groups were in service or ready with no order.

| Seed | JP/US | First differing group | Minute | In service in HTML, group observations | Ready in HTML, group observations |
| ---: | ---: | --- | ---: | ---: | ---: |
| 1642 | 0/51 | `enterprise-sbd-1` | 361.25 | 570 | 136 |
| 13 | 0/48 | `yorktown-sbd-1` | 393 | 218 | 0 |
| 2026 | 0/45 | `yorktown-sbd-1` | 393 | 218 | 0 |
| 627 | 0/48 | `yorktown-sbd-1` | 389 | 250 | 0 |

An automatic diversion changes the physical deck in Core while preserving the [assigned base](../Core/Midway-v07-10-decks.md). A completed transfer changes both. The HTML adopts the landing field as home. A diverted wave may use the launch field to assess waiting reserve without reassigning its eventual destination.

On 1642 at 340.25 the two Enterprise groups (10 and 11 SBDs) were heading for Enterprise in Core and Midway in the HTML. The HTML groups entered service at 361.25 and were ready at 401.25. Core still had them in flight at 418 and in service aboard Enterprise at 420, with service due to finish at 458.25. The HTML offered 18.75 minutes of additional availability. Each group ended with two sorties in both engines. These checks do not establish equal trajectories, deck availability or player choices.

**Player review moved to the [production website](https://github.com/Eskivoski/Coordination/issues/97).** Use the [play record](Midway-v07-26-balance.md#human-play-record) to capture what each player saw and ordered before checking the replay. On 1642 distinguish assignment, actual landing deck and time for a further sortie. On 13 and 1642 check whether the returning Kate and escort options are understood. Review reserve choices and the two opposite computer seats on `size` 28. The [separate retarget notification ordering check](Midway-v07-26-balance.md#combined-return-checks) used a modified contact on a disposable copy and is outside the 480 games. No human acceptance, tuning or promotion is inferred.

## Reproduce the sample and comparison

Use Node 24.24.0, Git with the pinned objects, tar and PowerShell 7.4 or newer for native redirection. Start in Core at `fac02cbf` with sibling Library and Coordination checkouts at the input revisions above. The sample commands run serially in new temporary directories. The same reducer works on both revisions.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$lab = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))).FullName
foreach ($rev in 'a85ad47cfb24962fbace1760f52209eeea56dfa1','fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6') {
  $dir = (New-Item -ItemType Directory "$lab/$rev").FullName
  git -c core.autocrlf=false archive --output="$dir/core.tar" $rev engine server scripts
  if ($LASTEXITCODE) { throw "Missing Core revision" }
  tar -xf "$dir/core.tar" -C $dir
  if ($LASTEXITCODE) { throw "Cannot extract Core" }
  $files = foreach ($factor in 'candidate','size','forces','range','policy','individual') {
    node "$dir/scripts/midway-edition-sample.cjs" $factor > "$dir/$factor.jsonl"
    if ($LASTEXITCODE) { throw "Failed $factor" }
    "$dir/$factor.jsonl"
  }
  node "$dir/scripts/midway-balance-report.cjs" @files > "$dir/games.csv"
  if ($LASTEXITCODE) { throw "Incomplete sample" }
  Get-FileHash "$dir/games.csv"
}
```

Join rows on `factor,seed,mode,ai,opposition`. Compare the pair `(jp,us)` for a score change and `winner` for an outcome change. Compare all fields except `aiMarginChange` for a CSV observation change. For the JSON comparison use the corresponding `demo` and `active` flags and include all waves. Never count the reference or recovery runs as extra observations.

<details>
<summary>Recheck the 20 passive games and 240 restores from Core at fac02cbf</summary>

This uses the [room helpers](https://github.com/Eskivoski/Core/blob/fac02cbf4ffcc5717b6ea09d02be6590e1eac5d6/scripts/measure-midway-rooms.cjs). Keep the environment variables above. Inspect order fields separately from the step assertions. At each mismatch the output groups observations by the Core and HTML flight states.

```powershell
@'
const assert = require("node:assert/strict")
const v8 = require("node:v8")
const { seeds } = require("./scripts/midway-edition-sample.cjs")
const { createMapPreview } = require("./server/adapters/midway-1942/simulation.cjs")
const { createRecovery } = require("./server/adapters/midway-1942/recovery.cjs")
const { createRoomFormat } = require("./server/room-format.cjs")
const { serverOperations, replayPayload } = require("./scripts/measure-midway-rooms.cjs")
const { completedReplay } = require("./interface/web/v07/replay.js")
const preview = createMapPreview(process.env.LIBRARY_DIR)
const core = preview.engine
const html = require("./tests/midway-v07-reference-engine.cjs")
const format = createRoomFormat(preview.scenario, createRecovery(preview.scenario, core))
const ops = serverOperations(), catalog = { context: () => preview }
const capture = ops.capture(catalog.context)
const checkpoints = new Set([0.25,4.25,6.25,54.25,64.75,119.75,154.25,210,270,340.75,419.75,420])
const stored = ({ rng, ...fields }) => fields
const finish = s => [s.results.jp, s.results.us, s.results.winner, s.bases.midway.closedTime,
  s.audit.filter(event => event.kind === "airCombat").length]
let restores = 0, replays = 0
for (const human of ["us","jp"]) for (const seed of seeds) {
  function begin(engine) {
    const s = engine.create({ human, computerSide: engine.other(human) })
    s.randomState = seed
    assert.ok(engine.start(s))
    return s
  }
  const a = begin(core), b = begin(html), differences = {}
  let room = { ...format.metadata, state: begin(core), mode: "ai", history: [],
    hostSide: human, id: "3".repeat(24), activeAt: Date.now(), seats: { [human]: {} } }
  capture(room)
  for (let step = 1; step <= 1680; step++) {
    core.tick(a)
    html.tick(b)
    core.tick(room.state)
    const t = step / 4
    assert.equal(a.time, t)
    assert.equal(b.time, t)
    assert.equal(a.randomState, b.randomState)
    assert.equal(a.randomState, room.state.randomState)
    assert.equal(a.bases.midway.closedTime, b.bases.midway.closedTime)
    for (const id of Object.keys(a.flights)) {
      const g = a.flights[id], h = b.flights[id]
      assert.equal(g.count, h.count)
      if (g.order?.kind !== h.order?.kind || g.order?.target !== h.order?.target) {
        const key = [g.state,h.state,g.order?.kind,h.order?.kind].join("/")
        const group = differences[key] ??= { first: [id,t], n: 0 }
        group.n++
      }
    }
    for (const id of Object.keys(a.bases)) {
      assert.equal(a.bases[id].hp, b.bases[id].hp)
      assert.equal(a.bases[id].installations, b.bases[id].installations)
    }
    if (human === "jp" && seed === 1642 && [340.25,361.25,401.25,418,420].includes(t)) {
      for (const id of ["enterprise-sbd-1","enterprise-sbd-2"]) for (const s of [a,b]) {
        const g = s.flights[id]
        console.log(t,id,g.count,g.state,g.base,g.home,g.until,g.sorties,g.elements[0]?.landing)
      }
    }
    if (human === "us" && [13,1642].includes(seed)) {
      const interval = seed === 13 ? t >= 284.25 && t < 385.75 : t >= 380.25
      for (const s of [a,b]) {
        const g = s.flights["kaga-kate-1"]
        if (interval) {
          assert.equal(g.order.kind, "attack")
          assert.equal(g.order.target, "enterprise")
          assert.ok(g.spent && g.elements[0].returning && s.bases.enterprise.hp <= 0)
          assert.ok(!Object.values(s.flights).some(f => f.side === "jp" && f.state === "air" &&
            f.elements.some(e => e.status === "air" && !e.returning &&
              (e.target === g.id || (g.package != null && e.escortPackage === g.package)))))
        }
        if (t === 385.75 || t === 420) console.log(seed,t,g.state,s.audit.filter(e => e.kind === "strike" &&
          e.unit === g.id).map(e => [e.time,e.target]))
      }
    }
    if (Number.isInteger(t)) capture(room)
    if (checkpoints.has(t)) {
      const bytes = v8.serialize({ ...room, state: stored(room.state) })
      const restore = () => format.recover(v8.deserialize(bytes), room.id)
      const probe = restore()
      assert.deepEqual(stored(probe.state), stored(a))
      assert.equal(probe.state.rng(), core.attachRandom({ randomState: a.randomState }).rng())
      room = restore()
      restores++
    }
  }
  if (human === "jp" && seed === 7) {
    console.log(a.reports.filter(r => r.side === "us" && r.key === "evDivert" &&
      r.time >= 394 && r.time <= 396.25).map(r => [r.time,r.args[0].designation]))
  }
  assert.deepEqual(finish(a), finish(b))
  const payload = replayPayload(ops, catalog, room)
  const replay = completedReplay(payload, { ...room, roomId: room.id, game: room.state })
  assert.equal(replay.frames.length, 421)
  replays++
  console.log(human,seed,finish(a),differences)
}
assert.deepEqual([restores,replays], [240,20])
'@ | node -
if ($LASTEXITCODE) { throw "Passive check failed" }
```

</details>
