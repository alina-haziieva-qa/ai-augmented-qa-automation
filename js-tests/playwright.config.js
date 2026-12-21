// Playwright settings for the OrangeHRM UI tests.
const { defineConfig, devices } = require('@playwright/test');
const env = require('./env');

const isCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: './ui/tests',
  timeout: 60_000, // the demo site is shared and sometimes slow
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: isCI, // a forgotten test.only must not silently skip the suite in CI
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI ? [['html', { open: 'never' }], ['github']] : [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: env.orange.baseUrl,
    trace: 'retain-on-failure', // step-by-step recording of failed tests
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
