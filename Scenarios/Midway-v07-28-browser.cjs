"use strict";

// Cross-repository rehearsal. The existing M07-12 child supplies the private
// 6/5 catalog, seed 1642 and a synthetic radar contact in PvP. No server patch.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require("playwright");
const axe = require("axe-core");
const core = path.resolve(process.env.CORE_DIR || path.join(__dirname, "../../Core"));
const { localServer, midway } = require(path.join(core, "tests/scenario-fixture.cjs"));
const { completedReplay, replayTime } = require(path.join(core, "interface/web/v07/replay.js"));
const definition = "1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2";
const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const other = side => side === "jp" ? "us" : "jp";
const note = side => "Private bearing for " + side;
const fighter = { jp: "akagi-zero-1", us: "yorktown-wildcat-1" };
const output = process.env.M07_BOARD_OUTPUT;
const key = name => '[data-key="' + name + '"]';
const scores = { demo: { us: [50, 20], jp: [0, 20] }, ai: { us: [33, 20], jp: [0, 51] },
  pvp: { us: [0, 20], jp: [0, 20] } };

function privateView(state, side) {
  const { game } = state;
  assert.equal(state.definition.sha256, definition);
  assert.deepEqual([state.scenario.version, state.scenario.rulesVersion], [6, 5]);
  assert.equal(game.human, side);
  assert.deepEqual(Object.keys(game.events), [side]);
  assert.deepEqual(Object.keys(game.intel), [side]);
  assert.ok(Object.values(game.flights).every(g => g.side === side));
  assert.ok(Object.values(game.bases).every(b => b.side === side || b.id === "midway"));
  if (side === "jp") assert.equal(game.bases.midway.runways, undefined);
  assert.ok(Object.keys(game.intel[side]).every(id => /^c-[a-f0-9]{32}$/.test(id)));
  const wire = JSON.stringify(state);
  assert.ok(!wire.includes(note(other(side))));
  assert.ok(!/"(randomState|rng|secret|seats|players|engagements|history|audit|frames|reports|computerSide|visualSince|confusionAt|nextAI)":/.test(wire));
  if (game.phase !== "end") {
    assert.equal(game.results, null);
    assert.ok(!wire.includes(fighter[other(side)]));
  }
  return state;
}

async function order(page, selector) {
  const [response] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/orden")),
    page.locator(selector).press("Enter")
  ]);
  assert.equal(response.status(), 200);
  return response.json();
}

async function launch(page, side) {
  const id = fighter[side], row = page.locator('[data-unit="' + id + '"]');
  await page.click("#tab-units");
  if (await row.isHidden()) {
    const base = await row.getAttribute("data-base");
    await page.locator('[data-base="' + base + '"] .base-toggle').click();
  }
  await row.click();
  await page.click(key("route"));
  const x = side === "jp" ? 130 : 250;
  await page.fill(".order-point [name=X]", String(x));
  await page.fill(".order-point [name=Y]", "110");
  await page.click(".order-point button");
  const reply = await order(page, key("confirm"));
  assert.deepEqual(reply.accepted, [id]);
  assert.deepEqual(reply.game.flights[id].order.route, [{ x, y: 110 }]);
}

async function capture(page, name) {
  if (output) await page.screenshot({ path: path.join(output, "m28-" + name + ".png"), fullPage: true });
}

async function accessibility(page) {
  await page.evaluate(axe.source);
  const findings = await page.evaluate(async () => {
    const rules = ["button-name", "select-name", "label", "color-contrast", "aria-valid-attr-value"];
    const { violations } = await window.axe.run(document, { runOnly: { type: "rule", values: rules } });
    return violations.map(v => [v.id, v.nodes.map(n => n.target)]);
  });
  assert.deepEqual(findings, []);
  assert.equal(await page.getAttribute("#room-status", "role"), "status");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

async function message(page, peer, side) {
  const text = "Ready " + side;
  await page.locator("#chat-toggle").press("Enter");
  await page.fill("#chat-input", text);
  const [reply] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/chat")),
    page.locator("#chat-input").press("Enter")
  ]);
  assert.equal(reply.status(), 200);
  await peer.locator("#chat-preview").filter({ hasText: text }).waitFor();
  await page.locator("#chat-input").press("Escape");
  assert.ok(await page.locator("#chat-toggle").evaluate(el => el === document.activeElement));
}

async function inspect(page, side, end, label, organized) {
  await page.locator("#replay-toggle:enabled").waitFor();
  const [response] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/repeticion")),
    page.click("#replay-toggle")
  ]);
  assert.equal(response.status(), 200);
  // Full replays can exceed the DevTools response cache. Use this same
  // browser context's credentials for the independent payload comparison.
  const replay = await page.request.get(response.url(), { maxRedirects: 0 });
  assert.equal(replay.status(), 200);
  const payload = await replay.json();
  await replay.dispose();
  const data = completedReplay(payload, end);
  assert.ok(!JSON.stringify(payload).includes("Private bearing for"));
  const setup = Number(organized);
  assert.equal(data.frames.length, end.game.time + 1 + setup);
  assert.equal(data.frames[0].time, 0);
  assert.ok(data.frames.slice(setup).every((f, index) => f.time === index));
  assert.ok(!/"(chat|privateChart|notes|players|secret|randomState|epoch|roomId|audit)":/.test(JSON.stringify(data)));
  const view = page.frameLocator("#battle-review iframe");
  await view.locator("#replay-position").waitFor();
  assert.equal(await view.locator("#replay-view").inputValue(), side);
  assert.equal(await view.locator("#replay-time").textContent(), "04:30:00");
  await view.locator("#replay-last").click();
  assert.equal(await view.locator("#replay-time").textContent(), replayTime(end.game.time));
  for (const perspective of [side, other(side), "all"]) {
    await view.locator("#replay-view").selectOption(perspective);
    for (const team of ["jp", "us"]) {
      const base = team === "jp" ? "akagi" : "yorktown";
      const expected = perspective === team || perspective === "all";
      const exists = data.frames.at(-1).ships.some(s => s.id === base);
      assert.equal(await view.locator('[data-unit="' + base + '"]').count(), Number(expected && exists));
    }
    assert.equal(await view.locator("#actions button:visible").count(), 0);
    assert.ok(await view.locator("#map-chat").isHidden());
    await capture(page, label + "-" + perspective);
  }
  return { frames: data.frames.length, reports: data.reports.length, digest: digest(payload) };
}

async function game(t, mode, host, touch, organized = false) {
  const pvp = mode === "pvp", limit = mode === "demo" ? 360 : 420;
  const prefix = organized ? "organized-" : "";
  const players = pvp ? [host, other(host)] : [host];
  let step;
  const server = await localServer(t, {
    serverFile: path.join(core, "tests/fixtures/m07-12-room.cjs"),
    prepare({ root }) {
      step = path.join(root, "ticks");
      return { settings: { MIDWAY_V07_REFERENCE_ASSETS: "1", M07_STEP: step,
        ...(organized ? { MIDWAY_PILOT_ORGANIZATION: "1", MIDWAY_PILOT_GROUPING: "1" } : {}),
        M07_TEST_CLOCK: path.join(__dirname, "Midway-v07-baseline/server-clock.cjs") } };
    }
  });
  const cookies = { [host]: await server.login("host") };
  const { data: { id } } = await server.request("/pilot/api/partidas", cookies[host],
    { scenarioId: midway, mode, side: host, speed: 4 }, 201);
  const api = "/pilot/api/partida/" + id;
  const read = async side => privateView((await server.request(api + "/estado", cookies[side])).data, side);
  if (pvp) {
    cookies[other(host)] = await server.login("one");
    await server.request(api + "/entrar", cookies[other(host)], { invite: (await read(host)).invite });
  }
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  const errors = [], pages = {};
  t.after(async () => { await browser.close(); assert.deepEqual(errors, []); });
  async function open(side) {
    const mobile = side === touch;
    const page = await browser.newPage({ locale: "en-US", serviceWorkers: "block", hasTouch: mobile,
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 } });
    page.setDefaultTimeout(15000);
    page.on("pageerror", e => errors.push(e.name));
    await page.context().route(url => /^https?:$/.test(url.protocol) && url.origin !== server.origin,
      route => { errors.push("foreign request"); return route.abort(); });
    const [name, value] = cookies[side].split("=");
    await page.context().addCookies([{ name, value, url: server.origin }]);
    await page.goto(server.origin + "/pilot/partida/" + id + "?scenarioId=" + midway);
    await page.locator("#map").waitFor();
    await page.selectOption("#language", "en");
    assert.equal(await page.inputValue("#side"), side);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    pages[side] = page;
  }
  for (const side of players) {
    await open(side);
    if (side === host) await accessibility(pages[side]);
    await server.request(api + "/repeticion", cookies[side], undefined, 403);
    const started = await order(pages[side], "#start");
    assert.equal(started.game.phase, pvp && side === host ? "setup" : "play");
    assert.equal(started.board.limitMinutes, limit);
  }

  // At speed 4 each simulated minute takes 50 server intervals. Poll between
  // batches so both leases stay current without changing the presence clock.
  async function advance(minutes) {
    fs.writeFileSync(step + ".tmp", String(50 * minutes));
    fs.renameSync(step + ".tmp", step);
    for (let i = 0; fs.existsSync(step) && i < 1000; i++) await delay(10);
    assert.ok(!fs.existsSync(step), "clock batch stalled");
    const states = await Promise.all(players.map(read));
    assert.ok(states.every(s => !s.paused && s.game.time === states[0].game.time));
    return states;
  }
  if (pvp) {
    const guest = other(host);
    await message(pages[host], pages[guest], host);
    await message(pages[guest], pages[host], guest);
    await capture(pages[touch], prefix + "chat-" + host + "-" + touch);
    for (const side of players) {
      await pages[side].locator("#pause:enabled").waitFor();
      if (side === touch) {
        await pages[side].tap("#zoom-in");
        await pages[side].tap("#zoom-reset");
      }
      await launch(pages[side], side);
    }
    const proposal = await order(pages[host], "#pause");
    assert.equal(proposal.pauseVote, host);
    assert.equal(proposal.paused, false);
    await pages[guest].locator("#decline").waitFor();
    const [moving] = await advance(2);
    assert.ok(moving.game.time > 0);
    assert.equal((await order(pages[guest], "#decline")).pauseVote, null);
    await pages[guest].context().setOffline(true);
    await pages[guest].locator("#room-status").filter({ hasText: /Reconnecting/ }).waitFor();
    assert.ok(await pages[guest].isDisabled("#pause"));
    assert.ok(await pages[guest].isDisabled("#save-game"));
    assert.ok(!await pages[guest].locator("#chat-input").isEditable());
    await capture(pages[guest], prefix + "offline-" + guest + "-" + touch);
    await pages[guest].context().setOffline(false);
    await pages[guest].locator("#pause:enabled").waitFor();
    const saved = {};
    for (const side of players) {
      const page = pages[side];
      await page.click("#toggle-map-notes");
      await page.click("#place-map-note");
      await page.locator("#map").click({ position: { x: 155, y: 160 } });
      await page.fill("#note-input", note(side));
      await page.click("#note-editor button[type=submit]");
      const [checkpoint] = await Promise.all([
        page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/checkpoint")),
        page.click("#save-game")
      ]);
      assert.equal(checkpoint.status(), 200);
      saved[side] = await read(side);
      assert.deepEqual(saved[side].privateChart.notes.map(n => n.text), [note(side)]);
      await read(other(side));
      await page.context().close();
    }
    await server.start();
    for (const side of players) {
      await open(side);
      const back = await read(side);
      assert.ok(back.waitingForResume && back.paused);
      assert.deepEqual(back.chat, []);
      assert.notEqual(back.epoch, saved[side].epoch);
      assert.equal(back.revision, saved[side].revision);
      assert.equal(digest(back.game), digest(saved[side].game));
      assert.deepEqual(back.privateChart, saved[side].privateChart);
      assert.equal(back.chartRevision, saved[side].chartRevision);
      assert.equal(await pages[side].locator("#actions button:enabled").count(), 0);
      await pages[side].click("#toggle-map-notes");
      await pages[side].click("#note-list button");
      assert.equal(await pages[side].textContent("#note-text"), note(side));
      await capture(pages[side], prefix + "recovered-" + host + "-" + side + "-" + touch);
      await pages[side].click("#toggle-map-notes");
    }
    await pages[guest].locator("#pause:enabled").waitFor();
    assert.equal((await order(pages[guest], "#pause")).paused, true);
    await pages[host].locator("#decline").waitFor();
    assert.equal((await order(pages[host], "#pause")).paused, false);
    for (const side of players) {
      const { chat } = await read(side);
      assert.deepEqual(chat.map(m => [m.seq, m.side, m.text]), [[1, host, "Ready " + host], [2, guest, "Ready " + guest]]);
    }
  }
  let end;
  for (let n = 0; n < limit / 20 + 1; n++) {
    end = await advance(20);
    if (end[0].game.phase === "end") break;
  }
  const { time, phase, results } = end[0].game;
  assert.equal(phase, "end");
  assert.equal(time, limit);
  assert.deepEqual([results.jp, results.us], scores[mode][host]);
  assert.equal(results.winner, results.jp > results.us ? "jp" : "us");
  let replay;
  for (const [index, side] of players.entries()) {
    const page = pages[side], label = prefix + [mode, host, side, side === touch ? "mobile" : "desktop"].join("-");
    assert.deepEqual(end[index].game.results, results);
    await page.locator("#result").waitFor();
    assert.ok((await page.textContent("#result")).endsWith("Japan " + results.jp + " · United States " + results.us));
    await capture(page, label + "-end");
    const reviewed = await inspect(page, side, end[index], label, organized);
    if (replay) assert.deepEqual(reviewed, replay);
    replay = reviewed;
  }
  t.diagnostic(JSON.stringify({ mode, host, touch, organized, time, jp: results.jp, us: results.us, winner: results.winner,
    frames: replay.frames, reports: replay.reports, clients: players.length }));
}

for (const mode of ["demo", "ai", "pvp"]) for (const host of ["us", "jp"]) {
  for (const touch of mode === "pvp" ? ["us", "jp"] : [host === "jp" ? "jp" : null]) {
    test("6/5 " + mode + " hosted by " + host + (touch ? " with touch on " + touch : " on desktop"),
      { timeout: 180000 }, t => game(t, mode, host, touch));
  }
  if (mode === "pvp") {
    test("6/5 organized PvP hosted by " + host + " with touch on " + other(host),
      { timeout: 180000 }, t => game(t, mode, host, other(host), true));
  }
}
