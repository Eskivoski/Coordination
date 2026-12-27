const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { createHash } = require("node:crypto");
const { test } = require("node:test");
const { serialize, deserialize } = require("node:v8");
const { setTimeout: delay } = require("node:timers/promises");
const { randomUUID } = require("node:crypto");
const root = process.argv[2] || path.join(process.env.LOCALAPPDATA, "Temp", "midway-v07-task01");
const { chromium } = require(path.join(root, "node_modules/playwright"));
const { fixture } = require(path.join(root, "Core/tests/scenario-fixture.cjs"));
const output = __dirname;
const sourceFile = [path.join(output, "../../Midway Dec 27 v.07.html"),
  path.join(output, "../Midway Dec 27 v.07.html")].find(file => fs.existsSync(file));
assert.ok(sourceFile, "Place the pinned reference HTML at the repository root.");
const source = fs.readFileSync(sourceFile);
const digest = value => createHash("sha256").update(value).digest("hex");
assert.equal(digest(source), "b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9");
const marker = "  requestAnimationFrame(frame);\n})();";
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
})();`);
assert.notEqual(html, source.toString("utf8"));
const instrumented = path.join(root, "standalone-capture.html");
fs.writeFileSync(instrumented, html);

test("Capture the pinned standalone and E01 baselines", async t => {
  const size = { width: 1440, height: 900 };
  const chrome = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  t.after(() => chrome.close());
  const trace = { sourceSha256: digest(source), chrome: chrome.version(), viewport: size, deviceScaleFactor: 1, cases: {} };
  const save = () => fs.writeFileSync(path.join(output, "traces.json"), JSON.stringify(trace, null, 2) + "\n");
  const errors = [];
  const page = await chrome.newPage({ viewport: size, deviceScaleFactor: 1 });
  page.on("pageerror", e => errors.push(e.message));
  for (const side of ["us", "jp"]) {
    await page.goto(pathToFileURL(instrumented).href);
    await page.evaluate(side => baseline.init(side), side);
    const runs = trace.cases["v07-" + side] = {};
    async function capture(name) {
      await page.evaluate(() => baseline.draw());
      await page.screenshot({path: path.join(output, "v07-" + side + "-" + name + ".jpg"), type:"jpeg", quality:78});
      runs[name] = await page.evaluate(() => baseline.data());
      save();
    }
    await capture("setup");
    await page.evaluate(() => baseline.start());
    await capture("live");
    if (side === "us") {
      const expected = runs.live.scouts;
      await page.click("#zoom-in");
      assert.deepEqual(await page.evaluate(() => baseline.data().scouts), expected);
      await page.click("#zoom-reset");
      trace.visualIsolation = "Zoom in and reset preserved the pinned opening scout projection while paused.";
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
  }
  trace.standalonePageErrors = errors;
  save();
  assert.deepEqual(errors, []);
  const service = await fixture(t);
  const cookie = await service.login("host");
  const [name, value] = cookie.split(/=(.*)/s);
  const context = await chrome.newContext({ viewport:size, deviceScaleFactor:1 });
  await context.addCookies([{ name, value, url:service.origin }]);
  const board = await context.newPage();
  for (const mode of ["demo", "ai", "pvp"]) {
    const { data } = await service.request("/pilot/api/partidas", cookie,
      { scenarioId:"midway-1942", mode, side:"us", speed:1 }, 201);
    assert.ok(data.id);
    const api = "/pilot/api/partida/" + data.id;
    const { data: snapshot } = await service.request(api + "/estado", cookie);
    trace.cases["e01-" + mode] = { created:true, scenario:snapshot.scenario, definition:snapshot.definition };
    assert.equal(snapshot.scenario.version, 4);
    assert.equal(snapshot.scenario.rulesVersion, 3);
    save();
    await board.goto(service.origin + "/pilot/partida/" + data.id + "?scenarioId=midway-1942");
    const start = board.locator("#start");
    await start.waitFor({state:"attached"});
    await board.screenshot({path:path.join(output,"e01-" + mode + "-setup.jpg"),type:"jpeg",quality:78});
    trace.cases["e01-" + mode].board = await board.title();
    save();
  }
  const {data:{id}} = await service.request("/pilot/api/partidas", cookie,
    {scenarioId:"midway-1942", mode:"ai", side:"us", speed:4}, 201);
  const api = "/pilot/api/partida/" + id;
  const {data:snapshot} = await service.request(api + "/estado", cookie);
  const order = async cmd => {
    const {data:{epoch, revision}} = await service.request(api + "/estado", cookie);
    await service.request(api + "/orden", cookie, {epoch, revision, cmd, id:randomUUID()});
  };
  await order({kind:"ready"});
  await service.stop();
  const file = path.join(service.saves, id + ".bin");
  const saved = deserialize(fs.readFileSync(file));
  saved.state.time = 419.75;
  fs.writeFileSync(file, serialize(saved));
  await service.start();
  await order({kind:"pause",paused:true});
  for(let i=0;i<80;i++){
    const {data} = await service.request(api + "/estado", cookie);
    if(data.game.phase === "end") break;
    await delay(50);
  }
  const {data:replay} = await service.request(api + "/repeticion", cookie);
  assert.deepEqual(replay.definition,snapshot.definition);
  assert.ok(replay.frames.length > 1);
  const sanitized = {scenario:snapshot.scenario, definition:replay.definition, frames:replay.frames};
  fs.writeFileSync(path.join(output,"e01-ai-replay.json"),JSON.stringify(sanitized) + "\n");
  trace.cases["e01-ai"].replay = { frames:replay.frames.length, times:replay.frames.map(f=>f.time), fixtureEdit:"Set saved simulation clock to 419.75 before restart." };
  await board.goto(service.origin + "/pilot/partida/" + id + "?scenarioId=midway-1942");
  await board.locator("#result .result").waitFor();
  await board.screenshot({path:path.join(output,"e01-ai-end.jpg"),type:"jpeg",quality:78});
  await board.locator("#replay-toggle").click();
  await board.locator("#replay-position").waitFor({state:"visible"});
  await board.screenshot({path:path.join(output,"e01-ai-replay.jpg"),type:"jpeg",quality:78});
  save();
});
