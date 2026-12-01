const VUELIBRE_BASE = 'https://vuelibre.com/logos/product/products/';

const TAXONOMY_TREE = [
  {
    id: 'pictorial',
    label: 'Pictorial',
    tier: 'φ 0.786 · ↓0.740',
    example: {
      name: 'Apple',
      circle: '06bff0b8401c23c99f3ddec6d041ca604a9118c4fb42f5520d0004436b357fc5.svg',
      square: '52af9d676fde93964df75dde23ccedbf95446e44dc32bfc7c2b9839a3a64a4a8.svg',
    },
  },
  {
    id: 'lettermark',
    label: 'Lettermark (1–3)',
    tier: 'φ 0.786 · ↓0.740',
    example: {
      name: 'Netflix',
      circle: '7863073c4585f5ab037496ab68d89b7135db934762bc0574ab1e64f1bea1d777.svg',
      square: 'dd1a16895b66239e3e75cbb59c65d3e041167d16366601c2b35f0fa0507e5206.svg',
    },
  },
  {
    id: 'wordmark',
    label: 'Wordmark (4+)',
    tier: 'φ 0.887',
    example: {
      name: 'Sony',
      circle: '73dfcb891b216050453ba5cebf8cfca96775ebd7b964efd64659a33ee810fffa.svg',
      square: 'aa528c6062a67c19a12b3f76db145e14b95b28064d994ddf4cc55f90fc9917b2.svg',
    },
  },
  {
    id: 'contained',
    label: 'Contained',
    children: [
      {
        id: 'contained-symbol',
        label: 'Symbol',
        tier: 'φ 0.740',
        example: {
          name: 'Instagram',
          circle: 'b922ec339fd8c43f9b8a330a75ce983008fef7ddcc1b5312db5028547f682660.svg',
          square: 'dd139b24e1b570a771b5570d6ad5bfd8013a59a3c36c1e10fadc53126b75f839.svg',
        },
      },
      {
        id: 'contained-lettermark',
        label: 'Lettermark',
        tier: 'φ 0.740',
        example: {
          name: 'LinkedIn',
          circle: 'e3e03d556a2ea93d9cfbdc3bec802f40c2bc0d11f20e85469df9e35371f51944.svg',
          square: '93c0ac542fe1e580217d21e7eef156e02e6d8d6b1213b060efa061de21dd8560.svg',
        },
      },
      {
        id: 'contained-wordmark',
        label: 'Wordmark',
        tier: 'φ 0.887',
        example: {
          name: 'IMDb',
          circle: '9d8b6b22bd257ff1a6d7843992429795fa970c6a87d7392432703987cdaa0868.svg',
          square: 'ab183c94e16b568812f6cb6c4d6f36fc97d64f97de1d4a732cd0890da960c483.svg',
        },
      },
    ],
  },
  {
    id: 'emblem-lockup',
    label: 'Emblem & Lockup',
    children: [
      {
        id: 'emblem',
        label: 'Emblem / Badge',
        tier: 'φ 0.835',
        example: {
          name: 'Harvard',
          circle: '206cf8173c1553e37c62398a75d7ea209c05d1aedde1498df92d9b68a1ec0f7f.svg',
          square: 'e0fa5e371e57fdff2a7c3b896f22ec204f24cc5e38dda8553445b7aaf701d127.svg',
        },
      },
      {
        id: 'lockup',
        label: 'Lockup',
        tier: 'φ 0.786 / 0.740',
        example: {
          name: 'Adidas',
          circle: '976d42c363aa06da0c96ae7f724743fe71d60865e17f19e4f5cf30bff4be6d7a.svg',
          square: '30f697e41228cc76d69bd27ac46abc77c7163dfc1596c9deebf06f42569dc473.svg',
        },
      },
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

function renderExampleChip(example) {
  return `<div class="mm-example">
      <span class="mm-tile mm-tile-circle"><img src="${VUELIBRE_BASE}${example.circle}" alt="${esc(example.name)} circle icon" width="1024" height="1024" loading="lazy" decoding="async"></span>
      <span class="mm-tile mm-tile-squircle"><img src="${VUELIBRE_BASE}${example.square}" alt="${esc(example.name)} squircle icon" width="1024" height="1024" loading="lazy" decoding="async"></span>
      <span class="mm-example-name">${esc(example.name)}</span>
    </div>`;
}

function renderTaxonomyBranches() {
  return TAXONOMY_TREE.map((branch) => {
    if (branch.children) {
      const subs = branch.children.map((child) => `<li class="mm-item" data-taxonomy="${child.id}">
              <div class="mm-leaf">
                <div class="mm-leaf-info">
                  <span class="mm-node-title">${esc(child.label)}</span>
                  <span class="mm-tier">${esc(child.tier)}</span>
                </div>
                ${renderExampleChip(child.example)}
              </div>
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
          <div class="mm-leaf">
            <div class="mm-leaf-info">
              <span class="mm-node-title">${esc(branch.label)}</span>
              <span class="mm-tier">${esc(branch.tier)}</span>
            </div>
            ${renderExampleChip(branch.example)}
          </div>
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
          <iframe class="project-preview-embed" src="${esc(project.previewEmbed)}" title="${esc(project.name)} live preview" loading="lazy"></iframe>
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
            <p>Golden-ratio φ-tier sizing, 40-curve Apple squircle bounds, exact rational convex-hull solidity, and structural visual-centre calibration.</p>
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
            <h2 id="taxonomy-title" class="logos-section-title">Every mark classified before a single pixel is fitted</h2>
            <p class="logos-section-desc">Each verified asset is sorted into a canonical Standard 5.174 branch—one live example per type—and cross-checked against three independent live icon references.</p>
          </div>
        </div>

        <div class="mm-stack">
          <div class="mm-card" aria-label="Brand Mark Taxonomy mind map">
            <div class="mm-tree">
              <div class="mm-root">
                <span class="mm-root-kicker">Standard 5.174</span>
                <span class="mm-root-title">Brand Mark</span>
              </div>
              <ul class="mm-list">
                ${renderTaxonomyBranches()}
              </ul>
            </div>
          </div>

          <div class="mm-card mm-card-compact" aria-label="Visual References mind map">
            <div class="mm-tree">
              <div class="mm-root mm-root-subtle">
                <span class="mm-root-kicker">Cross-Validation</span>
                <span class="mm-root-title">3 References</span>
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
            <p class="logos-eyebrow">03 · Rendering &amp; Optical Engine (v5.174)</p>
            <h2 id="engine-title" class="logos-section-title">Deterministic geometry instead of guesswork</h2>
            <p class="logos-section-desc">Built in Python with exact rational arithmetic, treating icon manufacturing as a reproducible geometric proof across heterogeneous brands.</p>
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
            <h3>Golden-Ratio φ^(1/8) 5-Tier Ladder</h3>
            <p>Every target lives on one progression: <code>0.697 · 0.740 · 0.786 · 0.835 · 0.887</code>. Class, roundness (<code>≥0.855</code>), and occupancy (<code>≥70%</code>) deterministically step scale up or down.</p>
          </article>

          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(88 22)">
                  <rect x="0" y="0" width="132" height="132" rx="34" fill="#F7F6F3" stroke="#161616" stroke-width="1.6"/>
                  <rect x="6" y="6" width="120" height="120" rx="22" fill="none" stroke="#B6B4AC" stroke-width="1" stroke-dasharray="4 3"/>
                  <circle cx="66" cy="66" r="52" fill="none" stroke="#D5D3CB" stroke-width="1"/>
                  <line x1="20" y1="20" x2="112" y2="112" stroke="#161616" stroke-width="1.4"/>
                  <line x1="14" y1="66" x2="118" y2="66" stroke="#787774" stroke-width="1.1" stroke-dasharray="3 3"/>
                  <line x1="66" y1="14" x2="66" y2="118" stroke="#787774" stroke-width="1.1" stroke-dasharray="3 3"/>
                  <circle cx="20" cy="20" r="3" fill="#161616"/>
                  <circle cx="112" cy="112" r="3" fill="#161616"/>
                </g>
                <g transform="translate(248 48)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">40-cubic Apple squircle</text>
                  <text x="0" y="34" fill="#686762">110.45 px diagonal inset</text>
                  <text x="0" y="56" font-weight="600" fill="#161616">3-member chord envelope</text>
                  <text x="0" y="76" fill="#686762">max(diag, row, col) ±0.002</text>
                  <text x="0" y="96" fill="#686762">never bbox-constrained</text>
                </g>
              </svg>
            </div>
            <h3>40-Segment Squircle &amp; 3-Member Chord</h3>
            <p>Uses Apple’s official 40-cubic-segment boundary (<code>110.45 px</code> inset at 1024 px). Scale solves strictly against max diagonal, row, and column chords within <code>±0.002</code>.</p>
          </article>

          <article class="logos-engine-item">
            <div class="logos-engine-visual" aria-hidden="true">
              <svg viewBox="0 0 460 176" width="460" height="176" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="459" height="175" rx="12" fill="#FFFFFF" stroke="#E5E4DF"/>
                <g transform="translate(76 26)">
                  <polygon points="74,4 136,42 118,120 26,120 10,46" fill="#F7F6F3" stroke="#161616" stroke-width="1.3" stroke-dasharray="5 3"/>
                  <polygon points="74,10 128,44 96,68 114,114 74,90 32,114 48,66 18,46 56,42" fill="#161616" fill-opacity="0.12" stroke="#161616" stroke-width="1.6"/>
                  <circle cx="74" cy="4" r="2.8" fill="#161616"/>
                  <circle cx="136" cy="42" r="2.8" fill="#161616"/>
                  <circle cx="118" cy="120" r="2.8" fill="#161616"/>
                  <circle cx="26" cy="120" r="2.8" fill="#161616"/>
                  <circle cx="10" cy="46" r="2.8" fill="#161616"/>
                </g>
                <g transform="translate(248 48)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">Exact rational union</text>
                  <text x="0" y="34" fill="#686762">sweep-line · zero float drift</text>
                  <text x="0" y="56" font-weight="600" fill="#161616">Convex hull solidity</text>
                  <text x="0" y="76" fill="#686762">A / H &lt; 9535 / 10000</text>
                  <text x="0" y="96" fill="#686762">gates diagonal expansion</text>
                </g>
              </svg>
            </div>
            <h3>Exact Rational Convex-Hull Solidity</h3>
            <p>Arbitrary-precision rational sweep-line union and convex hull evaluates <code>A / H &lt; 9535 / 10000</code> with zero float drift to protect concave marks from over-expansion.</p>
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
                <g transform="translate(248 44)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#37352F">
                  <text x="0" y="14" font-weight="600" fill="#161616">Structural consensus</text>
                  <text x="0" y="34" fill="#686762">body 1.0× · accessory 0.25×</text>
                  <text x="0" y="54" fill="#686762">detail &lt;5% ink ignored</text>
                  <text x="0" y="76" font-weight="600" fill="#161616">3-scale contour + refit</text>
                  <text x="0" y="96" fill="#686762">up to 6 refits · err ≤ 0.0015</text>
                </g>
              </svg>
            </div>
            <h3>Structural-Consensus Visual Centre</h3>
            <p>Splits ink into <code>body</code>, <code>1/4</code>-weighted <code>accessory</code>, and <code>&lt;5%</code> <code>detail</code>, solves three-scale contours, and runs up to 6 refits holding chord drift within <code>0.0015</code>.</p>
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
            <img class="logos-workflow-svg" src="/project-homepage/project-logos-workflow.svg" alt="Logos four-stage workflow architecture showing monthly 1.3M+ consolidated global web catalog, confidence-ranked multi-source discovery and cross-validation, agentic taxonomy and deterministic rendering engine v5.174, and human-in-the-loop Workspace Preview with Markdown specification evolution" width="1680" height="945" loading="lazy" decoding="async">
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
            <p>Sorts marks into Standard 5.174 branches and renders Circle, Squircle, and Brand SVGs verified by exact-source replay and 3-witness Proof.</p>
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
