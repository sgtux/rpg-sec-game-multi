import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Mantenha igual ao SERVER_PATH de src/infrastructure/network/protocol.ts.
const base = '/gray-code-multi/';

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    // Escuta em todas as interfaces: outros computadores da rede podem entrar.
    // host: true,
    port: 5180,
    strictPort: true,
    proxy: {
      [`${base}server`]: { target: `http://localhost:${process.env.PORT ?? 2567}`, ws: true },
    },
  },
  // O Three.js passa do limite padrão; ele já é carregado à parte.
  build: { chunkSizeWarningLimit: 900 },
  test: { include: ['tests/**/*.test.ts'] },
});
