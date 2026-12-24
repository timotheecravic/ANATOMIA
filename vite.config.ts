import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { amorce } from './scripts/vite/amorce.ts';
import { catalogue } from './scripts/vite/compact.ts';
import { horsLigne } from './scripts/vite/horsligne.ts';
import { typographie } from './scripts/vite/typo.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), typographie(), amorce(), catalogue(), horsLigne()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173, strictPort: true, watch: { ignored: ['**/sources/**', '**/tools/**'] } },
  preview: { port: 4173, strictPort: true },
  // Les icônes sont regroupées : sans cela, chacune devient un fichier de plus à demander.
  build: { target: 'es2022', chunkSizeWarningLimit: 900, rolldownOptions: { output: { advancedChunks: { groups: [{ name: 'icones', test: /lucide-react/ }] } } } },
  test: { include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'], environment: 'node' },
});
