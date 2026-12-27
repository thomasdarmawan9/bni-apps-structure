import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const cwd = fileURLToPath(new URL('../../', import.meta.url));
const webUrl = 'http://127.0.0.1:5184';
const externalApi = process.env.ALP_E2E_BACKEND_URL;
const apiUrl = externalApi || 'http://127.0.0.1:3284';

const proxy = {
  command: 'npm run s2:web -- --port 5184',
  url: webUrl,
  cwd,
  env: { ALP_API_TARGET: apiUrl, VITE_API_BASE_URL: '' },
};

const localApi = {
  command: 'npm run s2:api -- after 3284',
  url: `${apiUrl}/api/items`,
  cwd,
  env: { ALP_DB_FILE: ':memory:' },
};

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.mjs',
  workers: 1,
  webServer: externalApi ? [proxy] : [localApi, proxy],
  use: { baseURL: webUrl, browserName: 'chromium' },
});
