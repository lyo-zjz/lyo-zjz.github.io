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
      <div class="logos-container">
        <figure class="logos-demo-shell">
          <div class="detail-demo-frame logos-demo-frame">
            <iframe id="logos-live-catalog" class="project-preview-embed" src="https://vuelibre.com/logos/" title="Logos live catalog" loading="lazy" inert></iframe>
          </div>
          <figcaption class="logos-demo-caption">
            <span>Circle, Squircle, and Brand SVGs.</span>
            <span class="logos-demo-actions">
              <button type="button" id="logos-demo-interact" aria-controls="logos-live-catalog" hidden>Interact</button>
              <a href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Open Live <span aria-hidden="true">↗</span></a>
            </span>
          </figcaption>
        </figure>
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
            <div><h3>Choose the scale</h3><p>Short lettermarks start at 78.6% and longer wordmarks at 88.7%. For an unframed symbol on a circular icon, a round outline lowers the 78.6% starting tier to 74.0%. A sharp square raises it to 83.5%.</p></div>
            <svg viewBox="0 0 500 110" aria-hidden="true">
              <g class="engine-guide">
                <circle cx="85" cy="39" r="34"/><circle cx="250" cy="39" r="34"/><circle cx="415" cy="39" r="34"/>
              </g>
              <circle cx="85" cy="39" r="25.16" fill="currentColor"/>
              <path d="M226 47 Q224 33 239 27 Q249 23 257 16 Q260 26 257 32 Q270 29 275 33 Q270 54 250 59 Q236 62 226 47Z" fill="currentColor"/>
              <rect x="395" y="19" width="40" height="40" fill="currentColor"/>
              <text x="85" y="97">Round · 74.0%</text><text x="250" y="97">Base · 78.6%</text><text x="415" y="97">Square · 83.5%</text>
            </svg>
          </article>
          <article class="logos-engine-item">
            <div><h3>Read the silhouette</h3><p>Logos traces the outer contour and measures the area it encloses. Enclosed holes count toward that area, while open notches stay empty. The convex hull and the painted edges help distinguish a round outline from a square built out of separate tiles.</p></div>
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
            <div><h3>Find the visual center</h3><p>For an open-ring gauge, Logos fits a circle to the surviving arc. It aligns that center with the icon and moves the needle with the ring. For asymmetric pictorial marks, the main body carries more weight than small, detached accents.</p></div>
            <svg viewBox="0 0 500 110" aria-hidden="true">
              <defs>
                <g id="engine-open-gauge" fill="none" stroke="currentColor" stroke-linecap="round">
                  <path d="M13 -22.52A26 26 0 1 0 13 22.52" stroke-width="5"/>
                  <path d="M-4 4L10 -10" stroke-width="3"/>
                </g>
              </defs>
              <g transform="translate(140 39)">
                <rect x="-38" y="-33" width="76" height="66" class="engine-guide"/>
                <use href="#engine-open-gauge" x="6.5"/>
                <path d="M-4 0H4M0 -4V4" class="engine-axis"/>
              </g>
              <path d="M221 39H277M271 33L277 39L271 45" class="engine-guide"/>
              <g transform="translate(360 39)">
                <rect x="-38" y="-33" width="76" height="66" class="engine-guide"/>
                <circle r="26" stroke-dasharray="3 3" class="engine-guide"/>
                <use href="#engine-open-gauge"/>
                <path d="M-4 0H4M0 -4V4" class="engine-axis"/>
              </g>
              <text x="140" y="97">Bounds center</text><text x="360" y="97">Fitted circle center</text>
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
            <h2 id="workflow-title" class="logos-section-title">From discovery to publication</h2>
          </div>
          <a class="logos-btn logos-btn-secondary" href="${logosSystemMap}?theme=light">Explore interactive map <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="logos-workflow-frame" data-workflow-pan role="region" aria-label="Scrollable Logos workflow">
        <button type="button" class="logos-workflow-trigger" id="logos-workflow-zoom" aria-label="Enlarge Logos workflow" aria-haspopup="dialog">
          <img class="logos-workflow-svg" src="${logosWorkflowDiagram}" draggable="false" alt="The Logos workflow from ranked domains through source discovery, optical fitting, human review and publication, including revision loops and domain inheritance." width="2136" height="736" loading="lazy" decoding="async">
        </button>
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
      <span>Logos · From discovery to publication</span>
      <button type="button" class="diagram-close" id="logos-lightbox-close" aria-label="Close diagram">Close</button>
    </div>
    <div class="logos-lightbox-stage" data-workflow-pan data-lenis-prevent tabindex="0">
      <img src="${logosWorkflowDiagram}" draggable="false" alt="Logos workflow architecture full view" width="2136" height="736">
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
