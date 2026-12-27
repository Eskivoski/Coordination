"use strict";
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { serialize, deserialize } = require("node:v8");
const { setTimeout: delay } = require("node:timers/promises");

const definition = require("./traces.json").cases["e01-ai"].definition;
const expected = require("./comparison.json").matches;

async function captureMatches({ service, chrome, size, output, root, errors }) {
  const cookie = await service.login("host");
  const rooms = {}, orders = {};
  for (const side of ["us", "jp"]) {
    for (const pair of [rooms, orders]) {
      const { data } = await service.request("/pilot/api/partidas", cookie,
        { scenarioId: "midway-1942", mode: "ai", side, speed: 4 }, 201);
      pair[side] = data.id;
    }
  }
  await service.stop();
  for (const id of [...Object.values(rooms), ...Object.values(orders)]) {
    const file = path.join(service.saves, id + ".bin");
    const save = deserialize(fs.readFileSync(file));
    assert.equal(save.state.phase, "setup");
    assert.equal(save.state.time, 0);
    save.state.randomState = 1642;
    fs.writeFileSync(file, serialize(save));
  }
  const step = path.join(service.root, "step");
  service.overrides.M07_SERVER = path.join(root, "Core/server/server.cjs");
  service.overrides.M07_STEP = step;
  await service.start({ coreServer: path.join(__dirname, "server-clock.cjs") });

  const context = await chrome.newContext({ viewport: size, deviceScaleFactor: 1, locale: "en-US" });
  context.on("weberror", e => errors.push(e.error().message));
  const [name, value] = cookie.split(/=(.*)/s);
  await context.addCookies([{ name, value, url: service.origin }]);
  const matches = {}, players = [];
  const board = id => service.origin + "/pilot/partida/" + id + "?scenarioId=midway-1942";
  for (const side of ["us", "jp"]) {
    const { seen: contact, unitType: type } = expected[side].contact[0];
    const page = await context.newPage();
    const shot = moment => page.screenshot({path: path.join(output, "e01-" + side + "-" + moment + ".jpg"),
      type: "jpeg", quality: 78 });
    const id = rooms[side];
    const api = "/pilot/api/partida/" + id;
    const state = async () => (await service.request(api + "/estado", cookie)).data;
    let intervals = 0;
    async function advance(time) {
      // At 4x and SCALE 3, 50 service intervals advance a game minute.
      const target = Math.ceil(time * 50);
      fs.writeFileSync(step + ".tmp", String(target - intervals));
      fs.renameSync(step + ".tmp", step);
      const limit = Date.now() + 30000;
      while (fs.existsSync(step)) {
        assert.ok(Date.now() < limit, "Timed out waiting for the fixture clock");
        await delay(20);
      }
      intervals = target;
      const snapshot = await state();
      assert.equal(snapshot.game.time, time);
      assert.equal(snapshot.paused, false);
      return snapshot.game;
    }

    await page.goto(board(id));
    await page.locator("#start:enabled").waitFor();
    await page.locator(".new-game-link img").first().evaluate(img => img.decode());
    const setup = await state();
    assert.equal(setup.game.human, side);
    assert.equal(setup.game.phase, "setup");
    assert.equal(setup.scenario.version, 4);
    assert.equal(setup.scenario.rulesVersion, 3);
    assert.deepEqual(setup.definition, definition);
    await shot("setup");
    await page.click("#start");
    await page.locator("#setup").waitFor({ state: "hidden" });
    const { game } = await state();
    assert.equal(game.time, 0);
    assert.equal(game.phase, "play");
    const run = matches[side] = { scenario: setup.scenario, definition, mode: setup.mode, speed: setup.speed,
      actions: ["ready"], opening: [] };
    const scouts = side === "us" ? ["midway-pby-1", "midway-pby-2"] : ["tone-e13a-2"];
    for (const key of scouts) {
      const { state, firstLaunchAt, elements } = game.flights[key];
      const searches = elements.filter(e => e.kind === "search" && e.status === "air").length;
      assert.equal(state, side === "us" ? "air" : "ready");
      if (side === "us") assert.ok(searches > 0);
      else assert.equal(firstLaunchAt, 30);
      run.opening.push({ id: key, state, searches, firstLaunchAt });
    }
    await shot("live");
    await page.click("#close-selection");

    const before = await advance(contact - .25);
    assert.deepEqual(before.intel[side], {});
    const sighting = await advance(contact);
    const contacts = Object.values(sighting.intel[side]);
    assert.equal(contacts[0].unitType, type);
    assert.equal(contacts[0].seen, contact);
    run.contact = contacts.map(({ seen, kind, source, unitType, live }) => ({ seen, kind, source, unitType, live }));
    await page.click("#tab-contacts");
    await page.locator("#contact-list button").first().waitFor();
    await shot("contact");
    for (let time = 60; time < 420; time += 30) await advance(time);
    const end = await advance(420);
    assert.equal(end.phase, "end");
    assert.deepEqual(end.results, expected[side].end.results);
    run.end = { time: end.time, results: end.results, intervals };
    await page.locator("#result .result").waitFor();
    await shot("end");

    // The full response exceeds Chrome's inspector cache. Read it directly
    // from the authenticated endpoint and exercise the browser independently.
    const { data: replay } = await service.request(api + "/repeticion", cookie);
    assert.deepEqual(replay.definition, definition);
    assert.deepEqual(replay.scenario, setup.scenario);
    const { frames, reports, audit } = replay;
    assert.deepEqual(frames.map(f => f.time), Array.from({ length: 421 }, (_, i) => i));
    assert.equal(frames.find(f => f.contacts[side].length).time, contact);
    assert.ok(!audit.some(event => event.side === side));
    const toneLaunch = frames.find(f => f.flights.some(g => g.id === "tone-e13a-2" && g.state === "air")).time;
    assert.equal(toneLaunch, 30);
    const body = JSON.stringify({ scenario: setup.scenario, definition, frames, reports, audit }) + "\n";
    fs.writeFileSync(path.join(output, "e01-" + side + "-full.json"), body);
    run.replay = { frames: frames.length, toneLaunch, sha256: createHash("sha256").update(body).digest("hex") };
    assert.equal(run.replay.sha256, expected[side].replay.sha256);
    await page.click("#replay-toggle");
    const slider = page.locator("#replay-position");
    await slider.waitFor();
    assert.equal(await slider.inputValue(), "0");
    assert.equal(await slider.getAttribute("max"), "420");
    assert.equal(await page.inputValue("#replay-view"), side);
    await shot("replay");
    players.push({ page, run });
  }
  // Both full matches are over. No further service ticks or course changes
  // can affect their results. Exercise the order controls in separate rooms.
  for (const side of ["us", "jp"]) {
    const page = await context.newPage();
    await page.goto(board(orders[side]));
    await page.click("#start");
    await page.locator("#setup").waitFor({ state: "hidden" });
    const api = "/pilot/api/partida/" + orders[side];
    const { data: { game } } = await service.request(api + "/estado", cookie);
    const carrier = expected[side].orderRoom.carrier;
    const order = await courseDraft(page, carrier, game.bases[carrier].pos, output, side);
    const { data } = await service.request(api + "/estado", cookie);
    assert.equal(data.game.time, 0);
    assert.deepEqual(data.game.bases[carrier].route, order.draft);
    matches[side].orderRoom = { ...order, accepted: true };
    await page.close();
  }
  await Promise.all(players.map(async ({ page, run }) => {
    // Let Chrome play the whole four-minute replay without seeking.
    assert.equal(await page.inputValue("#replay-speed"), "4");
    assert.equal(await page.textContent("#replay-time"), "04:30:00");
    await page.click("#replay-play");
    await page.waitForFunction(() => document.getElementById("replay-position").value === "420",
      null, { timeout: 360_000 });
    run.replay.finalClock = await page.textContent("#replay-time");
    assert.equal(run.replay.finalClock, "11:30:00");
  }));
  await context.close();
  return matches;
}

async function courseDraft(page, carrier, origin, output, side) {
  const point = { x: origin.x + 12, y: origin.y };
  await page.click('.base-button[data-key="' + carrier + '"]');
  await page.click('#actions [data-key="route"]');
  await page.click('#actions [data-key="waypoint-coordinates"]');
  for (const [key, value] of Object.entries(point)) {
    await page.fill('#chart-point input[name="' + key + '"]', String(value));
  }
  await page.click("#chart-point-submit");
  await page.locator('#actions [data-key="confirm"]:enabled').waitFor();
  await page.screenshot({path: path.join(output, "e01-" + side + "-order.jpg"), type:"jpeg", quality:78});
  const [response] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/orden")),
    page.click('#actions [data-key="confirm"]')
  ]);
  assert.equal(response.status(), 200);
  return { carrier, origin, draft: [point] };
}

module.exports = { captureMatches };
