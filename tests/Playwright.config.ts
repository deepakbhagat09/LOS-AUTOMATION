import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 600_000,
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        headless: false,
        launchOptions: {
          args: ['--start-maximized'],
        },
        viewport: { width: 1920, height: 1080 }, // Fixed: no null viewport
      },
    },
  ],
});