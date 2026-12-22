import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

process.env.NO_PROXY = 'localhost,127.0.0.1';
process.env.no_proxy = 'localhost,127.0.0.1';

const port = process.env.PORT ? Number(process.env.PORT) : 3100;
const baseURL = `http://localhost:${port}`;

const webkitExe = path.join(
  process.env.USERPROFILE || '',
  'AppData',
  'Local',
  'ms-playwright',
  'webkit-2370',
  'Playwright.exe'
);

const projects = [
  {
    name: 'google-chrome',
    use: {
      ...devices['Desktop Chrome'],
      channel: 'chrome' as const,
      launchOptions: {
        args: ['--proxy-bypass-list=localhost;127.0.0.1'],
      },
    },
  },
  ...(fs.existsSync(webkitExe)
    ? [
        {
          name: 'webkit-safari',
          use: {
            ...devices['Desktop Safari'],
            launchOptions: { executablePath: webkitExe },
          },
        },
      ]
    : []),
];

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -p ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60 * 1000,
  },
  projects,
});
