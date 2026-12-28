import { defineConfig, devices } from '@playwright/test';

const PORT = 4177;
const API_PORT = 3102;
const API_URL = `http://127.0.0.1:${API_PORT}`;
/** Chrome is already on GitHub's machines and most developers', so nothing has to be downloaded. */
const channel = 'chrome';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  use: { baseURL: `http://localhost:${PORT}`, channel, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel } },
  ],
  webServer: [
    {
      // The real API, with its own PostgreSQL.
      command: 'npm start -w apps/api',
      cwd: '../..',
      env: { PORT: String(API_PORT) },
      url: `${API_URL}/api/health`,
      timeout: 90_000,
      gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
    },
    {
      command: `npm run preview -- --port ${PORT} --strictPort`,
      env: { API_URL },
      url: `http://localhost:${PORT}`,
    },
  ],
});
