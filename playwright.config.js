// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    trace: 'on-first-retry',

    // ✅ Open browser
    headless: false,

    // ✅ Full screen (IMPORTANT)
    viewport: null,

    // ✅ Start like real Chrome
    launchOptions: {
      args: ['--start-maximized']
    }
  },

  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome' // real Chrome
      }
    }
  ]
});