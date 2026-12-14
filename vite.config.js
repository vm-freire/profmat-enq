import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';

// Em desenvolvimento, serve /api/claude localmente (só se o arquivo existir — a versão pública não tem).
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      if (!fs.existsSync('api/claude.js')) return;
      server.middlewares.use('/api/claude', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/claude.js');
        mod.default(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
  build: { chunkSizeWarningLimit: 4000 },
});
