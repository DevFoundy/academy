import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PW_PORT || 8399);

/**
 * Always headless. Set PW_CHANNEL=chrome to use an installed Chrome instead of Playwright's own Chromium,
 * or PW_EXECUTABLE to the path of any other headless Chromium. */
export default defineConfig({
  testDir: ".",
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 3,
  reporter: [["list"]],
  outputDir: "./results",
  use: { baseURL: `http://localhost:${PORT}`, headless: true, channel: process.env.PW_CHANNEL || undefined, launchOptions: process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {}, screenshot: "only-on-failure" },
  webServer: {
    command: `python3 -m http.server ${PORT}`,
    cwd: fileURLToPath(new URL("../../", import.meta.url)),
    url: `http://localhost:${PORT}/index.html`,
    stdout: "ignore",
    stderr: "ignore",
  },
});
