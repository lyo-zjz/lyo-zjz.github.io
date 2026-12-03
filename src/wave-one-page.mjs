import { topBarNav } from './auvren-page.mjs';
import { waveOneContent } from './wave-one-content.mjs';

export const waveOneSlugs = Object.keys(waveOneContent);

const diagramPath = ({ media }) => `/project-homepage/project-${media}-architecture.svg`;
export const waveOneMediaPaths = Object.values(waveOneContent)
  .flatMap((entry) => [diagramPath(entry), ...(entry.icon ? [entry.icon] : [])]);

export function renderWaveOneDetail(project, video) {
  const entry = waveOneContent[project.slug];
  const svg = diagramPath(entry);
  const height = 24 + 152 * entry.lanes.length;
  const description = entry.lanes
    .map(([label, ...steps]) => label + ' — ' + steps.map(([step]) => step).join(' → '))
    .join('. ');
  return `<!doctype html>
<html lang="en" data-lazy-videos="manual">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${entry.lead}">
  <title>ZJZ - Projects - ${project.name}</title>
  <link rel="canonical" href="https://zjz.one/projects/${project.slug}/">
  <link rel="icon" href="/project-homepage/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/project-homepage/detail.css">
  <link rel="stylesheet" href="/project-homepage/auvren-detail.css">
  <script type="module" src="/project-homepage/auvren-detail.mjs"></script>
</head>
<body class="auvren-page wave-one-page">
  <a class="skip-link" href="#main">Skip to content</a>
  ${topBarNav()}
  <main id="main">
    <section class="auvren-hero auvren-surface" aria-labelledby="project-name">
      <div class="auvren-container">
        <nav class="auvren-breadcrumb" aria-label="Breadcrumb">
          <a href="/">ZJZ</a><span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a><span aria-hidden="true">/</span>
          <span aria-current="page">${project.name}</span>
        </nav>
        <div class="auvren-title-lockup">
          ${entry.icon ? `<img class="auvren-hero-icon" src="${entry.icon}" alt="" width="512" height="512">` : ''}
          <h1 id="project-name">${project.name}</h1>
        </div>
        <p class="auvren-hero-lead">${entry.lead}</p>
        <div class="auvren-hero-actions">
          <a class="auvren-btn auvren-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="auvren-btn auvren-btn-secondary" href="#systems">Explore systems <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
    <section class="auvren-section auvren-band-tinted auvren-surface" id="overview" aria-labelledby="overview-title">
      <div class="auvren-container auvren-editorial-grid">
        <div><h2 class="auvren-section-title" id="overview-title">${entry.overview}</h2></div>
        <div class="auvren-editorial-body"><p class="auvren-section-desc">${entry.intro}</p></div>
      </div>
    </section>
    <section class="auvren-section auvren-surface" id="architecture" aria-labelledby="architecture-title">
      <div class="auvren-container auvren-section-header">
        <h2 class="auvren-section-title" id="architecture-title">${entry.architecture}</h2>
      </div>
      <div class="auvren-arch-stage" role="region" aria-label="Scrollable architecture diagram" data-lenis-prevent>
        <button class="auvren-diagram-trigger auvren-arch-trigger" type="button" aria-haspopup="dialog"
          aria-label="Open full-size ${project.name} architecture" data-lightbox-src="${svg}" data-lightbox-title="${project.name} architecture">
          <img src="${svg}" width="1600" height="${height}" alt="${description}" decoding="async">
        </button>
      </div>
    </section>
    <div id="systems" class="auvren-parts-root">
      ${entry.systems.map(([label, title, copy], index) => `
      <section class="auvren-section auvren-surface${index % 2 === 0 ? ' auvren-band-tinted' : ''}" aria-labelledby="system-${index}">
        <div class="auvren-container auvren-editorial-grid">
          <div>
            <p class="auvren-eyebrow">${label}</p>
            <h2 class="auvren-section-title" id="system-${index}">${title}</h2>
          </div>
          <div class="auvren-editorial-body"><p class="auvren-section-desc">${copy}</p></div>
          ${index === 0 ? `<div class="wave-one-demo">
            <video data-src="${video.compact}" data-hd="${video.hd}" data-av1="${video.av1}"
              poster="${project.previewVideo.poster}" width="1280" height="720"
              muted loop playsinline controls preload="none" aria-label="${project.name} recorded demo"></video>
          </div>` : ''}
        </div>
      </section>`).join('')}
    </div>
    <section class="auvren-section auvren-surface auvren-philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div class="auvren-container auvren-philosophy-inner">
        <h2 class="auvren-section-title" id="philosophy-title">${entry.philosophy}</h2>
        <p class="auvren-philosophy-lead">${entry.closing}</p>
      </div>
    </section>
  </main>
  <dialog class="auvren-lightbox" id="auvren-lightbox" aria-label="${project.name} architecture">
    <div class="auvren-lightbox-bar">
      <span id="auvren-lightbox-title">${project.name} architecture</span>
      <button type="button" class="diagram-close" id="auvren-lightbox-close">Close</button>
    </div>
    <div class="auvren-lightbox-stage" data-lenis-prevent>
      <img id="auvren-lightbox-img" src="${svg}" alt="${description}" width="1600" height="${height}">
    </div>
  </dialog>
  <footer class="footer auvren-footer">
    <a class="brand" href="/" aria-label="ZJZ home">ZJZ</a>
    <div class="auvren-footer-links"><a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a></div>
  </footer>
</body>
</html>`;
}
