import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where your tests are located
  testDir: './tests',

  // Number of retries for failed tests
  retries: 0,

  // Number of parallel workers (browser instances)
  workers: 3, // At a time, 3 browsers will open

  // Reporters for test results
  reporter: [
    ['list'],
    ['allure-playwright']
  ],

  // Shared settings for all tests
  use: {
    browserName: 'chromium',        // Browser to use
    headless: true,                 // Run in headless mode (required for CI)
    screenshot: 'on',               // Take screenshots for all tests
    trace: 'on',                    // Collect trace for all tests
    video: 'retain-on-failure'      // Record video only on failure
  },
});