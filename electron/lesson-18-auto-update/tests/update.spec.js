import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { test, expect } from "./fixtures.js";
import { makeRelease } from "../scripts/make-release.mjs";

// A tiny web server that plays the role of GitHub Releases
async function serve(version) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "release-"));
  makeRelease(version, dir);
  const server = http.createServer((req, res) => {
    const file = path.join(dir, path.basename(req.url.split("?")[0]));
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.end(fs.readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  process.env.UPDATE_URL = `http://127.0.0.1:${server.address().port}`;
  return () => server.close();
}

const readLog = (dataDir) =>
  fs.readFileSync(path.join(dataDir, "logs", "app.log"), "utf8");

test.afterEach(() => {
  delete process.env.UPDATE_URL;
});

test("a newer version is downloaded", async ({ launch, dataDir }) => {
  const stop = await serve("9.9.9");
  await launch();
  await expect
    .poll(() => readLog(dataDir), { timeout: 20000 })
    .toContain("Update downloaded: 9.9.9");
  expect(readLog(dataDir)).toContain("Update available: 9.9.9");
  stop();
});

test("the same version is skipped", async ({ launch, dataDir }) => {
  const stop = await serve("0.1.0");
  await launch();
  await expect
    .poll(() => readLog(dataDir), { timeout: 20000 })
    .toContain("is the latest version");
  expect(readLog(dataDir)).not.toContain("Update available");
  stop();
});

test("a dead server does not hurt the app", async ({ launch, dataDir }) => {
  const stop = await serve("9.9.9");
  stop(); // the port is closed now
  const app = await launch();
  const win = await app.firstWindow();
  await expect
    .poll(() => readLog(dataDir), { timeout: 20000 })
    .toContain("Update check failed");
  await expect(win.getByText("No expenses yet")).toBeVisible();
});
