import { defineConfig } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '..');
const systemChrome = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => fs.existsSync(p));

export const SANDBOX_URL = 'http://localhost:5184/';
export const PLAYGROUND_URL = 'http://localhost:5183/';

// The specs edit real source files in sandbox/ and examples/playground/, so they
// run serially and restore every file they touch (see helpers.ts).
export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 8_000 },
  reporter: [['list']],
  use: {
    browserName: 'chromium',
    ...(systemChrome ? { launchOptions: { executablePath: systemChrome } } : {}),
    viewport: { width: 1440, height: 900 },
    permissions: ['clipboard-read', 'clipboard-write'],
  },
  webServer: [
    {
      command: 'pnpm exec vite --port 5184 --strictPort',
      cwd: path.join(root, 'sandbox'),
      url: SANDBOX_URL,
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: 'pnpm exec vite --port 5183 --strictPort',
      cwd: path.join(root, 'examples/playground'),
      url: PLAYGROUND_URL,
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
