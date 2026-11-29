import { defineConfig, devices } from "@playwright/test"

const demoUrl = "http://127.0.0.1:3100"
const liveUrl = "http://127.0.0.1:3101"
const mockApiUrl = "http://127.0.0.1:3102"

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    colorScheme: "dark",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "demo", testMatch: "demo.spec.ts", use: { baseURL: demoUrl } },
    {
      name: "demo-webkit",
      testMatch: "demo.spec.ts",
      use: { ...devices["Desktop Safari"], baseURL: demoUrl },
    },
    {
      name: "touch-webkit",
      testMatch: "touch.spec.ts",
      use: { ...devices["iPhone 15"], baseURL: demoUrl },
    },
    { name: "live", testMatch: "live.spec.ts", use: { baseURL: liveUrl } },
  ],
  webServer: [
    { command: "node tests/mock-api.mjs", port: 3102 },
    {
      command: "npm run start -- --hostname 127.0.0.1 --port 3100",
      url: `${demoUrl}/suporte`,
      env: { STOREFRONT_MODE: "", VERCEL_ENV: "preview", API_URL: `${mockApiUrl}/demo-api` },
    },
    {
      command: "npm run start -- --hostname 127.0.0.1 --port 3101",
      url: `${liveUrl}/suporte`,
      env: { STOREFRONT_MODE: "live", API_URL: mockApiUrl },
    },
  ],
})
