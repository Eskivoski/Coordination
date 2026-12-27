"use strict";

// Only the isolated fixture child runs this file. Feed every 100 ms interval
// to the original server loop. Leave Date, auth and network timers on real time.
const fs = require("node:fs");
const { performance } = require("node:perf_hooks");
const { mock } = require("node:test");
const { M07_STEP, M07_SERVER } = process.env;
let elapsed = 0;
mock.method(performance, "now", () => elapsed);
mock.timers.enable({ apis: ["setInterval"] });
require(M07_SERVER);

function pump() {
  if (fs.existsSync(M07_STEP)) {
    const count = Number(fs.readFileSync(M07_STEP, "utf8"));
    if (!Number.isSafeInteger(count) || count < 1 || count > 21000) throw Error("Invalid interval count");
    for (let i = 0; i < count; i++) {
      elapsed += 100;
      mock.timers.tick(100);
    }
    fs.unlinkSync(M07_STEP);
  }
  setTimeout(pump, 10);
}
pump();
