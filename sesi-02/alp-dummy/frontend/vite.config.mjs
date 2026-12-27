import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, 'ALP_');
  const target = env.ALP_API_TARGET || 'http://127.0.0.1:3200';
  const proxy = { '/api': { target } };

  return { server: { port: 5174, proxy }, preview: { proxy } };
});
