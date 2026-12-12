import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://localhost:3145", reducedMotion: "reduce" },
  webServer: {
    command: "npm start -- --port 3145",
    url: "http://localhost:3145",
    reuseExistingServer: false,
  },
});
