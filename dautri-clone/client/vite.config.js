import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcAssetsDir = path.join(__dirname, 'src', 'assets');
const publicAssetsDir = path.join(__dirname, 'public', 'assets');

function localAssetsDevPlugin() {
  return {
    name: 'dautri-local-assets-dev',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url || '/').split('?')[0];
        if (rawUrl.startsWith('/assets/')) {
          const rel = rawUrl.slice('/assets/'.length);
          if (!rel.includes('..')) {
            const candidate = path.join(srcAssetsDir, rel);
            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
              if (candidate.endsWith('.js')) {
                res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
                res.setHeader('Cache-Control', 'no-store');
                res.end(fs.readFileSync(candidate));
                return;
              }
              if (candidate.endsWith('.css')) {
                res.setHeader('Content-Type', 'text/css; charset=utf-8');
                res.setHeader('Cache-Control', 'no-store');
                res.end(fs.readFileSync(candidate));
                return;
              }
            }
            const pubCandidate = path.join(publicAssetsDir, rel);
            if (fs.existsSync(pubCandidate) && fs.statSync(pubCandidate).isFile()) {
              return next();
            }
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [localAssetsDevPlugin()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://127.0.0.1:2567', changeOrigin: true },
      '/auth': { target: 'http://127.0.0.1:2567', changeOrigin: true },
      '/matchmake': { target: 'http://127.0.0.1:2567', changeOrigin: true, ws: true },
    },
  },
  appType: 'spa',
});
