import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 30_000,
  workers: 1, // one Electron app at a time
  reporter: "list",
  use: { trace: "retain-on-failure" },
});
