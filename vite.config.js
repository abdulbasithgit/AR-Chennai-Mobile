import {createReadStream, existsSync, statSync} from 'node:fs';
import {extname, join, resolve} from 'node:path';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = import.meta.dirname;

// `npm run dev` only: serve /assets/* from the repo root, where the images,
// video and analytics scripts live. The build copies them (scripts/build.mjs).
const TYPES = {'.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webp': 'image/webp'};
const devAssets = {
  name: 'ar-dev-assets',
  configureServer(server) {
    server.middlewares.use('/assets', (req, res, next) => {
      const file = join(projectRoot, 'assets', decodeURIComponent(req.url.split('?')[0]));
      if (!file.startsWith(join(projectRoot, 'assets')) || !existsSync(file) || !statSync(file).isFile()) return next();
      res.setHeader('Content-Type', TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream');
      createReadStream(file).pipe(res);
    });
  },
};

export default defineConfig({
  root: resolve(projectRoot, 'site'),
  publicDir: false,
  plugins: [react(), devAssets],
  server: {fs: {allow: [projectRoot]}},
  build: {
    outDir: resolve(projectRoot, 'dist'),
    emptyOutDir: true,
    assetsDir: 'static',
  },
});
