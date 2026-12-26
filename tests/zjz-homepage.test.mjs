import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createHandler } from '../src/handler.mjs';
import { prepareUIAssets } from '../src/ui-assets.mjs';
import { staticAssetResponse } from '../src/static-asset.mjs';

const uiFiles = [
  'master-resume.html', 'master-resume.css', 'master-resume-layout.css', 'index.html', 'projects.html', 'directory.mjs', 'media-loader.mjs', 'project-viewer.mjs', 'style.css',
  'detail.css', 'logos-detail.css', 'diagram-scroll.mjs', 'nodus-detail.css', 'auvren-detail.css', 'auvren-detail.mjs', 'wave-one-detail.css', 'wave-one-detail.mjs', 'editorial-detail.mjs', 'app.mjs', 'lenis.mjs', 'top-bar.mjs', 'bar-backdrop.mjs',
  'glasswork/material.css', 'glasswork/lens.mjs', 'glasswork/refract.mjs',
];
const paintingPath = '/project-homepage/soft-horizon.webp';
const painting = await readFile(new URL(`../src/public${paintingPath}`, import.meta.url));
const closingPaintingPath = '/project-homepage/golden-dusk.webp';
const closingPainting = await readFile(new URL(`../src/public${closingPaintingPath}`, import.meta.url));
const visionMedia = [
  ['/project-homepage/vision-orchestration.webp', 'image/webp'],
  ['/project-homepage/vision-compute-stack.webp', 'image/webp'],
  ['/project-homepage/vision-compute-stack.mp4', 'video/mp4'],
  ['/project-homepage/vision-agent-trace.webp', 'image/webp'],
  ['/project-homepage/vision-control-plane.webp', 'image/webp'],
  ['/project-homepage/vision-control-plane.mp4', 'video/mp4'],
];
function demoMedia(slug) {
  const stem = '/project-homepage/project-' + slug;
  return [
    [stem + '.webp', 'image/webp'], [stem + '.mp4', 'video/mp4'],
    [stem + '-1080p.mp4', 'video/mp4'], [stem + '-1080p-av1.mp4', 'video/mp4'],
  ];
}
const archiveGallery = ['microfiche.webp', 'templates.webp', 'study.webp', 'classify.webp', 'recording.webp',
  'saved-paper-files.mp4', 'saved-paper-files-1080p.mp4', 'saved-paper-files-1080p-av1.mp4']
  .map(name => ['/project-homepage/student-archives/' + name, name.endsWith('.mp4') ? 'video/mp4' : 'image/webp']);
const blackHoleVideos = demoMedia('black-hole').filter(([path]) => path.endsWith('.mp4'));
const otaPreview = demoMedia('ios-ota').map(([path, type]) => [path.replace('project-ios-ota', 'ios-ota/paired-control'), type]);
const homepageDemoMedia = [...['student-archives', 'nodus', 'auvren', 'viarc'].flatMap(demoMedia), ...otaPreview];
const ragDiagram = '/project-homepage/project-rag.svg';
const ragPreviewDiagram = '/project-homepage/project-rag-preview.svg';
const logosSystemMapPath = '/project-homepage/logos/system-architecture.html';
const logosWorkflowDiagram = '/project-homepage/project-logos-workflow.svg';
const logosCatalogExamples = {
  'lockup-horizontal': ['TikTok', 'tiktok-horizontal'],
  'lockup-vertical': ['WhatsApp', 'whatsapp-vertical'],
  pictorial: ['YouTube', 'youtube-pictorial'],
  lettermark: ['Netflix', 'netflix-lettermark'],
  wordmark: ['Facebook', 'facebook-wordmark'],
  'contained-pictorial': ['Discord', 'discord-contained-pictorial'],
  'contained-lettermark': ['VK', 'vk-contained-lettermark'],
  'contained-wordmark': ['Samsung', 'samsung-contained-wordmark'],
  emblem: ['Brave', 'brave-emblem'],
};
const logosCatalogMedia = Object.values(logosCatalogExamples)
  .map(([, name]) => [`/project-homepage/logos-catalog/${name}.svg`, 'image/svg+xml']);
const nodusSystemArchDiagram = '/project-homepage/project-nodus-arch.svg';
const nodusSystemMapPath = '/project-homepage/nodus/system-architecture.html';
const nodusDiagrams = [
  ['nodus-thread-sync.mmd', '/project-homepage/project-nodus-thread-sync.svg'],
];
const nodusDetailMedia = [
  [nodusSystemArchDiagram, 'image/svg+xml'],
  ...nodusDiagrams.map(([, path]) => [path, 'image/svg+xml']),
  ['/project-homepage/nodus/app-icon.png', 'image/png'],
  ...['ui-thread', 'ui-sidebar', 'ui-model-slider', 'ui-context-menu', 'ui-devices', 'ui-settings', 'ui-projects',
    'demo-ui-motion', 'demo-events', 'demo-files', 'demo-usage',
  ].map((name) => [`/project-homepage/nodus/${name}.webp`, 'image/webp']),
  ...['demo-ui-motion', 'demo-events', 'demo-files', 'demo-usage']
    .flatMap(name => ['', '-av1'].map(suffix => [`/project-homepage/nodus/${name}${suffix}.mp4`, 'video/mp4'])),
];
const auvrenSystemArchDiagram = '/project-homepage/project-auvren-arch.svg';
const auvrenSystemMapPath = '/project-homepage/auvren/system-architecture.html';
const auvrenDetailMedia = [
  [auvrenSystemArchDiagram, 'image/svg+xml'],
  ['/project-homepage/auvren/app-icon.png', 'image/png'],
  ['/project-homepage/auvren/demo-agent-access.mp4', 'video/mp4'],
  ['/project-homepage/auvren/demo-agent-access.webp', 'image/webp'],
  ['/project-homepage/auvren/ui-logins.webp', 'image/webp'],
  ['/project-homepage/auvren/ui-chexy.webp', 'image/webp'],
];
const waveOne = [
  ['manitoba-student-archives', 'student-archives', 440, /Read school layout[\s\S]*Merge repeated students[\s\S]*Integrated CSV/],
  ['viarc', 'viarc', 860, /Private Mesh[\s\S]*Remote Control[\s\S]*Host-Backed Location/],
  ['ios-ota', 'ios-ota', 940, /Remote Installation[\s\S]*Remote Control[\s\S]*Live Debugging/],
];
const paperClassifierDiagram = '/project-homepage/project-paper-classifier-architecture.svg';
const viarcRemoteMedia = ['.mp4', '-1080p.mp4', '-1080p-av1.mp4', '.webp'].map(ext =>
  ['/project-homepage/viarc/remote-control' + ext, ext === '.webp' ? 'image/webp' : 'video/mp4']);
const otaRemoteMedia = ['instagram-remote-control', 'calculator'].flatMap(name =>
  ['.mp4', '-av1.mp4', '.webp'].map(ext => ['/project-homepage/ios-ota/' + name + ext, ext === '.webp' ? 'image/webp' : 'video/mp4']));
const phoneFrameMedia = ['silver', 'aperture'].map(part =>
  ['/project-homepage/iphone-18-pro-max-' + part + '.webp', 'image/webp']);
const waveOneAssets = [
  ...viarcRemoteMedia, ...otaRemoteMedia, ...demoMedia('ios-ota'), ...phoneFrameMedia,
  ['/project-homepage/project-microfiche-architecture.svg', 'image/svg+xml'],
  ['/project-homepage/project-saved-paper-files-architecture.svg', 'image/svg+xml'],
  ...waveOne.map(([, name]) => [`/project-homepage/project-${name}-architecture.svg`, 'image/svg+xml']),
  ['/project-homepage/viarc/app-icon.png', 'image/png'],
  ...['private-mesh','device-details'].map(name => [`/project-homepage/viarc/${name}.webp`, 'image/webp']),
];
const waveTwoAssets = ['cartofolio','swiftui-ios','cards'].flatMap(slug => [
  [`/project-homepage/${slug}/app-icon.png`, 'image/png'],
  [`/project-homepage/project-${slug}-architecture.svg`, 'image/svg+xml'],
]);
const directoryOnlyDemoMedia = [
  ...waveTwoAssets,
  ...demoMedia('cartofolio'), ...demoMedia('swiftui-ios'), ...demoMedia('cards'), ...demoMedia('roven'),
  [ragDiagram, 'image/svg+xml'], [ragPreviewDiagram, 'image/svg+xml'], [logosWorkflowDiagram, 'image/svg+xml'], ...logosCatalogMedia, ...nodusDetailMedia, ...auvrenDetailMedia, ...waveOneAssets,
];
const projectDemoMedia = [...homepageDemoMedia, ...directoryOnlyDemoMedia];
const mediaBytes = new Map(await Promise.all([...visionMedia, ...projectDemoMedia, ...blackHoleVideos, ...archiveGallery, [paperClassifierDiagram, 'image/svg+xml']].map(async ([path, type]) => [
  path, { body: await readFile(new URL(`../src/public${path}`, import.meta.url)), type },
])));
const fontFiles = ['regular', 'medium', 'semibold', 'bold'].map((w) => `openai-sans-v2-${w}.woff2`);
const faviconPath = '/project-homepage/favicon.svg';
const favicon = await readFile(new URL(`../src/public${faviconPath}`, import.meta.url));

const source = new Map(await Promise.all(uiFiles.map(async (name) => [
  `/project-homepage/${name}`,
  {
    body: await readFile(new URL(`../src/public/project-homepage/${name}`, import.meta.url)),
    type: name.endsWith('.html') ? 'text/html; charset=utf-8'
      : name.endsWith('.css') ? 'text/css; charset=utf-8'
      : 'text/javascript; charset=utf-8',
  },
])));
source.set('/project-homepage/detail.html', {
  body: await readFile(new URL('../src/public/project-homepage/detail.html', import.meta.url)),
  type: 'text/html; charset=utf-8',
});
const mapRoot = '/project-homepage/nodus/app-architecture';
for (const [ext, type] of [['html', 'text/html; charset=utf-8'], ['svg', 'image/svg+xml']]) {
  const path = mapRoot + '.' + ext;
  source.set(path, { body: await readFile(new URL('../src/public' + path, import.meta.url)), type });
}
for (const path of [nodusSystemMapPath, auvrenSystemMapPath, logosSystemMapPath]) {
  source.set(path, { body: await readFile(new URL('../src/public' + path, import.meta.url)), type: 'text/html; charset=utf-8' });
}
source.set(paintingPath, { body: painting, type: 'image/webp' });
source.set(closingPaintingPath, { body: closingPainting, type: 'image/webp' });
source.set(faviconPath, { body: favicon, type: 'image/svg+xml' });
for (const [path, asset] of mediaBytes) source.set(path, asset);
for (const name of fontFiles) {
  const path = `/project-homepage/${name}`;
  source.set(path, { body: await readFile(new URL(`../src/public${path}`, import.meta.url)), type: 'font/woff2' });
}

const resumePDF = '/project-homepage/resume/Lyo_Master_Resume.pdf';
source.set(resumePDF, {
  body: await readFile(new URL('../src/public' + resumePDF, import.meta.url)),
  type: 'application/pdf',
});

const { assets, revision, mediaVersions } = prepareUIAssets(source);
const handler = createHandler();
const env = { ASSETS: { fetch: (request) => staticAssetResponse(request, assets.get(new URL(request.url).pathname)) } };
const fetchPage = (path, method = 'GET', origin = 'https://zjz.one') => handler.fetch(new Request(origin + path, { method }), env);

const pages = ['/', '/project/pass-base', '/project/pass-base/'];
const directories = ['/projects/', '/projects', '/project/', '/project'];
const details = [
  ['manitoba-student-archives', 'Manitoba Student Archives'],
  ['nodus', 'Nodus'],
  ['ios-ota', 'iOS OTA'],
  ['auvren', 'Auvren'],
  ['viarc', 'Viarc'],
  ['logos', 'Logos'],
  ['cartofolio', 'Cartofolio'],
  ['swiftui-ios', 'SwiftUI iOS'],
  ['cards', 'Cards'],
  ['rag', 'Agentic Memory System'],
  ['roven', 'Roven'],
];

test('homepage Index opens the readable master résumé and both route spellings serve its complete edition', async () => {
  const home = await (await fetchPage('/')).text();
  assert.match(home, /href="https:\/\/zjz\.one\/master-resume\/"/);
  const response = await fetchPage('/master-resume/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.equal(await (await fetchPage('/master-resume')).text(), html);
  assert.equal((await fetchPage('/master-resume/', 'HEAD')).status, 200);
  assert.match(html, /<title>Junze - Master Resume<\/title>/);
  assert.doesNotMatch(html, /<(?:img|svg|iframe|embed|object)\b/);
  assert.match(html, /<h1 class="name">.*Junze Zhou \(Lyo\)/);
  assert.equal([...html.matchAll(/<section class="sheet"/g)].length, 5);
  const content = await readFile(new URL('../docs/operations/master-resume.xml', import.meta.url), 'utf8');
  assert.equal([...html.matchAll(/class="bullet"/g)].length, [...content.matchAll(/<bullet>/g)].length);
  assert.doesNotMatch(html, /quantitative market research|additional business &amp; quantitative research|\(in development\)/i);
  const visibleText = html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
  assert.doesNotMatch(visibleText, /additional systems|additional personal software experiments|200K-budget/i);
  for (const term of ['Rust', 'Kubernetes', 'Retrieval-augmented generation (RAG)', '800K budget',
    '2023 – 2024', '2025 – Present', '18,951 unique airport pairs']) assert.ok(visibleText.includes(term), term);
  const nodus = visibleText.slice(visibleText.indexOf('Nodus |'), visibleText.indexOf('iOS OTA |'));
  const nodusBullets = nodus.split('•').slice(1);
  const nodusTopics = [/control plane.*host.*phone disconnects/, /per-turn synchronization.*latest exchange/, /SHA-256 digests of canonical JSON.*SQLite/,
    /event stream.*user request.*subagent/, /modules, components and atoms.*acceptance evidence/,
    /usage by request, account and device.*reasoning tokens.*estimated cost/, /write-ahead logs.*replay.*checkpoint/,
    /whole native sessions.*canonical items.*replay/];
  assert.equal(nodusBullets.length, nodusTopics.length);
  nodusTopics.forEach((topic, index) => assert.match(nodusBullets[index], topic));
  const ota = visibleText.slice(visibleText.indexOf('iOS OTA |'), visibleText.indexOf('Auvren |'));
  for (const topic of [/RemotePairing.*bundle ID, version and build/, /experimental.*XCTest runner.*operator-selected gesture/,
    /Calculator from Control Center/, /Photos picker.*XCTest attachment.*native MOV/, /Instruments.*process CPU.*device-wide/]) assert.match(ota, topic);
  const resumeLayout = await (await fetchPage('/project-homepage/master-resume-layout.css')).text();
  assert.match(resumeLayout, /--resume-link: #00eb5b;/);
  assert.match(visibleText, /Agentic Memory System[^•]*?\(archived\)/);
  assert.match(visibleText, /Roven[^•]*?\(in progress\)/);
  const projects = html.slice(html.indexOf('id="projects"'));
  const titles = [...projects.matchAll(/<h3 class="role-title">(.*?)<\/h3>/g)]
    .map(([, title]) => title.replace(/<[^>]+>/g, '')).filter(title => !title.endsWith('(continued)')).map(title => title.split(' | ')[0]);
  assert.deepEqual(titles, [...details.slice(1).map(([, name]) => name), 'Cloudflare iOS']);
  assert.match(html, /class="bullet-mark"/);
  assert.match(visibleText, /formal artwork releases are pending/);
  assert.match(visibleText, /231 examples and 517 states/);
  assert.ok(html.includes('PROFESSIONAL EXPERIENCE (CONTINUED)'));
  assert.deepEqual([...html.matchAll(/<strong>(ENGINEERING PROJECTS[^<]*)<\/strong>/g)].map(([, heading]) => heading),
    ['ENGINEERING PROJECTS', 'ENGINEERING PROJECTS (CONTINUED)', 'ENGINEERING PROJECTS (CONTINUED)']);
  assert.doesNotMatch(html, /class="(?:contents|masthead)"/);
  for (const id of ['profile', 'skills', 'education', 'experience', 'projects']) {
    assert.ok(html.includes(`id="${id}"`));
  }
  const projectLinks = [...html.matchAll(/<a href="(https:\/\/lyo-zjz\.github\.io\/projects\/[^"]+)"/g)]
    .map(match => match[1]);
  assert.deepEqual(projectLinks, details.map(([slug]) => `https://lyo-zjz.github.io/projects/${slug}/`));
  assert.match(html, /master-resume-layout\.css\?ui=[a-f0-9]{20}/);
  assert.equal((await fetchPage('/project-homepage/master-resume-layout.css')).status, 200);
  assert.ok(html.includes(`href="${resumePDF}?v=${mediaVersions.get(resumePDF)}" download="Lyo_Master_Resume.pdf"`));
  const download = await fetchPage(resumePDF);
  assert.equal(download.headers.get('content-type'), 'application/pdf');
  assert.match(download.headers.get('content-disposition'), /attachment/);
  const release = await readFile(new URL('../docs/operations/master-resume.sha256', import.meta.url), 'utf8');
  const digest = createHash('sha256').update(Buffer.from(await download.arrayBuffer())).digest('hex');
  assert.equal(release.trim(), digest + '  resume/Lyo_Master_Resume.pdf');
  assert.match(html, /master-resume\.css\?ui=[a-f0-9]{20}/);
  assert.equal((await fetchPage('/project-homepage/master-resume.css')).status, 200);
});

test('mirror transport preserves the original public HTML bytes for offline publication', async () => {
  const page = '/project-homepage/master-resume.html';
  const original = await (await fetchPage(page)).text();
  const digest = createHash('sha256').update(original).digest('hex');
  const exported = await fetchPage(page + '?mirror=' + digest);
  assert.equal(exported.headers.get('content-type'), 'application/octet-stream');
  assert.equal(await exported.text(), original);
});

test('all Homepage paths serve the same document with synced project demos and self-contained assets', async () => {
  for (const path of pages.flatMap((p) => [p, p + '?from=homepage'])) {
    const response = await fetchPage(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const csp = response.headers.get('content-security-policy');
    assert.match(csp, /font-src 'self';/);
    assert.match(csp, /img-src 'self' data:;/);
    assert.match(csp, /frame-src 'self' https:\/\/vuelibre\.com;/);
    assert.match(csp, /frame-ancestors 'none'/);
    const html = await response.text();
    assert.match(html, /<title>Junze<\/title>/);
    const featuredNames = [...html.matchAll(/<h3 class="project-name">(.*?)<\/h3>/g)].map(m => m[1].replace(/<[^>]+>/g,''));
    assert.deepEqual(featuredNames, details.slice(0, 4).map(([,name]) => name));
    assert.match(html, /<h3 class="project-name">Manitoba <span>Student Archives<\/span><\/h3>/);
    assert.match(html, /<a href="#projects"><span class="top-bar-label">/);
    assert.match(html, new RegExp(`/project-homepage/style\\.css\\?ui=${revision}`));
    assert.match(html, new RegExp(`/project-homepage/app\\.mjs\\?ui=${revision}`));
    assert.match(html, new RegExp(`<link rel="icon" href="/project-homepage/favicon\\.svg\\?ui=${revision}" type="image/svg\\+xml">`));
    for (const [mediaPath] of [...visionMedia, ...homepageDemoMedia]) {
      const digest = mediaVersions.get(mediaPath);
      assert.ok(html.includes(`${mediaPath}?v=${digest}`), `HTML includes hashed ${mediaPath}`);
    }
    assert.doesNotMatch(html, /<video[^>]*\bautoplay\b/, 'videos must lazy-load rather than eager-autoplay');
    assert.match(html, /<video[^>]*\bdata-src="\/project-homepage\/project-nodus\.mp4\?v=[0-9a-f]{12}"[^>]*preload="none"/);
    assert.ok(html.includes('src="https://vuelibre.com/logos/?embed=showcase"'), 'homepage syncs Logos live embed');
    const indexBlock = html.match(/<ul class="index-links">([\s\S]*?)<\/ul>/);
    assert.ok(indexBlock, 'homepage renders #index link list');
    assert.deepEqual([...indexBlock[1].matchAll(/<a href="([^"]+)"/g)].map(match => match[1]), [
      'https://zjz.one/projects/', 'https://vuelibre.com/logos/', 'https://zjz.one/master-resume/',
    ]);
    assert.ok(!indexBlock[1].includes('https://zjz.one/workspace/logos/'), '#index omits workspace link');
    assert.ok(html.includes(`${closingPaintingPath}?v=${mediaVersions.get(closingPaintingPath)}`), 'homepage includes hashed golden-dusk closing painting');
    assert.ok(html.includes('id="junze-letters"') && html.includes('>JUNZE</text>'), 'homepage closes with JUNZE split-stencil matching ABOUT');
    assert.doesNotMatch(html, /JUNZE ZHOU|Bandit-Condensed|signature-font\.css/, 'obsolete full-name Bandit signature removed');
    assert.ok(html.includes('<p class="vision-caption"><span>human</span> <span>AI</span> <span>blueprint</span></p>'), 'Vision uses HUMAN AI BLUEPRINT caption');
    assert.ok(html.includes('inverted <strong>value capture</strong>&nbsp;– where means steadily replace ends.'), 'Vision highlights value capture');
    assert.ok(html.includes('eliminate all <strong>systemic and coordination friction</strong>, and free people from physical workplaces'), 'Vision highlights systemic and coordination friction and uses grounded wording');
    assert.equal([...html.matchAll(/<strong>unnecessary friction<\/strong>/g)].length, 1, 'Vision highlights only the third-paragraph mention of unnecessary friction');
    assert.doesNotMatch(html, /artificial friction/i, 'Vision replaces artificial friction everywhere');
    assert.doesNotMatch(html, /Mobile control here is a concept/, 'Vision omits mobile-control gloss sentence');
    assert.ok(html.includes('<strong>invisible underlying infrastructure</strong>'), 'Vision highlights invisible underlying infrastructure');
    assert.ok(html.includes('<strong>lifelong pursuit</strong>'), 'Vision highlights lifelong pursuit');
    assert.ok(html.includes('eliminate unnecessary friction and I get to contribute to that movement, I’d already be more than content :) )'), 'Vision includes closing parenthetical note');
    const css = await (await fetchPage('/project-homepage/style.css')).text();
    assert.match(css, /#vision strong\s*\{[^}]*font-weight:\s*inherit;[^}]*color:\s*var\(--letude-beige\);/, 'Vision emphasis phrases inherit weight and use About beige');
    assert.doesNotMatch(css, /\.index-link-label\s*\{[^}]*background:/, 'Index links omit orange hover background block');
    const head = await fetchPage(path, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
  }
});

test('Projects aliases deliver the full directory directly with synced demos', async () => {
  const canonical = await (await fetchPage('/projects/')).text();
  for (const path of directories.flatMap((p) => [p, p + '?from=index'])) {
    const response = await fetchPage(path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal(await response.text(), canonical);
  }
  assert.match(canonical, /<link rel="canonical" href="https:\/\/zjz\.one\/projects\/">/);
  assert.match(canonical, /<title>Junze - Projects<\/title>/);
  assert.match(canonical, /<h2 class="project-name">Manitoba <span>Student Archives<\/span><\/h2>/);
  assert.equal([...canonical.matchAll(/class="project-preview-embed"/g)].length, 1);
  assert.equal([...canonical.matchAll(/class="project-preview-video"/g)].length, 9);
  for (const [path] of demoMedia('student-archives')) assert.ok(canonical.includes(path + '?v=' + mediaVersions.get(path)));
  for (const [path] of demoMedia('roven')) assert.ok(canonical.includes(path + '?v=' + mediaVersions.get(path)));
  assert.ok(canonical.indexOf('href="/projects/rag/"') < canonical.indexOf('href="/projects/roven/"'), 'Roven sits last');
  assert.ok(canonical.includes('src="https://vuelibre.com/logos/?embed=showcase"'));
  assert.ok(canonical.includes(`/project-homepage/project-cartofolio.mp4?v=${mediaVersions.get('/project-homepage/project-cartofolio.mp4')}`));
  assert.ok(canonical.includes(`/project-homepage/project-cartofolio.webp?v=${mediaVersions.get('/project-homepage/project-cartofolio.webp')}`));
  assert.ok(canonical.includes('/project-homepage/project-nodus.mp4'));
  assert.ok(canonical.includes('/project-homepage/project-nodus.webp'));
  for (const [path] of demoMedia('auvren')) assert.ok(canonical.includes(path + '?v=' + mediaVersions.get(path)));
  for (const [path] of otaPreview) assert.ok(canonical.includes(path));
  const rowNames = [...canonical.matchAll(/<h2 class="project-name">(.*?)<\/h2>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
  assert.deepEqual(rowNames, details.map(([,name]) => name));
  for (const [slug] of details) assert.ok(canonical.includes(`href="/projects/${slug}/"`), slug);
});

test('project names are plain text and each demo has separate zoom and page controls', async () => {
  for (const [path, count] of [['/', 6], ['/projects/', details.length]]) {
    const html = await (await fetchPage(path)).text();
    const previews = [...html.matchAll(/<div class="project-player">([\s\S]*?)<\/div>/g)];
    assert.equal(previews.length, count);
    assert.doesNotMatch(html, /<h[23][^>]*>\s*<a href="\/projects\/[^"]+\/"/);
    for (const [, preview] of previews) {
      assert.match(preview, /<button type="button" class="project-expand"[^>]*aria-haspopup="dialog"/);
      assert.match(preview, /<a class="project-redirect" href="\/projects\/[a-z0-9-]+\/"/);
      assert.equal([...preview.matchAll(/<a /g)].length, 1);
    }
  }
  for (const entry of ['app.mjs', 'directory.mjs']) {
    assert.ok((await (await fetchPage('/project-homepage/' + entry)).text())
      .includes('/project-homepage/project-viewer.mjs?ui=' + revision));
  }
  assert.equal((await fetchPage('/project-homepage/project-viewer.mjs')).status, 200);
});

test('detail pages render full-scale diagrams and images without click-to-enlarge lightboxes', async () => {
  for (const [slug] of details) {
    const html = await (await fetchPage('/projects/' + slug + '/')).text();
    assert.doesNotMatch(html, /class="diagram-expand"|data-lightbox-src|aria-haspopup="dialog"|<dialog\b/, slug);
  }
  for (const cssFile of ['nodus-detail.css', 'auvren-detail.css', 'logos-detail.css', 'wave-one-detail.css']) {
    const css = await (await fetchPage('/project-homepage/' + cssFile)).text();
    assert.doesNotMatch(css, /cursor:\s*zoom-in/, cssFile);
  }
});

test('detail flowcharts and Nodus demo galleries use focusable timeline tracks', async () => {
  const tracks = {
    logos: 1, nodus: 4, auvren: 1, 'manitoba-student-archives': 4,
    viarc: 1, 'ios-ota': 1, cartofolio: 1, 'swiftui-ios': 1, cards: 1, rag: 1,
  };
  for (const [slug, count] of Object.entries(tracks)) {
    const html = await (await fetchPage('/projects/' + slug + '/')).text();
    assert.equal([...html.matchAll(/ data-diagram-track[ >]/g)].length, count, slug);
    assert.equal([...html.matchAll(/ data-diagram-pin[ >]/g)].length, count, slug);
    const frames = html.match(/<div[^>]* data-diagram-pan[^>]*>/g);
    assert.equal(frames.length, count, slug);
    for (const frame of frames) {
      assert.match(frame, /role="region"/);
      assert.match(frame, /tabindex="0"/);
      assert.match(frame, /aria-label="[^"]+"/);
      assert.doesNotMatch(frame, /data-lenis-prevent/);
    }
  }
});

test('RAG serves the untouched horizontal architecture on detail and restores the original 16:9 preview in the directory', async () => {
  const mermaid = await readFile(new URL('../docs/operations/rag-memory.mmd', import.meta.url), 'utf8');
  const svg = mediaBytes.get(ragDiagram).body.toString();
  const previewSvg = mediaBytes.get(ragPreviewDiagram).body.toString();
  assert.match(svg, /viewBox="0 0 2480 960"/);
  assert.match(previewSvg, /viewBox="0 0 1680 945"/);
  assert.match(svg, /dur="18s"/);
  assert.match(previewSvg, /dur="18s"/);
  for (const [prefix, pattern] of [
    ['group', /^\s*subgraph (\w+)\["([^"]+)"\]/gm],
    ['node', /^\s*(\w+)\["([^"]+)"\]/gm],
  ]) {
    const definitions = [...mermaid.matchAll(pattern)];
    const ids = [...svg.matchAll(new RegExp(`id="${prefix}-(\\w+)"`, 'g'))].map(m => m[1]);
    assert.deepEqual(ids.sort(), definitions.map(m => m[1]).sort());
    for (const [, , label] of definitions) assert.ok(svg.includes('>' + label + '</text>'), label);
  }
  const connections = [...mermaid.matchAll(/^\s*(\w+) (-->|-\.->) (\w+)$/gm)];
  const paths = [...svg.matchAll(/<path id="edge-(\w+-\w+)"[^>]*>/g)];
  assert.deepEqual(paths.map(m => m[1]).sort(), connections.map(([, a, , b]) => a + '-' + b).sort());
  for (const [, a, arrow, b] of connections) {
    const path = paths.find(m => m[1] === a + '-' + b)[0];
    assert.ok(path.includes('marker-end'), path);
    assert.equal(path.includes('stroke-dasharray'), arrow === '-.->', path);
  }
  const detailUrl = ragDiagram + '?v=' + mediaVersions.get(ragDiagram);
  const previewUrl = ragPreviewDiagram + '?v=' + mediaVersions.get(ragPreviewDiagram);
  const detail = await (await fetchPage('/projects/rag/')).text();
  const directory = await (await fetchPage('/projects/')).text();
  assert.ok(detail.includes('src="' + detailUrl + '" width="2480" height="960"'));
  assert.ok(directory.includes('class="project-preview-image" src="' + previewUrl + '"'));
  assert.equal((svg.match(/attributeName="stroke-dashoffset"/g) || []).length, connections.length);
});

test('Logos detail serves OpenAI-style taxonomy showcase, Liquid Glass bar, and Mermaid-matched animated workflow', async () => {
  const mermaid = await readFile(new URL('../docs/operations/logos-workflow.mmd', import.meta.url), 'utf8');
  const svg = mediaBytes.get(logosWorkflowDiagram).body.toString();
  const [, width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(Number(width) > 2000 && Number(width) > Number(height) * 2);
  const stages = {
    CAT: ['SW','RID','QUE'],
    DISC: ['KIT','HTM','ARC','IDX','XVAL','CAND','SORT'],
    ENG: ['TREE','PHI','HULL','VCTR','PRF'],
    HITL: ['PREV','PUB','REV','SPEC','META','SITES'],
  };
  for (const [group, expected] of Object.entries(stages)) {
    const block = mermaid.split('subgraph '+group+'[')[1].split('    end')[0];
    assert.deepEqual([...block.matchAll(/^\s*(\w+)\["/gm)].map(m => m[1]), expected);
  }
  for (const edge of ['QUE --> KIT','QUE -.-> HTM','QUE -.-> ARC','QUE -.-> IDX','PRF --> PREV','PREV --> PUB','REV -.-> QUE','SPEC -.-> TREE','SPEC -.-> VCTR','PUB --> META','META --> SITES']) assert.ok(mermaid.includes(edge), edge);
  assert.match(svg, /dur="18s"/);
  assert.match(svg, /#eeeeee/i, 'Logos workflow SVG uses Notion node fill');
  assert.match(svg, /#999999/i, 'Logos workflow SVG uses Notion node stroke');
  assert.ok(svg.includes('rx="0"'), 'Logos workflow SVG uses sharp Notion corners');
  for (const [prefix, pattern] of [
    ['group', /^\s*subgraph (\w+)\["([^"]+)"\]/gm],
    ['node', /^\s*(\w+)\["([^"]+)"\]/gm],
  ]) {
    const definitions = [...mermaid.matchAll(pattern)];
    const ids = [...svg.matchAll(new RegExp(`id="${prefix}-(\\w+)"`, 'g'))].map(m => m[1]);
    assert.deepEqual(ids.sort(), definitions.map(m => m[1]).sort());
    for (const [, , label] of definitions) assert.ok(svg.includes('>' + label + '</text>'), label);
  }
  const connections = [...mermaid.matchAll(/^\s*(\w+) (-->|-\.->) (\w+)$/gm)];
  const paths = [...svg.matchAll(/<path id="edge-(\w+-\w+)"[^>]*>/g)];
  assert.deepEqual(paths.map(m => m[1]).sort(), connections.map(([, a, , b]) => a + '-' + b).sort());
  for (const [, a, arrow, b] of connections) {
    const path = paths.find(m => m[1] === a + '-' + b)[0];
    assert.ok(path.includes('marker-end'), path);
    assert.equal(path.includes('stroke-dasharray'), arrow === '-.->', path);
  }

  const response = await fetchPage('/projects/logos/');
  assert.equal(response.status, 200);
  const csp = response.headers.get('content-security-policy');
  assert.match(csp, /img-src 'self' data:;/);
  assert.match(csp, /frame-src 'self' https:\/\/vuelibre\.com;/);
  const html = await response.text();
  assert.match(html, new RegExp(`/project-homepage/logos-detail\\.css\\?ui=${revision}`));
  assert.match(html, new RegExp(`/project-homepage/editorial-detail\\.mjs\\?ui=${revision}`));
  const workflowUrl = logosWorkflowDiagram + '?v=' + mediaVersions.get(logosWorkflowDiagram);
  assert.ok(html.includes(workflowUrl), 'Logos page embeds hashed workflow SVG');
  const diagramResponse = await fetchPage(logosWorkflowDiagram);
  assert.match(diagramResponse.headers.get('content-security-policy'), /script-src 'none'; style-src 'unsafe-inline';/);
  const engine = html.match(/id="engine"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...engine.matchAll(/<h3>([^<]+)<\/h3>/g)].map(m => m[1]), ['Choose the scale','Read the silhouette','Find the visual center']);
  assert.doesNotMatch(engine, /Gradient-Aware Field Isolation|Measure three spans|>Longest<|>Horizontal<|>Vertical</i);
  assert.match(engine, /starting optical size[\s\S]*up or down a tier/);
  assert.doesNotMatch(engine, /engine-open-gauge|open-ring gauge/i);
  const productionTiers = [0.6971477, 0.7403132, 0.7861514, 0.8348278, 0.8866518];
  const ladder = html.match(/<ol class="logos-metric-ratios"[^>]*>([\s\S]*?)<\/ol>/)[1];
  assert.deepEqual([...ladder.matchAll(/<li>([\d.]+)<\/li>/g)].map(m => Number(m[1])), productionTiers);
  assert.equal((html.match(/<mroot><mi>φ<\/mi><mn>8<\/mn><\/mroot>/g) || []).length, 2);
  const swatches = engine.match(/<div class="logos-scale-steps"[\s\S]*?<\/div>/)[0];
  const samples = [...swatches.matchAll(/<rect width="([\d.]+)" height="100"[^>]*>\s*<circle[^>]* r="([\d.]+)"/g)];
  assert.equal(samples.length, productionTiers.length);
  samples.forEach(([, width, radius], i) => assert.ok(Math.abs(2 * radius / width - productionTiers[i]) < 1e-12));
  assert.equal(swatches.replace(/<[^>]*>/g, '').trim(), '');
  assert.match(engine, /outer contour[\s\S]*convex hull/i);
  assert.match(engine, /placement of asymmetric marks/);
  assert.match(engine, /M -18 -28 L 29 0 L -18 28 Z/);
  const philosophy = html.match(/id="philosophy"[\s\S]*?<\/section>/)[0];
  assert.match(philosophy, /I like order and consistency[\s\S]*Google Chrome, Edge, and Safari/);
  const workflow = html.match(/id="workflow"[\s\S]*?<\/section>/)[0];
  assert.match(workflow, /class="logos-workflow-pin" data-diagram-pin>[\s\S]*id="workflow-title"[\s\S]*class="logos-workflow-frame" data-diagram-pan/);
  assert.match(svg, /Industry · Category · Brand name/);
  assert.match(svg, /Screen all catalog domains/);
  assert.match(html, /<figure class="live-demo-shell">/);
  const liveCatalog = html.match(/<iframe id="logos-live-catalog"[^>]*>/)[0];
  assert.match(liveCatalog, /src="https:\/\/vuelibre\.com\/logos\/"/);
  assert.doesNotMatch(liveCatalog, /\binert\b|tabindex="-1"|embed=showcase/);
  assert.doesNotMatch(html, /logos-demo-interact|mm-example-name/);
  const taxonomy = html.match(/id="taxonomy"[\s\S]*?<\/section>/)[0];
  assert.doesNotMatch(taxonomy, /mm-tier|φ|0\.7\d\d|0\.8\d\d|contained-symbol/);
  assert.equal((taxonomy.match(/class="mm-art /g) || []).length, 9);
  for (const [id, [brand, file]] of Object.entries(logosCatalogExamples)) {
    const row = taxonomy.split(`data-taxonomy="${id}">`)[1].split('</li>')[0];
    assert.match(row, /class="mm-node-title"[\s\S]*?<(?:img|svg) class="mm-art /);
    assert.ok(row.includes(`/logos-catalog/${file}.svg`), file);
    assert.ok(row.includes(`="${brand}"`), brand);
  }
  assert.match(taxonomy, /data-taxonomy="contained-pictorial">\s*<div class="mm-leaf">\s*<span class="mm-node-title">Pictorial<\/span>/);
  const references = [...taxonomy.matchAll(/data-reference="[^"]+">([\s\S]*?)<\/li>/g)].map(([, row]) => {
    assert.doesNotMatch(row, /<(?:img|svg)\b|mm-ref-detail/);
    return row.replace(/<[^>]*>/g, '').trim();
  });
  assert.deepEqual(references, ['Site Favicon', 'Apple Touch Icon', 'Store App Icons']);
  assert.ok(!workflow.includes(logosSystemMapPath));
  assert.doesNotMatch(workflow, /Explore interactive map/);
  const spec = JSON.parse(await readFile(new URL('../docs/operations/logos-workflow.archify.json', import.meta.url), 'utf8'));
  assert.deepEqual(connections.map(([,a,,b]) => a+'-'+b).sort(), spec.connections.map(e => e.id).sort());
  assert.match(spec.meta.repository.revision, /^[a-f0-9]{40}$/);
  for (const node of spec.components) assert.ok(node.sources.length > 0);
  const viewer = await fetchPage(logosSystemMapPath);
  assert.equal(viewer.status,200);
  const viewerHTML = await viewer.text();
  assert.equal(viewerHTML, source.get(logosSystemMapPath).body.toString());
  const scripts = [...viewerHTML.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,2);
  for (const [,script] of scripts) assert.ok(viewer.headers.get('content-security-policy').includes('sha256-'+createHash('sha256').update(script).digest('base64')));
  for (const [catalogPath] of logosCatalogMedia) {
    assert.ok(html.includes(`${catalogPath}?v=${mediaVersions.get(catalogPath)}`), catalogPath);
    assert.equal((await fetchPage(catalogPath)).status, 200, catalogPath);
  }
  assert.match(html, /<nav class="top-bar" aria-label="Sections">/);
  assert.doesNotMatch(html, /Similarweb/i);
  assert.doesNotMatch(html, /5\.174/);
  assert.doesNotMatch(html, /40-Segment|40-cubic/i);
  assert.doesNotMatch(html, /Parent Brand|Sub-brand/);
  assert.doesNotMatch(html, /\bAtlas\b/i);
  assert.doesNotMatch(html, /\b7,?091\b/, 'omit the retired catalog count');
  assert.doesNotMatch(html, /logos-scroll-hint/);
  assert.ok(html.includes('10,000+'));
  assert.ok(html.includes('Browse all verified brands live'));
  assert.ok(html.includes('>Homepage</a>'));
  assert.equal([...html.matchAll(/class="mm-leaf(?:"| )/g)].length, 11);
  assert.equal([...html.matchAll(/class="mm-ref-leaf"/g)].length, 3);
  for (const branch of ['lockup', 'lockup-horizontal', 'lockup-vertical', 'pictorial', 'lettermark', 'wordmark', 'contained', 'emblem', 'alternative', 'alt-monochrome', 'alt-others']) {
    assert.ok(html.includes(`data-taxonomy="${branch}"`), branch);
  }
  for (const ref of ['site-favicon', 'apple-touch-icon', 'store-app-icons']) {
    assert.ok(html.includes(`data-reference="${ref}"`), ref);
  }
  assert.equal((await fetchPage('/project-homepage/logos-detail.css')).status, 200);
  assert.equal((await fetchPage('/project-homepage/diagram-scroll.mjs')).status, 200);
  assert.equal((await fetchPage(logosWorkflowDiagram)).status, 200);
});

test('Nodus detail serves five Systems sections, the captioned UI gallery, the Event and Projects demos and the source-backed diagrams', async () => {
  for (const [mmdFile, svgPath] of nodusDiagrams) {
    const mermaid = await readFile(new URL(`../docs/operations/${mmdFile}`, import.meta.url), 'utf8');
    const svg = mediaBytes.get(svgPath).body.toString();
    assert.match(svg, /viewBox="0 0 2280 760"/, svgPath);
    assert.match(svg, /dur="18s"/, svgPath);
    assert.ok(svg.includes('#eeeeee') && svg.includes('#999999') && svg.includes('rx="0"'), `${svgPath} uses pure Notion monochrome styling`);
    for (const [prefix, pattern] of [
      ['group', /^\s*subgraph (\w+)\["([^"]+)"\]/gm],
      ['node', /^\s*(\w+)\["([^"]+)"\]/gm],
    ]) {
      const definitions = [...mermaid.matchAll(pattern)];
      const ids = [...svg.matchAll(new RegExp(`id="${prefix}-(\\w+)"`, 'g'))].map(m => m[1]);
      assert.deepEqual(ids.sort(), definitions.map(m => m[1]).sort(), `${mmdFile} ${prefix}`);
      for (const [, , label] of definitions) assert.ok(svg.includes('>' + label + '</text>'), `${mmdFile}: ${label}`);
    }
    const connections = [...mermaid.matchAll(/^\s*(\w+) (-->|-\.->) (\w+)$/gm)];
    const paths = [...svg.matchAll(/<path id="edge-(\w+-\w+)"[^>]*>/g)];
    assert.deepEqual(paths.map(m => m[1]).sort(), connections.map(([, a, , b]) => a + '-' + b).sort(), `${mmdFile} edges`);
    for (const [, a, arrow, b] of connections) {
      const path = paths.find(m => m[1] === a + '-' + b)[0];
      assert.ok(path.includes('marker-end'), path);
      assert.equal(path.includes('stroke-dasharray'), arrow === '-.->', path);
    }
  }

  const response = await fetchPage('/projects/nodus/');
  assert.equal(response.status, 200);
  const csp = response.headers.get('content-security-policy');
  assert.match(csp, /img-src 'self' data:;/);
  const html = await response.text();
  assert.match(html, new RegExp(`/project-homepage/nodus-detail\\.css\\?ui=${revision}`));
  assert.match(html, new RegExp(`/project-homepage/editorial-detail\\.mjs\\?ui=${revision}`));
  assert.match(html, /<nav class="top-bar" aria-label="Sections">/);
  assert.ok(html.includes('href="#systems"'), 'top bar uses Systems tab');
  assert.doesNotMatch(html, /class="nodus-metrics"/, 'hero omits metrics strip');
  assert.doesNotMatch(html, /class="nodus-hero-demo"/, 'hero omits redundant 4-device overview video');
  assert.doesNotMatch(html, /class="nodus-pillars"/, 'motivation omits system pillars grid');
  const ui = html.match(/<section[^>]+id="part-ui"[\s\S]*?<\/section>/)[0];
  assert.equal((ui.match(/class="phone-demo"/g) || []).length, 6);
  assert.equal((ui.match(/<img /g) || []).length, 5);
  assert.equal((ui.match(/<video /g) || []).length, 1);
  assert.doesNotMatch(ui, /nodus-sys-grid|nodus-sys-card|nodus-tile-meta|Distributed Compute/);
  assert.doesNotMatch(html, /id="nodus-neural-svg"/, 'superseded radial neural graph is removed');
  const archSpec = JSON.parse(await readFile(new URL('../docs/operations/nodus-architecture.archify.json', import.meta.url), 'utf8'));
  const archSvg = mediaBytes.get(nodusSystemArchDiagram).body.toString();
  assert.match(archSvg, /data-quality-profile="standard"/);
  assert.doesNotMatch(archSvg, /<script\b/i, 'baked Archify system SVG carries no scripts');
  assert.ok(archSvg.includes('#eeeeee') && archSvg.includes('#999999') && archSvg.includes('rx="0"'), 'Archify SVG uses pure Notion monochrome styling');
  assert.ok(archSvg.includes('Remote Install · Test · Control'), 'iOS OTA uses three-part sublabel');
  assert.ok(archSvg.includes('Action Normalization · Live Feed'), 'Event Stream uses Action Normalization · Live Feed');
  assert.ok(archSvg.includes('GitHub Repo Decompose · Audit'), 'Project Tracker uses GitHub Repo Decompose · Audit');
  assert.doesNotMatch(html, /class="nodus-stage-controls"/, 'Part 01 omits capsule toggles in favor of pure scroll glide');
  assert.doesNotMatch(archSvg, /viarc\.lyo\.dev|Oracle Chicago|127\.0\.0\.1:8791/i, 'Archify SVG uses universal engineering naming');
  for (const component of archSpec.components) {
    assert.ok(archSvg.includes(`data-node-id="${component.id}"`), `Archify SVG contains ${component.id}`);
  }
  assert.ok(!html.includes(nodusSystemMapPath), 'project section presents the diagram inline');
  const systemViewer = await fetchPage(nodusSystemMapPath);
  assert.equal(systemViewer.status, 200);
  const systemViewerHtml = await systemViewer.text();
  assert.equal(systemViewerHtml, source.get(nodusSystemMapPath).body.toString());
  assert.match(systemViewerHtml, /data-theme="light"/, 'interactive system architecture defaults to light theme');
  const systemScriptHashes = [...systemViewerHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, body]) => "'sha256-" + createHash('sha256').update(body).digest('base64') + "'");
  assert.equal(systemScriptHashes.length, 2);
  assert.ok(systemViewer.headers.get('content-security-policy').includes('script-src ' + systemScriptHashes.join(' ') + ';'));
  assert.ok(html.includes('class="nodus-hero-icon"'), 'hero includes Nodus app icon PNG');
  assert.ok(html.includes('id="architecture"'));
  assert.ok(html.includes('id="systems"'));
  for (const partId of ['part-sync', 'part-ui', 'part-events-project', 'part-files', 'part-usage']) {
    assert.ok(html.includes(`id="${partId}"`), partId);
  }
  assert.equal((ui.match(/<figcaption>/g) || []).length, 6);
  const events = html.match(/<section[^>]+id="part-events-project"[\s\S]*?<\/section>/)[0];
  assert.match(events, /03 · Event &amp; Projects<\/p>/);
  assert.match(events, /<h2[^>]+>Follow agent activity and project progress<\/h2>/);
  assert.equal((events.match(/<video /g) || []).length, 1);
  assert.match(events, /demo-events\.mp4[\s\S]*<figcaption>\s*<h3>Refined 3-Tier Event Hub<\/h3>/);
  assert.equal((events.match(/class="nodus-hub-figure"/g) || []).length, 2);
  assert.match(events, /ui-projects\.webp[^>]+loading="lazy"[^>]*>[\s\S]*?<figcaption>\s*<h3>Projects<\/h3>/);
  assert.match(events, /<h3>Projects<\/h3>\s*<p>Each project breaks down into three levels—modules, components, and atoms\.<\/p>/);
  assert.doesNotMatch(events, /nodus-project-sim|data-tok-tab/);
  const filesystem = html.match(/<section[^>]+id="part-files"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...filesystem.matchAll(/<dt>([^<]+)<\/dt>/g)].map(m => m[1]),
    ['File Sources', 'Miller Columns', 'On-Demand Thumbnails', 'Native Readers', 'Safe Remote Editing']);
  assert.match(filesystem, /copy and paste text/);
  assert.doesNotMatch(filesystem, /61\.8%|60\.8%/);
  assert.ok(html.includes('>Homepage</a>'));
  assert.doesNotMatch(html, /<video[^>]*\bautoplay\b/, 'all Nodus videos lazy-load');
  const recordings = [...html.matchAll(/<video data-src="([^"]+)" data-av1="([^"]+)"[^>]* width="(\d+)" height="(\d+)"[^>]*>/g)];
  assert.deepEqual(recordings.map(([, , , w, h]) => [Number(w), Number(h)]),
    [[828, 1800], [828, 1800], [660, 1434], [660, 1434]]);
  for (const [, h264, av1, width, height] of recordings) {
    const base = h264.split('?')[0];
    const alternate = av1.split('?')[0];
    assert.equal(alternate, base.replace('.mp4', '-av1.mp4'));
    for (const [path, codec] of [[base, 'avc1'], [alternate, 'av01']]) {
      const bytes = mediaBytes.get(path).body;
      const entry = bytes.indexOf(codec, bytes.indexOf('stsd') + 4, 'ascii');
      assert.ok(entry > 0, path);
      assert.deepEqual([bytes.readUInt16BE(entry + 28), bytes.readUInt16BE(entry + 30)],
        [Number(width), Number(height)], path);
      assert.ok(bytes.indexOf('moov') < bytes.indexOf('mdat'), path);
    }
  }
  for (const [mediaPath] of nodusDetailMedia) {
    assert.ok(html.includes(`${mediaPath}?v=${mediaVersions.get(mediaPath)}`), `HTML includes hashed ${mediaPath}`);
    assert.equal((await fetchPage(mediaPath)).status, 200, mediaPath);
  }
  assert.equal((await fetchPage('/project-homepage/nodus-detail.css')).status, 200);
  assert.equal((await fetchPage('/project-homepage/editorial-detail.mjs')).status, 200);
});

test('Auvren detail serves full-bleed Agent Access dual-worker architecture, 3 demo assets, credential graph, and Numbers expenditure report', async () => {
  const response = await fetchPage('/projects/auvren/');
  assert.equal(response.status, 200);
  const csp = response.headers.get('content-security-policy');
  assert.match(csp, /img-src 'self' data:;/);
  const html = await response.text();
  assert.match(html, new RegExp(`/project-homepage/auvren-detail\\.css\\?ui=${revision}`));
  assert.match(html, new RegExp(`/project-homepage/auvren-detail\\.mjs\\?ui=${revision}`));
  assert.match(html, /<nav class="top-bar" aria-label="Sections">/);
  assert.ok(html.includes('class="auvren-hero-icon"'), 'hero includes Auvren app icon PNG');
  assert.match(html, /1,500 providers and 17,000 actions/);
  assert.match(html, /Limited Window[\s\S]*Fresh Database Admission/);
  assert.ok(html.includes('Decrypt Worker') && html.includes('Inject Worker'), 'documents dual-worker Decrypt & Inject separation');
  assert.doesNotMatch(html, /\bwallets?\b/i);
  const graph = html.slice(html.indexOf('id="auvren-graph-explorer"'), html.indexOf('id="part-ui"'));
  const buttons = [...graph.matchAll(/aria-controls="(record-description-\d+)" aria-pressed="(true|false)">([^<]+)<\/button>/g)];
  assert.deepEqual(buttons.map(m => m[3]), ['Logins', 'API Keys', 'Bank Cards', 'Subscriptions &amp; Bills']);
  assert.deepEqual(buttons.map(m => m[2]), ['true', 'false', 'false', 'false']);
  assert.deepEqual(buttons.map(m => m[1]), [...graph.matchAll(/<p id="(record-description-\d+)"/g)].map(m => m[1]));
  for (const route of ['/', '/projects/']) {
    const listing = await (await fetchPage(route)).text();
    assert.match(listing, /Auvren connects logins, API keys, cards, and bills\./);
  }
  const closing = html.slice(html.indexOf('id="philosophy"'), html.indexOf('</main>'));
  const paragraphs = [...closing.matchAll(/<p>([^<]+)<\/p>/g)].map(match => match[1]);
  assert.equal(paragraphs.length, 2);
  assert.match(paragraphs[0], /^A lot of the software.*the kind of project I want to keep building\.$/);
  assert.match(paragraphs[1], /^Android is highly customizable,.*payment services at the system level.*transaction details.*expense tracker and spending rating system.*automatically log every payment on iOS.*experimental feature mainly for my own use\.$/);
  const report = html.slice(html.indexOf('<div class="ex-report"'), html.indexOf('id="philosophy"'));
  assert.match(report, /^<div class="ex-report" id="ex-report">\s*<section class="ex-taxonomy"[\s\S]*?class="ex-tree"[\s\S]*?<\/section>\s*<p class="ex-sample">[\s\S]*?data-ex-chart="doughnut"[\s\S]*?data-ex-chart="pie"/);
  assert.doesNotMatch(html, /Open Expenditure Tracker|All categories|ex-sheet|ex-open|ex-category|\bCNY\b/);
  assert.doesNotMatch(report, /<table\b|<select\b/);
  assert.match(report, /data-ex-chart="doughnut"[\s\S]*?Expenditure<\/strong><span>\$3,454\.00/);
  assert.match(report, /data-ex-chart="pie"[\s\S]*?Dining<\/strong><span>\$470\.00/);
  assert.equal((report.match(/data-ex-chart=/g) || []).length, 2);
  const radii = [...report.matchAll(/<figure class="ex-amount"[^>]*>[\s\S]*?<path d="M [^"]*? A ([\d.]+) /g)]
    .map(match => Number(match[1]));
  assert.equal(radii.length, 2);
  assert.ok(Math.abs(radii[1] / radii[0] - 0.618) < 1e-6, 'Dining diameter relative to Expenditure');
  const overview = report.match(/class="ex-tree"[\s\S]*?<\/svg>/)[0];
  assert.equal((overview.match(/data-ex-branch=/g) || []).length, 12);
  assert.equal((overview.match(/data-ex-class=/g) || []).length, 41);
  assert.equal((report.match(/class="ex-tree"/g) || []).length, 1);
  assert.doesNotMatch(overview, /role="button"|tabindex|<button|<a /);
  assert.doesNotMatch(report, /ex-back|data-ex-group/);
  assert.match(overview, /data-ex-class="Coffee"/);
  assert.match(overview, /data-ex-class="Beverage"/);
  const ui = html.match(/id="part-ui"[\s\S]*?<\/section>/)[0];
  assert.match(ui, />User Interface<\/h2>/);
  assert.equal((ui.match(/<img /g) || []).length, 2);
  assert.doesNotMatch(ui, /auvren-sys-card|Brand Unity|Read-Only Assets/);
  assert.match(overview, /data-ex-class="Mortgage"/);
  assert.match(html, /#52D6FC/);
  assert.match(html, /#FFF056/);
  assert.match(html, /Sample amounts · \$/);
  assert.doesNotMatch(html, /health-grade|Body Health|Financial Health/);
  assert.doesNotMatch(html, /<video[^>]*\bautoplay\b/, 'all Auvren videos lazy-load');

  const archSpec = JSON.parse(await readFile(new URL('../docs/operations/auvren-architecture.archify.json', import.meta.url), 'utf8'));
  const archSvg = mediaBytes.get(auvrenSystemArchDiagram).body.toString();
  assert.match(archSvg, /viewBox="0 0 2092 774"/);
  assert.match(archSvg, /data-quality-profile="standard"/);
  assert.doesNotMatch(archSvg, /<script\b/i, 'baked Archify Auvren SVG carries no scripts');
  assert.ok(archSvg.includes('#eeeeee') && archSvg.includes('#999999') && archSvg.includes('rx="0"'), 'Auvren Archify SVG uses pure Notion monochrome styling');
  assert.doesNotMatch(archSvg, /viarc\.lyo\.dev|Oracle Chicago|127\.0\.0\.1:8791|dev\.lyo\.pass/i, 'Auvren SVG uses universal engineering naming');
  for (const component of archSpec.components) {
    assert.ok(archSvg.includes(`data-node-id="${component.id}"`), `Auvren Archify SVG contains ${component.id}`);
  }

  assert.ok(!html.includes(auvrenSystemMapPath), 'project section presents the diagram inline');
  const systemViewer = await fetchPage(auvrenSystemMapPath);
  assert.equal(systemViewer.status, 200);
  const systemViewerHtml = await systemViewer.text();
  assert.equal(systemViewerHtml, source.get(auvrenSystemMapPath).body.toString());
  assert.match(systemViewerHtml, /data-theme="light"/, 'interactive Auvren architecture defaults to light theme');
  for (const diagram of [archSvg, systemViewerHtml]) {
    for (const label of ['API &amp; MCP Gateway', 'AES-256-GCM', 'Approval &amp; Push Queue',
      'Egress &amp; SSRF Guard', 'First-Pass Redactor', 'Response Scrubber &amp; Audit',
      'Receipt or JSONPath projection', 'Audit record']) assert.ok(diagram.includes(label), label);
  }
  for (const surface of [html, archSvg, systemViewerHtml]) {
    assert.doesNotMatch(surface, /OpenConnector|Cloudflare|1,499|16,921|1,518|first-primary|15[- ]min|2026-07-28|modules\/backend|SSO DAG/i);
    assert.match(surface, /1,500 providers/i);
    assert.match(surface, /17,000 actions/i);
  }
  const systemScriptHashes = [...systemViewerHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, body]) => "'sha256-" + createHash('sha256').update(body).digest('base64') + "'");
  assert.equal(systemScriptHashes.length, 2);
  assert.ok(systemViewer.headers.get('content-security-policy').includes('script-src ' + systemScriptHashes.join(' ') + ';'));

  for (const [mediaPath] of auvrenDetailMedia) {
    assert.ok(html.includes(`${mediaPath}?v=${mediaVersions.get(mediaPath)}`), `HTML includes hashed ${mediaPath}`);
    assert.equal((await fetchPage(mediaPath)).status, 200, mediaPath);
  }
  assert.equal((await fetchPage('/project-homepage/auvren-detail.css')).status, 200);
  assert.equal((await fetchPage('/project-homepage/auvren-detail.mjs')).status, 200);
});

test('the 1080p AV1 project demos fit within each existing 720p transfer budget', () => {
  for (const slug of ['student-archives', 'nodus', 'auvren', 'viarc', 'ios-ota', 'cartofolio', 'swiftui-ios', 'cards', 'roven']) {
    const stem = '/project-homepage/project-' + slug;
    assert.ok(mediaBytes.get(stem + '-1080p-av1.mp4').body.length <= mediaBytes.get(stem + '.mp4').body.length, slug);
  }
});

test('each project detail has both route prefixes, slash forms, and synced demo', async () => {
  for (const [slug, name] of details) {
    const expected = await (await fetchPage(`/projects/${slug}/`)).text();
    assert.match(expected, new RegExp(`<title>Junze - Projects - ${name}<\\/title>`));
    assert.ok(expected.includes(`<link rel="canonical" href="https://zjz.one/projects/${slug}/">`));
    for (const section of ['nav', 'footer']) {
      const regions = [...expected.matchAll(new RegExp('<' + section + '\\b[^>]*>([\\s\\S]*?)</' + section + '>', 'g'))];
      assert.ok(regions.some(([, body]) => /<a(?: class="brand")? href="\/">Homepage<\/a>/.test(body)), slug + ' ' + section);
    }
    const phones = [...expected.matchAll(/<div class="phone-demo">\s*<(?:img|video)\b[^>]*>/g)];
    assert.equal(phones.length, ({ nodus: 11, auvren: 3, viarc: 2, 'ios-ota': 2 })[slug] ?? 0, slug);
    const handsetFilms = [...expected.matchAll(/data-handset-film="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(handsetFilms, ['ios-ota', 'viarc', 'swiftui-ios'].includes(slug) ? [slug] : [],
      slug + ' single-device studio framing');
    const portraitScreens = [...expected.matchAll(/<(?:img|video)\b[^>]*>/g)].filter(([tag]) => {
      const w = Number(tag.match(/\bwidth="(\d+)"/)?.[1]);
      const h = Number(tag.match(/\bheight="(\d+)"/)?.[1]);
      return w > 0 && h / w > 2 && h / w < 2.3;
    });
    assert.equal(portraitScreens.length, phones.length, slug + ' standalone phone captures');
    const floatingBar = expected.match(/<nav class="top-bar"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    if (floatingBar) assert.doesNotMatch(floatingBar, /href="\/projects?\/?"/, slug);
    const closing = expected.slice(expected.indexOf('id="philosophy"'), expected.indexOf('</main>'));
    assert.equal((expected.match(/id="philosophy"/g) || []).length, 1, slug);
    assert.match(closing, /<h2 id="philosophy-title">My Insight<\/h2>\s*<p>[\s\S]+?<\/p>\s*<\/div>\s*<\/section>\s*$/, slug);
    assert.doesNotMatch(closing, /<section\b|eyebrow|philosophy-tags|<span\b/, slug);
    assert.equal((expected.match(/>My Insight</g) || []).length, 1, slug);
    assert.doesNotMatch(expected, />Personal insight<|>My Philosophy<|>Philosophy<|Engineering Philosophy|<!-- detail-/i);
    if (floatingBar?.includes('href="#philosophy"')) {
      assert.match(floatingBar, /href="#philosophy"><span class="top-bar-label"><span>Insight<\/span>/);
    }
    assert.match(expected, new RegExp(`/project-homepage/detail\\.css\\?ui=${revision}`));
    assert.doesNotMatch(expected, /\/logos\/fonts\//);
    if (slug === 'logos') assert.ok(expected.includes('src="https://vuelibre.com/logos/"'));
    if (slug === 'manitoba-student-archives') {
      assert.ok(!expected.includes('/project-homepage/project-student-archives.mp4'));
      for (const [path] of blackHoleVideos) {
        assert.ok(expected.includes(path + '?v=' + mediaVersions.get(path)), 'Detail rendition ' + path);
      }
    }
    if (['ios-ota', 'swiftui-ios', 'cards', 'roven'].includes(slug)) {
      for (const [path] of demoMedia(slug)) {
        assert.ok(expected.includes(path + '?v=' + mediaVersions.get(path)), 'Detail rendition ' + path);
      }
    }
    if (slug === 'cartofolio') {
      assert.match(expected, /<iframe id="cartofolio-live-map"[^>]+src="https:\/\/vuelibre\.com\/cartofolio\/chinois\/"/);
      assert.match(expected, /<a href="https:\/\/vuelibre\.com\/cartofolio\/chinois\/" target="_blank" rel="noopener noreferrer">Open full map/);
      assert.match(expected, /href="#demo"><span class="top-bar-label"><span>Demo<\/span>/);
      assert.doesNotMatch(expected, /href="#systems"|id="systems"|<video\b/);
    }
    if (slug === 'ios-ota') {
      assert.ok(expected.includes('/project-homepage/project-ios-ota.mp4'));
      assert.ok(expected.includes('/project-homepage/project-ios-ota.webp'));
    }
    for (const prefix of ['project', 'projects']) {
      for (const suffix of ['', '/']) {
        const path = `/${prefix}/${slug}${suffix}`;
        const response = await fetchPage(path);
        assert.equal(response.status, 200, path);
        assert.match(response.headers.get('content-security-policy'), /frame-src 'self' https:\/\/vuelibre\.com;/);
        assert.equal(await response.text(), expected, path);
        assert.equal((await fetchPage(path, 'GET', 'https://vuelibre.com')).status, 404, path);
      }
    }
  }
});

test('legacy school-records routes permanently redirect to manitoba-student-archives', async () => {
  for (const prefix of ['project', 'projects']) {
    for (const suffix of ['', '/']) {
      const response = await fetchPage(`/${prefix}/school-records${suffix}?from=legacy`);
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), 'https://zjz.one/projects/manitoba-student-archives/?from=legacy');
    }
  }
});

test('allowlist, host boundary, bundled fonts, glasswork, favicon, and MP4 byte-ranges work cleanly', async () => {
  for (const bad of ['/project/unknown', '/project-homepage/detail.html', '/project-homepage/private.mjs', '/logos/']) {
    assert.equal((await fetchPage(bad)).status, 404, bad);
  }
  assert.equal((await fetchPage('/', 'GET', 'https://vuelibre.com')).status, 404);
  assert.equal((await fetchPage('/', 'POST')).status, 405);

  for (const path of ['/favicon.svg', '/project-homepage/favicon.svg']) {
    const res = await fetchPage(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.get('content-type'), 'image/svg+xml');
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), favicon);
  }
  for (const name of uiFiles) {
    const res = await fetchPage(`/project-homepage/${name}`);
    assert.equal(res.status, 200, name);
    assert.equal(res.headers.get('cache-control'), 'no-store');
  }
  for (const name of fontFiles) {
    const path = `/project-homepage/${name}`;
    const res = await fetchPage(path);
    assert.equal(res.status, 200, name);
    assert.equal(res.headers.get('content-type'), 'font/woff2');
    assert.equal(res.headers.get('cache-control'), 'public, max-age=3600');
    const hashed = await fetchPage(`${path}?v=${mediaVersions.get(path)}`);
    assert.equal(hashed.status, 200, name);
    assert.equal(hashed.headers.get('cache-control'), 'public, max-age=31536000, immutable');
  }
  for (const [path, { body, type }] of mediaBytes) {
    const res = await fetchPage(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.get('content-type'), type, path);
    assert.equal(res.headers.get('cache-control'), 'public, max-age=3600', path);
    const hashed = await fetchPage(`${path}?v=${mediaVersions.get(path)}`);
    assert.equal(hashed.status, 200, path);
    assert.equal(hashed.headers.get('cache-control'), 'public, max-age=31536000, immutable', path);
    if (type === 'video/mp4') {
      assert.equal(res.headers.get('accept-ranges'), 'bytes', path);
      const partial = await handler.fetch(new Request('https://zjz.one' + path, { headers: { range: 'bytes=0-1023' } }), env);
      assert.equal(partial.status, 206, path);
      assert.equal(partial.headers.get('content-range'), `bytes 0-1023/${body.length}`, path);
      assert.deepEqual(Buffer.from(await partial.arrayBuffer()), body.subarray(0, 1024), path);
    }
  }
});

test('project diagrams ship OpenAI Sans and natural-width labels', async () => {
  const diagrams = [...source.keys()].filter(path => path === mapRoot + '.svg' || /\/project-[^/]+\.svg$/.test(path));
  assert.equal(diagrams.length, 16);
  for (const path of diagrams) {
    const response = await fetchPage(path);
    const svg = await response.text();
    assert.match(response.headers.get('content-security-policy'), /script-src 'none'; style-src 'unsafe-inline'; font-src data:/);
    assert.match(svg, /@font-face\{font-family:"OpenAI Sans";[^}]*data:font\/woff2;base64,/);
    assert.doesNotMatch(svg, /\b(?:textLength|lengthAdjust)=/);
  }
  const spec = JSON.parse(await readFile(new URL('../docs/operations/nodus-architecture.archify.json', import.meta.url)));
  const edges = new Set(spec.connections.map(edge => edge.from + '>' + edge.to));
  for (const edge of ['nodus_core>files', 'files>volumes', 'files>s3', 'files>drive', 'nodus_core>action_journal', 'history>event_wal',
    'history>usage_wal', 'claude_rt>session_wal', 'session_wal>archives', 'archived_sessions>archives', 'archives>nas']) assert.ok(edges.has(edge), edge);
  assert.ok(!edges.has('files>archives'));
  const page = await (await fetchPage('/projects/nodus/')).text();
  assert.doesNotMatch(page, /data-rail-prev|data-rail-next|>Durable WAL</);
  for (const id of ['ui-rail', 'hub-rail']) assert.ok(page.includes('id="' + id + '" data-diagram-pin data-diagram-pan'));
  const journals = spec.boundaries.find(group => group.label === 'Device Journals').wraps;
  assert.deepEqual(journals, ['action_journal', 'event_wal', 'usage_wal', 'session_wal']);
  const nodes = new Map(spec.components.map(node => [node.id, node]));
  assert.equal(new Set(journals.map(id => nodes.get(id).pos[1])).size, 1);
  assert.deepEqual(['files', 'drive', 'archives'].map(id => nodes.get(id).label), ['Files System', 'Cloud Drive', 'Session Archive']);
});

test('Nodus closes Systems with My Insight and serves the standalone app map', async () => {
  for (const alias of ['/projects/nodus/', '/project/nodus']) {
    const html = await (await fetchPage(alias)).text();
    assert.doesNotMatch(html, /Inside the Nodus app|id="app-architecture"|nodus\/app-architecture\.(svg|html)/);
    const endOfUsage = html.indexOf('</section>', html.indexOf('id="part-usage"'));
    assert.match(html.slice(endOfUsage), /^<\/section>\s*<\/div>\s*<section[^>]* id="philosophy"/);
    const closing = html.slice(html.indexOf('id="philosophy"'), html.indexOf('</main>'));
    const paragraphs = [...closing.matchAll(/<p>([^<]+)<\/p>/g)].map(match => match[1]);
    assert.equal(paragraphs.length, 3);
    assert.match(paragraphs[0], /^Nodus is my core project\..*80% of my phone time.*similar apps/);
    assert.match(paragraphs[1], /^I feel the same way about Microsoft.*Power Platform and Azure.*CLI, an agent/);
    assert.match(paragraphs[2], /^That’s a bit of a tangent.*attention/);
  }
  const viewer = await fetchPage(mapRoot + '.html');
  assert.equal(viewer.status, 200);
  const html = await viewer.text();
  assert.equal(html, source.get(mapRoot + '.html').body.toString());
  const scriptHashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, body]) => "'sha256-" + createHash('sha256').update(body).digest('base64') + "'");
  assert.ok(scriptHashes.length > 0);
  assert.ok(viewer.headers.get('content-security-policy').includes('script-src ' + scriptHashes.join(' ') + ';'));
  const preview = await fetchPage(mapRoot + '.svg');
  assert.equal(preview.headers.get('content-type'), 'image/svg+xml');
  assert.match(preview.headers.get('content-security-policy'), /script-src 'none'/);
  assert.match(await preview.text(), /data-quality-profile="showcase"/);
});

for (const [slug, assetSlug, height, expectedWorkflow] of waveOne) {
  test(`Wave 1 ${slug} serves a private-deployment-free detail page and complete media`, async () => {
    const primary = await fetchPage(`/projects/${slug}/`);
    assert.equal(primary.status, 200);
    const html = await primary.text();
    const privateDeployment = /lyo\.dev|zjz\.world|\b(?:Oracle Chicago|MacBook Air|Mac mini|localhost)\b|\b(?:127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|100\.\d+\.\d+\.\d+)\b|https?:\/\/(?!zjz\.one\/|www\.w3\.org\/)/i;
    for (const prefix of ['projects', 'project']) {
      for (const suffix of ['', '/']) {
        const alias = await fetchPage(`/${prefix}/${slug}${suffix}`);
        assert.equal(alias.status, 200);
        assert.equal(await alias.text(), html);
        assert.match(alias.headers.get('content-security-policy'), /img-src 'self' data:;/);
      }
    }
    assert.doesNotMatch(html, privateDeployment);
    assert.equal([...html.matchAll(/<script\b[^>]*\bsrc="\/project-homepage\/wave-one-detail\.mjs[^"]*"[^>]*><\/script>/g)].length, 1);
    assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)|\bautoplay\b|class="[^"]*diagram-expand|data-lightbox-src|<dialog\b/);
    const sections = html.match(/<nav class="top-bar"[\s\S]*?<\/nav>/)[0];
    assert.deepEqual([...sections.matchAll(/<a href="([^"]+)"/g)].map(([, href]) => href),
      ['#overview', '#architecture', assetSlug === 'ios-ota' ? '#demo' : '#systems', '#philosophy']);
    const architecture = html.match(/<section[^>]+id="architecture"[\s\S]*?<\/section>/)[0];
    assert.match(architecture, /<\/div>\s*<div data-diagram-track>\s*<div data-diagram-pin data-diagram-pan/);
    const svgPath = `/project-homepage/project-${assetSlug}-architecture.svg`;
    assert.ok(architecture.includes(svgPath + '?v=' + mediaVersions.get(svgPath)));
    const diagram = await fetchPage(svgPath);
    assert.equal(diagram.status, 200);
    assert.equal(diagram.headers.get('content-type'), 'image/svg+xml');
    const svg = await diagram.text();
    assert.match(svg, new RegExp(`viewBox="0 0 2120 ${height}"`));
    assert.match(svg, expectedWorkflow);
    assert.doesNotMatch(svg, /<script\b|foreignObject|<filter\b|<pattern\b|\bon\w+=|drop-shadow/i);
    assert.doesNotMatch(svg, privateDeployment);
    assert.match(svg, /<rect width="2120" height="\d+" fill="#ffffff"/);
    assert.doesNotMatch(svg, /rx="[^0]/);
    assert.match(svg, /rx="0" fill="#eeeeee" stroke="#999999" stroke-width="1"/);
    assert.match(svg, /rx="0" fill="#fcfcfc" stroke="#888888" stroke-width="1"/);
    assert.match(svg, /M \d+ \d+ H \d+" fill="none" stroke="#666666"/);
    assert.match(svg, /text-anchor="middle"/);
    const video = html.match(/<video\b[^>]*>/)[0];
    assert.match(video, /\sdata-src=/);
    assert.doesNotMatch(video, /\ssrc=|\bcontrols\b|\bautoplay\b/);
    assert.doesNotMatch(html, /data-lazy-videos|auvren-/);
    if (assetSlug === 'ios-ota') {
      const remote = html.match(/<section[^>]*aria-labelledby="system-1"[\s\S]*?<\/section>/)[0];
      assert.match(remote, /data-video-sequence/);
      const recordings = [...remote.matchAll(/<div class="phone-demo">(<video\b[^>]*>)/g)].map(m => m[1]);
      assert.equal(recordings.length, 2);
      for (const [index, name] of ['instagram-remote-control', 'calculator'].entries()) {
        assert.ok(recordings[index].includes('/ios-ota/' + name + '.mp4'));
        assert.match(recordings[index], /muted playsinline preload="none"/);
        assert.doesNotMatch(recordings[index], /\ssrc=|\bcontrols\b|\bautoplay\b|\bloop\b/);
      }
      assert.match(remote, /Install an app[\s\S]+Solve a problem[\s\S]+These are just two examples/);
      assert.doesNotMatch(html, /spec-tab-|Technical specifications|<h2[^>]*>Live debugging/i);
      assert.doesNotMatch(video, /instagram-remote-control|paired-control|calculator/);
      for (const [path, type] of otaRemoteMedia) {
        assert.ok(remote.includes(path + '?v=' + mediaVersions.get(path)), path);
        const media = await fetchPage(path, 'HEAD');
        assert.equal(media.status, 200);
        assert.equal(media.headers.get('content-type'), type);
      }
    }
    if (assetSlug === 'student-archives') {
      const overview = html.match(/id="overview"[\s\S]*?<\/section>/)[0];
      assert.match(overview, /01 · Background[\s\S]+Black Hole \(1989–1994\)[\s\S]+Microfiche \(1955–1969\)[\s\S]+Saved Paper Files \(1969–1989\)/);
      assert.match(overview, /more than 300 distinct layouts/);
    }
    for (const label of [assetSlug === 'student-archives' ? '01 · Background' : '01 · Motivation', '02 · System Architecture', 'My Insight']) assert.ok(html.includes(label));
    assert.equal((html.match(/role="tab"/g) || []).length, 0);
    assert.equal((html.match(/role="tabpanel"/g) || []).length, 0);
    assert.equal((html.match(/<article>/g) || []).length, 0);
    for (const weight of ['medium','semibold']) assert.ok(html.includes('rel="preload" href="/project-homepage/openai-sans-v2-' + weight));
    if (assetSlug === 'student-archives') {
      assert.deepEqual([...architecture.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(m => m[1]), ['Black Hole','Microfiche','Saved Paper Files']);
      assert.doesNotMatch(architecture, /editorial-arch-footnotes/);
      const flows = [
        ['microfiche', ['1.03', '2.242', 'Review page previews'], [['baseline','detect'],['preview','crop'],['ready','ocr']]],
        ['saved-paper-files', ['Split PDF', '5 similar unfamiliar pages', 'Study or dismiss', 'Unknown hold'], [['classify','discover'],['review','library'],['low','return'],['return','source']]],
      ];
      for (const [name, labels, edges] of flows) {
        const path = '/project-homepage/project-' + name + '-architecture.svg';
        assert.ok(architecture.includes(path + '?v=' + mediaVersions.get(path)));
        const image = await fetchPage(path);
        assert.equal(image.status, 200);
        const body = await image.text();
        for (const label of labels) assert.ok(body.includes(label), label);
        for (const [from,to] of edges) assert.ok(body.includes(`data-from="${from}" data-to="${to}"`));
        if (name === 'saved-paper-files') assert.doesNotMatch(body, /microfiche|overlap/i);
      }
    }
    const topology = {
      'student-archives': [['source','clean'],['parser','exceptions'],['rules','merge'],['merge','docx'],['docx','csv']],
      viarc: [['viarc','packet'],['viarc','admit'],['viarc','map'],['host','keyframe'],['readback','map']],
      'ios-ota': [['bundle','bridge'],['plan','bridge'],['request','bridge'],['bridge','validator'],['bridge','dispatch'],['bridge','instruments'],['phone','identity'],['phone','observation'],['observation','operator'],['operator','next'],['next','runner'],['phone','picker'],['picker','movie'],['movie','attachment'],['attachment','macfile'],['phone','stream']],
    };
    for (const [from,to] of topology[assetSlug]) assert.ok(svg.includes(`data-from="${from}" data-to="${to}"`));
    const ids = [...svg.matchAll(/class="node" id="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    if (slug === 'viarc') {
      assert.match(svg, /<image[^>]+href="data:image\/png;base64,/);
      assert.match(diagram.headers.get('content-security-policy'), /img-src 'self' data:;/);
    }
    const expectedMedia = assetSlug === 'student-archives'
      ? [...blackHoleVideos, ['/project-homepage/project-student-archives.webp', 'image/webp']]
      : assetSlug === 'viarc' ? viarcRemoteMedia : demoMedia(assetSlug);
    if (assetSlug === 'student-archives') {
      assert.doesNotMatch(video, /\bloop\b|project-student-archives[^"]*\.mp4/);
      assert.match(video, /Template 3 CSV/);
      const blackHole = html.match(/<section[^>]*aria-labelledby="system-0"[\s\S]*?<\/section>/)[0];
      assert.deepEqual([...blackHole.matchAll(/<li><strong>([^<]+)<\/strong>/g)].map(match => match[1]), ['Birth dates.', 'Spaces and zeros.', 'Course codes.']);
      assert.match(blackHole, /<strong>My department[^<]+The Power Platform Integration lately imported those files without reprocessing\.<\/strong>/);
      assert.match(blackHole, /manual review[\s\S]*Word transcripts[\s\S]*CSV for each school[\s\S]*Power Platform[\s\S]*without reprocessing[\s\S]*<video/);
      const micro = html.match(/<section[^>]*aria-labelledby="system-1"[\s\S]*?<\/section>/)[0];
      const paper = html.match(/<section[^>]*aria-labelledby="system-2"[\s\S]*?<\/section>/)[0];
      assert.deepEqual([...micro.matchAll(/<li><strong>([^<]+)<\/strong>/g)].map(m => m[1]), ['Detect.', 'Isolate.', 'Crop.']);
      assert.deepEqual([...paper.matchAll(/<figcaption><strong>([^<]+)<\/strong>/g)].map(m => m[1]), ['Templates', 'Study', 'Classify']);
      assert.match(micro, /student-archives\/microfiche\.webp/);
      assert.match(paper, /project-paper-classifier-architecture\.svg/);
      assert.doesNotMatch(micro, /<video|delicate crop|film frame/i);
      assert.match(paper, /width="1486" height="1340" alt="[^"]*third row partially visible/);
      assert.doesNotMatch(paper, /18 learned layouts visible together/);
      assert.match(paper, /<video[^>]+saved-paper-files\.mp4[^>]+muted loop playsinline preload="none"[^>]*>[\s\S]*How the classifier recognizes a form[\s\S]*<details>[\s\S]*<strong>I wanted to use an open-source OCR model from Hugging Face/);
      assert.match(paper, /4,230 values[\s\S]*1\.30[\s\S]*1\.15[\s\S]*0\.06[\s\S]*medoids/);
      assert.match(html.match(/id="philosophy"[\s\S]*?<\/section>/)[0], /My Insight[\s\S]*senior leadership[\s\S]*my best to carry out the tasks[\s\S]*room to improve[\s\S]*real production environment[\s\S]*targeted fixes[\s\S]*automate as much[\s\S]*cost, speed, and quality/);
      const classifier = await fetchPage(paperClassifierDiagram);
      assert.equal(classifier.status, 200);
      const algorithm = await classifier.text();
      for (const [from,to] of [['page','fingerprint'],['library','rank'],['rank','margin'],['margin','matched'],['margin','low'],['margin','unknown'],['matched','receipt'],['low','receipt'],['unknown','receipt'],['margin','distant'],['distant','cluster'],['cluster','study'],['study','library']]) {
        assert.ok(algorithm.includes(`data-from="${from}" data-to="${to}"`), from + ' → ' + to);
      }
      assert.doesNotMatch(paper, /Unparsed-line sidecar|Schema-checked|\bcontrols\b/);
      for (const [path, type] of archiveGallery) {
        assert.ok(html.includes(path + '?v=' + mediaVersions.get(path)), path);
        const response = await fetchPage(path, 'HEAD');
        assert.equal(response.status, 200);
        assert.equal(response.headers.get('content-type'), type);
      }
    }
    for (const [path, type] of expectedMedia) {
      assert.ok(video.includes(path + '?v=' + mediaVersions.get(path)));
      const media = await fetchPage(path, 'HEAD');
      assert.equal(media.status, 200);
      assert.equal(media.headers.get('content-type'), type);
      assert.ok(Number(media.headers.get('content-length')) > 0);
    }
    if (slug === 'viarc') {
      assert.doesNotMatch(html + svg, /Moonlight|Sunshine/i);
      assert.ok(svg.includes('Remote Streaming Host'));
      const systems = html.slice(html.indexOf('id="systems"'), html.indexOf('id="philosophy"'));
      const sections = [...systems.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(match => match[0]);
      assert.equal(sections.length, 2);
      const [mesh, remote] = sections;
      assert.match(mesh, />Private Mesh<\/h2>/);
      assert.equal([...mesh.matchAll(/<img /g)].length, 2);
      for (const name of ['private-mesh', 'device-details']) {
        const path = '/project-homepage/viarc/' + name + '.webp';
        assert.ok(mesh.includes(path + '?v=' + mediaVersions.get(path)));
        assert.equal((await fetchPage(path)).status, 200);
      }
      assert.equal((mesh.match(/<figcaption>/g) ?? []).length, 1);
      assert.doesNotMatch(mesh, /<video/);
      assert.doesNotMatch(remote, /project-viarc[.\-]|private-mesh\.webp|device-details\.webp/);

      assert.match(remote, />Remote Control<\/h2>[\s\S]*<video data-src="\/project-homepage\/viarc\/remote-control\.mp4/);
      assert.doesNotMatch(systems, /role="tab|Location/);
      assert.match(html.slice(html.indexOf('id="philosophy"')), /private network[\s\S]*VPS[\s\S]*virtual location[\s\S]*Nodus[\s\S]*network foundation/);
      const iconPath = '/project-homepage/viarc/app-icon.png';
      assert.match(html, /class="editorial-hero-icon"[^>]* width="512" height="512"/);
      const icon = await fetchPage(iconPath);
      assert.equal(icon.status, 200);
      assert.equal(icon.headers.get('content-type'), 'image/png');
      const png = Buffer.from(await icon.arrayBuffer());
      assert.equal(png.readUInt32BE(16), 512);
      assert.equal(png.readUInt32BE(20), 512);
    }
  });
}

for (const slug of ['cartofolio','swiftui-ios','cards','rag']) {
  test(`Wave 2 ${slug} serves the editorial architecture, demonstrations and admitted assets`, async () => {
    const response = await fetchPage('/projects/' + slug + '/');
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-security-policy'), /img-src 'self' data:/);
    assert.doesNotMatch(html, /role="tab"/);
    assert.doesNotMatch(html, /role="tabpanel"/);
    assert.equal((html.match(/<article>/g) || []).length, slug === 'cartofolio' ? 0 : 4);
    assert.match(html, /01 · Motivation[\s\S]*02 · System Architecture[\s\S]*My Insight/);
    const diagramPath = slug === 'rag' ? ragDiagram : `/project-homepage/project-${slug}-architecture.svg`;
    assert.ok(html.includes(diagramPath + '?v=' + mediaVersions.get(diagramPath)));
    const diagram = await fetchPage(diagramPath);
    const svg = await diagram.text();
    assert.equal(diagram.status, 200);
    assert.match(svg, slug === 'rag' ? /viewBox="0 0 2480 960"/ : /viewBox="0 0 2120 860"/);
    assert.doesNotMatch(svg, /<script|foreignObject|<filter|<pattern/i);
    const captions = {
      cartofolio: ['media','same datum','matched','conflict','cross-list match','WGS84','GCJ-02'],
      'swiftui-ios': ['symbol graph','manifests','snapshot','example ID','live render','captures'],
      cards: ['official refs','optional gen','selected bytes','bg token','elements + z-order','QA gate','card-face ID','rework'],
    };
    if (captions[slug]) {
      const labels = [...svg.matchAll(/<g class="edge-label" data-edge="([^"]+)"><rect[^>]+fill="#ffffff"\/><text[^>]*>([^<]+)<\/text><\/g>/g)];
      assert.deepEqual(labels.map(match => match[2]).sort(), [...captions[slug]].sort());
      for (const [, edge] of labels) assert.ok(svg.includes('id="edge-' + edge + '"'));
    }
    const publicText = html.replace(/<[^>]*>/g,'') + svg.replace(/<image[^>]*>/g,'');
    assert.doesNotMatch(publicText, /lyo\.dev|zjz\.one|Oracle Chicago|MacBook Air|localhost|127\.0\.0\.1/i);
    if (slug === 'rag') {
      assert.doesNotMatch(html, /<video/);
      assert.match(html, /Archived/);
    } else {
      if (slug === 'cartofolio') {
        const overview = html.match(/id="overview"[\s\S]*?<\/section>/)[0];
        assert.match(overview, /Authentic Hotels and Restaurants in one App/);
        assert.equal((overview.match(/<li>/g) || []).length, 2);
        assert.match(overview, /<strong>I want to condense the useful information onto one map/);
        assert.doesNotMatch(html, /id="systems"|role="tablist"/);
        for (const [from, to] of [['sort','property'],['sort','room'],['sort','bath'],['sort','suite'],['sort','suitebath'],['local','datum'],['official','datum'],['third','datum'],['datum','verify'],['verify','review'],['pin','records'],['resorts','tiers'],['records','app'],['fix','project'],['project','app']]) {
          assert.ok(svg.includes(`id="edge-${from}-${to}"`));
        }
      } else {
        const video = html.match(/<video\b[^>]*>/)[0];
        assert.match(video, /muted loop playsinline preload="none"/);
        assert.doesNotMatch(video, /\s(?:src|controls|autoplay)\b/);
      }
      const path = `/project-homepage/${slug}/app-icon.png`;
      const png = Buffer.from(await (await fetchPage(path)).arrayBuffer());
      assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[512,512]);
    }
  });
}
