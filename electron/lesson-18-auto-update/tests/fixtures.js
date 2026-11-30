import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  test as base,
  expect,
  _electron as electron,
} from "@playwright/test";

// Every test gets an empty data folder, and a launch() function.
export const test = base.extend({
  dataDir: async ({}, use) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "expenses-"));
    await use(dir);
    fs.rmSync(dir, { recursive: true, force: true });
  },

  launch: async ({ dataDir }, use) => {
    const apps = [];
    await use(async () => {
      // APP_EXE: test the packaged app. Without it: test the source code.
      const exe = process.env.APP_EXE;
      const app = await electron.launch({
        ...(exe ? { executablePath: exe } : { args: ["."] }),
        env: { ...process.env, EXPENSES_DATA_DIR: dataDir },
      });
      apps.push(app);
      return app;
    });
    for (const app of apps) await app.close().catch(() => {});
  },
});

export { expect };
