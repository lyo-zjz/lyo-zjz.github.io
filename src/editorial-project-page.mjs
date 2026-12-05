import { liveProjectDemo } from './live-project-demo.mjs';
import { recording } from './editorial-recording.mjs';
import { renderViarcSystems, viarcMediaPaths } from './viarc-systems.mjs';
import { projectFlowchart } from './project-flowchart.mjs';
import { projectPhilosophy } from './project-philosophy.mjs';
import { topBarNav } from './editorial-navigation.mjs';
import { renderStudentArchiveSystems, studentArchiveMediaPaths } from './student-archives-systems.mjs';
import { waveOneContent } from './wave-one-content.mjs';
import { waveTwoContent } from './wave-two-content.mjs';

const content = { ...waveOneContent, ...waveTwoContent };
export const editorialSlugs = Object.keys(content);

const diagramPath = ({ media, diagram }) => diagram ?? `/project-homepage/project-${media}-architecture.svg`;
function controlMedia(file) {
  const stem = '/project-homepage/ios-ota/' + file;
  return { src: stem + '.mp4', av1: stem + '-av1.mp4', poster: stem + '.webp' };
}
export const editorialMediaPaths = Object.values(content)
  .flatMap(entry => [
    ...(entry.diagrams?.map(figure => figure.src) ?? [diagramPath(entry)]),
    ...(entry.icon ? [entry.icon] : []),
    ...(entry.remoteControlDemos ?? []).flatMap(demo => Object.values(controlMedia(demo.file))),
  ]).concat(studentArchiveMediaPaths, viarcMediaPaths);

export function renderEditorialDetail(project, video) {
  const entry = content[project.slug];
  const hasDemoSection = Boolean(entry.demo || entry.remoteControlDemos);
  const width = entry.diagramWidth ?? 2120;
  const height = entry.diagramHeight ?? 860;
  const figures = entry.diagrams ?? [{
    title: project.name + ' architecture', src: diagramPath(entry), width, height, alt: entry.diagramGuide,
  }];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${entry.lead}">
  <title>Junze - Projects - ${project.name}</title>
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
  ${topBarNav(hasDemoSection)}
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
        <p class="editorial-hero-lead">${entry.lead}${project.previewVideo?.caption ? '<br>' + project.previewVideo.caption : ''}</p>
        <div class="editorial-hero-actions">
          <a class="editorial-btn editorial-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="editorial-btn editorial-btn-secondary" href="${hasDemoSection ? '#demo' : '#systems'}">${hasDemoSection ? 'View demo' : 'Explore systems'} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
    <section class="editorial-section editorial-band-tinted editorial-surface" id="overview" aria-labelledby="overview-title">
      <div class="editorial-container editorial-editorial-grid">
        <div><p class="editorial-eyebrow">01 · ${entry.background ? 'Background' : 'Motivation'}</p><h2 class="editorial-section-title" id="overview-title">${entry.overview}</h2></div>
        <div class="editorial-editorial-body">
          ${entry.background ? `<p class="editorial-overview-copy">${entry.intro}</p>
            ${entry.background.map(([label, body]) => `<p class="editorial-overview-copy"><strong>${label}</strong> · ${body}</p>`).join('')}`
            : `<ul class="editorial-bullets">${entry.motives.map(item => `<li>${item}</li>`).join('')}</ul>
          <p class="editorial-thesis"><strong>${entry.thesis}</strong></p>`}</div>
      </div>
    </section>
    <section class="editorial-section editorial-surface" id="architecture" aria-labelledby="architecture-title">
      <div class="editorial-container editorial-section-header">
        ${entry.diagrams ? '<h2 class="editorial-eyebrow" id="architecture-title">02 · System Architecture</h2>' : `<div><p class="editorial-eyebrow">02 · System Architecture</p><h2 class="editorial-section-title" id="architecture-title">${entry.architecture}</h2></div>`}
      </div>
      ${figures.map(figure => `${entry.diagrams ? `<div class="editorial-container editorial-figure-heading"><h3 class="editorial-section-title">${figure.title}</h3>${figure.note ? `<p class="editorial-section-desc">${figure.note}</p>` : ''}</div>` : ''}
      ${projectFlowchart(figure)}`).join('')}
      ${entry.notes ? `<div class="editorial-container"><div class="editorial-arch-footnotes">
        ${entry.notes.map(([name, body]) => `<div><strong>${name}</strong><p>${body}</p></div>`).join('')}
      </div></div>` : ''}
    </section>
    ${entry.demo ? `<section id="demo" class="editorial-section editorial-band-tinted editorial-surface" aria-labelledby="demo-title">
      <div class="editorial-container editorial-section-header">
        <div><p class="editorial-eyebrow">03 · Demo</p><h2 class="editorial-section-title" id="demo-title">${entry.demo.title}</h2></div>
      </div>
      <div class="live-demo-gutters">${liveProjectDemo(entry.demo)}</div>
    </section>` : `<div id="${hasDemoSection ? 'demo' : 'systems'}" class="editorial-parts-root">
      ${project.slug === 'manitoba-student-archives' ? renderStudentArchiveSystems(project, video)
        : project.slug === 'viarc' ? renderViarcSystems(project, video)
        : entry.remoteControlDemos ? renderOTADemos(entry, project, video)
        : entry.systems.map(([label, title, copy], index) => {
        const hasDemo = index === 0 && Boolean(video);
        const hasHighlights = index === entry.systems.length - 1;
        const hasWidget = hasDemo || hasHighlights;
        return `
      <section class="editorial-section editorial-surface${index % 2 === 0 ? ' editorial-band-tinted' : ''}" aria-labelledby="system-${index}">
        <div class="editorial-container${hasWidget ? '' : ' editorial-editorial-grid'}">
          <div class="${hasWidget ? 'editorial-section-header' : ''}">
            <div>
              <p class="editorial-eyebrow">${String(index+1).padStart(2, '0')} · ${label}</p>
              <h2 class="editorial-section-title" id="system-${index}">${title}</h2>
            </div>
          </div>
          ${hasWidget ? '' : `<div class="editorial-editorial-body"><p class="editorial-section-desc">${copy}</p></div>`}
          ${hasHighlights ? `<div class="editorial-highlights">${entry.highlights.map(([name, body]) =>
            `<article><h3>${name}</h3><p>${body}</p></article>`).join('')}</div>` : ''}
        </div>
        ${hasDemo ? recording(video, project.systemsVideo?.poster ?? project.previewVideo.poster,
          project.systemsVideo?.label ?? project.name + ' recorded demo', project.systemsVideo?.loop !== false, entry.handsetFilm) : ''}
      </section>`;
      }).join('')}
    </div>`}
    ${projectPhilosophy(entry.closing, 'editorial-surface')}
  </main>
  <footer class="footer editorial-footer">
    <a class="brand" href="/">Homepage</a>
    <div class="editorial-footer-links"><a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a></div>
  </footer>
</body>
</html>`;
}

function renderOTADemos(entry, project, video) {
  return `<section class="editorial-section editorial-surface editorial-band-tinted" aria-labelledby="system-0">
    <div class="editorial-container editorial-section-header"><div><p class="editorial-eyebrow">01 · Demo</p><h2 class="editorial-section-title" id="system-0">Remote installation</h2></div></div>
    ${recording(video, project.systemsVideo.poster, project.systemsVideo.label, true, entry.handsetFilm)}
  </section>
  <section class="editorial-section editorial-surface" aria-labelledby="system-1">
    <div class="editorial-container editorial-section-header"><div><p class="editorial-eyebrow">02 · Demo</p><h2 class="editorial-section-title" id="system-1">Remote control</h2></div></div>
    <div class="editorial-container ota-control-spread" data-video-sequence>
      ${entry.remoteControlDemos.map(demo => {
        const { src, av1, poster } = controlMedia(demo.file);
        return `<figure><div class="ota-camera-stage"><div class="phone-demo"><video data-src="${src}" data-av1="${av1}" poster="${poster}" width="${demo.width}" height="${demo.height}" muted playsinline preload="none" aria-label="${demo.label} on a paired iPhone"${demo.camera ? ' data-calculator-camera' : ''}></video></div></div>
        <figcaption><h3>${demo.label}</h3><p>${demo.caption}</p></figcaption></figure>`;
      }).join('')}
    </div>
    <p class="editorial-container ota-demo-summary">These are just two examples. An agent can use the same screen-by-screen feedback to find its way through other iOS apps.</p>
  </section>`;
}
