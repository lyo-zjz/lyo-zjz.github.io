import { editorialSlugs } from './editorial-project-page.mjs';
import { archifyViewers, isImmutableStatic, isMutableUI } from './ui-assets.mjs';
import { nodusAppPreview } from './nodus-page.mjs';
import { detailSlugs, projectMediaPaths } from './project-pages.mjs';

export const publicFiles = new Set([
  '/project-homepage/favicon.svg',
  '/project-homepage/projects.html',
  '/project-homepage/master-resume.html',
  '/project-homepage/master-resume.css',
  '/project-homepage/resume/Lyo_Master_Resume.pdf',
  ...[1, 2, 3, 4, 5].map(page => `/project-homepage/resume/page-${page}.svg`),
  '/project-homepage/directory.mjs',
  '/project-homepage/media-loader.mjs',
  '/project-homepage/project-viewer.mjs',
  '/project-homepage/detail.css',
  '/project-homepage/logos-detail.css',
  '/project-homepage/diagram-scroll.mjs',
  '/project-homepage/nodus-detail.css',
  '/project-homepage/editorial-detail.mjs',
  '/project-homepage/wave-one-detail.css',
  '/project-homepage/wave-one-detail.mjs',
  '/project-homepage/auvren-detail.css',
  '/project-homepage/auvren-detail.mjs',
  ...detailSlugs.map((slug) => `/project-homepage/detail-${slug}.html`),
  '/project-homepage/index.html',
  '/project-homepage/style.css',
  '/project-homepage/app.mjs',
  '/project-homepage/lenis.mjs',
  '/project-homepage/top-bar.mjs',
  '/project-homepage/bar-backdrop.mjs',
  '/project-homepage/glasswork/material.css',
  '/project-homepage/glasswork/lens.mjs',
  '/project-homepage/glasswork/refract.mjs',
  '/project-homepage/soft-horizon.webp',
  '/project-homepage/golden-dusk.webp',
  '/project-homepage/vision-orchestration.webp',
  '/project-homepage/vision-compute-stack.webp',
  '/project-homepage/vision-compute-stack.mp4',
  '/project-homepage/vision-agent-trace.webp',
  '/project-homepage/vision-control-plane.webp',
  '/project-homepage/vision-control-plane.mp4',
  ...projectMediaPaths,
  '/project-homepage/openai-sans-v2-regular.woff2',
  '/project-homepage/openai-sans-v2-medium.woff2',
  '/project-homepage/openai-sans-v2-semibold.woff2',
  '/project-homepage/openai-sans-v2-bold.woff2',
]);

export const mirrorPath = '/project-homepage/mirror.json';
const htmlAsset = name => '/project-homepage/' + name + '.html';
export const pageRoutes = new Map([
  ['/', htmlAsset('index')], ['/project/pass-base/', htmlAsset('index')],
  ['/project/', htmlAsset('projects')], ['/projects/', htmlAsset('projects')],
  ['/master-resume/', htmlAsset('master-resume')],
  ...detailSlugs.flatMap(slug => ['project', 'projects'].map(prefix =>
    [`/${prefix}/${slug}/`, htmlAsset('detail-' + slug)])),
]);
export const legacyRoutes = new Map(['project', 'projects'].map(prefix =>
  [`/${prefix}/school-records/`, '/projects/manitoba-student-archives/']));

export function createHandler() {
  return {
    async fetch(request, env) {
      const url = new URL(request.url);
      if (url.hostname !== 'zjz.one') return new Response('Not found', { status: 404 });
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
      }
      const page = url.pathname.replace(/\/$/, '') || '/';
      const route = page === '/' ? '/' : page + '/';
      if (legacyRoutes.has(route)) return Response.redirect('https://zjz.one' + legacyRoutes.get(route) + url.search, 308);
      if (url.pathname === '/favicon.svg') url.pathname = '/project-homepage/favicon.svg';
      else if (pageRoutes.has(route)) url.pathname = pageRoutes.get(route);

      if (url.pathname !== mirrorPath && !publicFiles.has(url.pathname)) return new Response('Not found', { status: 404 });
      const asset = await env.ASSETS.fetch(new Request(url, request));
      const response = new Response(asset.body, asset);
      const cacheControl = isMutableUI(url.pathname)
        ? 'no-store'
        : isImmutableStatic(url.pathname)
          ? (url.searchParams.has('v') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600')
          : 'no-cache';
      if (url.pathname.endsWith('.html') && /^[0-9a-f]{64}$/.test(url.searchParams.get('mirror') ?? '')) {
        response.headers.set('content-type', 'application/octet-stream');
        response.headers.set('content-disposition', 'attachment');
      }
      if (url.pathname === '/project-homepage/resume/Lyo_Master_Resume.pdf') {
        response.headers.set('content-disposition', 'attachment; filename="Lyo_Master_Resume.pdf"');
      }
      response.headers.set('cache-control', cacheControl);
      response.headers.set('x-content-type-options', 'nosniff');
      response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
      const imageSource = ['/project-homepage/index.html', '/project-homepage/projects.html', '/project-homepage/detail-logos.html', '/project-homepage/detail-nodus.html', '/project-homepage/detail-auvren.html', '/project-homepage/project-viarc-architecture.svg', '/project-homepage/project-cartofolio-architecture.svg', '/project-homepage/project-swiftui-ios-architecture.svg', ...editorialSlugs.map((slug) => `/project-homepage/detail-${slug}.html`)].includes(url.pathname)
        ? "'self' data:"
        : "'self'";
      const fontSource = "'self'";
      const frameSource =
        url.pathname === '/project-homepage/index.html' ||
        url.pathname === '/project-homepage/projects.html' ||
        url.pathname.startsWith('/project-homepage/detail-')
          ? " frame-src 'self' https://vuelibre.com;"
          : '';
      response.headers.set(
        'content-security-policy',
        `default-src 'self'; script-src 'self'; style-src 'self'; font-src ${fontSource}; img-src ${imageSource}; object-src 'none';${frameSource} base-uri 'self'; frame-ancestors 'none'`
      );
      if (archifyViewers.has(url.pathname) || url.pathname === nodusAppPreview || /^\/project-homepage\/project-[^/]+\.svg$/.test(url.pathname)) {
        // These are the two executable blocks in the reviewed Archify viewer.
        const scripts = archifyViewers.has(url.pathname)
          ? "'sha256-2bHRpy6NCJnBMLP1uWLpzCNclUMg79W5Fzj8fNLlOAI=' 'sha256-NiNb5McdHm9KBxit7j5gR2lVDAyO1JDfT3Uv5vwWggo='"
          : "'none'";
        response.headers.set('content-security-policy',
          `default-src 'none'; script-src ${scripts}; style-src 'unsafe-inline'; font-src data:; img-src ${archifyViewers.has(url.pathname) ? "data: blob:" : "'self' data:"}; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`);
      }
      return response;
    },
  };
}
