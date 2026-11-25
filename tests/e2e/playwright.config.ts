import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, devices, chromium } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');
const chromeChannel = fs.existsSync(chromium.executablePath()) ? undefined : 'chrome';

export default defineConfig({
  testDir: '.',
  testMatch: /.*\.e2e\.ts$/,
  outputDir: './.pw-results',
  reporter: [['list']],
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  workers: process.env.CI ? 1 : 2,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: 'http://127.0.0.1:4322',
    headless: true,
    channel: chromeChannel,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        channel: chromeChannel,
      },
    },
    {
      name: 'mobile',
      testMatch: /tier4-scenarios\.e2e\.ts$/,
      use: {
        ...devices['Pixel 7'],
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
        channel: chromeChannel,
      },
    },
  ],
  webServer: {
    command: 'npx astro preview --port 4322 --host 127.0.0.1 --ignore-lock',
    cwd: repoRoot,
    url: 'http://127.0.0.1:4322/',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
