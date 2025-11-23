// MUST be first
require("dotenv").config();

import { defineConfig, devices } from "@playwright/test";

const caps = {
  "browserstack.username": process.env.BROWSERSTACK_USERNAME,
  "browserstack.accessKey": process.env.BROWSERSTACK_ACCESS_KEY,
  browser: "chrome",                   // Always use chrome for CDP
  os: "Windows",
  osVersion: "11",
  buildName: "Playwright Build Demo",
  sessionName: "5 device run",
};

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  timeout: 120000,

  use: {
    trace: "on",
    screenshot: "on",

    // BrowserStack WS endpoint (CDP)
    connectOptions: {
      wsEndpoint:
        `wss://cdp.browserstack.com/playwright?caps=` +
        encodeURIComponent(JSON.stringify(caps)),
    },
  },

  projects: [
    {
      name: "Chrome_Win11",
      use: { browserName: "chromium", channel: "chrome" },
    },

    {
      name: "Firefox_Win11",
      use: { browserName: "firefox" },
    },

    // ❌ REMOVE WebKit — elpais.com blocks it on BrowserStack
    // {
    //   name: "Webkit_Mac",
    //   use: { browserName: "webkit" },
    // },

    {
      name: "Pixel_7",
      use: { ...devices["Pixel 7"], browserName: "chromium" },
    },

    {
      name: "Samsung_S22",
      use: { ...devices["Samsung Galaxy S22"], browserName: "chromium" },
    },

    // ❌ iPhone uses WebKit → elpais.com blocks it on cloud
    // You may enable only for safe sites:
    // {
    //   name: "iPhone_14",
    //   use: { ...devices["iPhone 14"] },
    // },
  ],
});
