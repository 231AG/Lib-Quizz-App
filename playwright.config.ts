import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const systemChromium =
  process.env.CHROMIUM_PATH ??
  (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    launchOptions: { executablePath: systemChromium },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node tools/test-server.mjs",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
  },
});
