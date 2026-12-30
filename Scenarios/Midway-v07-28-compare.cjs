"use strict";

// Run from Core with its matching source Library and the audited Coordination Git object.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createRequire } = require("node:module");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const { isDeepStrictEqual } = require("node:util");
const core = createRequire(path.resolve("scripts/midway-edition-sample.cjs"));
const inputs = [7, 42, 1942].flatMap(seed => ["us", "jp"].map(human => ({ seed, human })));
const candidate = () => core("./midway-edition-sample.cjs").fixtures()("candidate");
const reference = () => core("../tests/midway-v07-reference-engine.cjs");

function start(engine, { seed, human }) {
  const state = engine.create({ human, computerSide: engine.other(human), demo: false });
  state.randomState = seed;
  assert.ok(engine.start(state));
  return state;
}

function totals(state) {
  const counts = { jp: 0, us: 0 };
  for (const flight of Object.values(state.flights)) counts[flight.side] += flight.count;
  return [counts.jp, counts.us];
}

function run(engine, input) {
  const state = start(engine, input);
  const initial = totals(state);
  const times = [];
  global.gc();
  const baseline = process.memoryUsage().heapUsed;
  let high = baseline;
  for (let step = 1; step <= 1680; step++) {
    const begin = performance.now();
    engine.tick(state);
    times.push((performance.now() - begin) * 1000);
    if (step % 4 === 0) high = Math.max(high, process.memoryUsage().heapUsed);
    assert.equal(state.time, step / 4);
  }
  assert.equal(state.phase, "end");
  global.gc();
  const retained = process.memoryUsage().heapUsed - baseline;
  const losses = totals(state).map((count, i) => initial[i] - count);
  const next = engine.attachRandom({ randomState: state.randomState }).rng();
  return { ...input, losses, next, scores: [state.results.jp, state.results.us],
    high: high - baseline, retained, times };
}

function measure(key) {
  // Separate heaps. Warm up on the same game and discard it for both engines.
  const engine = key === "core" ? candidate() : reference();
  run(engine, inputs[0]);
  const games = inputs.map(input => run(engine, input));
  const times = games.flatMap(g => g.times).sort((a, b) => a - b);
  const maximum = key => Math.max(...games.map(g => g[key]));
  return { engine: key, ticks: times.length, medianUs: (times[times.length / 2 - 1] + times[times.length / 2]) / 2,
    p95Us: times[Math.ceil(times.length * 0.95) - 1],
    maxSampleDelta: maximum("high"), maxRetainedDelta: maximum("retained"),
    results: games.map(({ times, high, retained, ...game }) => game) };
}

function compare(a, b, input) {
  const left = start(a, input), right = start(b, input);
  const first = {};
  let i = 0, j = 0, issued = 0;
  const next = (m, s) => m.attachRandom({ randomState: s.randomState }).rng();
  const orders = (s, offset) => s.audit.slice(offset).filter(e => e.kind === "order");
  for (let step = 1; step <= 1680; step++) {
    a.tick(left);
    b.tick(right);
    const t = step / 4;
    assert.equal(left.time, t);
    assert.equal(right.time, t);
    assert.equal(left.randomState, right.randomState);
    assert.equal(next(a, left), next(b, right));
    const l = orders(left, i), r = orders(right, j);
    issued += l.length;
    i = left.audit.length;
    j = right.audit.length;
    // Compare values across VM contexts without comparing their prototypes.
    if (!first.action && (l.length || r.length)) {
      if (!isDeepStrictEqual(structuredClone(l), structuredClone(r))) first.action = { t, l, r };
    }
    assert.equal(Object.keys(left.flights).length, Object.keys(right.flights).length);
    assert.equal(Object.keys(left.bases).length, Object.keys(right.bases).length);
    for (const [id, g] of Object.entries(left.flights)) {
      const h = right.flights[id];
      assert.equal(g.count, h.count);
      if (g.order?.kind !== h.order?.kind || g.order?.target !== h.order?.target)
        first.order ??= [t, id, g.order?.kind, h.order?.kind, g.order?.target, h.order?.target];
      if (g.state !== h.state || g.base !== h.base || g.home !== h.home || g.until !== h.until)
        first.status ??= [t, id, g.state, h.state, g.base, h.base, g.home, h.home, g.until, h.until];
    }
    for (const [id, base] of Object.entries(left.bases)) {
      assert.equal(base.hp, right.bases[id].hp);
      assert.equal(base.installations, right.bases[id].installations);
    }
  }
  assert.deepEqual(totals(left), totals(right));
  assert.deepEqual(structuredClone(left.results), structuredClone(right.results));
  assert.ok(issued > 0);
  console.log(JSON.stringify({ ...input, issued, first }));
}

const mode = process.argv[2];
if (mode) {
  assert.ok(["core", "html"].includes(mode));
  console.log(JSON.stringify(measure(mode)));
} else {
  const results = ["core", "html"].map(key => {
    const output = execFileSync(process.execPath, ["--expose-gc", __filename, key],
      { encoding: "utf8", windowsHide: true });
    const data = JSON.parse(output);
    console.log(JSON.stringify(data));
    return data.results;
  });
  assert.deepEqual(results[0], results[1]);
  const a = candidate(), b = reference();
  for (const input of inputs) compare(a, b, input);
}
