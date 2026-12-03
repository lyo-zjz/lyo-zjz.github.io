import { projectPhilosophy } from './project-philosophy.mjs';
const CATALOG_ASSETS = {
  tiktokHorizontal: '/project-homepage/logos-catalog/tiktok-horizontal.svg',
  tiktokVertical: '/project-homepage/logos-catalog/tiktok-vertical.svg',
  youtubePictorial: '/project-homepage/logos-catalog/youtube-pictorial.svg',
  netflixLettermark: '/project-homepage/logos-catalog/netflix-lettermark.svg',
  sonyWordmark: '/project-homepage/logos-catalog/sony-wordmark.svg',
  instagramContained: '/project-homepage/logos-catalog/instagram-contained-symbol.svg',
  linkedinContained: '/project-homepage/logos-catalog/linkedin-contained-lettermark.svg',
  imdbContained: '/project-homepage/logos-catalog/imdb-contained-wordmark.svg',
  harvardEmblem: '/project-homepage/logos-catalog/harvard-emblem.svg',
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
        tier: 'Brand rectangle',
        example: { name: 'TikTok', src: CATALOG_ASSETS.tiktokHorizontal, shape: 'wide' },
      },
      {
        id: 'lockup-vertical',
        label: 'Vertical Lockup',
        tier: 'φ 0.786 / 0.740',
        example: { name: 'TikTok', src: CATALOG_ASSETS.tiktokVertical, shape: 'square' },
      },
    ],
  },
  {
    id: 'pictorial',
    label: 'Pictorial',
    tier: 'φ 0.786 · ↓0.740',
    example: { name: 'YouTube', src: CATALOG_ASSETS.youtubePictorial, shape: 'mark' },
  },
  {
    id: 'lettermark',
    label: 'Lettermark',
    tier: 'φ 0.786 · ↓0.740',
    example: { name: 'Netflix', src: CATALOG_ASSETS.netflixLettermark, shape: 'mark' },
  },
  {
    id: 'wordmark',
    label: 'Wordmark',
    tier: 'φ 0.887',
    example: { name: 'Sony', src: CATALOG_ASSETS.sonyWordmark, shape: 'wide' },
  },
  {
    id: 'contained',
    label: 'Contained',
    children: [
      {
        id: 'contained-symbol',
        label: 'Symbol',
        tier: 'φ 0.740 · 0.786',
        example: { name: 'Instagram', src: CATALOG_ASSETS.instagramContained, shape: 'badge' },
      },
      {
        id: 'contained-lettermark',
        label: 'Lettermark',
        tier: 'φ 0.740 · 0.786',
        example: { name: 'LinkedIn', src: CATALOG_ASSETS.linkedinContained, shape: 'badge' },
      },
      {
        id: 'contained-wordmark',
        label: 'Wordmark',
        tier: 'φ 0.887',
        example: { name: 'IMDb', src: CATALOG_ASSETS.imdbContained, shape: 'badge' },
      },
    ],
  },
  {
    id: 'emblem',
    label: 'Emblem',
    tier: 'φ 0.835',
    example: { name: 'Harvard', src: CATALOG_ASSETS.harvardEmblem, shape: 'mark' },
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
  {
    id: 'site-favicon',
    label: 'Site Favicon',
    detail: '/favicon.ico & declared HTML <link rel="icon">',
  },
  {
    id: 'apple-touch-icon',
    label: 'Apple Touch Icon',
    detail: 'First-party web clip verifying current mark & palette',
  },
  {
    id: 'store-app-icons',
    label: 'Store App Icons',
    detail: 'Official App Store & Google Play square artwork',
  },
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

function renderRawCandidate(example) {
  return `<div class="mm-raw">
      <span class="mm-raw-art mm-raw-${example.shape}">
        <img src="${example.src}" alt="${esc(example.name)} original SVG candidate" loading="lazy" decoding="async">
      </span>
      <span class="mm-example-name">${esc(example.name)}</span>
    </div>`;
}

function renderLeaf(node) {
  if (node.example) {
    return `<div class="mm-leaf">
                <div class="mm-leaf-info">
                  <span class="mm-node-title">${esc(node.label)}</span>
                  ${node.tier ? `<span class="mm-tier">${esc(node.tier)}</span>` : ''}
                </div>
                ${renderRawCandidate(node.example)}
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
            <span class="mm-ref-detail">${esc(ref.detail)}</span>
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
  <title>ZJZ - Projects - ${esc(project.name)}</title>
  <link rel="canonical" href="https://zjz.one/projects/${esc(project.slug)}/">
  <link rel="icon" href="/project-homepage/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/project-homepage/openai-sans-v2-medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/project-homepage/openai-sans-v2-semibold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/project-homepage/detail.css">
  <link rel="stylesheet" href="/project-homepage/logos-detail.css">
  <script type="module" src="/project-homepage/logos-detail.mjs"></script>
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
            <dd class="logos-metric-sub">0.697 to 0.887</dd>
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
      <div class="logos-demo-shell">
        <div class="detail-demo-frame logos-demo-frame" id="logos-demo-frame">
          <iframe class="project-preview-embed" src="https://vuelibre.com/logos/" title="${esc(project.name)} live preview" loading="lazy"></iframe>
        </div>
        <div class="logos-container">
          <div class="logos-demo-caption">
            <span>Live production feed from <strong>vuelibre.com/logos/</strong> — Circle, Squircle, and Brand SVGs.</span>
            <a href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Open Live <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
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
            <div><h3>Choose the scale</h3><p>The mark’s shape selects one of five optical sizes. The middle tier fills 78.6% of the target span.</p></div>
            <svg viewBox="0 0 500 114" aria-hidden="true">
              ${[.697,.740,.786,.835,.887].map((ratio,i) => {
                const x = 50 + 100*i;
                return `<rect x="${x-36}" y="6" width="72" height="72" fill="none" stroke="#bdbdb8"/>
                  <circle cx="${x}" cy="42" r="${36*ratio}" fill="${i===2?'#161616':'#a4a4a0'}"/>
                  <text x="${x}" y="105">${ratio.toFixed(3)}</text>`;
              }).join('')}
            </svg>
          </article>
          <article class="logos-engine-item">
            <div><h3>Measure three spans</h3><p>Measure the longest chord through the artwork and its widest horizontal and vertical spans. Those measurements set the fit.</p></div>
            <svg viewBox="0 0 500 114" aria-hidden="true">
              ${[['Longest','M -32 34 L 31 -34'],['Horizontal','M -37 9 H 37'],['Vertical','M 17 -36 V 35']].map(([name,line],i) =>
                `<g transform="translate(${86+164*i} 42)"><path d="M -30 -32 L 31 -34 L 40 23 L 13 36 L -32 34 L -40 3 Z" fill="#ededeb" stroke="#aaa"/>
                  <path d="${line}" fill="none" stroke="#161616" stroke-width="2.5"/><text y="63">${name}</text></g>`).join('')}
            </svg>
          </article>
          <article class="logos-engine-item">
            <div><h3>Find the visual center</h3><p>The main shape carries full weight and an accessory carries a quarter. Logos shifts the original paths, then measures the fit again.</p></div>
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

    <section class="logos-section logos-surface" id="workflow" aria-labelledby="workflow-title">
      <div class="logos-container">
        <div class="logos-section-header">
          <div>
            <p class="logos-eyebrow">04 · Workflow</p>
            <h2 id="workflow-title" class="logos-section-title">From source artwork to verified domains</h2>
          </div>
          <a class="logos-btn logos-btn-secondary" href="${logosSystemMap}?theme=light">Explore interactive map <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="logos-workflow-frame" data-lenis-prevent role="region" aria-label="Scrollable Logos workflow">
        <button type="button" class="logos-workflow-trigger" id="logos-workflow-zoom" aria-label="Enlarge Logos workflow" aria-haspopup="dialog">
          <img class="logos-workflow-svg" src="${logosWorkflowDiagram}" alt="Source review and optical fitting lead to Workspace. After Submit, verify release metadata, screen domains, and reuse artwork for confirmed identities." width="1306" height="612" loading="lazy" decoding="async">
        </button>
      </div>
      <div class="logos-container">
        <ol class="logos-stage-list" aria-label="After Submit">
          <li><h3>Recheck the record</h3><p>Verify the Industry, its Category and the canonical Brand name against the accepted revision.</p></li>
          <li><h3>Find related sites</h3><p>Screen the whole catalog using aliases, redirects, recorded relationships and source hashes.</p></li>
          <li><h3>Confirm inheritance</h3><p>First-party evidence must establish the same brand and artwork. Reuse the approved SVGs, verify the published bindings and hold unresolved sites for review.</p></li>
        </ol>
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
    ${projectPhilosophy('If I’m going to build it, I want to do it thoroughly. Every icon should be traceable to its source, and its fit should be reproducible.', 'logos-surface')}
  </main>

  <dialog class="logos-lightbox" id="logos-lightbox" aria-label="Logos workflow diagram full view">
    <div class="logos-lightbox-bar">
      <span>Logos · Source to verified domains</span>
      <button type="button" class="diagram-close" id="logos-lightbox-close" aria-label="Close diagram">Close</button>
    </div>
    <div class="logos-lightbox-stage" data-lenis-prevent>
      <img src="${logosWorkflowDiagram}" alt="Logos workflow architecture full view" width="1306" height="612">
    </div>
  </dialog>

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
