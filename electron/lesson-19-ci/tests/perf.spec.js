import fs from "node:fs";
import path from "node:path";
import { test, expect } from "./fixtures.js";

// Read "Startup: <name> at <ms> ms" from the log file
function startupMs(dataDir, name) {
  const log = fs.readFileSync(path.join(dataDir, "logs", "app.log"), "utf8");
  const found = log.match(new RegExp(`Startup: ${name} at ([0-9]+) ms`));
  return found ? Number(found[1]) : Infinity;
}

test("the window shows in under 3 seconds", async ({ launch, dataDir }) => {
  const app = await launch();
  await app.firstWindow();
  await expect
    .poll(() => startupMs(dataDir, "window ready to show"))
    .toBeLessThan(3000);
});

test("all processes together stay under 600 MB", async ({ launch }) => {
  const app = await launch();
  await app.firstWindow();
  const mb = await app.evaluate(({ app }) => {
    const metrics = app.getAppMetrics();
    const kb = metrics.reduce((sum, p) => sum + p.memory.workingSetSize, 0);
    return Math.round(kb / 1024);
  });
  expect(mb).toBeLessThan(600);
});

// Budgets turn "feels slow" into a failing test
