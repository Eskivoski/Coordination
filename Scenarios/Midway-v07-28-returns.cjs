"use strict";

// Render only the selected seat, including during an AI-controlled return.
// Capture the two bracketing replay frames at the normal whole-minute times.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createHmac } = require("node:crypto");
const { runInNewContext } = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const core = path.resolve(process.env.CORE_DIR || path.join(__dirname, "../../Core"));
const { localHost } = require(path.join(core, "tests/midway-v07-host.cjs"));
const { serverOperations, replayPayload } = require(path.join(core, "scripts/measure-midway-rooms.cjs"));
const { createMapPreview } = require(path.join(core, "server/adapters/midway-1942/simulation.cjs"));
const { projectCounters, projectClassifications } = require(path.join(core, "server/adapters/midway-1942/counters.cjs"));
const { projectReplay } = require(path.join(core, "interface/web/v07/replay.js"));
const { createRoomFormat } = require(path.join(core, "server/room-format.cjs"));
const context = createMapPreview(process.env.LIBRARY_DIR);
const M = context.engine;
const ops = serverOperations();
const capture = ops.capture(() => context);
const visible = ops.visible(() => context, projectCounters, projectClassifications, createHmac);
const metadata = createRoomFormat(context.scenario).metadata;
const kate = "kaga-kate-1";
const output = process.env.M07_BOARD_OUTPUT;

function start(seed, side) {
  const human = M.other(side);
  const state = M.create({ human, computerSide: side });
  state.randomState = seed;
  M.start(state);
  return { ...metadata, state, id: "c".repeat(24), history: [], secret: "local", mode: "ai", hostSide: human };
}

function live(room, side) {
  const game = visible(room, side);
  const { bases, flights, time, phase, events, airWaveRoutes, coordinated, midwayIntel } = game;
  return { ...metadata, roomId: room.id, epoch: 1, revision: 1, version: time * 4, side, phase, mode: "ai",
    ready: {}, clock: { time, limitMinutes: 420, scale: 3, speed: 4, speeds: [1, 2, 4], paused: false },
    map: M.MAP, zone: M.ZONES[side], capabilities: { flightProfile: true, missions: true, coordination: true },
    contacts: M.visibleContacts(Object.values(game.intel[side]), time), events: events[side], chat: [],
    bases, flights, coordinated, airWaveRoutes, midwayIntel, results: game.results };
}

async function board(t) {
  const origin = await localHost(t);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  const errors = [];
  t.after(async () => { await browser.close(); assert.deepEqual(errors, []); });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", e => errors.push(e.name));
  await page.route(url => /^https?:/.test(url.protocol) && (url.origin !== origin || url.pathname.includes("/api/")),
    route => { errors.push("unexpected request"); return route.abort(); });
  const definition = runInNewContext(context.clientScript + "\nMidwayUnitConfiguration");
  let review;
  return async (model, ids, expected, label) => {
    // Review has a separate document and no room identity or command port.
    if (review !== Boolean(model.replay)) {
      review = Boolean(model.replay);
      await page.goto(origin + "/index.html");
      await page.evaluate(async options => {
        document.getElementById("language").value = "en";
        window.view = await (await import("./board.js")).createBoard("./midway-v07-assets/", options);
      }, { definition, review });
    }
    await page.evaluate(seat => window.view.boardSnapshot(seat), model);
    for (const id of ids) {
      const row = page.locator('[data-unit="' + id + '"]');
      assert.equal(await row.count(), 1);
      const base = await row.getAttribute("data-base");
      if (await row.isHidden()) await page.locator('[data-base="' + base + '"] .base-toggle').click();
      assert.match(await row.innerText(), expected);
      await row.scrollIntoViewIfNeeded();
    }
    if (output && label) await page.screenshot({ path: path.join(output, label + ".png") });
  };
}

for (const [seed, minute] of [[13, 284], [1642, 380]]) {
  test("Kaga's returning element on both sides of recall, seed " + seed, async t => {
    const paint = await board(t);
    const room = start(seed, "jp");
    const s = room.state, distances = [];
    while (s.time < minute && s.phase === "play") M.tick(s);
    assert.equal(s.time, minute);
    for (let i = 0; i <= 4; i++) {
      if (i) M.tick(s);
      const g = s.flights[kate], e = g.elements[0];
      assert.deepEqual([g.order.kind, g.order.target, g.spent, e.kind, e.returning, e.landing],
        ["attack", "enterprise", true, "attack", true, "kaga"]);
      assert.equal(s.flights["kaga-kate-2"].order.kind, i ? "return" : "orbit");
      const b = s.bases.kaga.pos;
      const distance = Math.hypot(e.pos.x - b.x, e.pos.y - b.y);
      if (i) assert.ok(distance < distances.at(-1));
      distances.push(distance);
      const seat = live(room, "jp");
      assert.match(seat.flights[kate].order.target, /^c-[a-f0-9]{32}$/);
      assert.ok(!live(room, "us").flights[kate]);
      await paint(seat, [kate], /Returning/, i === 1 && "kaga-" + seed + "-live");
      if (Number.isInteger(s.time)) capture(room);
    }
    const payload = replayPayload(ops, { context: () => context }, room);
    assert.deepEqual(payload.frames.map(f => f.time), [minute, minute + 1]);
    for (const index of [0, 1]) {
      const replay = projectReplay(payload, index, "jp", 2);
      assert.equal(replay.flights[kate].airborne[0].returning, true);
      assert.ok(!projectReplay(payload, index, "us", 2).flights[kate]);
      await paint(replay, [kate], /Returning/, "kaga-" + seed + "-frame-" + replay.clock.time);
    }
    t.diagnostic(JSON.stringify({ seed, minute, distances }));
  });
}

test("Enterprise dive bombers are unavailable at 401.25 and in service at 420", async t => {
  const paint = await board(t);
  const room = start(1642, "us");
  const s = room.state;
  const ids = ["enterprise-sbd-1", "enterprise-sbd-2"];
  for (const time of [401.25, 420]) {
    while (s.time < time && s.phase === "play") M.tick(s);
    assert.equal(s.time, time);
    const seat = live(room, "us");
    const groups = ids.map(id => seat.flights[id]);
    assert.equal(groups[0].count + groups[1].count, 21);
    for (const g of groups) {
      assert.equal(g.home, "enterprise");
      if (time === 420) assert.deepEqual([g.state, g.base, g.until], ["service", "enterprise", 458.25]);
      else assert.deepEqual([g.state, g.elements[0].returning, g.elements[0].landing], ["air", true, "enterprise"]);
    }
    // The card rounds service up to whole minutes until five minutes remain.
    await paint(seat, ids, time === 420 ? /Rearming.*39 min/ : /Returning/, "enterprise-" + time);
  }
});
