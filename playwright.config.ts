import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",           
  timeout: 180_000,           
  retries: 0,
  reporter: [["list"], ["html"]],  
  use: {
    headless: false,           
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    ignoreHTTPSErrors: true,
    video: "retain-on-failure", 
    locale: "es-ES",            
  },

 
  projects: [
    {
      name: "Desktop Chromium",
      use: { browserName: "chromium" },
    },
    {
      name: "Desktop Firefox",
      use: { browserName: "firefox" },
    },
    {
      name: "Desktop WebKit",
      use: { browserName: "webkit" },
    },
    {
      name: "iPhone 14",
      use: { ...devices["iPhone 14"] },
    },
    {
      name: "Pixel 7",
      use: { ...devices["Pixel 7"] },
    },
  ],

  
  
});
