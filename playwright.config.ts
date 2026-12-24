import { defineConfig } from '@playwright/test';
import { base } from './scripts/export-settings.mjs';
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:4180';
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  timeout: 90000,
  reporter: 'list',
  use: { baseURL: url, channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL, reducedMotion: 'reduce' },
  webServer: process.env.PREVIEW_URL
    ? undefined
    : { command: 'npm run preview', url: url + base + '/', reuseExistingServer: true },
});
