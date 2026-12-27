"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

assert.ok(process.env.M07_ROOT, "Set M07_ROOT to the directory containing the pinned archives.");
const root = path.resolve(process.env.M07_ROOT);
process.env.LIBRARY_DIR = path.join(root, "Library");
const { chromium } = require(require.resolve("playwright", { paths: [root] }));
const { fixture } = require(path.join(root, "Core/tests/scenario-fixture.cjs"));
const executablePath = process.env.CHROME_BIN || "C:/Program Files/Google/Chrome/Application/chrome.exe";
// Each run gets a fresh directory. Only read the reviewed evidence in Git.
const output = fs.mkdtempSync(path.join(root, "captures-"));
module.exports = { root, chromium, executablePath, fixture, output };
