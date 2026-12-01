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
  <meta name="description" content="${esc(project.subtitle)}">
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
          <a href="/">ZJZ</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Logos</span>
        </nav>

        <h1 id="project-name">${esc(project.name)}</h1>
        <p class="logos-hero-lead">An autonomous brand-identity pipeline and deterministic icon engine—turning official brand kits into optically calibrated vector SVGs across 1.3M+ consolidated global web domains.</p>

        <div class="logos-hero-actions">
          <a class="logos-btn logos-btn-primary" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Visit vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
          <a class="logos-btn logos-btn-secondary" href="#workflow">Inspect workflow <span aria-hidden="true">↓</span></a>
        </div>

        <dl class="logos-metrics" aria-label="Key system metrics">
          <div class="logos-metric">
            <dt>Global Web Index</dt>
            <dd class="logos-metric-value">1.3M+</dd>
            <dd class="logos-metric-sub">Immutable Rank · Sustainable Maintenance</dd>
          </div>
          <div class="logos-metric">
            <dt>Agentic Workflow</dt>
            <dd class="logos-metric-value">4 Stages</dd>
            <dd class="logos-metric-sub">Discovery · Taxonomy · Engine · Preview</dd>
          </div>
          <div class="logos-metric">
            <dt>Golden-Ratio Ladder</dt>
            <dd class="logos-metric-value">5 Tiers</dd>
            <dd class="logos-metric-sub">Exact φ^(1/8) steps · 0.697 to 0.887</dd>
          </div>
          <div class="logos-metric">
            <dt>Published Live Atlas</dt>
            <dd class="logos-metric-value">7,091+</dd>
            <dd class="logos-metric-sub">3 content-addressed SVGs per brand</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="logos-demo logos-surface" aria-label="Logos live showcase">
      <div class="logos-demo-shell">
        <div class="detail-demo-frame logos-demo-frame" id="logos-demo-frame">
          <iframe class="project-preview-embed" src="https://vuelibre.com/logos/" title="${esc(project.name)} live preview" loading="lazy"></iframe>
          <div class="logos-scroll-hint" id="logos-scroll-hint" aria-hidden="true">
            <span class="logos-scroll-hint-track"><span class="logos-scroll-hint-thumb"></span></span>
            <span>Scroll</span>
          </div>
        </div>
        <div class="logos-demo-caption">
          <span>Live production feed from <strong>vuelibre.com/logos/</strong> — Circle, Squircle, and Brand SVGs.</span>
          <a href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Open Live <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="logos-section logos-band-tinted logos-surface" id="overview" aria-labelledby="overview-title">
      <div class="logos-container">
        <div class="logos-editorial-grid">
          <div class="logos-editorial-head">
            <p class="logos-eyebrow">01 · Motivation</p>
            <h2 id="overview-title" class="logos-section-title">Why the web still lacks a canonical brand icon system</h2>
          </div>
          <div class="logos-editorial-body">
            <ul class="logos-bullets">
              <li><strong>Outdated directories.</strong> Third-party brand archives—including Fandom and Wikipedia—drift behind live rebrands and lack unified upkeep.</li>
              <li><strong>Fragmented favicons.</strong> Major browsers and search engines still mix blurry rasters, uneven padding, and off-center marks.</li>
              <li><strong>Built for Auvren.</strong> My credential vault needed crisp, consistent icons across thousands of sites—so I chose to build the system myself.</li>
            </ul>
            <p class="logos-thesis"><strong>If I’m going to build it, I want to do it thoroughly.</strong> So I built a global brand SVG atlas from scratch—delivering ready-to-use <strong>Circle</strong>, <strong>Squircle</strong>, and <strong>Brand</strong> icons out of the box.</p>
          </div>
        </div>

        <div class="logos-pillars">
          <div class="logos-pillar">
            <span class="logos-pillar-index">I</span>
            <h3>Full-Stack Autonomous Pipeline</h3>
            <p>End-to-end agentic discovery across 1.3M+ consolidated global web domains—prioritizing official brand kits, HTML vectors, and multi-surface icon cross-validation.</p>
          </div>
          <div class="logos-pillar">
            <span class="logos-pillar-index">II</span>
            <h3>Deterministic Optical Engine</h3>
            <p>Golden-ratio φ-tier sizing, 3-witness chord fitting, exact rational convex-hull solidity, structural visual-centre calibration, and independent Proof verification.</p>
          </div>
          <div class="logos-pillar">
            <span class="logos-pillar-index">III</span>
            <h3>Self-Evolving Manufacture Rules</h3>
            <p>Every review comment in Workspace Preview triggers agent iteration and distills the geometric fix into permanent Markdown specifications.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="logos-section logos-surface" id="taxonomy" aria-labelledby="taxonomy-title">
      <div class="logos-container">
        <div class="logos-section-header logos-section-header-narrow">
          <div>
            <p class="logos-eyebrow">02 · Brand Taxonomy &amp; References</p>
            <h2 id="taxonomy-title" class="logos-section-title">Every raw SVG classified before a single pixel is fitted</h2>
            <p class="logos-section-desc">Incoming original SVG candidates are sorted into canonical catalog branches—each with its golden-ratio sizing tier—and cross-checked against three live icon references.</p>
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
            <p class="logos-eyebrow">03 · Rendering &amp; Optical Engine</p>
            <h2 id="engine-title" class="logos-section-title">Deterministic geometry instead of guesswork</h2>
            <p class="logos-section-desc">Built from first principles as a four-stage geometric solver: size-tier selection, 3-witness chord fitting, structural optical centering, and gradient-aware field isolation with independent Proof.</p>
          </div>
        </div>

        <div class="logos-engine-grid">
          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(26 24)">
                  <rect x="0" y="90" width="66" height="36" rx="6" fill="#F4F3EF" stroke="#D8D6CE"/>
                  <text x="33" y="112" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#52514E">0.697</text>
                  <text x="33" y="80" text-anchor="middle" font-size="10" fill="#787774">φ⁻³/⁴</text>

                  <rect x="82" y="72" width="66" height="54" rx="6" fill="#EEEDE8" stroke="#C9C7BE"/>
                  <text x="115" y="103" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">0.740</text>
                  <text x="115" y="62" text-anchor="middle" font-size="10" fill="#787774">φ⁻⁵/⁸</text>

                  <rect x="164" y="54" width="66" height="72" rx="6" fill="#161616"/>
                  <text x="197" y="94" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="600" fill="#FFFFFF">0.786</text>
                  <text x="197" y="44" text-anchor="middle" font-size="10" font-weight="600" fill="#161616">φ⁻¹/² base</text>

                  <rect x="246" y="34" width="66" height="92" rx="6" fill="#EEEDE8" stroke="#C9C7BE"/>
                  <text x="279" y="84" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">0.835</text>
                  <text x="279" y="24" text-anchor="middle" font-size="10" fill="#787774">φ⁻³/⁸</text>

                  <rect x="328" y="14" width="76" height="112" rx="6" fill="#F4F3EF" stroke="#161616" stroke-dasharray="4 3"/>
                  <text x="366" y="74" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="600" fill="#161616">0.887</text>
                  <text x="366" y="4" text-anchor="middle" font-size="10" fill="#52514E">φ⁻¹/⁴ banner</text>
                </g>
              </svg>
            </div>
            <h3>Golden-Ratio φ^(1/8) Ladder &amp; Morphology Tree</h3>
            <p>Targets live on five exact geometric steps (<code>0.697 · 0.740 · 0.786 · 0.835 · 0.887</code>). Outer-contour occupancy (<code>&gt;50%</code>), concentric roundness (<code>≥0.855</code>), and exact rational hull solidity (<code>A/H &lt; 9535/10000</code>) deterministically step scale up or down.</p>
          </article>

          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(76 22)">
                  <circle cx="66" cy="66" r="58" fill="#F7F6F3" stroke="#D5D3CB" stroke-width="1.2"/>
                  <rect x="24" y="24" width="84" height="84" fill="none" stroke="#C5C3BB" stroke-width="1" stroke-dasharray="3 3"/>
                  <polygon points="34,26 104,48 94,106 28,96" fill="#161616" fill-opacity="0.1" stroke="#161616" stroke-width="1.5"/>
                  <line x1="34" y1="26" x2="94" y2="106" stroke="#161616" stroke-width="1.6"/>
                  <line x1="28" y1="66" x2="100" y2="66" stroke="#787774" stroke-width="1.2" stroke-dasharray="4 2.5"/>
                  <line x1="66" y1="36" x2="66" y2="102" stroke="#787774" stroke-width="1.2" stroke-dasharray="4 2.5"/>
                  <circle cx="34" cy="26" r="3" fill="#161616"/>
                  <circle cx="94" cy="106" r="3" fill="#161616"/>
                </g>
                <g transform="translate(238 44)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">3-witness chord envelope</text>
                  <text x="0" y="34" fill="#686762">1. longest internal chord</text>
                  <text x="0" y="52" fill="#686762">2. max horizontal row span</text>
                  <text x="0" y="70" fill="#686762">3. max vertical column span</text>
                  <text x="0" y="94" font-weight="600" fill="#161616">converges within ±0.002</text>
                </g>
              </svg>
            </div>
            <h3>3-Witness Same-Line Chord Envelope</h3>
            <p>Never fits by bounding box. Supersampled search measures the foreground’s longest diagonal chord alongside its maximum horizontal and vertical same-line chords, converging within <code>±0.002</code> (<code>±2 px</code> at 1024 px).</p>
          </article>

          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(76 24)">
                  <circle cx="66" cy="64" r="56" fill="#F7F6F3" stroke="#D5D3CB" stroke-width="1.2"/>
                  <polygon points="44,30 104,64 44,98" fill="#161616" fill-opacity="0.14" stroke="#161616" stroke-width="1.6"/>
                  <line x1="66" y1="14" x2="66" y2="114" stroke="#C5C3BB" stroke-width="1" stroke-dasharray="3 3"/>
                  <line x1="16" y1="64" x2="116" y2="64" stroke="#C5C3BB" stroke-width="1" stroke-dasharray="3 3"/>
                  <circle cx="74" cy="64" r="3.2" fill="none" stroke="#787774" stroke-width="1.3"/>
                  <circle cx="64" cy="64" r="3.6" fill="#161616"/>
                  <path d="M74 54L64 54" stroke="#161616" stroke-width="1.2"/>
                </g>
                <g transform="translate(238 44)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">Structural consensus</text>
                  <text x="0" y="34" fill="#686762">body 1.0× · accessory 0.25×</text>
                  <text x="0" y="52" fill="#686762">detail &lt;5% ink ignored</text>
                  <text x="0" y="74" font-weight="600" fill="#161616">Iterative source refit</text>
                  <text x="0" y="94" fill="#686762">up to 6 refits · err ≤ 0.0015</text>
                </g>
              </svg>
            </div>
            <h3>Structural-Consensus Visual Centre &amp; Refit</h3>
            <p>Decomposes ink into <code>body</code>, <code>0.25×</code> open <code>accessory</code>, and <code>&lt;5%</code> <code>detail</code>, solves three-scale fourth-power contours, and runs up to 6 source refits holding post-translation chord drift within <code>0.0015</code>.</p>
          </article>

          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(46 28)">
                  <rect x="0" y="10" width="84" height="84" rx="20" fill="#ECEBE6" stroke="#161616" stroke-width="1.3"/>
                  <circle cx="42" cy="52" r="22" fill="#FFFFFF" stroke="#161616" stroke-width="1.3"/>
                  <text x="42" y="112" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" fill="#686762">field + mark</text>

                  <path d="M96 52H118M114 48L118 52L114 56" stroke="#787774" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>

                  <rect x="130" y="4" width="54" height="40" rx="9" fill="#ECEBE6" stroke="#9C9A92" stroke-dasharray="3 2.5"/>
                  <text x="157" y="28" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9" fill="#52514E">field</text>

                  <rect x="130" y="54" width="54" height="44" rx="9" fill="#FFFFFF" stroke="#161616" stroke-width="1.3"/>
                  <circle cx="157" cy="76" r="13" fill="#161616" fill-opacity="0.14" stroke="#161616" stroke-width="1.3"/>
                  <text x="157" y="112" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" fill="#686762">isolated</text>
                </g>
                <g transform="translate(248 44)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">Gradient-aware isolation</text>
                  <text x="0" y="34" fill="#686762">inward walk + hull spans</text>
                  <text x="0" y="52" fill="#686762">full-bleed field expand</text>
                  <text x="0" y="74" font-weight="600" fill="#161616">Independent 3-witness Proof</text>
                  <text x="0" y="94" fill="#686762">re-measured from output</text>
                </g>
              </svg>
            </div>
            <h3>Gradient-Aware Field Isolation &amp; Independent Proof</h3>
            <p>Walks inward along low color gradients with convex-hull spans to decouple swept fields and knockouts from internal marks—expanding fields independently before verifying the final SVG via an independent 3-witness Proof.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="logos-section logos-surface" id="workflow" aria-labelledby="workflow-title">
      <div class="logos-container">
        <div class="logos-section-header">
          <div>
            <p class="logos-eyebrow">04 · End-to-End Architecture</p>
            <h2 id="workflow-title" class="logos-section-title">Four-stage agentic pipeline with human-in-the-loop evolution</h2>
            <p class="logos-section-desc">From monthly 1.3M+ consolidated web discovery through confidence-ordered cross-validation, deterministic manufacturing, and Workspace Preview review that upgrades the Markdown rulebook.</p>
          </div>
        </div>

        <div class="logos-workflow-frame">
          <button type="button" class="logos-workflow-trigger" id="logos-workflow-zoom" aria-label="Open Logos workflow architecture diagram at full size" aria-haspopup="dialog">
            <img class="logos-workflow-svg" src="/project-homepage/project-logos-workflow.svg" alt="Logos four-stage workflow architecture showing monthly 1.3M+ consolidated global web catalog, confidence-ranked multi-source discovery and cross-validation, agentic taxonomy and deterministic rendering engine, and human-in-the-loop Workspace Preview with Markdown specification evolution" width="1680" height="945" loading="lazy" decoding="async">
            <span class="diagram-expand" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
            </span>
          </button>
        </div>

        <ol class="logos-stage-list">
          <li class="logos-stage-item">
            <span class="logos-stage-num">01</span>
            <h3>Monthly 1.3M+ Global Catalog</h3>
            <p>Consolidates 1.3M+ global web domains into PostgreSQL under permanent immutable <code>rank_id</code> keys for sustainable long-term maintenance.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">02</span>
            <h3>Confidence-Ranked Discovery</h3>
            <p>Official brand kits &amp; PDFs → site HTML → Logopedia &amp; Wikimedia → third-party indexes—cross-validated against favicons, Touch Icons, and Store App Icons.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">03</span>
            <h3>Taxonomy &amp; Optical Engine</h3>
            <p>Sorts marks into canonical catalog branches and renders Circle, Squircle, and Brand SVGs verified by exact-source replay and 3-witness Proof.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">04</span>
            <h3>Preview &amp; Markdown Evolution</h3>
            <p><strong>Submit</strong> publishes atomically to <code>vuelibre.com/logos/</code>; <strong>Comments</strong> trigger agent fixes and fold generalized rules back into Markdown specs.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="logos-cta logos-band-tinted logos-surface" aria-label="Explore live atlas">
      <div class="logos-container logos-cta-inner">
        <div>
          <h2>Browse all 7,091+ verified brands live</h2>
          <p>Inspect Circle, Squircle, and Brand SVGs directly on VueLibre.</p>
        </div>
        <a class="logos-btn logos-btn-primary" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Visit vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </main>

  <dialog class="logos-lightbox" id="logos-lightbox" aria-label="Logos workflow diagram full view">
    <div class="logos-lightbox-bar">
      <span>Logos End-to-End Agentic &amp; Deterministic Workflow</span>
      <button type="button" class="logos-lightbox-close" id="logos-lightbox-close" aria-label="Close diagram">Close ✕</button>
    </div>
    <div class="logos-lightbox-stage">
      <img src="/project-homepage/project-logos-workflow.svg" alt="Logos workflow architecture full view" width="1680" height="945">
    </div>
  </dialog>

  <footer class="footer logos-footer">
    <a class="brand" href="/" aria-label="ZJZ home">zjz<span>.</span></a>
    <div class="logos-footer-links">
      <a class="nav-link" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
