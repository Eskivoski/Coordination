"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const [library, mode] = process.argv.slice(2);
assert.ok(library && (mode === undefined || mode === "--write"),
  "Usage: node Midway-v07-15-extract.cjs <Library checkout> [--write]");
const base = "scenarios/midway-1942/v07/assets";
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
function reference(file, digest) {
  const bytes = execFileSync("git", ["show", "HEAD:" + file], {
    cwd: path.join(__dirname, ".."), maxBuffer: 8 * 1024 * 1024
  });
  assert.equal(sha256(bytes), digest, file);
  return bytes.toString("utf8");
}
const v07 = reference("Midway Dec 27 v.07.html",
  "b90825ee459c4700ff94dc88df5039971958e470b73d593941449aed515b9fb9");
const v08 = reference("Scenarios/Midway Dec 27 v.08.html",
  "3ab23c416c06ddef50d2730bdec5c7f4b072e4b1b340c65e37244b05de4e3597");
const inventoryPath = "scenarios/midway-1942/content-inventory.json";
const inventory = JSON.parse(fs.readFileSync(path.join(library, inventoryPath)));
const files = {};
const bundle = new Map();
const encode = value => Buffer.from(JSON.stringify(value, null, 2) + "\n");

function add(file, bytes, type, metadata) {
  const sha = sha256(bytes);
  assert.ok(!Object.values(files).some(asset => asset.sha256 === sha), "Duplicate resource " + file);
  files[file] = { href: sha + "/" + file, type, sha256: sha, bytes: bytes.length, ...metadata };
  bundle.set(file, bytes);
}

function jpegDimensions(bytes) {
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  for (let offset = 2; offset < bytes.length;) {
    const marker = bytes.readUInt16BE(offset);
    if ([0xffc0, 0xffc1, 0xffc2].includes(marker)) {
      return { width: bytes.readUInt16BE(offset + 7), height: bytes.readUInt16BE(offset + 5) };
    }
    offset += 2 + bytes.readUInt16BE(offset + 2);
  }
  assert.fail("JPEG has no frame header");
}

const portraits = JSON.parse(v07.match(/const aircraftPortraits = (\{[^\n]+\});/)[1]);
assert.equal(Object.keys(portraits).length, 14);
for (const name of Object.keys(portraits).sort()) {
  const bytes = Buffer.from(portraits[name].match(/^data:image\/jpeg;base64,(.+)$/)[1], "base64");
  add(name + ".jpg", bytes, "image/jpeg", jpegDimensions(bytes));
}

const flags = {};
for (const match of v07.matchAll(/class="faction-key" data-faction="(us|jp)">(<svg[^>]+>.*?<\/svg>)/g)) {
  const [, side, markup] = match;
  assert.ok(v08.includes(markup), "Flag changed in the palette reference");
  const viewBox = markup.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  const svg = markup.replace(/<svg[^>]+>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox.join(" ") + '">')
    .replaceAll("><", ">\n<");
  flags[side] = "flag-" + side + ".svg";
  add(flags[side], Buffer.from(svg + "\n"), "image/svg+xml", { viewBox });
}
assert.deepEqual(Object.keys(flags).sort(), ["jp", "us"]);

const pcm = Buffer.from(v07.match(/const pcm = Uint8Array.from\(atob\("([A-Za-z0-9+/=]+)"\)/)[1], "base64");
assert.equal(pcm.length % 2, 0);
assert.match(v07, /audio.createBuffer\(1, frames \* 2, 44100\);[\s\S]*?channel.copyWithin\(frames, 0, frames\);/);
const samples = Buffer.concat([pcm, pcm]);
const wav = Buffer.alloc(44);
wav.write("RIFF");
wav.writeUInt32LE(36 + samples.length, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(44100, 24);
wav.writeUInt32LE(88200, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(samples.length, 40);
const alarm = "detection.wav";
add(alarm, Buffer.concat([wav, samples]), "audio/wav",
  { sampleRate: 44100, channels: 1, bitsPerSample: 16, frames: samples.length / 2 });

function paths(name) {
  const block = v07.match(new RegExp("const " + name + " = \\{([\\s\\S]*?)\\n  \\};"))[1];
  return Object.fromEntries([...block.matchAll(/(\w+): "([^"]+)"/g)].map(([, id, d]) => [id, d]));
}
const profiles = paths("profiles");
const details = paths("deckDetails");
const geometry = Object.fromEntries(Object.keys(profiles).sort().map(id =>
  [id, { path: profiles[id], ...(details[id] && { detail: details[id] }) }]));
const aircraft = v07.match(/const TYPES = \{([\s\S]*?)\n  \};/)[1];
const entries = [...aircraft.matchAll(/^    (\w+): (\{[^\n]+\})/gm)].map(([, alias, definition]) => {
  const shape = alias.replace(/Scout$/, "");
  const id = "ww2-pacific." + alias.replace(/Scout$/, "-scout");
  assert.ok(geometry[shape] && portraits[shape], id);
  return [id, { shape, portrait: shape + ".jpg", ...(definition.includes("scout: true") && { scout: true }) }];
});
assert.equal(entries.length, 16);
for (const ship of ["akagi", "chikuma", "enterprise", "hiryu", "hornet", "kaga", "soryu", "tone", "yorktown"]) {
  assert.ok(geometry[ship]);
  entries.push(["ww2-pacific." + ship, { shape: ship }]);
}
entries.push(["ww2-pacific.midway", { shape: "island" }]);
assert.equal(Object.keys(geometry).length, 26);
const symbols = Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b, "en")));

const atollPaths = Object.fromEntries([...v07.matchAll(/const atoll(Lagoon|Islands|Runways) = new Path2D\("([^"]+)"\)/g)]
  .map(([, name, data]) => [name.toLowerCase(), data]));
assert.equal(Object.keys(atollPaths).length, 3);
const atollPaint = v08.match(/function paintAtoll\([\s\S]+?\n  \}/)[0];
const colors = [...atollPaint.matchAll(/(?:fillStyle|strokeStyle) = "(#[a-f0-9]+)"/g)].map(([, color]) => color);
const [reef, reefInk, lagoon, landFill, runway] = colors;
const root = Object.fromEntries([...v08.match(/:root\{([^}]+)\}/)[1].matchAll(/--([\w-]+):(#[a-f0-9]+)/g)]
  .map(([, token, value]) => [token, value]));
const counters = {};
for (const [id, selector] of Object.entries({ us: ".roster-card", jp: ".roster-card.jp",
  surface: ".roster-card.surface", unknown: ".roster-card.unknown" })) {
  const css = v08.split(selector + "{")[1].split("}")[0];
  counters[id] = { face: css.match(/background:(#[a-f0-9]+)/)[1],
    ink: css.match(/(?:^|;)color:(#[a-f0-9]+)/)?.[1] ?? counters.us.ink,
    border: css.match(/border(?:-color)?:[^;]*(#[a-f0-9]+)/)[1] };
}
const palette = {
  ui: root, counters,
  atoll: { reef, reefInk, lagoon, land: landFill, landInk: root.land, runway },
  iconDetail: v08.match(/\.icon-detail\{stroke:(#[a-f0-9]+)/)[1]
};
const manifest = {
  schemaVersion: 1, flags, alarm, files, symbols, geometry,
  viewBox: [-18, -18, 36, 36],
  scoutMark: { x: 14.5, y: -14.5, radius: 2.5, strokeWidth: 1.9 },
  missingImage: { knownSymbol: "silhouette", unknown: { ringRadius: 7, dotRadius: 2, strokeWidth: 2 } },
  atoll: { outline: "island", ...atollPaths },
  palette
};
bundle.set("manifest.json", encode(manifest));

for (const [file, bytes] of bundle) {
  const relative = base + "/" + file;
  const destination = path.join(library, relative);
  const expected = { use: "midway-runtime", sha256: sha256(bytes) };
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, bytes);
    inventory.files[relative] = expected;
  } else {
    const gitBytes = execFileSync("git", ["show", "HEAD:" + relative], { cwd: library });
    assert.deepEqual(gitBytes, bytes, relative);
    assert.deepEqual(inventory.files[relative], expected, relative);
  }
}
if (mode === "--write") {
  inventory.files = Object.fromEntries(Object.entries(inventory.files).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
  fs.writeFileSync(path.join(library, inventoryPath), encode(inventory));
}
console.log(JSON.stringify({ sourcePcmSha256: sha256(pcm), ...manifest.files,
  manifestSha256: sha256(bundle.get("manifest.json")) }, null, 2));
