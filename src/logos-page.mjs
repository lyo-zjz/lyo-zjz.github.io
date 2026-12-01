const VUELIBRE_BASE = 'https://vuelibre.com/logos/product/products/';

const TAXONOMY_CATEGORIES = [
  {
    id: 'all',
    label: 'All Classes',
    tier: 'φ^(1/8) ladder',
    rule: 'Standard 5.174 classifies every verified brand mark before rendering, routing each class through a deterministic golden-ratio sizing ladder (0.697 → 0.887) and optical-centre solver.',
  },
  {
    id: 'pictorial',
    label: 'Pictorial',
    tier: '0.786 · ↓0.740',
    rule: 'Standalone brand symbols start at 0.786 (φ⁻¹/²), downshift one tier to 0.740 for concentric circular marks (≥70% radial occupancy / ≥0.855 roundness) or >50% outer contour, and calibrate asymmetric silhouettes by structural visual centre.',
  },
  {
    id: 'lettermark',
    label: 'Lettermark',
    tier: '0.786 · ↓0.740',
    rule: '1–3 character monograms share the 0.786 starting tier, downshifting to 0.740 on circular shells (e.g., Google G) while preserving vertical and diagonal optical weight across narrow letterforms.',
  },
  {
    id: 'wordmark',
    label: 'Wordmark',
    tier: '0.887',
    rule: '4+ character typographic banners resolve at the top 0.887 (φ⁻¹/⁴) tier so wide horizontal lettering stays crisp at favicon scale, cancelling positive rightward optical bias.',
  },
  {
    id: 'contained',
    label: 'Contained',
    tier: '0.740 · 0.887',
    rule: 'Full-bleed brand fields expand independently to the container edge with hole-closing to eliminate ghost edges: 0.740 for Contained Symbol & 1–2 Lettermark, 0.786 for Large/3–4 Lettermark, and 0.887 for Contained Wordmark.',
  },
  {
    id: 'emblem',
    label: 'Emblem & Lockup',
    tier: '0.835',
    rule: 'Shields, crests, seals, and unified emblems render at 0.835 (φ⁻³/⁸) nominal on both surfaces with whole-shape optical anchoring and concave hull solidity protection.',
  },
];

const SPECIMENS = [
  // Pictorial / Symbol
  {
    category: 'pictorial',
    categoryLabel: 'Pictorial',
    domain: 'apple.com',
    name: 'Apple',
    rank: 56,
    tier: '0.786',
    note: 'Asymmetric silhouette · optical centre',
    circle: '06bff0b8401c23c99f3ddec6d041ca604a9118c4fb42f5520d0004436b357fc5.svg',
    square: '52af9d676fde93964df75dde23ccedbf95446e44dc32bfc7c2b9839a3a64a4a8.svg',
    rect: 'b08382cf12f6c55aef112f255cedd0d04bd7be9b973c3c05bbfad6256e397200.svg',
  },
  {
    category: 'pictorial',
    categoryLabel: 'Pictorial',
    domain: 'openai.com',
    name: 'OpenAI',
    rank: 152,
    tier: '0.786',
    note: 'Hexagonal blossom · rotational balance',
    circle: 'b30d4a3e446623d275a7467720086cf9e0751e32261ee0f02b347d269162afb0.svg',
    square: '8feec7a53c4619ff2597f9fc95f6a904c753fd7d1fccf6b64a29ed164dc951be.svg',
    rect: 'a91e96578c674da0b356120b2f1aa3f68583975a43171ff280d2caa7d0f9d70b.svg',
  },
  {
    category: 'pictorial',
    categoryLabel: 'Pictorial',
    domain: 'github.com',
    name: 'GitHub',
    rank: 50,
    tier: '0.740',
    note: 'Circular mark · concentric downshift',
    circle: '35e11fe07e1b6c32a11ef253e9442755cf66ea7d2370a18f54a8606cae659002.svg',
    square: '172b27b2610610b4c1007ccb57176b442c84a77c53ecf079f7343d1413f001de.svg',
    rect: '9d8581185ddc874251de66ae172520e3a7544b0c7f9ec07cf358ef0f14017a8a.svg',
  },
  {
    category: 'pictorial',
    categoryLabel: 'Pictorial',
    domain: 'vercel.com',
    name: 'Vercel',
    rank: 1530,
    tier: '0.786',
    note: 'Equilateral triangle · centroid offset',
    circle: 'c5d6b2ac9156ddd8f47d869fcc42987d2da25174217fca2bea8399565cbd19e2.svg',
    square: 'f21c70ad20cbf5f917484d71b3753da91fcfe7cd60d86052f32ade94cd73958a.svg',
    rect: '6d7eee78db4f94592cf41203445c0ad78536da7e8adeac455c10fd75e6fcf1c5.svg',
  },
  // Lettermark (1–3 chars)
  {
    category: 'lettermark',
    categoryLabel: 'Lettermark',
    domain: 'google.com',
    name: 'Google',
    rank: 1,
    tier: '0.740',
    note: 'Circular G · ≥70% radial occupancy',
    circle: 'dd54a4c38b06ccb94ee1f30407551a0330cd5c3cc7742a71a7a61be03230a541.svg',
    square: 'e604bcfbe54d598ca45d829c2d419801ef0709cb40904b40139fdea66233ce19.svg',
    rect: 'd27889ea54fe2df0c56054a0a16208559cc8e11fb17cf5cbd5f51da168e50412.svg',
  },
  {
    category: 'lettermark',
    categoryLabel: 'Lettermark',
    domain: 'netflix.com',
    name: 'Netflix',
    rank: 19,
    tier: '0.786',
    note: 'Vertical N ribbon · chord-bounded',
    circle: '7863073c4585f5ab037496ab68d89b7135db934762bc0574ab1e64f1bea1d777.svg',
    square: 'dd1a16895b66239e3e75cbb59c65d3e041167d16366601c2b35f0fa0507e5206.svg',
    rect: '5aeb7e413fad944467b8160a770aca6f3536341e28be8167a542089ea580e98a.svg',
  },
  {
    category: 'lettermark',
    categoryLabel: 'Lettermark',
    domain: 'paypal.com',
    name: 'PayPal',
    rank: 68,
    tier: '0.786',
    note: 'Overlapping P · diagonal visual centre',
    circle: 'daf2ba1c50a069507abbcc27608429ce8f2687513836d024f0b3a2992b2a8489.svg',
    square: 'db6567f8700d51726dea0c0f1175bf29af7e0e636ec7ae6626965a93492eff56.svg',
    rect: 'f0617a1ebe8e760b5fbf06b4649ab23bb6d0ec52b883fcf9c96b66d9da9b5755.svg',
  },
  {
    category: 'lettermark',
    categoryLabel: 'Lettermark',
    domain: 'louisvuitton.com',
    name: 'Louis Vuitton',
    rank: 2557,
    tier: '0.786',
    note: 'Interlocking LV monogram · diagonal span',
    circle: '4196956367818f37b0a98619119c110d670f2d5b2b7ba20a71a8b9318586b535.svg',
    square: 'd05ce69c5565039caaf265b9046f55c99b134dd4a449dd7f70bbd36ad44909d1.svg',
    rect: '606918c023ae66bb3fe94e7d9368eca09749029ce0bd363b764b9ba2e3cfa402.svg',
  },
  // Wordmark (4+ chars)
  {
    category: 'wordmark',
    categoryLabel: 'Wordmark',
    domain: 'sony.com',
    name: 'Sony',
    rank: 1203,
    tier: '0.887',
    note: 'Serif banner · flat-axis extension',
    circle: '73dfcb891b216050453ba5cebf8cfca96775ebd7b964efd64659a33ee810fffa.svg',
    square: 'aa528c6062a67c19a12b3f76db145e14b95b28064d994ddf4cc55f90fc9917b2.svg',
    rect: '12dd8e6e45fc52a21c4d181873487be4e993a0e3ba0810d3af4bf9f6ce5d0766.svg',
  },
  {
    category: 'wordmark',
    categoryLabel: 'Wordmark',
    domain: 'visa.com',
    name: 'Visa',
    rank: 4675,
    tier: '0.887',
    note: 'Slanted wordmark · right-bias cancel',
    circle: '996ad9cffaad1a821090e79996f2da02fa05cce71029635a84a1af77a2b42251.svg',
    square: '9d5a7f88359cb6021fe8b75877e7f11844ab1b127c348b2ffa29577e187a0b54.svg',
    rect: 'eeae6593a3ee636c7ff84e0aa72f01094fb361bb1aae842a138bcef4cf9d5c0e.svg',
  },
  {
    category: 'wordmark',
    categoryLabel: 'Wordmark',
    domain: 'ebay.com',
    name: 'eBay',
    rank: 46,
    tier: '0.887',
    note: 'Multi-color baseline · 0.887 tier',
    circle: '3003300aeb61909b3ca3acc84fe17ae984cf5a946df03cccd887ddc4eb9e2cd0.svg',
    square: '2346c4ed2f85f75e3ff54e814e701b783226f967cab19957bf1a91e2d1c699b7.svg',
    rect: '0c6384dab77ce1b9263fbc7f7a7919aabf57c342933c010fa8a4bf83a7a13f77.svg',
  },
  {
    category: 'wordmark',
    categoryLabel: 'Wordmark',
    domain: 'fedex.com',
    name: 'FedEx',
    rank: 141,
    tier: '0.887',
    note: 'Heavy sans wordmark · chord envelope',
    circle: 'c742df0cfa210f429964f020ba4e36e4bf12eb7a90f8ef90950c6648e5023d46.svg',
    square: 'ac80fb6cdef8fe47acb4a8a08105ad0e7f1ccc483407ace617d79099ba411f6e.svg',
    rect: '564629cf57792967e5666fcbafff62be43f42b192f49e30cf50d10c6ccc6b1f2.svg',
  },
  // Contained Marks
  {
    category: 'contained',
    categoryLabel: 'Contained',
    domain: 'instagram.com',
    name: 'Instagram',
    rank: 4,
    tier: '0.740',
    note: 'Full-bleed gradient field + glyph',
    circle: 'b922ec339fd8c43f9b8a330a75ce983008fef7ddcc1b5312db5028547f682660.svg',
    square: 'dd139b24e1b570a771b5570d6ad5bfd8013a59a3c36c1e10fadc53126b75f839.svg',
    rect: '11681bf7bbfe1b6a91b9b9a5f34792f739bafeb62e42f227daae20166ffce015.svg',
  },
  {
    category: 'contained',
    categoryLabel: 'Contained',
    domain: 'youtube.com',
    name: 'YouTube',
    rank: 2,
    tier: '0.740',
    note: 'Contained play mark · optical bias fix',
    circle: '3391ea6cecad088d3699c6e0169cddd1e7ab27242fdaba86bd2eca547604be38.svg',
    square: 'a09a999517908ddec6dd0931a098fe4215500ee3ef2e41e39a7051205b3c68cf.svg',
    rect: 'c3d3c30b172d0d5c06c8ea6601ae2f7dc0f30f54638713253c6a7e771843dd04.svg',
  },
  {
    category: 'contained',
    categoryLabel: 'Contained',
    domain: 'linkedin.com',
    name: 'LinkedIn',
    rank: 17,
    tier: '0.740',
    note: 'Contained 1–2 lettermark · field expand',
    circle: 'e3e03d556a2ea93d9cfbdc3bec802f40c2bc0d11f20e85469df9e35371f51944.svg',
    square: '93c0ac542fe1e580217d21e7eef156e02e6d8d6b1213b060efa061de21dd8560.svg',
    rect: '3008698409aeb0661ce79191068d030dc2c2de5a8fddae556e24c847b2a8e983.svg',
  },
  {
    category: 'contained',
    categoryLabel: 'Contained',
    domain: 'imdb.com',
    name: 'IMDb',
    rank: 49,
    tier: '0.887',
    note: 'Contained wordmark · high-contrast field',
    circle: '9d8b6b22bd257ff1a6d7843992429795fa970c6a87d7392432703987cdaa0868.svg',
    square: 'ab183c94e16b568812f6cb6c4d6f36fc97d64f97de1d4a732cd0890da960c483.svg',
    rect: '7ca701adf20b2e4300eb269a92e8758161da98c35ae07ea5cf1bfae705252ad2.svg',
  },
  // Emblem & Lockup
  {
    category: 'emblem',
    categoryLabel: 'Emblem',
    domain: 'starbucks.com',
    name: 'Starbucks',
    rank: 2884,
    tier: '0.835',
    note: 'Circular siren seal · whole-shape anchor',
    circle: '6253822bc0b5bfcfb7b942a6d93a3b8203a53cc023210cf7ba98a33df817d972.svg',
    square: 'a17850899762cc037f9d1be5d3a7959c434a6f4b3911e94c6b713e01ceeb3a81.svg',
    rect: 'eceb6ece691b7fce7752de23c4c6fd9b575368212e74987741ea927ea578c0be.svg',
  },
  {
    category: 'emblem',
    categoryLabel: 'Emblem',
    domain: 'harvard.edu',
    name: 'Harvard',
    rank: 1556,
    tier: '0.835',
    note: 'Veritas shield crest · emblem tier',
    circle: '206cf8173c1553e37c62398a75d7ea209c05d1aedde1498df92d9b68a1ec0f7f.svg',
    square: 'e0fa5e371e57fdff2a7c3b896f22ec204f24cc5e38dda8553445b7aaf701d127.svg',
    rect: 'af6cf2911df067adff67f5cfd9c826c111831f3b5e5e6834931eac0cf617e4ab.svg',
  },
  {
    category: 'emblem',
    categoryLabel: 'Emblem',
    domain: 'ups.com',
    name: 'UPS',
    rank: 155,
    tier: '0.835',
    note: 'Shield badge · optical vertical anchor',
    circle: 'cccf74588297876f0ffde89ace8844c43a9e2cf810d4017f3ac5e1f5d60b720b.svg',
    square: '27659780a4385649847e4640ea8b7b156007d14039a0dad989b8f11437c59e8e.svg',
    rect: 'de04732eb8a8e8cb4a457a22f5d341cc420385dd9b6d9c7c7f78dde3ea492533.svg',
  },
  {
    category: 'emblem',
    categoryLabel: 'Emblem',
    domain: 'nfl.com',
    name: 'NFL',
    rank: 1256,
    tier: '0.835',
    note: 'Crest emblem · concave chord fitting',
    circle: '8621251a3dc44640eff82ffd6354967f3c687dce0dbb5c285c4e0da6b8fcde5b.svg',
    square: 'b9ae100e68cd2afb9f6e6323585b7a0f598b3c24037333735601f951cc56c0ef.svg',
    rect: '3c45812a613a47853412e28110d166cd19f93adabbf8289372e81a06c6242215.svg',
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

function renderTaxonomyTabs() {
  return TAXONOMY_CATEGORIES.map((cat, idx) => {
    const active = idx === 0;
    return `<button type="button" class="logos-tab${active ? ' is-active' : ''}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-category="${cat.id}" data-tier="${esc(cat.tier)}" data-rule="${esc(cat.rule)}">${esc(cat.label)}</button>`;
  }).join('\n          ');
}

function renderSpecimenCards() {
  return SPECIMENS.map((item) => {
    const circleUrl = VUELIBRE_BASE + item.circle;
    const squareUrl = VUELIBRE_BASE + item.square;
    const rectUrl = VUELIBRE_BASE + item.rect;
    return `<article class="logos-specimen" data-category="${item.category}">
          <div class="logos-specimen-stage">
            <div class="logos-surface-pair">
              <figure class="logos-icon-slot">
                <span class="logos-tile logos-tile-circle">
                  <img src="${circleUrl}" alt="${esc(item.name)} circle favicon" width="1024" height="1024" loading="lazy" decoding="async">
                </span>
                <figcaption>Circle</figcaption>
              </figure>
              <figure class="logos-icon-slot">
                <span class="logos-tile logos-tile-squircle">
                  <img src="${squareUrl}" alt="${esc(item.name)} Apple squircle favicon" width="1024" height="1024" loading="lazy" decoding="async">
                </span>
                <figcaption>Squircle</figcaption>
              </figure>
            </div>
            <div class="logos-surface-rect" hidden>
              <img src="${rectUrl}" alt="${esc(item.name)} brand rectangle lockup" loading="lazy" decoding="async">
            </div>
          </div>
          <div class="logos-specimen-meta">
            <div class="logos-specimen-head">
              <h3>${esc(item.name)}</h3>
              <span class="logos-tier-pill">φ ${esc(item.tier)}</span>
            </div>
            <p class="logos-specimen-domain">${esc(item.domain)} · #${item.rank}</p>
            <p class="logos-specimen-note">${esc(item.note)}</p>
          </div>
        </article>`;
  }).join('\n        ');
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
        <p class="logos-hero-lead">An autonomous brand-identity pipeline and deterministic favicon rendering engine—turning official brand kits into optically calibrated vector icons across 1.3M+ global websites.</p>

        <div class="logos-hero-actions">
          <a class="logos-btn logos-btn-primary" href="https://vuelibre.com/logos/" target="_blank" rel="noopener noreferrer">Visit vuelibre.com/logos/ <span aria-hidden="true">↗</span></a>
          <a class="logos-btn logos-btn-secondary" href="#workflow">Inspect workflow <span aria-hidden="true">↓</span></a>
        </div>

        <dl class="logos-metrics" aria-label="Key system metrics">
          <div class="logos-metric">
            <dt>Monthly Global Index</dt>
            <dd class="logos-metric-value">1.3M+</dd>
            <dd class="logos-metric-sub">Similarweb domains · immutable rank_id</dd>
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
            <dt>Output Surfaces</dt>
            <dd class="logos-metric-value">3 SVGs</dd>
            <dd class="logos-metric-sub">Circle · Apple Round Square · Brand</dd>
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
          <span>Live production feed from <strong>vuelibre.com/logos/</strong> — Circle, Round Square, and Brand SVGs.</span>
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
            <p>There is still no unified, continuously maintained brand catalog on the open web. Third-party logo sites proliferate with inconsistent redraws and stale files—even major community wikis such as Fandom’s Logopedia and Wikipedia regularly trail behind official rebrands and lack a single authoritative domain index.</p>
            <p>Even the largest search engines and flagship platforms still surface a visual patchwork of favicons: low-resolution ICO files, wildly inconsistent margins, clipped wordmarks, and off-balance glyphs that make everyday search and browsing feel noisy.</p>
            <p><strong>Logos solves both problems at the source.</strong> Instead of curating icons by hand, it pairs a monthly-refreshed 1.3M+ Similarweb domain registry with an agent-automated discovery pipeline, a formal brand taxonomy, a deterministic geometry and optical-centering rendering engine, and a human-in-the-loop review loop that encodes every visual correction back into permanent Markdown specifications.</p>
          </div>
        </div>

        <div class="logos-pillars">
          <div class="logos-pillar">
            <span class="logos-pillar-index">I</span>
            <h3>Confidence-Ranked Official Sources</h3>
            <p>Prioritizes official brand guidelines, press kits, and PDF/AI/EPS manuals before official HTML vectors, Logopedia, Wikimedia, and third-party indexes—cross-validating every candidate against live site favicons, Apple Touch Icons, and App Store / Google Play app icons.</p>
          </div>
          <div class="logos-pillar">
            <span class="logos-pillar-index">II</span>
            <h3>Deterministic Optical Engine</h3>
            <p>Replaces ad-hoc padding with a strict mathematical decision tree: golden-ratio φ-tier sizing, 40-segment Apple squircle boundaries, exact rational convex-hull solidity, 3-member chord envelopes, and structural-consensus visual-centre calibration.</p>
          </div>
          <div class="logos-pillar">
            <span class="logos-pillar-index">III</span>
            <h3>Self-Evolving Markdown Memory</h3>
            <p>Every reviewer comment in Workspace Preview triggers an agentic fix and distills the underlying geometric lesson into normative Markdown specs—so the entire factory improves permanently rather than accumulating one-off brand hacks.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="logos-section logos-surface" id="taxonomy" aria-labelledby="taxonomy-title">
      <div class="logos-container">
        <div class="logos-section-header">
          <div>
            <p class="logos-eyebrow">02 · Brand Taxonomy</p>
            <h2 id="taxonomy-title" class="logos-section-title">Every mark classified before a single pixel is fitted</h2>
            <p class="logos-section-desc">Agents sort each verified brand into canonical Standard 5.174 classes so symbols, monograms, wide wordmarks, full-bleed badges, and heraldic crests each follow their own exact geometric sizing and optical anchoring rules.</p>
          </div>
          <div class="logos-surface-toggle" role="group" aria-label="Specimen surface mode">
            <button type="button" class="logos-mode-btn is-active" data-surface-mode="pair" aria-pressed="true">Favicon Pair</button>
            <button type="button" class="logos-mode-btn" data-surface-mode="rect" aria-pressed="false">Brand Lockup</button>
          </div>
        </div>

        <div class="logos-tabs" role="tablist" aria-label="Logo taxonomy classes">
          ${renderTaxonomyTabs()}
        </div>

        <div class="logos-rule-bar" aria-live="polite">
          <span class="logos-rule-tier" id="logos-rule-tier">${esc(TAXONOMY_CATEGORIES[0].tier)}</span>
          <p class="logos-rule-text" id="logos-rule-text">${esc(TAXONOMY_CATEGORIES[0].rule)}</p>
        </div>

        <div class="logos-specimen-grid" id="logos-specimen-grid">
          ${renderSpecimenCards()}
        </div>
      </div>
    </section>

    <section class="logos-section logos-band-tinted logos-surface" id="engine" aria-labelledby="engine-title">
      <div class="logos-container">
        <div class="logos-section-header logos-section-header-narrow">
          <div>
            <p class="logos-eyebrow">03 · Rendering &amp; Optical Engine (v5.174)</p>
            <h2 id="engine-title" class="logos-section-title">Deterministic geometry instead of guesswork</h2>
            <p class="logos-section-desc">Built from first principles in Python and exact rational arithmetic, the Logos engine treats favicon manufacturing as a reproducible geometric proof—eliminating visual weight drift across thousands of heterogeneous brands.</p>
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
            <p>Every scale target lives on one geometric progression: <code>0.697 · 0.740 · 0.786 · 0.835 · 0.887</code>. A deterministic decision tree inspects mark class, concentric roundness (<code>≥0.855</code>), radial occupancy (<code>≥70%</code>), and parallel span coverage (<code>≥60%</code>) to upshift or downshift by exact φ-steps.</p>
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
            <p>Rejects superellipse approximations (<code>51.54 px</code> inset) in favor of Apple’s official 40-cubic-segment App Icon boundary (<code>110.45 px</code> at 1024 px). Scale is solved strictly against the longest visual diagonal, row, and column chords—converging within <code>±0.002</code> (<code>±2 px</code>).</p>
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
            <p>Concave emblems, stars, and open chevrons visually collapse if scaled like solid blocks. An arbitrary-precision rational sweep-line union and monotone-chain convex hull evaluates <code>A / H &lt; 9535 / 10000</code> with zero floating-point tolerance drift to guard diagonal expansion.</p>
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
            <p>Bounding-box centering pushes triangles, play icons, and marks with tails visibly off-axis. The engine decomposes ink into <code>body</code>, <code>1/4</code>-weighted open <code>accessory</code>, and <code>&lt;5%</code> <code>detail</code>, solves three-scale fourth-power contours, and runs up to 6 source refits holding chord drift within <code>0.0015</code>.</p>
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
            <p class="logos-section-desc">From monthly 1.3M+ internet discovery through confidence-ordered cross-validation, deterministic vector manufacturing, and Workspace Preview review that permanently upgrades the Markdown rulebook.</p>
          </div>
        </div>

        <div class="logos-workflow-frame">
          <button type="button" class="logos-workflow-trigger" id="logos-workflow-zoom" aria-label="Open Logos workflow architecture diagram at full size" aria-haspopup="dialog">
            <img class="logos-workflow-svg" src="/project-homepage/project-logos-workflow.svg" alt="Logos four-stage workflow architecture showing monthly 1.3M+ catalog, confidence-ranked multi-source discovery and cross-validation, agentic taxonomy and deterministic rendering engine v5.174, and human-in-the-loop Workspace Preview with Markdown specification evolution" width="1680" height="945" loading="lazy" decoding="async">
            <span class="diagram-expand" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
            </span>
          </button>
        </div>

        <ol class="logos-stage-list">
          <li class="logos-stage-item">
            <span class="logos-stage-num">01</span>
            <h3>Monthly 1.3M+ Global Catalog</h3>
            <p>Ingests Similarweb’s monthly global traffic catalog of 1.3M+ domains into PostgreSQL under permanent, immutable <code>rank_id</code> identifiers—displaying live rank without ever destabilizing asset identity.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">02</span>
            <h3>Confidence-Ordered Discovery &amp; Cross-Validation</h3>
            <p>Walks a strict confidence ladder: official brand manuals &amp; press ZIP/PDF/AI/EPS kits → official site HTML vectors → Logopedia &amp; Wikimedia → third-party indexes—verified against live favicons, Apple Touch Icons, and App Store / Google Play icons.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">03</span>
            <h3>Agentic Taxonomy &amp; Deterministic Engine</h3>
            <p>Classifies every verified mark into canonical Standard 5.174 slots and manufactures Circle, Apple Round Square, and Brand Rectangle SVGs with exact-source replay and independent 3-witness Proof.</p>
          </li>
          <li class="logos-stage-item">
            <span class="logos-stage-num">04</span>
            <h3>Human-in-the-Loop Preview &amp; Markdown Evolution</h3>
            <p>Candidates land in Workspace Preview against a neutral <code>#ddd</code> surround. Clicking <strong>Submit</strong> publishes atomically with ETag guards to <code>vuelibre.com/logos/</code>; leaving <strong>Comments</strong> triggers agent revisions and folds generalized rules back into Markdown specs.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="logos-cta logos-band-tinted logos-surface" aria-label="Explore live atlas">
      <div class="logos-container logos-cta-inner">
        <div>
          <h2>Browse all 7,091+ verified brands live</h2>
          <p>Inspect Circle favicons, Apple Squircle icons, and Brand Rectangles directly on VueLibre.</p>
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
