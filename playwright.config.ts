import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:43896";

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  use: { baseURL, browserName: "chromium" },
  webServer: {
    command: "pnpm preview --host 127.0.0.1 --port 43896 --strictPort",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 15000,
  },
});
