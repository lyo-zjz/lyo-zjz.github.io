import { projectPhilosophy } from './project-philosophy.mjs';
const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;
const TIER_STEP = GOLDEN_RATIO ** (1 / 8);
// Published fitting targets from Logos' asset-pipeline ratio-tiers module.
const OPTICAL_TIERS = [0.6971477, 0.7403132, 0.7861514, 0.8348278, 0.8866518];
const eighthRoot = '<math aria-label="eighth root of phi" alttext="⁸√φ"><mroot><mi>φ</mi><mn>8</mn></mroot></math>';

const CATALOG_ASSETS = {
  tiktokHorizontal: '/project-homepage/logos-catalog/tiktok-horizontal.svg',
  whatsappVertical: '/project-homepage/logos-catalog/whatsapp-vertical.svg',
  youtubePictorial: '/project-homepage/logos-catalog/youtube-pictorial.svg',
  netflixLettermark: '/project-homepage/logos-catalog/netflix-lettermark.svg',
  facebookWordmark: '/project-homepage/logos-catalog/facebook-wordmark.svg',
  discordContained: '/project-homepage/logos-catalog/discord-contained-pictorial.svg',
  vkContained: '/project-homepage/logos-catalog/vk-contained-lettermark.svg',
  samsungContained: '/project-homepage/logos-catalog/samsung-contained-wordmark.svg',
  braveEmblem: '/project-homepage/logos-catalog/brave-emblem.svg',
};

export const logosWorkflowDiagram = '/project-homepage/project-logos-workflow.svg';
export const logosSystemMap = '/project-homepage/logos/system-architecture.html';
export const logosCatalogMediaPaths = Object.values(CATALOG_ASSETS);

const TAXONOMY_TREE = [
  {
    id: 'lockup',
    label: 'Lockup',
    children: [
      {
        id: 'lockup-horizontal',
        label: 'Horizontal Lockup',
        example: { name: 'TikTok', src: CATALOG_ASSETS.tiktokHorizontal, shape: 'wide', crop: { viewBox: '137 137 1138 305', width: 1412.12, height: 578.874 } },
      },
      {
        id: 'lockup-vertical',
        label: 'Vertical Lockup',
        example: { name: 'WhatsApp', src: CATALOG_ASSETS.whatsappVertical, shape: 'square' },
      },
    ],
  },
  {
    id: 'pictorial',
    label: 'Pictorial',
    example: { name: 'YouTube', src: CATALOG_ASSETS.youtubePictorial, shape: 'mark', crop: { viewBox: '102 119 397 278', width: 602.187, height: 515.868 } },
  },
  {
    id: 'lettermark',
    label: 'Lettermark',
    example: { name: 'Netflix', src: CATALOG_ASSETS.netflixLettermark, shape: 'mark' },
  },
  {
    id: 'wordmark',
    label: 'Wordmark',
    example: { name: 'Facebook', src: CATALOG_ASSETS.facebookWordmark, shape: 'wide' },
  },
  {
    id: 'contained',
    label: 'Contained',
    children: [
      {
        id: 'contained-pictorial',
        label: 'Pictorial',
        example: { name: 'Discord', src: CATALOG_ASSETS.discordContained, shape: 'badge' },
      },
      {
        id: 'contained-lettermark',
        label: 'Lettermark',
        example: { name: 'VK', src: CATALOG_ASSETS.vkContained, shape: 'badge' },
      },
      {
        id: 'contained-wordmark',
        label: 'Wordmark',
        example: { name: 'Samsung', src: CATALOG_ASSETS.samsungContained, shape: 'wide' },
      },
    ],
  },
  {
    id: 'emblem',
    label: 'Emblem',
    example: { name: 'Brave', src: CATALOG_ASSETS.braveEmblem, shape: 'mark' },
  },
  {
    id: 'alternative',
    label: 'Alternative',
    children: [
      { id: 'alt-monochrome', label: 'Monochrome', note: 'Single-ink light & dark surface adaptation' },
      { id: 'alt-others', label: 'Others', note: 'Secondary, regional, or special-edition official marks' },
    ],
  },
];

const REFERENCE_TREE = [
  { id: 'site-favicon', label: 'Site Favicon' },
  { id: 'apple-touch-icon', label: 'Apple Touch Icon' },
  { id: 'store-app-icons', label: 'Store App Icons' },
];

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function topBarNav() {
  const link = (href, label, external = false) => {
    const extra = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${href}"${extra}><span class="top-bar-label"><span>${esc(label)}</span><span aria-hidden="true">${esc(label)}</span></span></a>`;
  };
  return `<nav class="top-bar" aria-label="Sections">
    <div class="top-bar-glass-mask" aria-hidden="true"><div class="top-bar-glass"></div></div>
    <div class="top-bar-group">
      ${link('#overview', 'Overview')}
      ${link('#taxonomy', 'Taxonomy')}
      ${link('#engine', 'Engine')}
    </div>
    <div class="top-bar-group">
      ${link('#workflow', 'Workflow')}
      ${link('https://vuelibre.com/logos/', 'Live ↗', true)}
    </div>
  </nav>`;
}

function renderExample({ name, src, shape, crop }) {
  if (crop) {
    return `<svg class="mm-art mm-art-${shape}" viewBox="${crop.viewBox}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="${esc(name)}">
      <image href="${src}" width="${crop.width}" height="${crop.height}"/>
    </svg>`;
  }
  return `<img class="mm-art mm-art-${shape}" src="${src}" alt="${esc(name)}" loading="lazy" decoding="async">`;
}

function renderLeaf(node) {
  if (node.example) {
    return `<div class="mm-leaf">
                <span class="mm-node-title">${esc(node.label)}</span>
                ${renderExample(node.example)}
              </div>`;
  }
  return `<div class="mm-leaf mm-leaf-note">
                <span class="mm-node-title">${esc(node.label)}</span>
                <span class="mm-ref-detail">${esc(node.note)}</span>
              </div>`;
}

function renderTaxonomyBranches() {
  return TAXONOMY_TREE.map((branch) => {
    if (branch.children) {
      const subs = branch.children.map((child) => `<li class="mm-item" data-taxonomy="${child.id}">
              ${renderLeaf(child)}
            </li>`).join('\n            ');
      return `<li class="mm-item mm-has-children" data-taxonomy="${branch.id}">
          <div class="mm-branch-node">
            <span class="mm-node-title">${esc(branch.label)}</span>
          </div>
          <ul class="mm-list mm-sublist">
            ${subs}
          </ul>
        </li>`;
    }
    return `<li class="mm-item" data-taxonomy="${branch.id}">
          ${renderLeaf(branch)}
        </li>`;
  }).join('\n        ');
}

function renderReferenceBranches() {
  return REFERENCE_TREE.map((ref) => `<li class="mm-item" data-reference="${ref.id}">
          <div class="mm-ref-leaf">
            <span class="mm-node-title">${esc(ref.label)}</span>
          </div>
        </li>`).join('\n        ');
}

export function renderLogosDetail(project) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="Vector Brand Identity System">
  <title>Junze - Projects - ${esc(project.name)}</title>
  <link rel="canonical" href="https://zjz.one/projects/${esc(project.slug)}/">
  <link rel="icon" href="/project-homepage/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/project-homepage/openai-sans-v2-medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/project-homepage/openai-sans-v2-semibold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/project-homepage/detail.css">
  <link rel="stylesheet" href="/project-homepage/logos-detail.css">
  <script type="module" src="/project-homepage/editorial-detail.mjs"></script>
</head>
<body class="logos-page">
  <a class="skip-link" href="#main">Skip to content</a>

  ${topBarNav()}

  <main id="main">
    <section class="logos-hero logos-surface" aria-labelledby="project-name">
      <div class="logos-container">
        <nav class="logos-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Homepage</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Logos</span>
        </nav>

        <h1 id="project-name">${esc(project.name)}</h1>
        <p class="logos-hero-lead">Logos finds official brand artwork and produces Circle, Squircle, and Brand SVGs.</p>

        <div class="logos-hero-actions">
          <a class="logos-btn logos-btn-primary" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Visit vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
          <a class="logos-btn logos-btn-secondary" href="#workflow">Inspect workflow <span aria-hidden="true">↓</span></a>
        </div>

        <dl class="logos-metrics" aria-label="Key system metrics">
          <div class="logos-metric">
            <dt>Global Web Index</dt>
            <dd class="logos-metric-value">1.3M+</dd>
            <dd class="logos-metric-sub">Domains with permanent IDs</dd>
          </div>
          <div class="logos-metric">
            <dt>Output formats</dt>
            <dd class="logos-metric-value">3</dd>
            <dd class="logos-metric-sub">Circle · Squircle · Brand</dd>
          </div>
          <div class="logos-metric">
            <dt>Golden-Ratio Ladder</dt>
            <dd class="logos-metric-value">5 Tiers</dd>
            <dd class="logos-metric-sub">${eighthRoot} ≈ ${TIER_STEP.toFixed(6)}</dd>
            <dd class="logos-metric-sub">
              <ol class="logos-metric-ratios" aria-label="Five optical sizing ratios">
                ${OPTICAL_TIERS.map(ratio => `<li>${ratio.toFixed(7)}</li>`).join('')}
              </ol>
            </dd>
          </div>
          <div class="logos-metric">
            <dt>Published Live</dt>
            <dd class="logos-metric-value">10,000+</dd>
            <dd class="logos-metric-sub">3 content-addressed SVGs per brand</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="logos-demo logos-surface" aria-label="Logos live showcase">
      <figure class="logos-demo-shell">
        <div class="detail-demo-frame logos-demo-frame">
          <iframe id="logos-live-catalog" class="project-preview-embed" src="https://vuelibre.com/logos/" title="Logos live catalog" loading="lazy"></iframe>
        </div>
        <figcaption class="logos-demo-caption">
          <span>Circle, Squircle, and Brand SVGs.</span>
          <a href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Open Live <span aria-hidden="true">↗</span></a>
        </figcaption>
      </figure>
    </section>

    <section class="logos-section logos-band-tinted logos-surface" id="overview" aria-labelledby="overview-title">
      <div class="logos-container">
        <div class="logos-editorial-grid">
          <div class="logos-editorial-head">
            <p class="logos-eyebrow">01 · Motivation</p>
            <h2 id="overview-title" class="logos-section-title">Why I built Logos</h2>
          </div>
          <div class="logos-editorial-body">
            <ul class="logos-bullets">
              <li><strong>Outdated directories.</strong> Brand archives can lag behind a redesign.</li>
              <li><strong>Fragmented favicons.</strong> The same brand can look blurry or off-center across browsers.</li>
              <li><strong>Built for Auvren.</strong> I wanted consistent icons for the sites in my credential vault.</li>
            </ul>
          </div>
        </div>

      </div>
    </section>

    <section class="logos-section logos-surface" id="taxonomy" aria-labelledby="taxonomy-title">
      <div class="logos-container">
        <div class="logos-section-header logos-section-header-narrow">
          <div>
            <p class="logos-eyebrow">02 · Brand Taxonomy &amp; References</p>
            <h2 id="taxonomy-title" class="logos-section-title">How marks are classified</h2>
          </div>
        </div>

        <div class="mm-stack">
          <div class="mm-card" aria-label="Catalog taxonomy mind map">
            <div class="mm-tree">
              <div class="mm-root">
                <span class="mm-root-title">Catalog</span>
              </div>
              <ul class="mm-list">
                ${renderTaxonomyBranches()}
              </ul>
            </div>
          </div>

          <div class="mm-card mm-card-compact" aria-label="Visual References mind map">
            <div class="mm-tree">
              <div class="mm-root">
                <span class="mm-root-title">References</span>
              </div>
              <ul class="mm-list">
                ${renderReferenceBranches()}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="logos-section logos-band-tinted logos-surface" id="engine" aria-labelledby="engine-title">
      <div class="logos-container">
        <div class="logos-section-header logos-section-header-narrow">
          <div>
            <p class="logos-eyebrow">03 · Optical engine</p>
            <h2 id="engine-title" class="logos-section-title">How Logos fits a mark</h2>
          </div>
        </div>

        <div class="logos-engine-grid">
          <article class="logos-engine-item">
            <div>
              <h3>Choose the scale</h3>
              <p>The logo type sets the starting optical size. Shape and surface rules can move the mark up or down a tier.</p>
              <p>The golden ratio is φ = (1 + √5) / 2 ≈ ${GOLDEN_RATIO.toFixed(6)}. Its reciprocal is 1/φ ≈ ${(1 / GOLDEN_RATIO).toFixed(6)}. An ideal step up multiplies by the eighth root, ${eighthRoot} ≈ ${TIER_STEP.toFixed(6)}. A step down multiplies by its reciprocal, about ${(1 / TIER_STEP).toFixed(6)}.</p>
            </div>
            <div class="logos-scale-steps" role="img" aria-label="Five equal canvases showing the production sizes from smallest to largest">
              ${OPTICAL_TIERS.map(ratio => `<svg viewBox="-1 -1 102 102" aria-hidden="true">
                <rect width="100" height="100" class="engine-guide"/>
                <circle cx="50" cy="50" r="${(ratio * 50).toFixed(7)}" fill="currentColor"/>
              </svg>`).join('')}
            </div>
          </article>
          <article class="logos-engine-item">
            <div><h3>Read the silhouette</h3><p>Logos traces the outer contour, measures the area it encloses, and uses the convex hull to describe the mark’s overall shape.</p></div>
            <svg viewBox="0 0 500 110" aria-hidden="true">
              <defs>
                <path id="engine-notched-outline" d="M-31 -26H31V-6H9V26H-31Z"/>
              </defs>
              <g transform="translate(85 39)">
                <use href="#engine-notched-outline" fill="none" stroke="currentColor" stroke-width="2"/>
                <circle cx="-12" cy="-6" r="8" class="engine-guide"/>
              </g>
              <use href="#engine-notched-outline" transform="translate(250 39)" fill="currentColor"/>
              <g transform="translate(415 39)">
                <use href="#engine-notched-outline" fill="#dededb"/>
                <circle cx="-12" cy="-6" r="8" fill="var(--surface-tint)"/>
                <path d="M-31 -26H31V-6L9 26H-31Z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>
              </g>
              <text x="85" y="97">Outer contour</text><text x="250" y="97">Enclosed area</text><text x="415" y="97">Convex hull</text>
            </svg>
          </article>
          <article class="logos-engine-item">
            <div><h3>Find the visual center</h3><p>Logos adjusts the placement of asymmetric marks so their visual center aligns with the center of the icon.</p></div>
            <svg viewBox="0 0 500 114" aria-hidden="true">
              ${[0,1].map(i => `<g transform="translate(${145+210*i} 42)">
                <rect x="-42" y="-36" width="84" height="72" fill="none" stroke="#bdbdb8"/>
                <g transform="translate(${i ? -9 : 0} 0)"><path d="M -18 -28 L 29 0 L -18 28 Z" fill="#454542"/>
                  <circle cx="34" cy="-23" r="5" fill="#aaa"/></g>
                <path d="M -7 0 H 7 M 0 -7 V 7" stroke="#888" fill="none"/>
                <text y="63">${i?'Refit':'Source'}</text></g>`).join('')}
              <path d="M 214 42 H 273 L 266 36 M 273 42 L 266 48" fill="none" stroke="#777" stroke-width="2"/>
            </svg>
          </article>
        </div>
      </div>
    </section>

    <section class="logos-section logos-surface" id="workflow" data-diagram-track aria-labelledby="workflow-title">
      <div class="logos-workflow-pin" data-diagram-pin>
        <div class="logos-container">
          <div class="logos-section-header">
            <div>
              <p class="logos-eyebrow">04 · Workflow</p>
              <h2 id="workflow-title" class="logos-section-title">From discovery to publication</h2>
            </div>
          </div>
        </div>
        <div class="logos-workflow-frame" data-diagram-pan role="region" aria-label="Scrollable Logos workflow" tabindex="0">
          <div class="logos-workflow-canvas">
            <img class="logos-workflow-svg" src="${logosWorkflowDiagram}" draggable="false" alt="The Logos workflow from ranked domains through source discovery, optical fitting, human review and publication, including revision loops and domain inheritance." width="2136" height="736" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </section>

    <section class="logos-cta logos-band-tinted logos-surface" aria-label="Explore live catalog">
      <div class="logos-container logos-cta-inner">
        <div>
          <h2>Browse all verified brands live</h2>
          <p>Inspect Circle, Squircle, and Brand SVGs directly on VueLibre.</p>
        </div>
        <a class="logos-btn logos-btn-primary" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Visit vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    ${projectPhilosophy('I like order and consistency. When I look at tabs in Google Chrome, Edge, and Safari, I notice how uneven the favicons look in the same small space. Their visual sizes have no common standard. The web is full of details like this, and Logos is my way of bringing a little order to one of them.', 'logos-surface')}
  </main>

  <footer class="footer logos-footer">
    <a class="brand" href="/">Homepage</a>
    <div class="logos-footer-links">
      <a class="nav-link" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
