const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { createHash } = require("node:crypto");
const { gzipSync, gunzipSync } = require("node:zlib");

const { root, chromium, executablePath, fixture, output } = require("./fixture.cjs");
const clock = path.join(root, "Core/tests/fixtures/l05/clock.cjs");
const scenarioId = "midway-1942";
const definitionHash = "e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279";
const minutes = Array.from({length:421}, (_, i) => i);

test("The reviewed PvP archive retains every minute and its original definition", () => {
  const bytes = gunzipSync(fs.readFileSync(path.join(__dirname, "e01-match-replay.json.gz")));
  const reference = require("./e01-match-trace.json");
  assert.equal(createHash("sha256").update(bytes).digest("hex"), reference.replay.sha256);
  const replay = JSON.parse(bytes);
  assert.equal(replay.definition.sha256, definitionHash);
  assert.deepEqual(replay.frames.map(frame => frame.time), minutes);
});

test("Capture both Edition 1 seats and a complete server replay", { timeout: 180000 }, async t => {
  t.diagnostic("Local output: " + output);
  const server = await fixture(t);
  server.overrides.NODE_OPTIONS = '--require "' + clock.split(path.sep).join("/") + '"';
  await server.start();
  const cookies = { us: await server.login("host"), jp: await server.login("one") };
  const { data: { id } } = await server.request("/pilot/api/partidas", cookies.us,
    {scenarioId, mode:"pvp", side:"us", speed:4}, 201);
  const api = "/pilot/api/partida/" + id;
  const get = async (side, endpoint = "/estado") => (await server.request(api + endpoint, cookies[side])).data;
  await server.request(api + "/entrar", cookies.jp, {invite:(await get("us")).invite});
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  const viewport = {width:1440,height:900};
  const trace = { browser:browser.version(), viewport, locale:"en", camera:"default", mode:"pvp",
    speed:4, scheduling:"Pinned l05 clock preload and ordinary server ticks. No simulation clock writes.", seats:{} };
  const pages = {};
  const errors = [];
  const screenshot = (side, kind) => pages[side].screenshot({
    path:path.join(output,`e01-match-${side}-${kind}.jpg`),type:"jpeg",quality:78
  });
  for (const side of ["us","jp"]) {
    const context = await browser.newContext({viewport,deviceScaleFactor:1});
    const [name,value] = cookies[side].split(/=(.*)/s);
    await context.addCookies([{name,value,url:server.origin}]);
    const page = pages[side] = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(server.origin + "/pilot/partida/" + id + "?scenarioId=" + scenarioId);
    await page.locator("#language").selectOption("en");
    const {scenario,definition} = await get(side);
    assert.equal(scenario.version,4);
    assert.equal(scenario.rulesVersion,3);
    assert.equal(definition.sha256,definitionHash);
    trace.seats[side] = {scenario,definition};
  }

  await pages.us.locator("#start").click();
  await pages.jp.locator("#start").click();
  assert.equal((await get("us")).game.phase,"play");
  trace.seats.us.opening = Object.values((await get("us")).game.flights)
    .filter(g=>["midway-pby-1","midway-pby-2"].includes(g.id)).map(g=>({id:g.id,state:g.state}));
  assert.deepEqual(trace.seats.us.opening.map(g=>g.state),["air","air"]);

  for (const [side, ship] of [["us","yorktown"],["jp","akagi"]]) {
    const page = pages[side];
    await page.locator('#fleet [data-key="' + ship + '"]').press("Enter");
    await page.locator('#actions [data-key="route"]').press("Enter");
    const map = page.locator("#map");
    const {width,height} = await map.boundingBox();
    const point = {x:Math.floor(width * .50),y:Math.floor(height * (side === "us" ? .48 : .52))};
    await map.click({position:point});
    await screenshot(side,"order");
    const acknowledgement = page.waitForResponse(response => response.url().includes("/orden") && response.request().method() === "POST");
    await page.locator('#actions [data-key="confirm"]').click();
    const response = await acknowledgement;
    assert.equal(response.status(),200);
    const {game} = await response.json();
    assert.equal(game.bases[ship].route.length,1);
    trace.seats[side].order = {ship, time:game.time, waypoint:game.bases[ship].route[0]};
    await page.locator("#tab-contacts").click();
  }

  await Promise.all(["us","jp"].map(async side => {
    const page = pages[side];
    const contact = page.locator('#contacts button[data-key]:not([data-key="midway"])').first();
    await contact.waitFor({timeout:95000});
    const label = (await contact.innerText()).trim();
    await contact.click();
    await page.locator("#contact-detail").waitFor();
    await screenshot(side,"contact");
    trace.seats[side].contact = {label, clock:await page.locator("#clock").innerText(),
      detail:(await page.locator("#contact-detail").innerText()).trim()};
  }));

  for (const side of ["us","jp"]) await pages[side].locator("#result .result").waitFor({timeout:110000});
  const [us,jp] = await Promise.all(["us","jp"].map(side=>get(side,"/repeticion")));
  const sanitize = ({scenario,definition,frames,reports,audit}) => ({scenario,definition,frames,reports,audit});
  assert.deepEqual(sanitize(us),sanitize(jp));
  assert.equal(us.definition.sha256,definitionHash);
  assert.deepEqual(us.frames.map(f=>f.time),minutes);
  for (const side of ["us","jp"]) {
    await pages[side].locator("#replay-toggle").click();
    await pages[side].locator("#replay-position").waitFor({state:"visible"});
    await screenshot(side,"replay");
  }
  assert.deepEqual(errors,[]);
  const bytes = Buffer.from(JSON.stringify(sanitize(us)) + "\n");
  fs.writeFileSync(path.join(output,"e01-match-replay.json.gz"),gzipSync(bytes));
  trace.replay = { count:us.frames.length, first:us.frames[0].time, last:us.frames.at(-1).time,
    identicalForBothSeats:true, sha256:createHash("sha256").update(bytes).digest("hex") };
  fs.writeFileSync(path.join(output,"e01-match-trace.json"),JSON.stringify(trace,null,2) + "\n");
  t.diagnostic(JSON.stringify(trace));
});

