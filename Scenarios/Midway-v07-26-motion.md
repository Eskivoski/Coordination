# M07-26 · Balance checks on Core #215

[Task sheet](Midway-v07-26-balance.md) · [Issue #28](https://github.com/Eskivoski/Coordination/issues/28) · [Core #215](https://github.com/Eskivoski/Core/pull/215)

**In full games against the scripted opponent, the Japanese computer won 2 of 10 and the US computer won 0 of 10.** Against a passive seat the same counts were 7 and 10. All 20 full passive games agreed with the HTML on scores, winners, Midway closure time and air combat counts. Aircraft availability and some return orders differed. Human review of these cases remains open.

## Inputs

| Source | Pinned input |
| --- | --- |
| [Core](https://github.com/Eskivoski/Core/commit/a85ad47cfb24962fbace1760f52209eeea56dfa1) | `a85ad47cfb24962fbace1760f52209eeea56dfa1` including #214 and #215 |
| [Library](https://github.com/Eskivoski/Library/commit/756fb4254fc48a981fe9a844769a2a8247d23631) | `756fb4254fc48a981fe9a844769a2a8247d23631` · offline 6/5 preview and E01 values for isolated variants |
| [Coordination](https://github.com/Eskivoski/Coordination/commit/9fe52d49205e94e43cacd87853f4881e5bede6ec) | `9fe52d49205e94e43cacd87853f4881e5bede6ec` · HTML blob `5a5550ce98019eaea69ff3766c5f40f0a3d224cb` |

The [Core sampler](https://github.com/Eskivoski/Core/blob/a85ad47cfb24962fbace1760f52209eeea56dfa1/scripts/midway-edition-sample.cjs) sets the seed before play. Each configuration covers **1642, 7, 28, 13, 42, 371, 1942, 2026, 627 and 91**, demo and full, both computer sides and both opponent policies. A passive seat issues no orders. The active script checks friendly units and live contacts at the start and every four minutes, sends scouts, intercepts, patrols and launches escorted attacks when feasible. It keeps the fleet stationary.

The [Core reducer](https://github.com/Eskivoski/Core/blob/a85ad47cfb24962fbace1760f52209eeea56dfa1/scripts/midway-balance-report.cjs) accepted six sets of 80 distinct games. Independent reduction reproduced the **480-row CSV** with LF SHA-256 `ca7bcac95e6a507a374d0d2db46a7188c8dac69520be869d1e48af3199147f0e`. Arrival counts and target AA losses were checked against individual wave members for both sides.

## Results by configuration

W/D/L counts computer wins, draws and losses. Each row pools both modes and computer sides. The last column counts games that ended by objectives.

| Configuration | Passive W/D/L (40) | Scripted W/D/L (40) | All W/D/L (80) | Objectives |
| --- | ---: | ---: | ---: | ---: |
| `candidate` | 37/0/3 | 14/2/24 | 51/2/27 | 0 |
| `size` | 40/0/0 | 26/7/7 | 66/7/7 | 3 |
| `forces` | 37/0/3 | 14/2/24 | 51/2/27 | 0 |
| `range` | 24/0/16 | 20/0/20 | 44/0/36 | 0 |
| `policy` | 30/0/10 | 20/0/20 | 50/0/30 | 0 |
| `individual` | 37/0/3 | 13/5/22 | 50/5/25 | 0 |

The candidate uses the 6/5 preview as supplied. The five disposable variants respectively substitute E01 map and deployment geometry, E01 aircraft counts, E01 medium cruise range, the disabled `splitRaids` switch, or one target AA roll per element. The three objective wins were full US computer games with Japan passive in `size`, on 371 at 383.75, 2026 at 380.5 and 91 at 408.5 minutes. All other games reached the time limit.

### Candidate by opponent

Each W/D/L cell covers ten games. Margins are computer points minus opponent points, shown as minimum / median / maximum. A gap below five points at the time limit is a draw.

| Mode | Computer | Passive W/D/L | Passive margin | Scripted W/D/L | Scripted margin |
| --- | --- | ---: | ---: | ---: | ---: |
| Demo | JP | 10/0/0 | 30/47/80 | 2/2/6 | -37/-14/22 |
| Demo | US | 10/0/0 | 20/20/20 | 10/0/0 | 20/20/20 |
| Full | JP | 7/0/3 | -20/21/57 | 2/0/8 | -32/-20/16 |
| Full | US | 10/0/0 | 33/48/70 | 0/0/10 | -28/-23.5/-16 |

Two cases for review with people are demo seed 28 (JP 67 / US 45) and full seed 91 (JP 16 / US 27), both with a Japanese computer. On 91 the US script damaged Akagi at 396.5. With a US computer in full games, the Japanese script destroyed Midway in all ten runs and the US lost 162 aircraft to fuel exhaustion in total. These fixed inputs do not estimate human win rates.

## Full passive controls

Each row gives the common **JP/US score**, Midway closed minutes and number of air combat events in [Core and the pinned HTML](https://github.com/Eskivoski/Core/blob/a85ad47cfb24962fbace1760f52209eeea56dfa1/tests/midway-v07-reference-engine.cjs). Across 20 games × 1,680 quarter minutes, the random state, aircraft counts per group, base HP, installation counts and cumulative Midway closure agreed at all 33,600 paired steps. No scripted game was used for this reference check.

| Seed | US passive | Closed | Combats | JP passive | Closed | Combats |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1642 | 33/20 | 0 | 5 | 0/51 | 0 | 2 |
| 7 | 0/20 | 0 | 7 | 0/70 | 0 | 0 |
| 28 | 0/20 | 0 | 7 | 0/62 | 0 | 0 |
| 13 | 57/0 | 64.75 | 22 | 0/48 | 0 | 2 |
| 42 | 0/20 | 0 | 31 | 0/42 | 0 | 0 |
| 371 | 21/0 | 59 | 0 | 0/48 | 0 | 9 |
| 1942 | 21/0 | 58.25 | 30 | 0/48 | 0 | 0 |
| 2026 | 25/0 | 68.5 | 25 | 0/45 | 0 | 2 |
| 627 | 21/0 | 58.25 | 9 | 0/48 | 0 | 2 |
| 91 | 21/0 | 57.5 | 33 | 0/33 | 0 | 2 |

**Same-rules recovery.** At 12 checkpoints in each game, all 240 binary restores matched uninterrupted Core state and the next random draw. The probe consumed that draw on a separate copy. All 20 completed replays validated with 421 frames each. The HTML comparison used continuous play.

### Return and availability observations

- **Japan passive, 1642.** At 340.25 both Enterprise SBD groups (10 and 11 aircraft) had Enterprise as their landing destination in Core and Midway in the HTML. At 361.25 the HTML groups entered service at Midway. At 401.25 all 21 aircraft were ready there. In Core they were still airborne, entered service on Enterprise at 418 and remained in service at 420. The HTML had 18.75 minutes of additional availability. Both groups ended with two sorties in each engine. Both games scored 0/51.
- **US passive, 13 and 1642.** `kaga-kate-1` struck Enterprise once at 281.5 and 379.75 respectively. On 13 at 284.25 and 1642 at 380.25 Core showed `return` with no target. The HTML retained `attack` targeting Enterprise. In both engines Enterprise had sunk, the load was spent and the element was returning to Kaga. No active escort was associated with the group during either interval. On 13 the ten survivors entered service at 385.75 in both engines. On 1642 the twelve survivors were still airborne at 420 in both. The scores were 57/0 and 33/20 respectively.

The checks establish agreement only for the fields and intervals listed. [M07-09](../Core/Midway-v07-09-flight.md), [M07-10](../Core/Midway-v07-10-decks.md) and [M07-14](../Core/Midway-v07-14-ai.md) are investigating return geometry, service timing and escort eligibility. The [human review](Midway-v07-28-acceptance.md) still needs each player's interpretation of the orders, available decks and time for another sortie. No balance adjustment or promotion follows from this sample.

## Reproduce

Use Node 24.24.0 and PowerShell 7.4 or newer for native byte redirection. Start in Core with sibling Library and Coordination Git checkouts at the three revisions above. The reference loader reads the HTML object from Git. These commands use temporary files and run sequentially.

```powershell
$env:LIBRARY_DIR = (Resolve-Path ../Library).Path
$env:COORDINATION_DIR = (Resolve-Path ../Coordination).Path
$lab = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))).FullName
$files = foreach ($factor in 'candidate','size','forces','range','policy','individual') {
  node scripts/midway-edition-sample.cjs $factor > "$lab/$factor.jsonl"
  if ($LASTEXITCODE) { throw "Sampling failed for $factor" }
  "$lab/$factor.jsonl"
}
node scripts/midway-balance-report.cjs @files > "$lab/motion.csv"
if ($LASTEXITCODE) { throw "Incomplete sample" }
if ((Get-FileHash "$lab/motion.csv").Hash -ne 'ca7bcac95e6a507a374d0d2db46a7188c8dac69520be869d1e48af3199147f0e') {
  throw "Different reduction"
}
```

Group the CSV by `factor` and `opposition`. For `candidate`, also group by `mode` and `ai`. Count `winner` equal to `ai` as a win, `draw` as a draw and the other side as a loss. For each ten-game margin distribution average the fifth and sixth sorted margins for the median.

<details>
<summary>Check the HTML fields, inspect the returns and repeat binary recovery from Core</summary>

This command uses the existing [room and replay helpers](https://github.com/Eskivoski/Core/blob/a85ad47cfb24962fbace1760f52209eeea56dfa1/scripts/measure-midway-rooms.cjs). It keeps the continuous Core and HTML games separate from the room that undergoes recovery.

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
function inspect(s, id) {
  const g = s.flights[id], e = g.elements[0]
  return [g.count, g.state, g.base, g.until, g.sorties, g.order?.kind, g.order?.target,
    g.spent, e?.returning, e?.landing]
}
let restores = 0, replays = 0
for (const human of ["us","jp"]) for (const seed of seeds) {
  function begin(engine) {
    const s = engine.create({ human, computerSide: engine.other(human) })
    s.randomState = seed
    assert.ok(engine.start(s))
    return s
  }
  const a = begin(core), b = begin(html)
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
    for (const id of Object.keys(a.flights)) assert.equal(a.flights[id].count, b.flights[id].count)
    for (const id of Object.keys(a.bases)) {
      assert.equal(a.bases[id].hp, b.bases[id].hp)
      assert.equal(a.bases[id].installations, b.bases[id].installations)
    }
    if (human === "jp" && seed === 1642 && [340.25,361.25,401.25,418,420].includes(t)) {
      for (const id of ["enterprise-sbd-1","enterprise-sbd-2"]) {
        console.log(seed, t, id, inspect(a,id), inspect(b,id))
      }
    }
    if (human === "us" && [13,1642].includes(seed)) {
      const interval = seed === 13 ? t >= 284.25 && t < 385.75 : t >= 380.25
      for (const s of [a,b]) {
        const g = s.flights["kaga-kate-1"]
        if (interval) {
          assert.equal(g.order.kind, s === a ? "return" : "attack")
          assert.equal(g.order.target ?? null, s === a ? null : "enterprise")
          assert.ok(g.spent && g.elements[0].returning && s.bases.enterprise.hp <= 0)
          const escorted = Object.values(s.flights).some(f => f.side === "jp" && f.state === "air" &&
            f.elements.some(e => e.status === "air" && !e.returning &&
              (e.target === g.id || (g.package != null && e.escortPackage === g.package))))
          assert.equal(escorted, false)
        }
        if ([281.5,284.25,379.75,380.25,385.75,420].includes(t)) console.log(seed,t,inspect(s,g.id))
        if (t === 420) {
          const attacks = s.audit.filter(e => e.kind === "strike" && e.unit === g.id)
          console.log(seed, attacks.map(e => [e.time,e.target]))
        }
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
  assert.deepEqual(finish(a), finish(b))
  const payload = replayPayload(ops, catalog, room)
  const replay = completedReplay(payload, { ...room, roomId: room.id, game: room.state })
  assert.equal(replay.frames.length, 421)
  replays++
  console.log(human, seed, finish(a))
}
assert.deepEqual([restores,replays], [240,20])
'@ | node -
if ($LASTEXITCODE) { throw "Passive check failed" }
```

</details>
