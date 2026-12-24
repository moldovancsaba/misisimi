import { defineConfig, devices } from '@playwright/test';

const externalUrl = process.env.MISISIMI_TEST_BASE_URL;
const baseURL = externalUrl || 'http://127.0.0.1:3910';

export default defineConfig({
  testDir: './tests',
  timeout: 90000,
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { executablePath: process.env.MISISIMI_CHROMIUM_PATH },
      },
    },
    { name: 'webkit-mobile', use: { ...devices['iPhone 13'] } },
  ],
  webServer: externalUrl ? undefined : {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3910',
    url: baseURL,
    timeout: 30000,
    reuseExistingServer: false,
  },
});
