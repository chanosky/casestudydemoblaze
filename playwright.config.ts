import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0, // Disable retries for local debugging to see failures fast
  workers: undefined, // Run sequentially locally to avoid visual clutter
  reporter: 'html',
  
  use: {
    baseURL: 'https://www.demoblaze.com',
    headless: true, // Changed to false for visual debugging
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    launchOptions: {
    //   slowMo: 500, // Adds a 0.5s delay per action so you can see what's happening
    }
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});