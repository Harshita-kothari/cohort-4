import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const backendDirectory = fileURLToPath(new URL('../backend', import.meta.url));

export default defineConfig(({ mode }) => {
  const { PORT: backendPort = '5001' } = loadEnv(mode, backendDirectory, 'PORT');

  return {
    plugins: [ react(), tailwindcss() ],
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': { target: `http://127.0.0.1:${backendPort}`, changeOrigin: true },
      },
    },
    test: {
      environment: 'jsdom',
      // Let jsdom own browser storage instead of Node 25+'s native globals.
      execArgv: [ '--no-experimental-webstorage' ],
      setupFiles: './src/test/setup.js',
      clearMocks: true,
    },
  };
});
