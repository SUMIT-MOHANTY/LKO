import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { viewport: { width: 1280, height: 720 } },
    },
  ],
  webServer: {
    command: 'cd /workspace && export FLASK_ENV=testing && python -m flask run --host=0.0.0.0 --port=5000',
    port: 5000,
    reuseExistingServer: !process.env.CI,
  },
});
