const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { createHash } = require("node:crypto");
const { test } = require("node:test");
const { execFileSync } = require("node:child_process");
const { captureMatches } = require("./e01.cjs");
const { root, chromium, executablePath, fixture, output } = require("./fixture.cjs");
const expected = require("./traces.json");
const comparison = require("./comparison.json");
// Read the audited Git object directly, even in a CRLF checkout.
const source = execFileSync("git", ["cat-file", "blob", "5a5550ce98019eaea69ff3766c5f40f0a3d224cb"],
  { cwd: __dirname, maxBuffer: 2_000_000 });
const digest = value => createHash("sha256").update(value).digest("hex");
assert.equal(digest(source), "b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9");
const marker = "  requestAnimationFrame(frame);\n})();";
// Drive frame() explicitly for the deadline tick, without a second animation loop.
const html = source.toString("utf8").replace(marker, `
  window.baseline = {
    init(side) {
      $("language").value = "en";
      $("language").dispatchEvent(new Event("change"));
      $("side").value = side; init(); game.randomState = 1642;
    },
    start() { $("start").click(); paused = true; },
    step() { M.tick(game); captureFrame(); },
    draw() { renderPanels(); renderMap(); },
    contacts() { $("tab-contacts").click(); },
    select(ids) { selection = new Set(ids); renderPanels(); },
    plan({ ids, target, time }) {
      while (game.phase === "play" && game.time < time) this.step();
      this.select(ids);
      action("coordAttack");
      const {x,y} = game.bases[game.flights[ids[0]].base].pos;
      coordinationDraft.point = { x: x + 12, y };
      if (!coordinatedObjective(target)) throw Error("No valid coordinated target");
      return { ...coordinationDraft, ...M.coordinatedForecast(game, game.human, coordinationDraft) };
    },
    deadline() {
      const plan = game.coordinated[0];
      while (game.phase === "play" && game.time < plan.deadline - .25) this.step();
      if (plan.awaiting) throw Error("Early decision");
      paused = false;
      for (let i = 0; i < 30 && !paused; i++) frame(lastFrame + 200);
      this.draw();
      return { time: game.time, paused, awaiting: plan.awaiting,
        present: M.coordinatedMembers(game, plan).present.map(g => g.id),
        event: game.events[game.human].find(e => e.key === "evCoordDeadline" && e.time === game.time)?.args };
    },
    outcome(id) {
      const plan = game.coordinated[0], group = game.flights[id];
      return { time: game.time, remaining: game.coordinated.length, deadline: plan?.deadline,
        awaiting: plan?.awaiting, order: group.order?.kind, target: group.order?.target,
        wave: group.order?.coordinatedWave, returning: group.elements.every(e => e.returning),
        event: game.events[game.human].find(e => /evCoord(Cancel|Proceed)/.test(e.key))?.key };
    },
    orderDraft() {
      selection = new Set([game.human === "us" ? "enterprise" : "akagi"]);
      mode = "route";
      const {x,y} = game.bases[[...selection][0]].pos;
      draft = [{x:x+12,y}];
      return {selection:[...selection],mode,draft};
    },
    incomplete() {
      const ids = game.human === "us" ? ["enterprise-sbd-1","enterprise-sbd-2"] : ["akagi-val-1","akagi-val-2"];
      const target = game.human === "us" ? "akagi" : "midway";
      const point = {...game.bases[game.flights[ids[0]].base].pos};
      const id = "baseline";
      for (const key of ids) game.flights[key].order = {kind:"attack",target,coordination:id};
      game.coordinated = [{id,wave:1,side:game.human,ids,target,point,route:[],deadline:game.time,awaiting:true}];
      return {ids,target,point,present:M.coordinatedMembers(game,game.coordinated[0]).present.length};
    },
    replay() { $("replay-toggle").click(); },
    data() {
      return { side: game.human, phase: game.phase, time: game.time, result: game.results,
        contacts: Object.keys(game.intel[game.human]), frames: history.length, replayIndex,
        scouts: Object.values(game.flights).filter(g => /midway-pby-[12]|tone-e13a-2/.test(g.id))
          .map(g => ({id:g.id,state:g.state, firstLaunchAt:g.firstLaunchAt, elements:g.elements.map(e=>({status:e.status,kind:e.kind}))})) };
    },
  };
})();`).replace("    requestAnimationFrame(frame);", "");
assert.ok(html.includes("window.baseline =") && !html.includes("requestAnimationFrame(frame)"));
const instrumented = path.join(output, "standalone-capture.html");
fs.writeFileSync(instrumented, html);

test("Capture the pinned standalone and E01 baselines", async t => {
  const size = { width: 1440, height: 900 };
  t.diagnostic("Local output: " + output);
  const chrome = await chromium.launch({ executablePath });
  t.after(() => chrome.close());
  const trace = { sourceSha256: digest(source), chrome: chrome.version(), viewport: size, deviceScaleFactor: 1,
    language: "en", camera: "default", seed: 1642, decisions: {} };
  const cases = {};
  const save = (file, value) => fs.writeFileSync(path.join(output, file), JSON.stringify(value, null, 2) + "\n");
  const errors = [];
  const page = await chrome.newPage({ viewport: size, deviceScaleFactor: 1 });
  page.on("pageerror", e => errors.push(e.message));
  for (const side of ["us", "jp"]) {
    await page.goto(pathToFileURL(instrumented).href);
    await page.evaluate(side => baseline.init(side), side);
    const runs = cases["v07-" + side] = {};
    async function capture(name) {
      await page.evaluate(() => baseline.draw());
      await page.screenshot({path: path.join(output, "v07-" + side + "-" + name + ".jpg"), type:"jpeg", quality:78});
      runs[name] = await page.evaluate(() => baseline.data());
    }
    await capture("setup");
    await page.evaluate(() => baseline.start());
    await capture("live");
    if (side === "us") {
      const scouts = runs.live.scouts;
      await page.click("#zoom-in");
      assert.deepEqual(await page.evaluate(() => baseline.data().scouts), scouts);
      await page.click("#zoom-reset");
      assert.deepEqual(await page.evaluate(() => baseline.data().scouts), scouts);
    }
    const contact = await page.evaluate(() => {
      while (baseline.data().phase === "play" && !baseline.data().contacts.length) baseline.step();
      baseline.contacts();
      return baseline.data();
    });
    if (contact.phase === "play") await capture("contact");
    await page.evaluate(() => { while (baseline.data().phase === "play") baseline.step(); });
    await capture("end");
    await page.evaluate(() => baseline.replay());
    await capture("replay");
    assert.equal(runs.end.phase, "end");
    assert.equal(runs.replay.replayIndex, 0);
    await page.evaluate(side => {baseline.init(side); baseline.start();}, side);
    const draft = await page.evaluate(() => baseline.orderDraft());
    await capture("order");
    runs.order.input = draft;
    await page.evaluate(side => {baseline.init(side); baseline.start();}, side);
    const incomplete = await page.evaluate(() => baseline.incomplete());
    await capture("incomplete");
    runs.incomplete.input = incomplete;
    assert.ok(await page.locator("#coord-status [data-decision=cancel]").isVisible());
    assert.deepEqual(JSON.parse(JSON.stringify(runs)), expected.cases["v07-" + side]);
    trace.decisions[side] = await decisions(page, side);
  }
  await page.close();
  assert.deepEqual(JSON.parse(JSON.stringify(trace.decisions)), comparison.decisions);
  assert.deepEqual(errors, []);
  const service = await fixture(t);
  const cookie = await service.login("host");
  const [name, value] = cookie.split(/=(.*)/s);
  const context = await chrome.newContext({ viewport:size, deviceScaleFactor:1, locale:"en-US" });
  context.on("weberror", e => errors.push(e.error().message));
  await context.addCookies([{ name, value, url:service.origin }]);
  const board = await context.newPage();
  for (const mode of ["demo", "ai", "pvp"]) {
    const { data } = await service.request("/pilot/api/partidas", cookie,
      { scenarioId:"midway-1942", mode, side:"us", speed:1 }, 201);
    assert.ok(data.id);
    const api = "/pilot/api/partida/" + data.id;
    const { data: snapshot } = await service.request(api + "/estado", cookie);
    const room = cases["e01-" + mode] = { created:true, scenario:snapshot.scenario, definition:snapshot.definition };
    assert.equal(snapshot.scenario.version, 4);
    assert.equal(snapshot.scenario.rulesVersion, 3);
    assert.deepEqual(snapshot.definition, expected.cases["e01-" + mode].definition);
    await board.goto(service.origin + "/pilot/partida/" + data.id + "?scenarioId=midway-1942");
    const start = board.locator("#start");
    await start.waitFor();
    await board.screenshot({path:path.join(output,"e01-" + mode + "-setup.jpg"),type:"jpeg",quality:78});
    room.board = await board.title();
    assert.equal(room.board, expected.cases["e01-" + mode].board);
  }
  save("cases.json", cases);
  await context.close();
  await service.stop();
  trace.matches = await captureMatches({ service: await fixture(t), chrome, size, output, root, errors });
  save("comparison.json", trace);
  assert.deepEqual(JSON.parse(JSON.stringify(trace.matches)), comparison.matches);
  assert.deepEqual(errors, []);
});

async function decisions(page, side) {
  const input = side === "us"
    ? { ids: ["enterprise-sbd-1", "hornet-sbd-1"], target: "chikuma", time: 50.5 }
    : { ids: ["akagi-val-1", "kaga-val-1"], target: "midway", time: 0 };
  const [leader, missing] = input.ids;
  const decision = choice => page.locator("#coord-status [data-decision=" + choice + "]");
  const outcome = () => page.evaluate(id => baseline.outcome(id), leader);
  const record = { input, cancelBeforeLaunch: missing };
  // Independent runs so the second decision never reuses a resolved plan.
  for (const choice of ["proceed", "cancel"]) {
    await page.evaluate(side => { baseline.init(side); baseline.start(); }, side);
    const plan = await page.evaluate(input => baseline.plan(input), input);
    assert.ok(plan.valid);
    await page.click("#actions [data-key=coordConfirm]");
    await page.evaluate(id => baseline.select([id]), missing);
    await page.click("#actions [data-key=cancel]");
    const first = await page.evaluate(() => baseline.deadline());
    assert.deepEqual(first, { time: plan.deadline, paused: true, awaiting: true, present: [leader], event: [1, 1] });
    for (const button of ["proceed", "cancel"]) assert.ok(await decision(button).isEnabled());
    assert.equal(await decision("wait").isEnabled(), side === "jp");
    if (choice === "proceed") {
      record.plan = plan;
      record.first = first;
      record.waitEnabled = await decision("wait").isEnabled();
      await page.screenshot({path: path.join(output, "v07-" + side + "-decision.jpg"), type:"jpeg", quality:78});
    }
    if (choice === "proceed" && record.waitEnabled) {
      await decision("wait").click();
      record.wait = await outcome();
      assert.equal(record.wait.awaiting, false);
      assert.equal(record.wait.deadline, first.time + 5);
      record.second = await page.evaluate(() => baseline.deadline());
      assert.deepEqual(record.second, { ...first, time: first.time + 5 });
    }
    await decision(choice).click();
    const result = record[choice] = await outcome();
    assert.equal(result.remaining, 0);
    assert.ok(await decision(choice).isHidden());
    if (choice === "proceed") {
      assert.equal(result.event, "evCoordProceed");
      assert.equal(result.order, "attack");
      assert.equal(result.target, input.target);
      assert.equal(result.wave, side + "-1");
    } else {
      assert.equal(result.event, "evCoordCancel");
      assert.equal(result.order, "return");
      assert.ok(result.returning);
    }
  }
  return record;
}
