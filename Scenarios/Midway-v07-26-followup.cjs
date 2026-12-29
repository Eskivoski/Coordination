"use strict";

// Run with Node 24 from Core. All optional probes use offline fixtures.
// Recovery uses a new in-memory room for each seed and passive seat.
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const core = createRequire(path.resolve("scripts/midway-edition-sample.cjs"));
const { seeds, factors, fixtures } = core("./midway-edition-sample.cjs");
const hash = text => createHash("sha256").update(text).digest("hex");
const score = game => [game.jp, game.us].join("/");
const key = r => [r.factor, r.seed, r.mode, r.ai, r.opposition].join("/");
const count = (rows, condition) => rows.filter(condition).length;

function read(name, digest) {
  // The pinned reducer produces flat fields without CSV quoting.
  const text = fs.readFileSync(path.join(__dirname, name), "utf8").replaceAll("\r\n", "\n");
  assert.equal(hash(text), digest, name);
  const [header, ...lines] = text.trimEnd().split("\n");
  const fields = header.split(",");
  const games = new Map();
  for (const line of lines) {
    const values = line.split(",");
    assert.equal(values.length, fields.length);
    const game = Object.fromEntries(fields.map((f, i) => [f, values[i]]));
    assert.ok(!games.has(key(game)), key(game));
    games.set(key(game), game);
  }
  assert.equal(games.size, 480);
  return games;
}

function compareSamples() {
  const before = read("Midway-v07-26-samples.csv", "f829ff0e0f9859234aa8f09ac3fd1936cb139449bee906e4c0e0062c1ab70cd6");
  const after = read("Midway-v07-26-followup.csv", "cc177a0289e2f2d16bc830c1dfdc83e34fb0891b61151b06bad3bba5e726bac3");
  const rows = [];
  for (const factor of factors) for (const mode of ["demo", "full"]) for (const ai of ["jp", "us"]) {
    for (const opposition of ["passive", "active"]) for (const seed of seeds) {
      const id = key({ factor, seed, mode, ai, opposition });
      const old = before.get(id), next = after.get(id);
      assert.ok(old && next, id);
      const fields = Object.keys(old).filter(f => old[f] !== next[f] && f !== "aiMarginChange");
      const changed = score(old) !== score(next);
      const result = old.winner !== next.winner;
      rows.push({ id, old, next, fields, changed, result });
      if (factor === "candidate" && changed) console.log(id, score(old), score(next), old.winner, next.winner);
    }
  }
  for (const factor of factors) {
    const matches = rows.filter(r => r.next.factor === factor);
    const delta = matches.map(({ old, next }) => {
      const margin = r => r.ai === "jp" ? r.jp - r.us : r.us - r.jp;
      return margin(next) - margin(old);
    }).sort((a, b) => a - b);
    console.log(factor, {
      observed: count(matches, r => r.fields.length), scores: count(matches, r => r.changed),
      outcomes: count(matches, r => r.result), margin: [delta[0], (delta[39] + delta[40]) / 2, delta.at(-1)]
    });
  }
  for (const mode of ["demo", "full"]) for (const ai of ["jp", "us"]) for (const opposition of ["passive", "active"]) {
    const cell = rows.filter(({ next: g }) => g.factor === "candidate" && g.mode === mode &&
      g.ai === ai && g.opposition === opposition);
    const wdl = which => [ai, "draw", ai === "jp" ? "us" : "jp"].map(w => count(cell, r => r[which].winner === w));
    console.log(mode, ai, opposition, wdl("old"), wdl("next"), count(cell, r => r.changed), count(cell, r => r.result));
  }
  const changes = rows.filter(r => r.next.factor === "candidate" && r.changed);
  assert.deepEqual([rows.length, changes.length, count(changes, r => r.result)], [480, 19, 9]);
  return { after, changes };
}

function start(engine, human, seed) {
  const s = engine.create({ human, computerSide: human === "jp" ? "us" : "jp" });
  s.randomState = seed;
  assert.ok(engine.start(s));
  return s;
}

function compareHTML(after) {
  const M = fixtures()("candidate");
  const H = core("../tests/midway-v07-reference-engine.cjs");
  const results = [];
  for (const human of ["us", "jp"]) for (const seed of seeds) {
    const a = start(M, human, seed), b = start(H, human, seed);
    const ids = Object.keys(a.bases);
    const row = { human, seed, firstRng: null, unequalTicks: 0, firstDamage: null, firstCount: null };
    for (let step = 1; step <= 1680; step++) {
      M.tick(a);
      H.tick(b);
      assert.equal(a.time, step / 4);
      assert.equal(b.time, a.time);
      if (a.randomState !== b.randomState) {
        row.firstRng ??= a.time;
        row.unequalTicks++;
      }
      const different = ids.find(id => a.bases[id].hp !== b.bases[id].hp ||
        a.bases[id].installations !== b.bases[id].installations);
      if (different) row.firstDamage ??= [a.time, different];
      if (!row.firstCount) {
        const group = Object.keys(a.flights).find(id => a.flights[id].count !== b.flights[id].count);
        if (group) row.firstCount = [a.time, group];
      }
    }
    const game = after.get(key({ factor: "candidate", seed, mode: "full", ai: M.other(human), opposition: "passive" }));
    for (const s of [a, b]) {
      assert.equal(s.phase, "end");
      assert.equal(score(s.results), score(game));
      assert.equal(s.results.winner, game.winner);
    }
    row.score = score(game);
    row.finalRngEqual = a.randomState === b.randomState;
    row.combats = [a, b].map(s => count(s.audit, e => e.kind === "airCombat"));
    row.closed = [a, b].map(s => s.bases.midway.closedTime);
    console.log(JSON.stringify(row));
    results.push(row);
  }
  assert.equal(count(results, r => r.firstRng !== null), 11);
  assert.deepEqual(results.filter(r => r.firstDamage).map(r => [r.human, r.seed, r.firstDamage]),
    [["us", 1942, [344.25, "midway"]]]);
}

// For the changed candidate scores only, replay the intermediate #213
// tree. Point this option at the detached archive described in the task.
function compareIntermediate(directory, changes) {
  const engine = path.resolve(directory, "engine/modules/aeronaval/midway-engine.js");
  assert.equal(hash(fs.readFileSync(engine)), "c2f339ebee8e3b256f73384a936e2a843def82aa6502690b50a82bd570f6e084");
  const { createMapPreview } = require(path.resolve(directory, "server/adapters/midway-1942/simulation.cjs"));
  const { sample } = core("./midway-edition-sample.cjs");
  const M = createMapPreview(path.resolve("../Library")).engine;
  const stages = { first: 0, second: 0, both: 0 };
  for (const { id, old, next } of changes) {
    const middle = sample(M, {
      seed: Number(next.seed), demo: next.mode === "demo", human: M.other(next.ai),
      active: next.opposition === "active", factor: "candidate"
    });
    console.log("intermediate", id, score(old), score(middle), score(next));
    if (score(middle) === score(next)) stages.first++;
    else if (score(middle) === score(old)) stages.second++;
    else stages.both++;
  }
  assert.deepEqual(stages, { first: 3, second: 15, both: 1 });
}

// Apply the M07-24 checkpoint sweep with the same rules on both sides.
function checkRecovery(after) {
  const { serialize, deserialize } = require("node:v8");
  const { createRoomFormat } = core("../server/room-format.cjs");
  const { createMapPreview } = core("../server/adapters/midway-1942/simulation.cjs");
  const { createRecovery } = core("../server/adapters/midway-1942/recovery.cjs");
  const { serverOperations, replayPayload } = core("./measure-midway-rooms.cjs");
  const { completedReplay } = core("../interface/web/v07/replay.js");
  const context = createMapPreview(path.resolve("../Library"));
  const M = context.engine;
  const format = createRoomFormat(context.scenario, createRecovery(context.scenario, M));
  const ops = serverOperations(), capture = ops.capture(() => context);
  const stateData = ({ rng, ...data }) => data;
  const times = [0.25, 4.25, 6.25, 54.25, 64.75, 119.75, 154.25, 210, 270, 340.75, 419.75, 420];
  for (const side of ["us", "jp"]) for (const seed of seeds) {
    const control = start(M, side, seed);
    let room = {
      ...format.metadata, state: start(M, side, seed), history: [], hostSide: side,
      mode: "ai", id: "3".repeat(24), activeAt: Date.now(), seats: { [side]: {} }
    };
    capture(room);
    let checkpoints = 0;
    while (control.phase === "play") {
      M.tick(control);
      M.tick(room.state);
      assert.equal(room.state.randomState, control.randomState);
      if (Number.isInteger(control.time) || control.phase === "end") capture(room);
      if (!times.includes(control.time)) continue;
      const bytes = serialize({ ...room, state: stateData(room.state) });
      const probe = format.recover(deserialize(bytes), room.id);
      assert.deepEqual(stateData(probe.state), stateData(control));
      assert.equal(probe.state.rng(), M.attachRandom({ randomState: control.randomState }).rng());
      room = format.recover(deserialize(bytes), room.id);
      checkpoints++;
    }
    const game = after.get(key({ factor: "candidate", seed, mode: "full", ai: M.other(side), opposition: "passive" }));
    assert.equal(score(control.results), score(game));
    assert.equal(checkpoints, times.length);
    const replay = completedReplay(replayPayload(ops, { context: () => context }, room),
      { ...room, roomId: room.id, game: room.state });
    assert.equal(replay.frames.length, 421);
    console.log(JSON.stringify({ side, seed, checkpoints, winner: control.results, history: replay.frames.length,
      reports: replay.reports.length, audit: control.audit.length }));
  }
}

const { after, changes } = compareSamples();
if (process.argv.includes("--html")) compareHTML(after);
if (process.argv.includes("--recovery")) checkRecovery(after);
const archive = process.argv.indexOf("--intermediate");
if (archive !== -1) compareIntermediate(process.argv[archive + 1], changes);
