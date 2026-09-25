import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: { baseURL: `http://localhost:${PORT}` },
  // Tests run against a production build: dev mode differs in exactly the
  // things under test (headers, metadata, bundle size).
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "android", use: { ...devices["Pixel 7"] } },
    // WebKit is not installed; Chromium with an iPhone viewport still catches
    // the narrow-screen overflow bugs we care about.
    { name: "iphone", use: { ...devices["iPhone SE"], browserName: "chromium" } },
  ],
});
