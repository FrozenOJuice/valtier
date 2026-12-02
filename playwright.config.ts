import { defineConfig, devices } from "@playwright/test";
const baseURL = "http://127.0.0.1:3117";
export default defineConfig({
  testDir: "./tests/e2e",
  workers: 2,
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "firefox",
      timeout: 90_000, // Multi-state axe scans can exceed the default on macOS Firefox.
      use: { ...devices["Desktop Firefox"] },
      testIgnore: "**/design-system.spec.ts",
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
      testIgnore: "**/design-system.spec.ts",
    },
    { name: "mobile", use: { ...devices["Pixel 7"], defaultBrowserType: "chromium" } },
  ],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3117",
    url: baseURL,
    reuseExistingServer: false,
  },
});
