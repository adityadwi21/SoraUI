import { defineConfig, devices } from "@playwright/test";

/**
 * SoraUI: Playwright configuration
 *
 * tests/browser-compat/    behaviour in Chromium, Firefox and WebKit, on
 *                          desktop and on touch screens. Runs against its own
 *                          fixture app, see tests/browser-compat/fixture.
 * tests/visual-regression/ screenshots. Needs PLAYWRIGHT_BASE_URL to point at a
 *                          server that has the `/visual-test/*` pages.
 *
 * WebKit is the engine of Safari, but it is not Safari. Check long press,
 * VoiceOver and the on-screen keyboard on a real iPhone before a release.
 */
const FIXTURE_URL = "http://localhost:4178";
const TOUCH_TESTS = "**/browser-compat/touch.spec.ts";

export default defineConfig({
  testDir: "./tests",
  testMatch: [
    "**/browser-compat/**/*.spec.ts",
    "**/visual-regression/**/*.spec.ts",
  ],

  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? "github" : "html",

  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? FIXTURE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "chromium",
      testIgnore: TOUCH_TESTS,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testIgnore: TOUCH_TESTS,
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testIgnore: TOUCH_TESTS,
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "android",
      testMatch: TOUCH_TESTS,
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "iphone",
      testMatch: TOUCH_TESTS,
      use: { ...devices["iPhone 15"] },
    },
  ],

  // Visual regression snapshot directory
  snapshotDir: "./tests/visual-regression/__snapshots__",
  snapshotPathTemplate: "{snapshotDir}/{testFilePath}/{arg}-{projectName}{ext}",

  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "vite --config tests/browser-compat/fixture/vite.config.ts",
        url: FIXTURE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
