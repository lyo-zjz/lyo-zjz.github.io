import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHttpServer } from './http.mjs';
import { createHandler, legacyRoutes, mirrorPath, pageRoutes, publicFiles } from './handler.mjs';
import { createHash } from 'node:crypto';
import { prepareUIAssets } from './ui-assets.mjs';
import { staticAssetResponse } from './static-asset.mjs';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
};

const directory = fileURLToPath(new URL('./public', import.meta.url));
const sourceAssets = new Map();

async function walk(relative = '') {
  for (const entry of await readdir(path.join(directory, relative), { withFileTypes: true })) {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) await walk(name);
    else if (entry.isFile() && types[path.extname(name)]) {
      sourceAssets.set('/' + name, {
        body: await readFile(path.join(directory, name)),
        type: types[path.extname(name)],
      });
    } else {
      throw new Error(`Unsupported ZJZ Homepage static file: ${name}`);
    }
  }
}

await walk();
const { assets } = prepareUIAssets(sourceAssets);
const manifest = {
  pages: Object.fromEntries(pageRoutes),
  redirects: Object.fromEntries(legacyRoutes),
  assets: Object.fromEntries([...publicFiles].sort().map(name => {
    const asset = assets.get(name);
    if (!asset) throw new Error('Missing public homepage asset: ' + name);
    return [name, createHash('sha256').update(asset.body).digest('hex')];
  })),
};
assets.set(mirrorPath, { body: Buffer.from(JSON.stringify(manifest)), type: 'application/json' });
const handler = createHandler();
const env = {
  ASSETS: {
    async fetch(request) {
      return staticAssetResponse(request, assets.get(new URL(request.url).pathname));
    },
  },
};

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 18895);
const server = createHttpServer((request) => handler.fetch(request, env), {
  origin: 'https://zjz.one',
  service: 'ZJZ Homepage',
});
server.listen(port, host, () => console.log(`ZJZ Homepage listening on ${host}:${port}`));
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close((error) => process.exit(error ? 1 : 0)));
}
