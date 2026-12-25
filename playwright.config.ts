import { defineConfig } from '@playwright/test';

// WebKit is the engine the app uses on macOS and Linux.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  use: { actionTimeout: 8000, baseURL: 'http://localhost:4173', browserName: 'webkit', viewport: { width: 1320, height: 860 } },
  webServer: { command: 'npx vite preview --port 4173 --strictPort', port: 4173, reuseExistingServer: false },
});
