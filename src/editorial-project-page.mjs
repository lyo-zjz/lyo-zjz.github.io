import { topBarNav } from './editorial-navigation.mjs';
import { waveOneContent } from './wave-one-content.mjs';
import { waveTwoContent } from './wave-two-content.mjs';

const content = { ...waveOneContent, ...waveTwoContent };
export const editorialSlugs = Object.keys(content);

const diagramPath = ({ media, diagram }) => diagram ?? `/project-homepage/project-${media}-architecture.svg`;
export const editorialMediaPaths = Object.values(content)
  .flatMap(entry => [...(entry.diagrams?.map(figure => figure.src) ?? [diagramPath(entry)]), ...(entry.icon ? [entry.icon] : [])]);

export function renderEditorialDetail(project, video) {
  const entry = content[project.slug];
  const { width = 2120, height = 860 } = project.previewImage ?? {};
  const figures = entry.diagrams ?? [{
    title: project.name + ' architecture', src: diagramPath(entry), width, height, alt: entry.diagramGuide,
  }];
  const first = figures[0];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${entry.lead}">
  <title>ZJZ - Projects - ${project.name}</title>
  <link rel="canonical" href="https://zjz.one/projects/${project.slug}/">
  <link rel="icon" href="/project-homepage/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/project-homepage/openai-sans-v2-medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/project-homepage/openai-sans-v2-semibold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/project-homepage/detail.css">
  <link rel="stylesheet" href="/project-homepage/wave-one-detail.css">
  <script type="module" src="/project-homepage/wave-one-detail.mjs"></script>
</head>
<body class="editorial-page wave-one-page">
  <a class="skip-link" href="#main">Skip to content</a>
  ${topBarNav()}
  <main id="main">
    <section class="editorial-hero editorial-surface" aria-labelledby="project-name">
      <div class="editorial-container">
        <nav class="editorial-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Homepage</a><span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a><span aria-hidden="true">/</span>
          <span aria-current="page">${project.name}</span>
        </nav>
        <div class="editorial-title-lockup">
          ${entry.icon ? `<img class="editorial-hero-icon" src="${entry.icon}" alt="" width="512" height="512">` : ''}
          <h1 id="project-name">${project.name}</h1>
        </div>
        <p class="editorial-hero-lead">${entry.lead}</p>
        <div class="editorial-hero-actions">
          <a class="editorial-btn editorial-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="editorial-btn editorial-btn-secondary" href="#systems">Explore systems <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
    <section class="editorial-section editorial-band-tinted editorial-surface" id="overview" aria-labelledby="overview-title">
      <div class="editorial-container editorial-editorial-grid">
        <div><p class="editorial-eyebrow">01 · ${entry.background ? 'Background' : 'Motivation'}</p><h2 class="editorial-section-title" id="overview-title">${entry.overview}</h2></div>
        <div class="editorial-editorial-body">
          ${entry.background ? `<p class="editorial-section-desc">${entry.intro}</p>
            ${entry.background.map(([label, body]) => `<p class="editorial-section-desc"><strong>${label}</strong> · ${body}</p>`).join('')}`
            : `<ul class="editorial-bullets">${entry.motives.map(item => `<li>${item}</li>`).join('')}</ul>
          <p class="editorial-thesis"><strong>${entry.thesis}</strong></p>`}</div>
      </div>
    </section>
    <section class="editorial-section editorial-surface" id="architecture" aria-labelledby="architecture-title">
      <div class="editorial-container editorial-section-header">
        ${entry.diagrams ? '<h2 class="editorial-eyebrow" id="architecture-title">02 · System Architecture</h2>' : `<div><p class="editorial-eyebrow">02 · System Architecture</p><h2 class="editorial-section-title" id="architecture-title">${entry.architecture}</h2></div>`}
      </div>
      ${figures.map(figure => `${entry.diagrams ? `<div class="editorial-container editorial-figure-heading"><h3 class="editorial-section-title">${figure.title}</h3>${figure.note ? `<p class="editorial-section-desc">${figure.note}</p>` : ''}</div>` : ''}
      <div class="editorial-arch-stage" role="region" aria-label="Scrollable architecture diagram" data-lenis-prevent>
        <button class="editorial-diagram-trigger editorial-arch-trigger" type="button" aria-haspopup="dialog"
          aria-label="Open full-size ${figure.title}" data-lightbox-src="${figure.src}" data-lightbox-title="${figure.title}">
          <img src="${figure.src}" width="${figure.width}" height="${figure.height}" alt="${figure.alt}" decoding="async">
        </button>
      </div>`).join('')}
      ${entry.notes ? `<div class="editorial-container"><div class="editorial-arch-footnotes">
        ${entry.notes.map(([name, body]) => `<div><strong>${name}</strong><p>${body}</p></div>`).join('')}
      </div></div>` : ''}
    </section>
    <div id="systems" class="editorial-parts-root">
      ${entry.systems.map(([label, title, copy], index) => {
        const hasDemo = index === 0 && Boolean(video);
        const hasSpecs = index === 1;
        const hasHighlights = index === entry.systems.length - 1;
        const hasWidget = hasDemo || hasSpecs || hasHighlights;
        return `
      <section class="editorial-section editorial-surface${index % 2 === 0 ? ' editorial-band-tinted' : ''}" aria-labelledby="system-${index}">
        <div class="editorial-container${hasWidget && !copy.issues ? '' : ' editorial-editorial-grid'}">
          <div class="${hasWidget ? 'editorial-section-header' : ''}">
            <div>
              <p class="editorial-eyebrow">${String(index+1).padStart(2, '0')} · ${label}</p>
              <h2 class="editorial-section-title" id="system-${index}">${title}</h2>
            </div>
          </div>
          ${copy.issues ? `<div class="editorial-editorial-body">
            <ul class="editorial-bullets">${copy.issues.map(([issue, solution]) => `<li><strong>${issue}.</strong> ${solution}</li>`).join('')}</ul>
            <p class="editorial-thesis editorial-insight"><strong><span>Personal insight</span> ${copy.reflection}</strong></p>
          </div>` : hasWidget ? '' : `<div class="editorial-editorial-body"><p class="editorial-section-desc">${copy}</p></div>`}
          ${hasSpecs ? renderSpecs(entry) : ''}
          ${hasHighlights ? `<div class="editorial-highlights">${entry.highlights.map(([name, body]) =>
            `<article><h3>${name}</h3><p>${body}</p></article>`).join('')}</div>` : ''}
        </div>
        ${hasDemo ? `<div class="wave-one-demo">
          <video data-src="${video.compact}" data-hd="${video.hd}" data-av1="${video.av1}"
            poster="${project.previewVideo.poster}" width="1280" height="720"
            muted${project.systemsVideo?.loop === false ? '' : ' loop'} playsinline preload="none" aria-label="${project.systemsVideo?.label ?? project.name + ' recorded demo'}"></video>
        </div>` : ''}
      </section>`;
      }).join('')}
    </div>
    <section class="editorial-section editorial-surface editorial-philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div class="editorial-container editorial-philosophy-inner">
        <p class="editorial-eyebrow">Engineering Philosophy</p><h2 class="editorial-section-title" id="philosophy-title">${entry.philosophy}</h2>
        <p class="editorial-philosophy-lead">${entry.closing}</p><div class="editorial-philosophy-tags">${entry.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      </div>
    </section>
  </main>
  <dialog class="editorial-lightbox" id="editorial-lightbox" aria-label="${project.name} architecture">
    <div class="editorial-lightbox-bar">
      <span id="editorial-lightbox-title">${project.name} architecture</span>
      <button type="button" class="diagram-close" id="editorial-lightbox-close" aria-label="Close diagram">Close</button>
    </div>
    <div class="editorial-lightbox-stage" data-lenis-prevent>
      <img id="editorial-lightbox-img" src="${first.src}" alt="${first.alt}" width="${first.width}" height="${first.height}">
    </div>
  </dialog>
  <footer class="footer editorial-footer">
    <a class="brand" href="/">Homepage</a>
    <div class="editorial-footer-links"><a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a></div>
  </footer>
</body>
</html>`;
}

function renderSpecs(entry) {
  return `<div class="editorial-specs">
    <div role="tablist" aria-label="Technical specifications" class="editorial-tablist">
      ${entry.systems.map(([name], i) => `<button role="tab" type="button" id="spec-tab-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-controls="spec-panel-${i}">${name}</button>`).join('')}
    </div>
    ${entry.specs.map((rows, i) => `<div role="tabpanel" tabindex="0" class="editorial-tabpanel" id="spec-panel-${i}" aria-labelledby="spec-tab-${i}" ${i ? 'hidden' : ''}>
      <dl>${rows.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>`).join('')}
  </div>`;
}
