import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  root: path.join(projectRoot, 'client'),
  envDir: projectRoot,
  // Public runtime configuration is served through an explicit server allowlist.
  envPrefix: [],
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.join(projectRoot, 'client/src') } },
  build: { outDir: path.join(projectRoot, 'dist/public'), emptyOutDir: true, sourcemap: false },
  server: {
    host: '127.0.0.1',
    fs: {
      strict: true,
      allow: ['client', 'shared', 'node_modules'].map((dir) => path.join(projectRoot, dir)),
      deny: ['**/.env', '**/.env.*', '**/*.{crt,pem,key}', '**/*.md', '**/.git/**'],
    },
  },
});
