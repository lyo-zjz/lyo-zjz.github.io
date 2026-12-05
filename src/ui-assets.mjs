import { createHash } from 'node:crypto';
import { logosSystemMap } from './logos-page.mjs';
import { auvrenSystemMap } from './auvren-page.mjs';
import { nodusAppMap, nodusSystemMap } from './nodus-page.mjs';
import { detailSlugs, renderProjectDetail, renderProjectPage } from './project-pages.mjs';

export const archifyViewers = new Set([nodusAppMap, nodusSystemMap, auvrenSystemMap, logosSystemMap]);

export function isMutableUI(path) {
  return path === '/project-homepage/favicon.svg'
    || /^\/project-homepage\/.+\.(?:html|css|mjs)$/.test(path);
}

export function isImmutableStatic(path) {
  return /^\/project-homepage\/.+\.(?:webp|png|mp4|woff2|svg|pdf)$/.test(path) && !isMutableUI(path);
}

// Compile the local UI resource graph under one content revision so HTML,
// stylesheets, glasswork modules, and scripts stay synchronized, while each
// static media/font file carries its own content hash (?v=) for long-lived
// immutable caching across browser and CDN edge layers.
export function prepareUIAssets(input) {
  const source = new Map(input);
  for (const name of ['index', 'projects']) {
    const path = '/project-homepage/' + name + '.html';
    const template = source.get(path);
    if (template) {
      source.set(path, {
        ...template,
        body: Buffer.from(renderProjectPage(template.body.toString(), name === 'projects')),
      });
    }
  }
  const detail = source.get('/project-homepage/detail.html');
  if (detail) {
    for (const slug of detailSlugs) {
      const path = `/project-homepage/detail-${slug}.html`;
      source.set(path, {
        ...detail,
        body: Buffer.from(renderProjectDetail(detail.body.toString(), slug)),
      });
    }
  }
  const mediaVersions = new Map();
  for (const [path, asset] of source) {
    if (isImmutableStatic(path)) {
      const digest = createHash('sha256').update(asset.body).digest('hex').slice(0, 12);
      mediaVersions.set(path, digest);
    }
  }
  const mutable = [...source]
    .filter(([path]) => isMutableUI(path))
    .sort(([a], [b]) => a.localeCompare(b));
  const hash = createHash('sha256');
  for (const [path, asset] of mutable) hash.update(path).update('\0').update(asset.body).update('\0');
  const revision = hash.digest('hex').slice(0, 20);
  const assets = new Map(source);
  for (const [path, digest] of mediaVersions) {
    assets.set(path, { ...assets.get(path), mediaVersion: digest });
  }
  for (const [path, asset] of mutable) {
    // Archify ships standalone documents with hash-authorized inline scripts.
    if (archifyViewers.has(path) || path.endsWith('.svg')) {
      assets.set(path, { ...asset, revision });
      continue;
    }
    const versionURL = (value) => {
      if (!value.startsWith('/') && !value.startsWith('./') && !value.startsWith('../')) return value;
      const url = new URL(value, 'https://zjz.invalid' + path);
      if (url.origin !== 'https://zjz.invalid' || !source.has(url.pathname)) return value;
      if (isMutableUI(url.pathname)) {
        url.searchParams.delete('v');
        url.searchParams.set('ui', revision);
        return url.pathname + url.search + url.hash;
      }
      const digest = mediaVersions.get(url.pathname);
      if (digest) {
        url.searchParams.set('v', digest);
        return url.pathname + url.search + url.hash;
      }
      return value;
    };
    let text = asset.body
      .toString()
      .replace(/(["'])([^"'\r\n]+)\1/g, (_, quote, value) => quote + versionURL(value) + quote);
    if (path.endsWith('.html')) {
      text = text.replace('</head>', `  <meta name="zjz-homepage-ui-revision" content="${revision}">\n</head>`);
    }
    assets.set(path, { ...asset, body: Buffer.from(text), revision });
  }
  return { assets, revision, mediaVersions };
}
