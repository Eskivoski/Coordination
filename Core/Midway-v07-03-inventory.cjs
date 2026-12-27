"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const core = path.resolve(process.env.CORE_DIR || path.join(__dirname, "../../Core"));
const readBlob = (cwd, object) => execFileSync("git", ["cat-file", "blob", object],
  { cwd, encoding: "utf8", maxBuffer: 2_000_000 });
const v07 = readBlob(__dirname, "5a5550ce98019eaea69ff3766c5f40f0a3d224cb");
const e01 = file => readBlob(core, "733db032284e7753efb9f0ba5cbb7c9789fd3e9c:" + file);
const shell = e01("interface/web/index.html");
const game = e01("interface/web/game.js");
const matrix = fs.readFileSync(path.join(core, "docs/midway-board-actions.md"), "utf8");
const [reference, compatibility] = matrix.split("## E01 compatibility and retirement");
const matches = (source, pattern) => [...source.matchAll(pattern)].map(m => m[1]);

// Literal controls, generated buttons and key families. Gestures without a
// string key and the meaning of each disposition still need human review.
function controls(html, source) {
  return new Set([
    ...matches(html, /<(?:button|select|form|input|textarea|dialog|a)\b[^>]*?\bid="([^"]+)"/g),
    ...matches(html, /data-tone="([^"]+)"/g),
    ...matches(source, /\baction\("([^"]+)"/g),
    ...matches(source, /\bkey\.startsWith\("([^"]+)"/g),
    ...matches(source, /data-key="([a-zA-Z0-9:-]+)"/g)
  ]);
}
const current = controls(v07.split("<script>")[0], v07.split("<script>").at(-1));
for (const key of matches(v07, /button\(plan, "([^"]+)"/g)) current.add(key);
for (const key of ["kateBombs", "kateTorpedo", "meetAt", "deadline", "importButton", "importReplay"]) {
  assert.ok(v07.includes(key));
  current.add(key);
}
const previous = controls(shell, game);
for (const key of matches(game, /\b(naval[A-Z]\w+): "(?:create|join|course|withdraw|dissolve)"/g)) previous.add(key);
for (const key of matches(e01("server/adapters/midway-1942/organization.cjs"), /actions\.push\("([^"]+)"\)/g)) previous.add(key);
for (const key of ["launchPriority", "flightCruise", "flightMaximum", "share-games"]) {
  assert.ok(game.includes(key));
  previous.add(key);
}
assert.ok(e01("engine/modules/aeronaval/naval-task-forces.js").includes('action === "flagship"'));
previous.add("flagship");

function check(t, source, expected) {
  const rows = [...source.matchAll(/^\| ([^|\n]+) \| (Local|Room|Unavailable) \| [^|\n]+ \|$/gm)];
  const named = new Set(rows.flatMap(row => matches(row[1], /\x60([^\x60]+)\x60/g)));
  assert.ok(expected.size > 0);
  assert.deepEqual([...expected].filter(key => !named.has(key)), [], "Unclassified controls");
  t.diagnostic(expected.size + " distinct control names covered by " + rows.length + " disposition rows");
}

test("Classify the reference controls and generated order choices", t => check(t, reference, current));
test("Classify every additional E01 control separately", t => {
  check(t, compatibility, new Set([...previous].filter(key => !current.has(key))));
});
