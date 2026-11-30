import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function serveExistingAssetsPlugin(): Plugin {
  const assetMounts: Array<[string, string]> = [
    ['/11/assets', path.resolve(import.meta.dirname, '11/assets')],
    ['/12/assets', path.resolve(import.meta.dirname, '12/assets')]
  ];
  const handleRedirect11 = (
    req: { url?: string },
    res: { statusCode: number; setHeader: (k: string, v: string) => void; end: () => void },
    next: () => void
  ) => {
    const rawUrl = req.url || '/';
    const qIdx = rawUrl.indexOf('?');
    const pathname = qIdx === -1 ? rawUrl : rawUrl.slice(0, qIdx);
    const search = qIdx === -1 ? '' : rawUrl.slice(qIdx);
    if (pathname === '/11') {
      res.statusCode = 302;
      res.setHeader('Location', `/11/${search}`);
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'serve-existing-mtk-assets',
    configureServer(server) {
      server.middlewares.use(handleRedirect11);
      for (const [routePrefix, baseDir] of assetMounts) {
        server.middlewares.use(routePrefix, (req, res, next) => {
          const cleanUrl = (req.url || '/').split('?')[0];
          const target = path.resolve(baseDir, `.${cleanUrl}`);
          const rel = path.relative(baseDir, target);
          if (rel.startsWith('..') || path.isAbsolute(rel) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
            next();
            return;
          }
          if (target.endsWith('.png')) res.setHeader('Content-Type', 'image/png');
          else if (target.endsWith('.jpg') || target.endsWith('.jpeg')) res.setHeader('Content-Type', 'image/jpeg');
          else if (target.endsWith('.svg')) res.setHeader('Content-Type', 'image/svg+xml');
          fs.createReadStream(target).pipe(res);
        });
      }
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleRedirect11);
    }
  };
}

export default defineConfig({
  root: path.resolve(import.meta.dirname, 'client'),
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss(), serveExistingAssetsPlugin()],
  build: {
    outDir: path.resolve(import.meta.dirname),
    assetsDir: 'app-assets',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'client/index.html'),
        grade11: path.resolve(import.meta.dirname, 'client/11/index.html')
      },
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules\/(react|react-dom|scheduler)\// },
            { name: 'vendor-katex', test: /node_modules\/katex\// },
            { name: 'vendor-motion', test: /node_modules\/(framer-motion|motion-dom|motion-utils)\// },
            { name: 'vendor-ui', test: /node_modules\/(@radix-ui|lucide-react|sonner)\// },
            { name: 'data-xii', test: /client\/src\/data\/xii\.ts/ },
            { name: 'data-xii-mtk', test: /client\/src\/data\/xii\// },
            { name: 'data-xi', test: /client\/src\/data\/xi\// }
          ]
        }
      }
    }
  }
});
