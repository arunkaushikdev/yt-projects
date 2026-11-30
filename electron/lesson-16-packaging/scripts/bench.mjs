// Start the app many times, and print the median of every startup mark
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { _electron as electron } from "@playwright/test";

const runs = Number(process.argv[2] ?? 10);
const times = {}; // mark name -> a list of milliseconds

for (let i = 0; i < runs; i++) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "bench-"));
  const app = await electron.launch({
    args: ["."],
    env: { ...process.env, EXPENSES_DATA_DIR: dataDir },
  });
  const win = await app.firstWindow();
  await win.getByText("No expenses yet").waitFor();
  await app.close();

  const log = fs.readFileSync(path.join(dataDir, "logs", "app.log"), "utf8");
  for (const [, name, ms] of log.matchAll(/Startup: (.+) at ([0-9]+) ms/g)) {
    (times[name] ??= []).push(Number(ms));
  }
  fs.rmSync(dataDir, { recursive: true, force: true });
}

const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];
const line = ([name, list]) => `${name.padEnd(22)} ${median(list)} ms`;
console.log(Object.entries(times).map(line).join("\n"));
