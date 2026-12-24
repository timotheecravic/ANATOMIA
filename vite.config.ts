import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { horsLigne } from './scripts/vite/horsligne.ts';
import { typographie } from './scripts/vite/typo.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), typographie(), horsLigne()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173, strictPort: true, watch: { ignored: ['**/sources/**', '**/tools/**'] } },
  preview: { port: 4173, strictPort: true },
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  test: { include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'], environment: 'node' },
});
