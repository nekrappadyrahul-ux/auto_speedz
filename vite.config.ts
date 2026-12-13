import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.glb': 'model/gltf-binary',
};

function serveDirectoryAtPrefix(prefix: string, rootDir: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const rawUrl = req.url?.split('?')[0];
    if (!rawUrl || !rawUrl.startsWith(prefix)) {
      return next();
    }
    const relative = decodeURIComponent(rawUrl.slice(prefix.length)).replace(/^[/\\]+/, '');
    const resolved = path.resolve(rootDir, relative);
    if (!resolved.startsWith(path.resolve(rootDir))) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }
    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
      return next();
    }
    const ext = path.extname(resolved).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
    fs.createReadStream(resolved).pipe(res);
  };
}

function autoSpeedzAssetsPlugin(): Plugin {
  const virtualId = 'virtual:autospeedz-assets';
  const resolvedVirtualId = `\0${virtualId}`;
  const carRoot = path.resolve(__dirname, 'Car');
  const publicRoot = path.resolve(__dirname, 'public');

  const checkPublic = (rel: string) => fs.existsSync(path.join(publicRoot, rel));

  return {
    name: 'autospeedz-assets',
    resolveId(id) {
      if (id === virtualId) return resolvedVirtualId;
    },
    load(id) {
      if (id !== resolvedVirtualId) return;
      const manifest = {
        hasCustomBmwModel: checkPublic('models/bmw-m4.glb'),
        hasEngineStartAudio: checkPublic('audio/engine-start.mp3'),
        hasDriftAudio: checkPublic('audio/drift.mp3'),
        hasRevAudio: checkPublic('audio/rev.mp3'),
        hasFallbackVideo: checkPublic('media/intro-fallback.mp4'),
      };
      return `export const ASSET_MANIFEST = ${JSON.stringify(manifest)};`;
    },
    configureServer(server) {
      server.middlewares.use(serveDirectoryAtPrefix('/Car/', carRoot));
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveDirectoryAtPrefix('/Car/', carRoot));
    },
    closeBundle() {
      const distCar = path.resolve(__dirname, 'dist', 'Car');
      if (fs.existsSync(carRoot)) {
        fs.cpSync(carRoot, distCar, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), autoSpeedzAssetsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          three: ['three'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
