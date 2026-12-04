const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 60000,
  expect: { timeout: 10000 },
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  // Starts the mock API automatically before the tests
  webServer: {
    command: 'node task2-api-testing/mock-server/server.js',
    url: 'http://localhost:3000/health',
    reuseExistingServer: true,
    timeout: 15000,
  },
  projects: [
    {
      name: 'api',
      testDir: './task2-api-testing/tests',
      use: { baseURL: 'http://localhost:3000' },
    },
    {
      name: 'ui',
      testDir: './task3-automation/tests',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://practicesoftwaretesting.com' },
    },
  ],
});
