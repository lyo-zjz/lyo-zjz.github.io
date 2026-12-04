import { projectPhilosophy } from './project-philosophy.mjs';
import { renderEditorialDetail, editorialMediaPaths, editorialSlugs } from './editorial-project-page.mjs';
import { auvrenMediaPaths, renderAuvrenDetail } from './auvren-page.mjs';
import { logosCatalogMediaPaths, logosSystemMap, logosWorkflowDiagram, renderLogosDetail } from './logos-page.mjs';
import { nodusMediaPaths, renderNodusDetail } from './nodus-page.mjs';

const projects = [
  {
    name: "Manitoba Student Archives", slug: "manitoba-student-archives", homepage: "featured",
    systemsVideo: {
      src: "/project-homepage/project-black-hole.mp4",
      label: "Black Hole decodes student records and finishes on the Template 3 CSV table",
      loop: false,
    },
    previewVideo: {
      src: "/project-homepage/project-student-archives.mp4",
      poster: "/project-homepage/project-student-archives.webp",
      width: 1280,
      height: 720,
      label: "Manitoba Student Archives workflow: Black Hole decoding legacy fixed-width DAT files into DOCX and CSV, followed by Saved Paper Files classifying 18 learned archival templates live"
    },
    subtitle: "Multi-Format Document Digitization Pipeline",
    detail: "I decoded school-specific DAT files into transcript data, isolated and cropped overlapping microfiche scans, and classified paper records across more than 300 layouts. Power Automate routed the classified scans through Document Intelligence and delivered the extracted records to the Power Platform portal."
  },
  {
    name: "Nodus", slug: "nodus", homepage: "featured",
    previewVideo: {
      src: "/project-homepage/project-nodus.mp4",
      poster: "/project-homepage/project-nodus.webp",
      width: 1280,
      height: 720,
      label: "Four iPhone 18 Pro Max views of Nodus: project sidebar, live agent event stream, device telemetry, and an agent conversation with model and reasoning controls"
    },
    subtitle: "Multi-Device Agent Control Plane",
    detail: "A mobile app for orchestrating multi-agent workloads across personal machines\u00A0– without sitting at a desktop. Supporting Gemini, Claude, and Codex. Nodus puts hardware-aware task dispatch in your hands: send GPU-heavy jobs to a Windows rig, route lighter tasks to a Mac, and keep persistent agents running in parallel. Wrapped in a minimalist interface, it combines a custom agent event stream with remote file control, project management, and live usage tracking."
  },
  {
    name: "iOS OTA", slug: "ios-ota", homepage: "featured",
    systemsVideo: {
      src: "/project-homepage/project-ios-ota.mp4", poster: "/project-homepage/project-ios-ota.webp",
      label: "A signed build installed on an iPhone over cellular"
    },
    previewVideo: {
      src: "/project-homepage/ios-ota/paired-control.mp4", poster: "/project-homepage/ios-ota/paired-control.webp",
      width: 1280, height: 720,
      label: "Two paired iPhone demonstrations: a remote installation, then a live operator using Calculator"
    },
    subtitle: "Remote iPhone Installation, Control and Diagnostics",
    detail: "A paired Mac can install a signed build on an iPhone over cellular and verify exactly what arrived. A signed runner can also send a full-screen observation back to an operator, apply the next gesture and return the result. Device diagnostics and selected recordings travel back over the same paired setup."
  },
  {
    name: "Auvren", slug: "auvren", homepage: "featured",
    previewVideo: {
      src: "/project-homepage/project-auvren.mp4",
      poster: "/project-homepage/project-auvren.webp",
      width: 1280,
      height: 720,
      label: "An Auvren access request opens from an iPhone notification and is approved with Face ID"
    },
    subtitle: "Zero-Exposure Credential Vault & Agent Access Layer",
    detail: "A personal vault for credentials and everyday spending. Auvren connects logins, API keys, wallets, cards, and bills. With your approval, an agent can use a stored credential to request an action without seeing the secret. The catalog covers 1,500 providers and 17,000 actions."
  },
  {
    name: "Viarc", slug: "viarc", homepage: "additional",
    systemsVideo: {
      src: "/project-homepage/viarc/remote-control.mp4",
      poster: "/project-homepage/viarc/remote-control.webp",
      label: "Remote control from iPhone in full-screen and single-window modes",
    },
    previewVideo: {
      src: "/project-homepage/project-viarc.mp4",
      poster: "/project-homepage/project-viarc.webp",
      width: 1280,
      height: 720,
      label: "Two iPhone 18 Pro Max views of Viarc: LyoNet private mesh alongside zero-latency full-screen and per-window remote control of MacBook Air"
    },
    subtitle: "Sovereign network and remote control",
    detail: "The foundational networking layer beneath the personal AI infrastructure. Built on Tailscale, Viarc establishes a strictly isolated private mesh where only authorized devices and VPS nodes can communicate. Beyond secure transport, it integrates per-window remote control adapted specifically for mobile screens and virtual location via simulated Bluetooth broadcasts\u00A0– completing a self-contained personal infrastructure alongside Nodus and Auvren."
  },
  {
    name: "Logos", slug: "logos", homepage: "additional",
    previewEmbed: "https://vuelibre.com/logos/?embed=showcase",
    subtitle: "Vector Brand Identity Atlas",
    detail: "Built to solve a gap no existing directory closes: maintaining current brand guidelines, media assets, and customizable vector logos across the entire web. Where crowdsourced archives fall behind and lack a unified global ranking, Logos pairs a continuously refined acquisition and review workflow with custom optical-centering and geometry-fitting algorithms\u00A0– establishing a verified, consistent SVG icon system spanning nearly 1.4 million of the internet’s top websites."
  },
  {
    name: "Cartofolio", slug: "cartofolio",
    previewVideo: {
      src: "/project-homepage/project-cartofolio.mp4",
      poster: "/project-homepage/project-cartofolio.webp",
      width: 1280,
      height: 720,
      label: "Desktop Cartofolio Shanghai atlas smoothly cross-dissolving between Hotels and Michelin Dining"
    },
    subtitle: "Global Curated Hospitality & Culture Atlas",
    detail: "A global directory of authentic stays, dining, and cultural landmarks\u00A0– starting with a complete China edition. Because China’s distinct coordinate datum introduces severe positional drift between international and domestic map providers, Cartofolio reconciles multi-provider geolocation to pin every venue with exact accuracy. Covering boutique hotels, curated restaurants, and algorithmically graded cultural sites, it strips away booking clutter in favor of clean, direct discovery."
  },
  {
    name: "SwiftUI iOS", slug: "swiftui-ios",
    previewVideo: {
      src: "/project-homepage/project-swiftui-ios.mp4",
      poster: "/project-homepage/project-swiftui-ios.webp",
      width: 1280,
      height: 720,
      label: "iPhone 18 Pro Max showcase of SwiftUI iOS opening on the upper-left hierarchical SDK catalog menus before pulling back to browse live SwiftUI components and full-screen interactive previews"
    },
    subtitle: "Native iOS SDK Encyclopedia for Humans & Agents",
    detail: "Most coding agents still struggle to produce truly native iOS interfaces. SwiftUI iOS catalogs the full Xcode 27 and iOS 27 UI surface\u00A0– spanning SwiftUI, UIKit, MapKit, Swift Charts, and peer native frameworks\u00A0– as compiled, inspectable building blocks backed by actual SDK declarations. Acting as a living encyclopedia for both humans and agents, it lifts baseline app completion toward 80% while accelerating migration from legacy interfaces to modern native design."
  },
  {
    name: "Cards", slug: "cards",
    previewVideo: {
      src: "/project-homepage/project-cards.mp4",
      poster: "/project-homepage/project-cards.webp",
      width: 1280,
      height: 720,
      label: "Photorealistic 3D studio showcase of Cards featuring a rail-free single-row stack of global international and collector bank cards advancing continuously as each foreground card glides aside onto the viewed stack to reveal the next"
    },
    subtitle: "Tokenized Bank Card Face Encyclopedia",
    detail: "Apple Wallet set a high bar for digital cards, yet countless products and standout card designs remain unsupported or stuck with low-resolution artwork. Cards addresses this by building a systematic encyclopedia and design reference for bank cards across global issuers. By tokenizing card faces into reusable vector modules and structured assembly layers, it scales effortlessly across variants and feeds crisp, high-definition artwork directly into Auvren."
  },
  {
    name: "Agentic Memory System", slug: "rag",
    previewImage: {
      src: "/project-homepage/project-rag-preview.svg",
      alt: "Agentic Memory System architecture showing MCP multi-tenant gateway, OpenViking three-tier retrieval, memory/knowledge/skill separation, six-worker pipeline, and closed-loop governance",
      width: 1680, height: 945,
    },
    subtitle: "Three-Tier Agent Retrieval Architecture · Archived",
    detail: "Extending OpenViking’s three-tier retrieval and multi-tenant core, this system separates memory, knowledge, and skill while eliminating write-blocking through an async writer. A six-worker pipeline handles promotion, invocation auditing, decay, and adaptive down-ranking, pushing Top-3 retrieval accuracy past 90%. Yet long-term production use exposed a deeper architectural truth: with Git and a clean modular codebase, modern models already orient themselves effortlessly. Cached engineering fixes quickly turn stale and constrain stronger foundation models, while personal-assistant memory is increasingly solved natively by frontier platforms\u00A0– leading to a deliberate decision to stop building and archive the experiment."
  },
  {
    name: "Roven", slug: "roven",
    previewVideo: {
      src: "/project-homepage/project-roven.mp4",
      poster: "/project-homepage/project-roven.webp",
      width: 1280,
      height: 720,
      label: "Minimalist light world map showing 3D dashed flight arcs from Vancouver to Shanghai and Chengdu paired with accelerated street-level urban GPS trails"
    },
    subtitle: "Lifelong Footprint & Milestones",
    closing: "A travel record is worth keeping when it captures a lifetime of movement and still leaves the phone’s battery available for the journey.",
    detail: "An application built to record a lifetime of movement across the globe without draining the battery. Carefully tuned background sampling and accuracy filtering capture durable trajectories at minimal energy cost, while external APIs, transport detection, and user input cleanly separate flights, rail journeys, and everyday travel. Multi-layered milestones turn years of raw coordinates into a legible, extensible personal geography."
  }
];

// Official Apple SF Symbol "arrow.up.right" (Semibold, Medium scale) extracted from CoreGlyphs.
const REDIRECT_SYMBOL = '<svg class="project-redirect-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.99 3.73 L22.00 16.82 C22.00 17.78 21.26 18.51 20.38 18.51 C19.50 18.51 18.80 17.76 18.80 16.86 L18.80 11.93 L19.01 7.12 L17.10 9.19 L4.83 21.46 C4.09 22.17 3.17 22.13 2.52 21.50 C1.88 20.87 1.77 19.93 2.54 19.16 L14.80 6.88 L16.84 5.00 L11.88 5.19 L7.15 5.19 C6.24 5.19 5.50 4.49 5.50 3.63 C5.50 2.75 6.20 2.02 7.17 2.02 L20.27 2.02 C21.32 2.02 21.99 2.72 21.99 3.73 Z"/></svg>';

function text(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function videoSources(video) {
  const stem = video.src.slice(0, -'.mp4'.length);
  return { compact: video.src, hd: stem + '-1080p.mp4', av1: stem + '-1080p-av1.mp4' };
}

export const projectMediaPaths = [
  ...projects.flatMap(({ previewVideo, previewImage }) => {
    if (previewVideo) return [previewVideo.poster, ...Object.values(videoSources(previewVideo))];
    return previewImage ? [previewImage.src] : [];
  }),
  ...projects.flatMap(({ systemsVideo }) => systemsVideo
    ? Object.values(videoSources(systemsVideo)).concat(systemsVideo.poster ?? []) : []),
  '/project-homepage/iphone-18-pro-max-silver.webp',
  '/project-homepage/iphone-18-pro-max-aperture.webp',
  logosWorkflowDiagram,
  ...logosCatalogMediaPaths,
  logosSystemMap,
  ...nodusMediaPaths,
  ...auvrenMediaPaths,
  ...editorialMediaPaths,
];

function previewMedia(project, interactive = false) {
  if (project.previewEmbed) {
    const attrs = interactive ? '' : ' tabindex="-1" aria-hidden="true"';
    return `<iframe class="project-preview-embed" src="${text(project.previewEmbed)}" title="${text(project.name)} live preview" loading="lazy"${attrs}></iframe>`;
  }
  if (project.previewVideo) {
    const v = project.previewVideo;
    const sources = videoSources(v);
    return `<video class="project-preview-video" data-src="${text(sources.compact)}" data-hd="${text(sources.hd)}" data-av1="${text(sources.av1)}" poster="${text(v.poster)}" width="${v.width}" height="${v.height}" muted loop playsinline preload="none" aria-label="${text(v.label)}"></video>`;
  }
  if (project.previewImage) {
    const { src, alt, width, height } = project.previewImage;
    return `<img class="project-preview-image" src="${text(src)}" alt="${text(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
  }
  return '';
}

function projectPreview(project, thumbnail = false) {
  const name = text(project.name);
  return `<div class="${thumbnail ? 'project-thumbnail' : 'project-preview'}"><div class="project-player">
    ${previewMedia(project)}
    <button type="button" class="project-expand" aria-label="Enlarge ${name} demo" aria-haspopup="dialog"></button>
    <a class="project-redirect" href="/projects/${project.slug}/" aria-label="Open ${name} project page">${REDIRECT_SYMBOL}</a>
  </div></div>`;
}

function projectRow(project, heading) {
  const label = text(project.name).replace('Student Archives', '<span>Student Archives</span>');
  return `<li class="project-item">
    <div class="project-copy">
      <div class="project-caption">
        <${heading} class="project-name">${label}</${heading}>
        ${project.subtitle ? `<p class="project-subtitle">${text(project.subtitle)}</p>` : ''}
      </div>
      ${project.detail ? `<p class="project-detail">${text(project.detail)}</p>` : ''}
    </div>
    ${projectPreview(project)}
  </li>`;
}

export const detailSlugs = projects.filter(project => project.slug).map(project => project.slug);

export function renderProjectDetail(html, slug) {
  const project = projects.find(item => item.slug === slug);
  if (!project) throw new Error('Unknown project detail: ' + slug);
  if (slug === 'logos') return renderLogosDetail(project);
  if (slug === 'nodus') return renderNodusDetail(project);
  if (slug === 'auvren') return renderAuvrenDetail(project);
  if (editorialSlugs.includes(slug)) {
    const video = project.systemsVideo ?? project.previewVideo;
    return renderEditorialDetail(project, video && videoSources(video));
  }
  const media = previewMedia(project, true);
  const demo = media ? `<section class="detail-demo" aria-label="${text(project.name)} demo"><div class="detail-demo-frame">${media}</div></section>` : '';
  return html
    .replace('<!-- detail-title -->', `<title>Junze - Projects - ${text(project.name)}</title>`)
    .replace('<!-- detail-canonical -->', `<link rel="canonical" href="https://zjz.one/projects/${slug}/">`)
    .replace('<!-- detail-description -->', text(project.subtitle))
    .replace('<!-- detail-name -->', text(project.name))
    .replace('<!-- detail-subtitle -->', text(project.subtitle))
    .replace('<!-- detail-demo -->', demo)
    .replace('<!-- detail-copy -->', text(project.detail))
    .replace('<!-- detail-philosophy -->', projectPhilosophy(text(project.closing)));
}

function navigation() {
  const group = labels => '<div class="top-bar-group">' + labels.map(label => {
    const id = label.toLowerCase();
    return `<a href="#${id}"><span class="top-bar-label"><span>${label}</span><span aria-hidden="true">${label}</span></span></a>`;
  }).join('\n') + '</div>';
  return `<nav class="top-bar" aria-label="Sections">
    <div class="top-bar-frost-mask" aria-hidden="true"><div class="top-bar-frost"></div></div>
    <div class="top-bar-glass-mask" aria-hidden="true"><div class="top-bar-glass"></div></div>
    ${group(['About', 'Vision', 'Projects'])}
    ${group(['Story', 'Index'])}
  </nav>`;
}

export function renderProjectPage(html, directory) {
  if (directory) return html.replace('<!-- all-projects -->', projects.map(p => projectRow(p, 'h2')).join('\n'));
  return html.replace('<!-- site-navigation -->', navigation())
    .replace('<!-- featured-projects -->', projects.filter(p => p.homepage === 'featured').map(p => projectRow(p, 'h3')).join('\n'))
    .replace('<!-- additional-projects -->', projects.filter(p => p.homepage === 'additional').map(p =>
      `<li>${projectPreview(p, true)}<h3>${text(p.name)}</h3></li>`).join('\n'));
}
