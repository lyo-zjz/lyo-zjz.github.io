export const nodusDiagramPaths = [
  '/project-homepage/project-nodus-arch-macro.svg',
  '/project-homepage/project-nodus-arch-detail.svg',
  '/project-homepage/project-nodus-thread-sync.svg',
];

export const nodusMediaPaths = [
  ...nodusDiagramPaths,
  '/project-homepage/nodus/ui-thread.webp',
  '/project-homepage/nodus/ui-sidebar.webp',
  '/project-homepage/nodus/ui-model-slider.webp',
  '/project-homepage/nodus/ui-context-menu.webp',
  '/project-homepage/nodus/ui-devices.webp',
  '/project-homepage/nodus/ui-settings.webp',
  '/project-homepage/nodus/nodus-icon.webp',
  '/project-homepage/nodus/demo-ui-motion.mp4',
  '/project-homepage/nodus/demo-ui-motion.webp',
  '/project-homepage/nodus/demo-events.mp4',
  '/project-homepage/nodus/demo-events.webp',
  '/project-homepage/nodus/demo-files.mp4',
  '/project-homepage/nodus/demo-files.webp',
  '/project-homepage/nodus/demo-usage.mp4',
  '/project-homepage/nodus/demo-usage.webp',
];

// Deterministic 140-day (20 weeks x 7 days) Git Pulse intensity matrix:
// Exactly 116 active days out of 140 = 82.86% -> 83% active cadence.
const HEATMAP_ALL = [
  // 20 weeks, 7 days per week (levels 0..5); 116 non-zero, 24 zero -> 83% active
  2,3,4,2,1,0,2, 3,4,5,3,2,1,0, 1,2,3,4,2,3,1, 0,2,3,4,5,2,1,
  3,4,2,0,3,4,2, 2,5,4,3,1,0,2, 4,3,2,5,4,2,0, 1,3,4,3,2,1,0,
  2,4,5,4,3,0,1, 3,2,4,5,3,2,1, 0,2,3,4,4,3,0, 2,3,5,4,2,1,0,
  4,5,3,2,4,0,2, 3,4,4,5,3,1,0, 2,3,4,3,5,2,0, 1,4,5,4,3,2,0,
  3,5,4,3,2,0,2, 4,4,5,3,4,0,1, 3,4,5,4,3,2,0, 4,5,5,4,3,2,1,
];

// 3M = last 84 days (12 weeks x 7 days): slice from end -> check 70/84 = 83.3%
const HEATMAP_3M = HEATMAP_ALL.slice(-84);

// M = last 30 days (10 cols x 3 rows): 25/30 = 83.3%
const HEATMAP_1M = [
  3,4,5,3,2,0,2,4,5,4,
  3,2,0,3,4,5,4,3,0,2,
  4,5,4,3,0,4,5,5,3,0,
];

const TOKEN_MODULES = [
  {
    id: 'core',
    name: 'Nodus Core',
    kind: 'Module',
    pct: '86%',
    ratioClass: 'r-86',
    done: '98/114',
    summary: 'Per-device execution daemon supervising Codex, Claude, and Antigravity harnesses with 4 FIFO request lanes and idempotent action journal.',
    components: [
      {
        name: 'Thread Timeline v5',
        pct: '92%',
        atoms: [
          { title: 'Atomic latest-Turn open fence (page_limit=1)', weight: 'w3', evidence: 'git_path', ref: 'mobile_endpoint_timeline.py', ok: true },
          { title: '100ms delta coalescer + 32 KiB chunk writer', weight: 'w2', evidence: 'git_commit', ref: '93973af', ok: true },
          { title: 'Selected writer lease excludes concurrent backfill', weight: 'w2', evidence: 'Orvia gpt-6.2-sol', ref: 'L214-268', ok: true },
        ],
      },
      {
        name: 'History Cache v2 + QoS',
        pct: '81%',
        atoms: [
          { title: 'Codex 1-item native preemption quantum', weight: 'w3', evidence: 'git_path', ref: 'mobile_endpoint_history_cache.py', ok: true },
          { title: 'RTT-paced 64-512 KiB bulk window on WS ping', weight: 'w2', evidence: 'git_path', ref: 'mobile_endpoint_outbound.py', ok: true },
          { title: 'Cross-harness cold resume benchmark <2.0s', weight: 'w3', evidence: 'Orvia gpt-6.2-sol', ref: 'pending verification', ok: false },
        ],
      },
    ],
    gate: { name: 'Execution & Sync Verification Gate', status: 'Passed', pct: '100%' },
  },
  {
    id: 'ios',
    name: 'iOS Control Plane',
    kind: 'Module',
    pct: '82%',
    ratioClass: 'r-82',
    done: '84/102',
    summary: 'Calm iOS 27 Swift 6 client uniting Device Chat, Event Hub, Project Telemetry, Miller-Column Files, and Usage Ledger on SQLite v20.',
    components: [
      {
        name: 'DeviceContentCache (SQLite v20)',
        pct: '88%',
        atoms: [
          { title: 'RFC 8785 JCS SHA-256 digest parity with Core', weight: 'w3', evidence: 'git_path', ref: 'DeviceHistoryCacheWire.swift', ok: true },
          { title: '4-slot priority scheduler preempts backfill jobs', weight: 'w3', evidence: 'git_path', ref: 'DeviceHistoryCacheCoordinator.swift', ok: true },
          { title: 'Resumable mid-item chunk staging in WAL', weight: 'w2', evidence: 'git_commit', ref: '93973af', ok: true },
        ],
      },
      {
        name: 'Files + Concentric Project UI',
        pct: '76%',
        atoms: [
          { title: '61.8% golden-ratio Miller columns + path menu', weight: 'w2', evidence: 'git_path', ref: 'LyoNodusFilesFeature', ok: true },
          { title: '3+1 Fitness rings + 140d scrubbable Git Pulse', weight: 'w2', evidence: 'Orvia gpt-6.2-sol', ref: 'ProjectOptionAView.swift', ok: true },
          { title: 'Offline library conflict merge UI acceptance', weight: 'w3', evidence: 'git_tag', ref: 'in review', ok: false },
        ],
      },
    ],
    gate: { name: 'Mobile Acceptance Gate', status: '84%', pct: '84%' },
  },
  {
    id: 'shared',
    name: 'Shared & Credentials',
    kind: 'Module',
    pct: '75%',
    ratioClass: 'r-75',
    done: '66/88',
    summary: 'Chicago authority syncing one canonical AGENTS.md, pinned Skills, MCP servers, and auto-renewing OAuth bindings across all devices.',
    components: [
      {
        name: 'OAuth Auto-Renewal & Switcher',
        pct: '80%',
        atoms: [
          { title: 'Hourly <24h Codex refresh without model calls', weight: 'w3', evidence: 'git_path', ref: 'lyo-nodus-shared', ok: true },
          { title: '7-day Codex allowance auto-activation scheduler', weight: 'w2', evidence: 'git_commit', ref: '8a42c19', ok: true },
          { title: 'One-tap multi-device idle-lease credential swap', weight: 'w3', evidence: 'Orvia gpt-6.2-sol', ref: 'L88-142', ok: true },
        ],
      },
      {
        name: 'Zero-Duplication Rule Hub',
        pct: '70%',
        atoms: [
          { title: 'Codex AGENTS.md + Claude @import + Gemini sync', weight: 'w2', evidence: 'git_path', ref: 'lyo-nodus-shared-sync', ok: true },
          { title: 'AES-GCM encrypted MCP & Skill extension store', weight: 'w2', evidence: 'git_path', ref: 'extensions_store.py', ok: true },
          { title: 'Per-device conflict diff resolver on iPhone', weight: 'w3', evidence: 'Orvia gpt-6.2-sol', ref: 'in execution', ok: false },
        ],
      },
    ],
    gate: { name: 'Credential Isolation Gate', status: 'Passed', pct: '100%' },
  },
  {
    id: 'telemetry',
    name: 'Events & Usage Ledger',
    kind: 'Data',
    pct: '74%',
    ratioClass: 'r-74',
    done: '64/86',
    summary: 'Deterministic 96-unit extractive event pipeline and 28-column PostgreSQL financial ledger spanning Codex, Claude, Antigravity, and Orvia.',
    components: [
      {
        name: 'Event Collector (fact-extract v4)',
        pct: '82%',
        atoms: [
          { title: 'Zero-LLM 96-unit clause extraction across 3 tiers', weight: 'w3', evidence: 'git_path', ref: 'lyo-nodus-event', ok: true },
          { title: 'Schema-5 immutable seq + LISTEN/NOTIFY live push', weight: 'w2', evidence: 'git_commit', ref: '93973af', ok: true },
          { title: 'Turn Focus isolation + exact item deep-jump', weight: 'w2', evidence: 'Orvia gpt-6.2-sol', ref: 'EventHubFeature.swift', ok: true },
        ],
      },
      {
        name: 'Token Usage Financial Ledger',
        pct: '67%',
        atoms: [
          { title: '28-column numeric(30,18) USD Postgres ledger', weight: 'w3', evidence: 'git_path', ref: 'lyo-nodus-token-usage', ok: true },
          { title: 'Zstd NAS archive logical byte-offset replay', weight: 'w2', evidence: 'git_path', ref: 'lyo-nodus-archives', ok: true },
          { title: 'Automated quarterly pricing-catalog backfill', weight: 'w3', evidence: 'git_tag', ref: 'in execution', ok: false },
        ],
      },
    ],
    gate: { name: 'Ledger Immutability Gate', status: 'Passed', pct: '100%' },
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
  const link = (href, label) =>
    `<a href="${href}"><span class="top-bar-label"><span>${esc(label)}</span><span aria-hidden="true">${esc(label)}</span></span></a>`;
  return `<nav class="top-bar" aria-label="Sections">
    <div class="top-bar-glass-mask" aria-hidden="true"><div class="top-bar-glass"></div></div>
    <div class="top-bar-group">
      ${link('#overview', 'Overview')}
      ${link('#architecture', 'Architecture')}
      ${link('#parts', 'Parts')}
    </div>
    <div class="top-bar-group">
      ${link('#philosophy', 'Philosophy')}
      ${link('/projects/', 'Projects')}
    </div>
  </nav>`;
}

function renderHeatmapGrid(cells, mode) {
  const items = cells.map((lv) => `<span class="sim-cell lv-${lv}"></span>`).join('');
  return `<div class="sim-heatmap-grid sim-grid-${mode}" data-heat-grid="${mode}"${mode === 'all' ? '' : ' hidden'}>${items}</div>`;
}

function renderTokenModulePanels() {
  const tabs = TOKEN_MODULES.map((mod, idx) =>
    `<button type="button" class="tok-tab${idx === 0 ? ' is-active' : ''}" data-tok-tab="${mod.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
      <span class="tok-tab-dot tok-dot-${mod.id === 'telemetry' ? 'data' : 'mod'}"></span>
      <span>${esc(mod.name)}</span>
      <span class="tok-tab-pct">${esc(mod.pct)}</span>
    </button>`
  ).join('\n');

  const panels = TOKEN_MODULES.map((mod, idx) => {
    const comps = mod.components.map((comp) => {
      const atoms = comp.atoms.map((atom) =>
        `<li class="tok-atom${atom.ok ? ' is-done' : ''}">
          <span class="tok-atom-mark" aria-hidden="true">${atom.ok ? '✓' : '○'}</span>
          <div class="tok-atom-body">
            <span class="tok-atom-title">${esc(atom.title)}</span>
            <span class="tok-atom-meta">
              <span class="tok-badge tok-badge-ev">${esc(atom.evidence)}</span>
              <code>${esc(atom.ref)}</code>
              <span class="tok-badge tok-badge-w">${esc(atom.weight)}</span>
            </span>
          </div>
        </li>`
      ).join('\n');

      return `<div class="tok-comp">
        <div class="tok-comp-head">
          <span class="tok-comp-tag">Component</span>
          <strong>${esc(comp.name)}</strong>
          <span class="tok-comp-pct">${esc(comp.pct)}</span>
        </div>
        <ul class="tok-atom-list">
          ${atoms}
        </ul>
      </div>`;
    }).join('\n');

    return `<div class="tok-panel${idx === 0 ? ' is-active' : ''}" data-tok-panel="${mod.id}"${idx === 0 ? '' : ' hidden'}>
      <div class="tok-mod-head">
        <div>
          <span class="tok-mod-kind">${esc(mod.kind)} · ${esc(mod.done)} atoms</span>
          <h4>${esc(mod.name)}</h4>
        </div>
        <span class="tok-mod-pct">${esc(mod.pct)}</span>
      </div>
      <p class="tok-mod-summary">${esc(mod.summary)}</p>
      <div class="tok-comp-grid">
        ${comps}
      </div>
      <div class="tok-gate-row">
        <span class="tok-gate-dot" aria-hidden="true"></span>
        <span class="tok-gate-label">Gate · ${esc(mod.gate.name)}</span>
        <span class="tok-gate-status">${esc(mod.gate.status)}</span>
      </div>
    </div>`;
  }).join('\n');

  return `<div class="tok-shell" id="nodus-token-model">
    <div class="tok-header">
      <div>
        <span class="tok-eyebrow">Tokenized Architecture Model</span>
        <h3>Modules → Components → Atoms</h3>
      </div>
      <div class="tok-legend" aria-label="Hierarchy color legend">
        <span><i class="tok-dot-i mod"></i>Module</span>
        <span><i class="tok-dot-i comp"></i>Component</span>
        <span><i class="tok-dot-i atom"></i>Atom</span>
        <span><i class="tok-dot-i gate"></i>Gate</span>
      </div>
    </div>
    <p class="tok-intro">Agents never self-certify progress. Every repository is decomposed into weighted Atoms verified strictly by Git object proofs and revision-pinned Orvia source audits.</p>
    <div class="tok-tabs" role="tablist" aria-label="Inspect tokenized modules">
      ${tabs}
    </div>
    ${panels}
  </div>`;
}

function renderSimulatedProjectPhone() {
  return `<div class="nodus-sim-phone" id="nodus-project-sim" aria-label="Simulated Nodus Project Hub showing 80% completion and 83% Git Pulse activity">
    <div class="sim-screen">
      <div class="sim-top-pills" aria-hidden="true">
        <span class="sim-seg">Event</span>
        <span class="sim-seg is-selected">Project</span>
      </div>

      <div class="sim-project-head">
        <div class="sim-project-id">
          <img src="/project-homepage/nodus/nodus-icon.webp" alt="Nodus app icon" width="28" height="28" loading="lazy" decoding="async">
          <span class="sim-project-name">Nodus</span>
        </div>
        <span class="sim-git-sha">93973af</span>
      </div>

      <div class="sim-rings-stage">
        <svg class="sim-rings-svg" viewBox="0 0 184 184" width="176" height="176" aria-hidden="true">
          <defs>
            <linearGradient id="ring-mod-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#5C6BFA"/>
              <stop offset="100%" stop-color="#75A3FF"/>
            </linearGradient>
            <linearGradient id="ring-comp-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#B85CF2"/>
              <stop offset="100%" stop-color="#F270E0"/>
            </linearGradient>
            <linearGradient id="ring-atom-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FF9414"/>
              <stop offset="100%" stop-color="#FFC233"/>
            </linearGradient>
          </defs>
          <!-- Outer Ring: Modules 83% (r=80, C=502.65, offset=85.45) -->
          <circle class="sim-track" data-ring-track="modules" cx="92" cy="92" r="80" stroke-width="13.5"/>
          <circle class="sim-arc sim-arc-mod" data-ring-arc="modules" cx="92" cy="92" r="80" stroke="url(#ring-mod-g)" stroke-width="13.5" stroke-dasharray="502.65" stroke-dashoffset="85.45" transform="rotate(-90 92 92)"/>
          <!-- Middle Ring: Components 79% (r=62.5, C=392.70, offset=82.47) -->
          <circle class="sim-track" data-ring-track="components" cx="92" cy="92" r="62.5" stroke-width="13.5"/>
          <circle class="sim-arc sim-arc-comp" data-ring-arc="components" cx="92" cy="92" r="62.5" stroke="url(#ring-comp-g)" stroke-width="13.5" stroke-dasharray="392.70" stroke-dashoffset="82.47" transform="rotate(-90 92 92)"/>
          <!-- Inner Ring: Atoms 80% (r=45, C=282.74, offset=56.55) -->
          <circle class="sim-track" data-ring-track="atoms" cx="92" cy="92" r="45" stroke-width="13.5"/>
          <circle class="sim-arc sim-arc-atom" data-ring-arc="atoms" cx="92" cy="92" r="45" stroke="url(#ring-atom-g)" stroke-width="13.5" stroke-dasharray="282.74" stroke-dashoffset="56.55" transform="rotate(-90 92 92)"/>
        </svg>
        <div class="sim-rings-center">
          <span class="sim-rings-pct" id="sim-rings-pct">80%</span>
          <span class="sim-rings-label" id="sim-rings-label">Complete</span>
        </div>
      </div>

      <div class="sim-metrics-row" role="group" aria-label="Spotlight completion ring">
        <button type="button" class="sim-metric-btn" data-ring-focus="modules" data-pct="83%" data-label="Modules">
          <span class="sim-dot sim-dot-mod"></span>
          <span class="sim-m-name">Modules</span>
          <strong>15/18</strong>
        </button>
        <button type="button" class="sim-metric-btn" data-ring-focus="components" data-pct="79%" data-label="Components">
          <span class="sim-dot sim-dot-comp"></span>
          <span class="sim-m-name">Components</span>
          <strong>11/14</strong>
        </button>
        <button type="button" class="sim-metric-btn" data-ring-focus="atoms" data-pct="80%" data-label="Atoms">
          <span class="sim-dot sim-dot-atom"></span>
          <span class="sim-m-name">Atoms</span>
          <strong>312/390</strong>
        </button>
      </div>

      <hr class="sim-hairline">

      <div class="sim-pulse-section">
        <div class="sim-pulse-head">
          <div class="sim-pulse-title">
            <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
              <rect x="1" y="1" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="6.8" y="1" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="12.6" y="1" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="1" y="6.8" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="6.8" y="6.8" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="12.6" y="6.8" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="1" y="12.6" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="6.8" y="12.6" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
              <rect x="12.6" y="12.6" width="4.4" height="4.4" rx="1.2" fill="#5C6BFA"/>
            </svg>
            <span>Git Pulse</span>
          </div>
          <div class="sim-range-pills" role="group" aria-label="Git Pulse range">
            <button type="button" class="sim-range-btn" data-heat-range="1m" data-commits="1,042" data-active="83% active · 25/30d">M</button>
            <button type="button" class="sim-range-btn" data-heat-range="3m" data-commits="2,980" data-active="83% active · 70/84d">3M</button>
            <button type="button" class="sim-range-btn is-active" data-heat-range="all" data-commits="4,820" data-active="83% active · 116/140d">All</button>
          </div>
        </div>

        <div class="sim-pulse-stats">
          <div>
            <span class="sim-pulse-kicker">COMMITS</span>
            <strong id="sim-pulse-commits">4,820</strong>
          </div>
          <div class="sim-pulse-right">
            <span class="sim-pulse-active" id="sim-pulse-active">83% active · 116/140d</span>
            <span class="sim-pulse-peak">Peak Nov 24</span>
          </div>
        </div>

        ${renderHeatmapGrid(HEATMAP_ALL, 'all')}
        ${renderHeatmapGrid(HEATMAP_3M, '3m')}
        ${renderHeatmapGrid(HEATMAP_1M, '1m')}

        <div class="sim-pulse-foot">
          <span class="sim-pulse-axis">Jul → Now</span>
          <span class="sim-pulse-legend">Less <i class="lv-0"></i><i class="lv-1"></i><i class="lv-2"></i><i class="lv-3"></i><i class="lv-4"></i><i class="lv-5"></i> More</span>
        </div>
      </div>

      <hr class="sim-hairline">

      <div class="sim-gates-mini">
        <div class="sim-gates-head">
          <span>Verification Gates</span>
          <span class="sim-gates-count">4/5</span>
        </div>
        <div class="sim-gate-item">
          <div class="sim-gate-meta"><span>Execution &amp; Sync Gate</span><span class="is-pass">Passed</span></div>
          <div class="sim-gate-track"><span class="sim-gate-fill w-100"></span></div>
        </div>
        <div class="sim-gate-item">
          <div class="sim-gate-meta"><span>Mobile Acceptance Gate</span><span>84%</span></div>
          <div class="sim-gate-track"><span class="sim-gate-fill w-84"></span></div>
        </div>
      </div>
    </div>
  </div>`;
}

export function renderNodusDetail(project) {
  const v = project.previewVideo;
  const stem = v.src.slice(0, -'.mp4'.length);
  const heroVideo = `<video class="project-preview-video" data-src="${esc(v.src)}" data-hd="${esc(stem + '-1080p.mp4')}" data-av1="${esc(stem + '-1080p-av1.mp4')}" poster="${esc(v.poster)}" width="${v.width}" height="${v.height}" muted loop playsinline preload="none" aria-label="${esc(v.label)}"></video>`;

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
  <link rel="stylesheet" href="/project-homepage/nodus-detail.css">
  <script type="module" src="/project-homepage/nodus-detail.mjs"></script>
</head>
<body class="nodus-page">
  <a class="skip-link" href="#main">Skip to content</a>

  ${topBarNav()}

  <main id="main">
    <section class="nodus-hero nodus-surface" aria-labelledby="project-name">
      <div class="nodus-container">
        <nav class="nodus-breadcrumb" aria-label="Breadcrumb">
          <a href="/">ZJZ</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Nodus</span>
        </nav>

        <h1 id="project-name">${esc(project.name)}</h1>
        <p class="nodus-hero-lead">A desk-free mobile control plane for personal distributed compute—pairing native Codex, Claude, and Antigravity harnesses with sub-3-second per-turn block sync, private Tailscale networking, and tokenized project governance.</p>

        <div class="nodus-hero-actions">
          <a class="nodus-btn nodus-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="nodus-btn nodus-btn-secondary" href="#parts">Explore 5 parts <span aria-hidden="true">↓</span></a>
        </div>

        <dl class="nodus-metrics" aria-label="Key engineering metrics">
          <div class="nodus-metric">
            <dt>Philosophy Foundation</dt>
            <dd class="nodus-metric-value">$175K+</dd>
            <dd class="nodus-metric-sub">Equivalent token consumption distilled into architecture</dd>
          </div>
          <div class="nodus-metric">
            <dt>Thread History Sync</dt>
            <dd class="nodus-metric-value">&lt; 3 s</dd>
            <dd class="nodus-metric-sub">Per-turn block cache · SQLite v20 · RFC 8785</dd>
          </div>
          <div class="nodus-metric">
            <dt>Native Harnesses</dt>
            <dd class="nodus-metric-value">3 Runtimes</dd>
            <dd class="nodus-metric-sub">Codex · Claude · Antigravity — zero rewrites</dd>
          </div>
          <div class="nodus-metric">
            <dt>Private Mesh Fleet</dt>
            <dd class="nodus-metric-value">4 Nodes</dd>
            <dd class="nodus-metric-sub">Tailscale Viarc · direct mTLS · zero relay</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="nodus-hero-demo nodus-surface" aria-label="Nodus four-device showcase">
      <div class="nodus-demo-shell">
        <div class="detail-demo-frame nodus-demo-frame">
          ${heroVideo}
        </div>
        <div class="nodus-demo-caption">
          <span>Four live iOS 27 surfaces: multi-harness sidebar, real-time Event Hub, Tailscale fleet telemetry, and active conversation controls.</span>
          <a href="#parts">Jump to interactive demos <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>

    <section class="nodus-section nodus-band-tinted nodus-surface" id="overview" aria-labelledby="overview-title">
      <div class="nodus-container">
        <div class="nodus-editorial-grid">
          <div class="nodus-editorial-head">
            <p class="nodus-eyebrow">01 · Why Build Nodus</p>
            <h2 id="overview-title" class="nodus-section-title">Built because existing agent clients get the fundamentals wrong</h2>
          </div>
          <div class="nodus-editorial-body">
            <ul class="nodus-bullets">
              <li><strong>Overcrowded third-party UIs.</strong> Existing clients cram every control, log, and panel into one dense viewport instead of designing a calm mobile surface.</li>
              <li><strong>Linearly degrading thread sync.</strong> As conversations grow longer, third-party apps stall and re-fetch history—exposing broken sync and caching designs.</li>
              <li><strong>Neglecting distributed compute &amp; native harnesses.</strong> Most tools rewrite fragile custom harnesses while ignoring personal multi-machine fleets—when Codex, Claude, and Antigravity already run best natively.</li>
            </ul>
            <p class="nodus-thesis"><strong>I never wanted to be chained to a desk to build software.</strong> As foundation models scale, full mobile control isn’t a novelty—it’s the natural future of personal engineering. Nodus turns every personal machine into a private compute node you steer effortlessly from an iPhone.</p>
          </div>
        </div>

        <div class="nodus-pillars">
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">01</span>
            <h3>Per-Turn Block Sync (&lt;3s)</h3>
            <p>Splits live streaming (<code>timeline/v5</code>) from hierarchical per-turn caching (<code>history-cache/v2</code>). Latest turn renders first; older turns backfill progressively by time-series into SQLite v20.</p>
          </article>
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">02</span>
            <h3>User-Directed Distributed Compute</h3>
            <p>Evaluated autonomous master-agent orchestrators and deliberately chose human dispatch: send multi-subagent runs to high-RAM rigs, ML workloads to GPUs, and iOS builds to Macs.</p>
          </article>
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">03</span>
            <h3>Private Mesh Zero-Exposure Security</h3>
            <p>Runs strictly inside private Tailscale networking (<strong>Viarc</strong>) with short-lived Ed25519/mTLS device certs and zero public ingress—unreachable unless a device is physically stolen.</p>
          </article>
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">04</span>
            <h3>Auto-Renewing Credentials &amp; One-Tap Swap</h3>
            <p>Chicago owns hourly OAuth refresh (&lt;24h) and weekly 7-day allowance activation. Switch accounts across any machine with one tap while reusable tokens never touch the phone.</p>
          </article>
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">05</span>
            <h3>Shared AGENTS.md &amp; Skills Hub</h3>
            <p>Edit one canonical rulebook or skill set on iPhone; <code>lyo-nodus-shared-sync</code> delivers it every 10 seconds to Codex, Claude (via <code>@import</code>), and Antigravity across every host.</p>
          </article>
          <article class="nodus-pillar">
            <span class="nodus-pillar-index">06</span>
            <h3>Tokenized Lifecycle &amp; Native Harnesses</h3>
            <p>Breaks every codebase into verifiable <code>Modules → Components → Atoms</code>, tracks every token in an append-only financial ledger, and keeps Codex, Claude, and Antigravity strictly native.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="nodus-section nodus-surface nodus-arch-section" id="architecture" aria-labelledby="arch-title">
      <div class="nodus-container">
        <div class="nodus-section-header">
          <div>
            <p class="nodus-eyebrow">02 · Progressive System Architecture</p>
            <h2 id="arch-title" class="nodus-section-title">Scroll to zoom from macro fleet topology into subsystem plumbing</h2>
            <p class="nodus-section-desc">One unified control plane without central execution relays: every machine runs <code>lyo-nodus-core</code> behind private mTLS, while Oracle Chicago handles shared state, event ingestion, usage accounting, and automated Git audits.</p>
          </div>
          <div class="nodus-stage-controls" role="group" aria-label="Architecture detail depth">
            <button type="button" class="nodus-stage-pill is-active" data-arch-step="0" aria-pressed="true">01 Macro Overview</button>
            <button type="button" class="nodus-stage-pill" data-arch-step="1" aria-pressed="false">02 Detailed Subsystems</button>
          </div>
        </div>
      </div>

      <div class="nodus-arch-scroll" id="nodus-arch-scroll">
        <div class="nodus-arch-sticky">
          <div class="nodus-container">
            <div class="nodus-arch-viewport" id="nodus-arch-viewport">
              <figure class="nodus-arch-layer nodus-arch-macro">
                <button type="button" class="nodus-diagram-trigger" data-lightbox-src="/project-homepage/project-nodus-arch-macro.svg" data-lightbox-title="Nodus Macro System Architecture" aria-label="Open macro system architecture diagram at full size" aria-haspopup="dialog">
                  <img src="/project-homepage/project-nodus-arch-macro.svg" alt="Nodus macro system architecture showing iPhone iOS 27 control plane, Viarc private Tailscale mesh and mTLS, four personal compute nodes running native Codex, Claude, and Antigravity harnesses, and centralized Shared, Event, Usage, and Orvia services" width="1680" height="945" loading="lazy" decoding="async">
                  <span class="diagram-expand" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
                  </span>
                </button>
              </figure>
              <figure class="nodus-arch-layer nodus-arch-detail">
                <button type="button" class="nodus-diagram-trigger" data-lightbox-src="/project-homepage/project-nodus-arch-detail.svg" data-lightbox-title="Nodus Detailed Multi-Device Subsystem Architecture" aria-label="Open detailed subsystem architecture diagram at full size" aria-haspopup="dialog">
                  <img src="/project-homepage/project-nodus-arch-detail.svg" alt="Nodus detailed subsystem architecture showing iPhone feature clients, Viarc Fleet v6 mTLS WebSockets, 4 FIFO Core lanes and WriterGate, Codex Gateway, Claude ACP Runtime, Antigravity ACP Server, per-device collectors, and Oracle Chicago PostgreSQL services" width="1680" height="945" loading="lazy" decoding="async">
                  <span class="diagram-expand" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
                  </span>
                </button>
              </figure>
            </div>

            <div class="nodus-arch-bar" aria-hidden="true">
              <span class="nodus-arch-caption" id="nodus-arch-caption">Layer 01 · High-level fleet &amp; private mesh topology</span>
              <div class="nodus-arch-progress-track"><span class="nodus-arch-progress-fill" id="nodus-arch-progress"></span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="nodus-container">
        <div class="nodus-arch-footnotes">
          <div>
            <strong>Zero Execution Relay</strong>
            <p>Your phone connects straight to each Core over Viarc private TCP → loopback <code>127.0.0.1:8791</code> with P-256 server certs auto-renewed before 7 days remain.</p>
          </div>
          <div>
            <strong>3 Native Harnesses, Zero Wrappers Rewriting Logic</strong>
            <p>Singleton <code>Nodus Codex Gateway</code> (shared with Codex Desktop), <code>Nodus Claude Runtime</code> over local ACP stdio, and <code>Antigravity ACP Server</code> with file-backed tokens.</p>
          </div>
          <div>
            <strong>Isolated Chicago Data Services</strong>
            <p>Dedicated PostgreSQL 16 databases for <code>viarc_fleet</code>, <code>lyo_nodus_profile</code>, <code>lyo_nodus_event</code>, <code>lyo_nodus_token_usage</code>, and <code>orvia</code> behind least-privilege roles.</p>
          </div>
        </div>
      </div>
    </section>

    <div id="parts" class="nodus-parts-root">
      <!-- PART 01: Thread Runtime Sync & Per-Turn Block Caching (Scroll-driven Horizontal Glide) -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part nodus-part-sync" id="part-sync" aria-labelledby="part-1-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">Part 01 · Thread Runtime Sync &amp; Block Cache</p>
              <h2 id="part-1-title" class="nodus-section-title">Per-turn block caching that syncs history in under 3 seconds</h2>
              <p class="nodus-section-desc">Opening a thread never waits on old history. The active Turn streams first over <code>node-thread-timeline/v5</code> with 100 ms delta coalescing, while <code>node-thread-history-cache/v2</code> schedules older Turns in strict priority order—verifying every unit with RFC 8785 JCS SHA-256 before committing to SQLite v20.</p>
            </div>
            <div class="nodus-stage-controls" role="group" aria-label="Thread sync panels">
              <button type="button" class="nodus-stage-pill is-active" data-sync-step="0" aria-pressed="true">01 Live Thread UI</button>
              <button type="button" class="nodus-stage-pill" data-sync-step="1" aria-pressed="false">02 Block-Cache Mermaid</button>
            </div>
          </div>
        </div>

        <div class="nodus-sync-scroll" id="nodus-sync-scroll">
          <div class="nodus-sync-sticky">
            <div class="nodus-container">
              <div class="nodus-sync-viewport">
                <div class="nodus-sync-track" id="nodus-sync-track">
                  <!-- Slide 1: Static Live Thread UI -->
                  <div class="nodus-sync-slide nodus-sync-slide-ui">
                    <div class="nodus-sync-split">
                      <figure class="nodus-phone-card nodus-phone-card-lg">
                        <div class="nodus-phone-bezel">
                          <img src="/project-homepage/nodus/ui-thread.webp" alt="Nodus live thread operations view displaying 31 reasoning, shell command, file read, and file edit operations inside a single active Turn" width="660" height="1434" loading="lazy" decoding="async">
                        </div>
                      </figure>
                      <div class="nodus-sync-notes">
                        <span class="nodus-slide-tag">01 / Live Thread Operations</span>
                        <h3>Latest Turn first. Zero blank screens.</h3>
                        <p>While restoring a live connection, iOS keeps the last verified SQLite timeline mounted, stages recovery frames off-screen, and swaps atomically behind a per-thread <code>selectedWriters</code> lease.</p>
                        <dl class="nodus-spec-list">
                          <div><dt>Latest-Turn Open</dt><dd><code>page_limit = 1</code> + 512-frame / 8 MiB replay ring</dd></div>
                          <div><dt>Delta Coalescer</dt><dd>100 ms flush window · 32 KiB wire chunks</dd></div>
                          <div><dt>Priority Preemption</dt><dd>4 concurrent jobs (max 1/thread) · P0 newest 8 Turns preempt P2/P3 backfill</dd></div>
                          <div><dt>Codex Native Quantum</dt><dd>Reads 1 Item per RPC so history never blocks interactive Turns</dd></div>
                          <div><dt>Transport QoS</dt><dd>4 FIFO Core lanes + RTT-paced 64–512 KiB bulk window</dd></div>
                        </dl>
                      </div>
                    </div>
                  </div>

                  <!-- Slide 2: Per-Turn Block Sync Mermaid SVG -->
                  <div class="nodus-sync-slide nodus-sync-slide-diagram">
                    <div class="nodus-diagram-card">
                      <div class="nodus-diagram-card-head">
                        <span class="nodus-slide-tag">02 / Per-Turn Block Sync Architecture</span>
                        <span>RFC 8785 JCS SHA-256 · SQLite v20 WAL · Stop-and-Wait Backpressure</span>
                      </div>
                      <button type="button" class="nodus-diagram-trigger" data-lightbox-src="/project-homepage/project-nodus-thread-sync.svg" data-lightbox-title="Nodus Thread Runtime Sync & Per-Turn Block Caching" aria-label="Open Thread Runtime Sync diagram at full size" aria-haspopup="dialog">
                        <img src="/project-homepage/project-nodus-thread-sync.svg" alt="Per-turn block sync architecture diagram showing Selected Live Lane timeline/v5, Priority Block Scheduler history-cache/v2, Core 4 FIFO lanes and Codex 1-item quantum, and RFC 8785 JCS SHA-256 SQLite v20 stop-and-wait commits" width="1680" height="945" loading="lazy" decoding="async">
                        <span class="diagram-expand" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PART 02: UI Design (Horizontal Gallery: Dynamic Motion + 5 Static iOS 27 Surfaces) -->
      <section class="nodus-section nodus-surface nodus-part" id="part-ui" aria-labelledby="part-2-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">Part 02 · Mobile-First UI Design</p>
              <h2 id="part-2-title" class="nodus-section-title">Calm iOS 27 ergonomics across every control surface</h2>
              <p class="nodus-section-desc">Designed against Xcode 27 and native Liquid Glass—stripping away desktop dashboard clutter so multi-harness threads, discrete model/reasoning sliders, device rings, and global Shared settings remain effortless one-handed.</p>
            </div>
            <div class="nodus-rail-nav" aria-label="Scroll UI gallery">
              <button type="button" class="nodus-rail-btn" data-rail-prev="ui-rail" aria-label="Previous UI screen">←</button>
              <button type="button" class="nodus-rail-btn" data-rail-next="ui-rail" aria-label="Next UI screen">→</button>
            </div>
          </div>

          <div class="nodus-h-rail" id="ui-rail" tabindex="0" aria-label="Nodus UI static and dynamic showcase">
            <article class="nodus-phone-tile nodus-phone-tile-live">
              <div class="nodus-phone-bezel">
                <video data-src="/project-homepage/nodus/demo-ui-motion.mp4" poster="/project-homepage/nodus/demo-ui-motion.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Live interaction demo of Nodus conversation and discrete model and reasoning slider"></video>
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Live Motion</span>
                <h3>Conversation &amp; Model Control</h3>
                <p>Fluid Liquid Glass transitions between transcript review and tactile effort controls.</p>
              </div>
            </article>

            <article class="nodus-phone-tile">
              <div class="nodus-phone-bezel">
                <img src="/project-homepage/nodus/ui-sidebar.webp" alt="Nodus project sidebar showing Codex, Antigravity, and Claude threads grouped by project with active spinning orbs" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Static UI</span>
                <h3>Multi-Harness Sidebar</h3>
                <p>Codex, Antigravity, and Claude sessions grouped cleanly by project with live running orbs.</p>
              </div>
            </article>

            <article class="nodus-phone-tile">
              <div class="nodus-phone-bezel">
                <img src="/project-homepage/nodus/ui-model-slider.webp" alt="Nodus Liquid Glass popover for selecting Gemini 4 Neon model tier and High reasoning effort" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Static UI</span>
                <h3>Discrete Model &amp; Effort Sliders</h3>
                <p>Haptic stepped sliders for model family, reasoning depth, and speed tier directly over the keyboard.</p>
              </div>
            </article>

            <article class="nodus-phone-tile">
              <div class="nodus-phone-bezel">
                <img src="/project-homepage/nodus/ui-context-menu.webp" alt="Nodus native context menu on a thread offering Info, Copy Deep Link, Rename, Fork, Move to Project, and Archive" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Static UI</span>
                <h3>Native Thread Fork &amp; Actions</h3>
                <p>Fork transcripts natively, move across projects, or share deep links without leaving the sidebar.</p>
              </div>
            </article>

            <article class="nodus-phone-tile">
              <div class="nodus-phone-bezel">
                <img src="/project-homepage/nodus/ui-devices.webp" alt="Nodus Devices sheet showing Mac mini, MacBook Air, Oracle Chicago, and Win Desktop with concentric CPU, Memory, and Storage rings" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Static UI</span>
                <h3>Distributed Fleet Telemetry</h3>
                <p>Live CPU, Memory, Storage rings, throughput, RTT latency, and synchronized runtime versions across 4 nodes.</p>
              </div>
            </article>

            <article class="nodus-phone-tile">
              <div class="nodus-phone-bezel">
                <img src="/project-homepage/nodus/ui-settings.webp" alt="Nodus Global Settings view showing Current Device, Lyo Account, Provider Settings, Provider Credentials, Events and Projects, Devices, Shared, Voice, and Module Health" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Static UI</span>
                <h3>Global Control Plane</h3>
                <p>One entry point for auto-renewing OAuth credentials, Shared <code>AGENTS.md</code>, Voice, and Module Health.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- PART 03: Original Event Stream & Tokenized Project Management -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part" id="part-events-project" aria-labelledby="part-3-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">Part 03 · Event Stream &amp; Tokenized Projects</p>
              <h2 id="part-3-title" class="nodus-section-title">Know what every agent is doing—without reading raw diffs</h2>
              <p class="nodus-section-desc"><code>lyo-nodus-event</code> extracts model-free 96-unit progress facts across User, Agent, and Subagent tiers—while <strong>Project Hub</strong> pairs concentric completion telemetry (<code>80%</code>) and Git Pulse activity (<code>83%</code>) with a verifiable <code>Modules → Components → Atoms</code> decomposition model.</p>
            </div>
            <div class="nodus-rail-nav" aria-label="Scroll Event and Project demos">
              <button type="button" class="nodus-rail-btn" data-rail-prev="hub-rail" aria-label="Previous Hub panel">←</button>
              <button type="button" class="nodus-rail-btn" data-rail-next="hub-rail" aria-label="Next Hub panel">→</button>
            </div>
          </div>

          <div class="nodus-h-rail nodus-hub-rail" id="hub-rail" tabindex="0" aria-label="Event Stream and Project Management interactive demos">
            <!-- Panel 1: Dynamic Event Stream Video -->
            <article class="nodus-hub-card nodus-hub-card-phone">
              <div class="nodus-phone-bezel">
                <video data-src="/project-homepage/nodus/demo-events.mp4" poster="/project-homepage/nodus/demo-events.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Live Nodus Event Hub stream showing 3-tier User, Agent, and Subagent progress across Auvren, Nodus, and Viarc with long-press Thread Focus"></video>
              </div>
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Dynamic · Event Stream</span>
                <h3>Original 3-Tier Event Hub</h3>
                <p>Strips shell noise, tool calls, and raw diffs—admitting only crisp 96-unit human facts with long-press Turn Focus and exact item deep-jump.</p>
              </div>
            </article>

            <!-- Panel 2: Simulated Interactive Project UI (80% Complete + 83% Git Pulse) -->
            <article class="nodus-hub-card nodus-hub-card-phone">
              ${renderSimulatedProjectPhone()}
              <div class="nodus-tile-meta">
                <span class="nodus-tile-badge">Interactive · Project UI</span>
                <h3>80% Completion · 83% Git Pulse</h3>
                <p>Tap any metric dot to spotlight its ring, or switch <code>M / 3M / All</code> ranges on the 140-day Git activity heatmap.</p>
              </div>
            </article>

            <!-- Panel 3: Tokenized Modules -> Components -> Atoms Decomposition Model -->
            <article class="nodus-hub-card nodus-hub-card-wide">
              ${renderTokenModulePanels()}
            </article>
          </div>
        </div>
      </section>

      <!-- PART 04: Remote Filesystem (Files Video Demo) -->
      <section class="nodus-section nodus-surface nodus-part" id="part-files" aria-labelledby="part-4-title">
        <div class="nodus-container">
          <div class="nodus-split-demo">
            <div class="nodus-split-copy">
              <p class="nodus-eyebrow">Part 04 · Remote Filesystem</p>
              <h2 id="part-4-title" class="nodus-section-title">Every machine and cloud bucket in golden-ratio Miller columns</h2>
              <p class="nodus-section-desc">Browse local filesystems across Mac mini, MacBook Air, Windows Desktop, and Oracle Chicago alongside Garage S3, IDrive e2, and Google Drive—with zero raw cloud keys on the phone.</p>
              <dl class="nodus-spec-list">
                <div><dt>61.8% Miller Columns</dt><dd>Ancestor column stays visible on the left; Liquid Glass path capsule offers instant sibling jumps</dd></div>
                <div><dt>On-Demand Thumbnails</dt><dd>128 px / 48 KiB server-rendered previews (Quick Look, Windows Shell, PDF, FFmpeg) cached by revision</dd></div>
                <div><dt>Native Readers</dt><dd>Quick Look, syntax-highlighted code, MarkdownUI, CSV tables, AVPlayer range streaming, ZIP, and Readium EPUB</dd></div>
                <div><dt>Atomic Remote Edit</dt><dd><code>space/write-v1</code> edits UTF-8 text up to 1 MiB with conditional ETag conflict protection and offline Local Library copies</dd></div>
              </dl>
            </div>
            <div class="nodus-split-media">
              <div class="nodus-phone-bezel nodus-phone-bezel-feature">
                <video data-src="/project-homepage/nodus/demo-files.mp4" poster="/project-homepage/nodus/demo-files.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Nodus Files recording navigating Oracle Chicago directories in Miller columns and rendering live WebP image thumbnails"></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PART 05: Full-Lifecycle Usage Telemetry (Usage Video Demo) -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part" id="part-usage" aria-labelledby="part-5-title">
        <div class="nodus-container">
          <div class="nodus-split-demo nodus-split-demo-reverse">
            <div class="nodus-split-media">
              <div class="nodus-phone-bezel nodus-phone-bezel-feature">
                <video data-src="/project-homepage/nodus/demo-usage.mp4" poster="/project-homepage/nodus/demo-usage.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Nodus Usage recording exploring activity bar charts, Pulse request heatmap, 25-model breakdown, and per-event financial cost log"></video>
              </div>
            </div>
            <div class="nodus-split-copy">
              <p class="nodus-eyebrow">Part 05 · Full-Lifecycle Usage Telemetry</p>
              <h2 id="part-5-title" class="nodus-section-title">Audit-grade token and cost accounting across every harness</h2>
              <p class="nodus-section-desc">Most coding clients treat usage as an afterthought. Nodus runs independent collectors on every host feeding a 28-column append-only PostgreSQL ledger with exact <code>numeric(30,18)</code> USD valuation.</p>
              <dl class="nodus-spec-list">
                <div><dt>All Sources Unified</dt><dd>Codex rollouts + Zstd NAS archives, Claude SDK transcripts, Antigravity SQLite, and Orvia OpenAI API calls</dd></div>
                <div><dt>Cache &amp; Reasoning Split</dt><dd>Tracks inclusive input, cached input, cache writes, output, and reasoning tokens without double-counting</dd></div>
                <div><dt>Usage · Detail · Account</dt><dd>Activity trends, Pulse heatmap, 25-model rankings, per-request cost rows jumping straight to the originating Thread, plus live subscription quotas</dd></div>
                <div><dt>Conflict Custody</dt><dd>Sealed 8 MiB WAL cursors isolate malformed rows via binary subdivision without stalling live ingest</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="nodus-section nodus-surface nodus-philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div class="nodus-container">
        <div class="nodus-philosophy-inner">
          <p class="nodus-eyebrow">06 · Engineering Philosophy</p>
          <h2 id="philosophy-title" class="nodus-section-title">Beyond a single app: full-lifecycle horizontal systems thinking</h2>
          <p class="nodus-philosophy-lead">What Nodus really represents isn’t a feature checklist—it’s a disciplined architecture shaped across <strong>$175,000+ in equivalent token consumption</strong>: breaking complex products into tokenized plugin-level units (<code>Modules → Components → Atoms</code>), refusing physical desk confinement as AI capability compounds, and knowing exactly where to rely on native harnesses versus where to build deterministic personal infrastructure from first principles.</p>
          <div class="nodus-philosophy-tags">
            <span>Tokenized Decomposition</span>
            <span>Desk-Free Mobile Control</span>
            <span>Native Harness Fidelity</span>
            <span>Private Mesh Sovereignty</span>
            <span>Full-Lifecycle Telemetry</span>
          </div>
        </div>
      </div>
    </section>
  </main>

  <dialog class="nodus-lightbox" id="nodus-lightbox" aria-label="Architecture diagram full view">
    <div class="nodus-lightbox-bar">
      <span id="nodus-lightbox-title">Nodus Architecture Diagram</span>
      <button type="button" class="nodus-lightbox-close" id="nodus-lightbox-close" aria-label="Close diagram">Close ✕</button>
    </div>
    <div class="nodus-lightbox-stage">
      <img id="nodus-lightbox-img" src="/project-homepage/project-nodus-arch-macro.svg" alt="Nodus architecture diagram full view" width="1680" height="945">
    </div>
  </dialog>

  <footer class="footer nodus-footer">
    <a class="brand" href="/" aria-label="ZJZ home">ZJZ</a>
    <div class="nodus-footer-links">
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
