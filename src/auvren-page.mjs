export const auvrenSystemMap = '/project-homepage/auvren/system-architecture.html';
export const auvrenSystemArchDiagram = '/project-homepage/project-auvren-arch.svg';

export const auvrenMediaPaths = [
  auvrenSystemArchDiagram,
  auvrenSystemMap,
  '/project-homepage/auvren/app-icon.png',
  '/project-homepage/auvren/demo-agent-access.mp4',
  '/project-homepage/auvren/demo-agent-access.webp',
  '/project-homepage/auvren/ui-logins.webp',
  '/project-homepage/auvren/ui-chexy.webp',
];

const GRAPH_ENTITIES = [
  {
    id: 'login',
    name: 'Logins',
    badge: 'Primary Identity · Icon Owner',
    summary: 'Root identity nodes storing usernames, passwords, passkeys, inline TOTP authenticators, and SSO chains—owning the canonical Logos brand artwork inherited across connected assets.',
    encryption: 'AES-256-GCM · AAD entity=record · kind=login',
    agentAccess: 'Eligible (http-basic & reviewed OpenConnector Login)',
    edges: [
      { rel: 'linked_account', direction: 'Login ↔ Login', detail: 'Symmetric canonicalized association linking related personal or service accounts.' },
      { rel: 'ssoLoginID', direction: 'Login → Login (DAG)', detail: 'Acyclic SSO, Email SSO, and SMS SSO dependency chain with DFS cycle rejection and transitive account-name resolution.' },
      { rel: 'connected_account', direction: 'Keys · Wallet · Cards · Recurrings → Login', detail: 'Incoming 1-to-many links inheriting canonical Logos brand artwork and binding linked email fields for Agent Access.' },
    ],
  },
  {
    id: 'key',
    name: 'API Keys',
    badge: 'Agent Access Core · 1,499 Providers',
    summary: 'Structured developer credentials with a primary secret, up to 100 stable-UUID custom fields (public text or secret), lifecycle status, and expiry metadata.',
    encryption: 'AES-256-GCM · Per-field reference binding',
    agentAccess: 'Eligible (1,499 OpenConnector providers · Cloudflare · Custom API Key)',
    edges: [
      { rel: 'connected_account', direction: 'Key → Login (0..1)', detail: 'Binds the owning account so Inject Worker can automatically supply linked account headers (e.g. account email) without exposing secrets.' },
      { rel: 'vault_policy', direction: 'Key → Approval Gate', detail: 'Ordinary keys open a pinned 15-minute window after Face ID; Vault-protected keys require fresh biometric confirmation on every operation.' },
      { rel: 'provider_catalog', direction: 'Key → 1,518 Lazy ES Modules', detail: 'Maps stable field references directly into pre-configured request header, query, or signature formats inside Inject Worker.' },
    ],
  },
  {
    id: 'wallet',
    name: 'Digital Wallets',
    badge: '15 Mainnets · Watch-Only',
    summary: 'Read-only public watch addresses spanning 7 EVM chains (Ethereum, Base, Polygon, BSC, Arbitrum, Optimism, Avalanche) plus Bitcoin, Solana, Sui, TRON, XRP, TON, Cardano, and Dogecoin.',
    encryption: 'AES-256-GCM · Zero signing keys stored',
    agentAccess: 'Excluded by design (no signing or transfer authority)',
    edges: [
      { rel: 'connected_account', direction: 'Wallet → Login (0..1)', detail: 'Links each on-chain watch address back to its exchange, custodian, or identity account for unified asset context.' },
      { rel: 'chain_balance', direction: 'Wallet → Public RPC', detail: 'Live native and token balance reads across 15 mainnets without ever exposing private seed phrases or signing keys.' },
    ],
  },
  {
    id: 'card',
    name: 'Bank Cards',
    badge: 'Encrypted Payment Instrument',
    summary: 'Credit, debit, prepaid, and virtual cards storing encrypted PAN, CVV, PIN, issuer, network, credit limit, currency, and billing statement dates.',
    encryption: 'AES-256-GCM · Result body always forced null',
    agentAccess: 'Metadata discovery only (strict no-exfiltration guard)',
    edges: [
      { rel: 'connected_account', direction: 'Card → Login (0..1)', detail: 'Connects each card to its issuing bank login while inheriting clean brand identity artwork.' },
      { rel: 'connected_card', direction: 'Recurrings → Card (incoming)', detail: 'Reveals every subscription and recurring bill charging this card—making card replacement and cash-flow audits instant.' },
    ],
  },
  {
    id: 'recurring',
    name: 'Subscriptions & Bills',
    badge: 'Cash-Flow Schedule · Dual Edges',
    summary: 'Subscriptions, rent, loans, utilities, and insurance with billing cycles, anchor dates, auto-renew flags, trial tracking, and local renewal reminders.',
    encryption: 'AES-256-GCM · Exact per-currency display',
    agentAccess: 'Excluded from agent execution',
    edges: [
      { rel: 'connected_account', direction: 'Recurring → Login (0..1)', detail: 'Links each subscription or bill directly to the account where billing and cancellation are managed.' },
      { rel: 'connected_card', direction: 'Recurring → Card (0..1)', detail: 'Links directly to the active paying bank card, completing the Account ↔ Subscription ↔ Card triangle.' },
    ],
  },
];

const HEALTH_LENSES = [
  {
    id: 'financial',
    name: 'Financial Health',
    grade: 'A−',
    score: '86',
    subtitle: 'Personal cash-flow & recurring discipline signal',
    note: 'Personal heuristic — not formal financial advice',
    metrics: [
      { label: 'Recurring Commitment Load', value: 'Low · 14.2%', fill: 'w-86' },
      { label: 'Unused / Stale Subscriptions', value: '1 flagged', fill: 'w-82' },
      { label: 'Card Concentration Balance', value: 'Well distributed', fill: 'w-90' },
      { label: 'Essential vs. Discretionary Ratio', value: '68 / 32', fill: 'w-84' },
    ],
  },
  {
    id: 'body',
    name: 'Body Health',
    grade: 'B+',
    score: '81',
    subtitle: 'Lifestyle & physical-wellbeing reflection from everyday spending',
    note: 'Personal heuristic — non-clinical self-reflection',
    metrics: [
      { label: 'Fresh Groceries vs. Ultra-Processed Delivery', value: '74% whole-food', fill: 'w-78' },
      { label: 'Fitness, Sport & Recovery Consistency', value: 'Active · 4×/wk', fill: 'w-88' },
      { label: 'Late-Night Takeout & Impulse Frequency', value: 'Low · 2/mo', fill: 'w-82' },
      { label: 'Preventive Care & Sleep / Wellness Spend', value: 'Steady', fill: 'w-76' },
    ],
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

export function topBarNav() {
  const link = (href, label) =>
    `<a href="${href}"><span class="top-bar-label"><span>${esc(label)}</span><span aria-hidden="true">${esc(label)}</span></span></a>`;
  return `<nav class="top-bar" aria-label="Sections">
    <div class="top-bar-glass-mask" aria-hidden="true"><div class="top-bar-glass"></div></div>
    <div class="top-bar-group">
      ${link('#overview', 'Overview')}
      ${link('#architecture', 'Architecture')}
      ${link('#systems', 'Systems')}
    </div>
    <div class="top-bar-group">
      ${link('#philosophy', 'Philosophy')}
      ${link('/projects/', 'Projects')}
    </div>
  </nav>`;
}

function renderGraphExplorer() {
  const tabs = GRAPH_ENTITIES.map((ent, idx) =>
    `<button type="button" class="graph-tab${idx === 0 ? ' is-active' : ''}" data-graph-tab="${ent.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
      <span class="graph-tab-dot"></span>
      <span>${esc(ent.name)}</span>
    </button>`
  ).join('\n');

  const panels = GRAPH_ENTITIES.map((ent, idx) => {
    const edgeItems = ent.edges.map((edge) =>
      `<li class="graph-edge-item">
        <div class="graph-edge-head">
          <code>${esc(edge.rel)}</code>
          <span class="graph-edge-dir">${esc(edge.direction)}</span>
        </div>
        <p>${esc(edge.detail)}</p>
      </li>`
    ).join('\n');

    return `<div class="graph-panel${idx === 0 ? ' is-active' : ''}" data-graph-panel="${ent.id}"${idx === 0 ? '' : ' hidden'}>
      <div class="graph-panel-head">
        <div>
          <span class="graph-panel-badge">${esc(ent.badge)}</span>
          <h3>${esc(ent.name)}</h3>
        </div>
        <div class="graph-panel-meta">
          <span><strong>Storage</strong> ${esc(ent.encryption)}</span>
          <span><strong>Agent Access</strong> ${esc(ent.agentAccess)}</span>
        </div>
      </div>
      <p class="graph-panel-summary">${esc(ent.summary)}</p>
      <ul class="graph-edge-list">
        ${edgeItems}
      </ul>
    </div>`;
  }).join('\n');

  return `<div class="graph-shell" id="auvren-graph-explorer">
    <div class="graph-visual-strip" aria-hidden="true">
      <svg viewBox="0 0 1140 196" width="1140" height="196" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Edges connecting the 5 entity nodes into a crisp personal credential graph -->
        <path d="M172 96 H274" stroke="#666666" stroke-width="1.2"/>
        <path d="M116 62 V24 H570 V62" stroke="#888888" stroke-width="1" stroke-dasharray="4 3"/>
        <path d="M84 130 V152 H804 V130" stroke="#888888" stroke-width="1" stroke-dasharray="4 3"/>
        <path d="M140 130 V180 H1038 V130" stroke="#888888" stroke-width="1" stroke-dasharray="4 3"/>
        <path d="M880 96 H962" stroke="#444444" stroke-width="1.3"/>
        <!-- White-backed edge labels with zero overlap -->
        <rect x="272" y="13" width="224" height="20" fill="#FFFFFF"/>
        <text x="384" y="27" text-anchor="middle" font-size="11" fill="#444444">connected_account · Artwork &amp; Identity</text>
        <text x="223" y="88" text-anchor="middle" font-size="10.5" fill="#444444">account</text>
        <text x="921" y="88" text-anchor="middle" font-size="10.5" fill="#333333">card</text>
        <rect x="378" y="142" width="144" height="18" fill="#FFFFFF"/>
        <text x="450" y="155" text-anchor="middle" font-size="10.5" fill="#555555">connected_account (Card)</text>
        <rect x="504" y="170" width="204" height="18" fill="#FFFFFF"/>
        <text x="606" y="183" text-anchor="middle" font-size="10.5" fill="#555555">connected_account (Subscription / Bill)</text>
        <!-- 5 Sharp Notion-aligned Entity Boxes -->
        <g data-graph-svg-node="login">
          <rect x="20" y="62" width="152" height="68" rx="0" fill="#EEEEEE" stroke="#999999" stroke-width="1"/>
          <text x="96" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="#000000">Logins</text>
          <text x="96" y="110" text-anchor="middle" font-size="11" fill="#444444">SSO DAG · Artwork</text>
        </g>
        <g data-graph-svg-node="key">
          <rect x="274" y="62" width="152" height="68" rx="0" fill="#EEEEEE" stroke="#999999" stroke-width="1"/>
          <text x="350" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="#000000">API Keys</text>
          <text x="350" y="110" text-anchor="middle" font-size="11" fill="#444444">1,499 Providers</text>
        </g>
        <g data-graph-svg-node="wallet">
          <rect x="494" y="62" width="152" height="68" rx="0" fill="#EEEEEE" stroke="#999999" stroke-width="1"/>
          <text x="570" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="#000000">Wallets</text>
          <text x="570" y="110" text-anchor="middle" font-size="11" fill="#444444">15 Chains · Watch</text>
        </g>
        <g data-graph-svg-node="card">
          <rect x="728" y="62" width="152" height="68" rx="0" fill="#EEEEEE" stroke="#999999" stroke-width="1"/>
          <text x="804" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="#000000">Cards</text>
          <text x="804" y="110" text-anchor="middle" font-size="11" fill="#444444">Bank Cards</text>
        </g>
        <g data-graph-svg-node="recurring">
          <rect x="962" y="62" width="152" height="68" rx="0" fill="#EEEEEE" stroke="#999999" stroke-width="1"/>
          <text x="1038" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="#000000">Recurrings</text>
          <text x="1038" y="110" text-anchor="middle" font-size="11" fill="#444444">Bills &amp; Subs</text>
        </g>
      </svg>
    </div>
    <div class="graph-tabs" role="tablist" aria-label="Inspect credential graph entity types">
      ${tabs}
    </div>
    ${panels}
  </div>`;
}

function renderHealthRatingWidget() {
  const pills = HEALTH_LENSES.map((lens, idx) =>
    `<button type="button" class="auvren-stage-pill${idx === 0 ? ' is-active' : ''}" data-health-tab="${lens.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${esc(lens.name)}</button>`
  ).join('\n');

  const panels = HEALTH_LENSES.map((lens, idx) => {
    const rows = lens.metrics.map((m) =>
      `<div class="health-bar-row">
        <div class="health-bar-meta">
          <span>${esc(m.label)}</span>
          <strong>${esc(m.value)}</strong>
        </div>
        <div class="health-bar-track"><span class="health-bar-fill ${m.fill}"></span></div>
      </div>`
    ).join('\n');

    return `<div class="health-panel${idx === 0 ? ' is-active' : ''}" data-health-panel="${lens.id}"${idx === 0 ? '' : ' hidden'}>
      <div class="health-score-head">
        <div>
          <span class="health-kicker">${esc(lens.name)}</span>
          <h3>${esc(lens.subtitle)}</h3>
          <p class="health-disclaimer">${esc(lens.note)}</p>
        </div>
        <div class="health-grade-badge" aria-label="Illustrative rating ${esc(lens.grade)} (${esc(lens.score)} out of 100)">
          <span class="health-grade">${esc(lens.grade)}</span>
          <span class="health-num">${esc(lens.score)} / 100</span>
        </div>
      </div>
      <div class="health-bars">
        ${rows}
      </div>
    </div>`;
  }).join('\n');

  return `<div class="health-shell" id="auvren-health-rating">
    <div class="health-toolbar">
      <div class="auvren-stage-controls" role="group" aria-label="Switch spending health lens">
        ${pills}
      </div>
      <span class="health-pill-note">Illustrative personal heuristic · non-clinical</span>
    </div>
    ${panels}
  </div>`;
}

export function renderAuvrenDetail(project) {
  return `<!doctype html>
<html lang="en" data-lazy-videos="manual">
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
  <link rel="stylesheet" href="/project-homepage/auvren-detail.css">
  <script type="module" src="/project-homepage/auvren-detail.mjs"></script>
</head>
<body class="auvren-page">
  <a class="skip-link" href="#main">Skip to content</a>

  ${topBarNav()}

  <main id="main">
    <section class="auvren-hero auvren-surface" aria-labelledby="project-name">
      <div class="auvren-container">
        <nav class="auvren-breadcrumb" aria-label="Breadcrumb">
          <a href="/">ZJZ</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Auvren</span>
        </nav>

        <div class="auvren-title-lockup">
          <img class="auvren-hero-icon" src="/project-homepage/auvren/app-icon.png" alt="Auvren app icon" width="512" height="512" decoding="async">
          <h1 id="project-name">${esc(project.name)}</h1>
        </div>
        <p class="auvren-hero-lead">A native personal credential vault and zero-exposure agent access layer—linking logins, API keys, digital wallets, bank cards, and recurring bills into one encrypted graph, mediated for AI agents by dual-worker Decrypt &amp; Inject isolation across 1,499 pre-configured API providers.</p>

        <div class="auvren-hero-actions">
          <a class="auvren-btn auvren-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="auvren-btn auvren-btn-secondary" href="#systems">Explore systems <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>

    <section class="auvren-section auvren-band-tinted auvren-surface" id="overview" aria-labelledby="overview-title">
      <div class="auvren-container">
        <div class="auvren-editorial-grid">
          <div class="auvren-editorial-head">
            <p class="auvren-eyebrow">01 · Motivation</p>
            <h2 id="overview-title" class="auvren-section-title">Built because personal credential managers never evolved for craft or agents</h2>
          </div>
          <div class="auvren-editorial-body">
            <ul class="auvren-bullets">
              <li><strong>Enterprise IAM ignores individuals.</strong> Okta, AWS IAM, and corporate secret managers are engineered for B2B IT teams. Consumer credential products that genuinely serve personal digital life remain underwhelming.</li>
              <li><strong>Dated UI and broken brand favicons.</strong> Existing consumer vaults lag behind native platform craft and render blurry, stale, mismatched icons—the exact frustration that led me to build <a href="/projects/logos/">Logos</a> as a unified vector brand system.</li>
              <li><strong>Unready for the agentic era—and blind to relationships.</strong> Consumer vaults offer unsafe or clunky agent integration, and no app connects <code>accounts</code>, <code>keys</code>, <code>wallets</code>, <code>cards</code>, and <code>bills</code> into a coherent personal graph.</li>
            </ul>
            <p class="auvren-thesis"><strong>It is just a credential manager—it shouldn’t be flashy, noisy, or blind to how your accounts connect.</strong> So I built Auvren from first principles: calm native SwiftUI on the surface, an encrypted relationship graph inside, and dual-worker zero-plaintext agent access underneath.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="auvren-section auvren-surface auvren-arch-section" id="architecture" aria-labelledby="arch-title">
      <div class="auvren-container">
        <div class="auvren-section-header">
          <div>
            <p class="auvren-eyebrow">02 · Agent Access Architecture</p>
            <h2 id="arch-title" class="auvren-section-title">Dual-worker Decrypt &amp; Inject isolation across 1,499 pre-configured API providers</h2>
            <p class="auvren-section-desc">Agents speak reference-only MCP tools and never receive raw credentials. A public <code>Decrypt Worker</code> holds encrypted vault custody and Face ID approval gates with zero third-party API egress, invoking a private, zero-route <code>Inject Worker</code> over Service Binding RPC to inject headers from 1,499 pre-configured providers and scrub responses twice before returning a receipt.</p>
          </div>
          <a class="auvren-btn auvren-btn-secondary" href="${auvrenSystemMap}?theme=light">Explore interactive map <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="auvren-arch-stage">
        <button type="button" class="auvren-diagram-trigger auvren-arch-trigger" data-lightbox-src="${auvrenSystemArchDiagram}" data-lightbox-title="Auvren Agent Access Architecture" aria-haspopup="dialog" aria-label="Open full-size Auvren Agent Access Architecture diagram">
          <img src="${auvrenSystemArchDiagram}" alt="Auvren Agent Access Architecture: AI Agent MCP Client sends reference-only requests to Worker 1 Decrypt Worker (API &amp; MCP Gateway, Vault Decrypt &amp; Admission, Response Scrubber &amp; Audit, Approval &amp; Push Queue, Encrypted Vault &amp; Stores) which triggers Face ID confirmation on the Auvren app and calls Worker 2 Inject Worker over private Service Binding RPC (Auth &amp; Header Injector, 1,499-provider / 16,921-action Provider &amp; Header Catalog across 1,518 lazy ES modules, Egress &amp; SSRF Guard, and First-Pass Redactor) before dispatching HTTPS to Upstream APIs and returning a double-scrubbed receipt." width="2092" height="774" decoding="async">
        </button>
      </div>

      <div class="auvren-container">
        <div class="auvren-arch-footnotes">
          <div>
            <strong>Dual-Worker Privilege Separation</strong>
            <p><code>Decrypt Worker</code> owns owner KEK/D1/R2 custody and never makes third-party API calls; <code>Inject Worker</code> has zero public routes and zero vault bindings, receiving only referenced fields over private Service Binding RPC.</p>
          </div>
          <div>
            <strong>1,499 Pre-Configured API Providers</strong>
            <p><code>1,518</code> build-fingerprinted lazy ES modules cover <code>1,499</code> providers and <code>16,921</code> actions with <code>AsyncLocalStorage</code> per-operation isolation, pre-dispatch DoH public-IP SSRF checks, and strict <code>3xx</code> redirect denial.</p>
          </div>
          <div>
            <strong>Biometric Gates &amp; 2× Secret Scrubbing</strong>
            <p>Fresh Face ID opens a pinned 15-minute access window (or per-operation Vault gate). Responses default to receipt-only and pass through two independent redaction passes—inside Inject and again inside Decrypt.</p>
          </div>
        </div>
      </div>
    </section>

    <div id="systems" class="auvren-parts-root">
      <!-- 01: Live Agent Access Biometric Approval Flow (Demo Asset 1: Video) -->
      <section class="auvren-section auvren-band-tinted auvren-surface auvren-part" id="part-access" aria-labelledby="part-1-title">
        <div class="auvren-container">
          <div class="auvren-split-demo">
            <div class="auvren-split-copy">
              <p class="auvren-eyebrow">01 · Agent Access in Practice</p>
              <h2 id="part-1-title" class="auvren-section-title">Approve an agent in one glance—without ever handing it a secret</h2>
              <p class="auvren-section-desc">When an AI agent needs a credentialed API call, Auvren freezes the request plan, wakes the owner with a redacted APNs notification, and presents a native Liquid Glass confirmation sheet backed by a fresh biometric challenge.</p>
              <dl class="auvren-spec-list">
                <div><dt>Four MCP Tools</dt><dd><code>discover</code> · <code>catalog</code> · <code>execute</code> · <code>operation</code> — strictly reference-only</dd></div>
                <div><dt>Pinned 15-Min Window</dt><dd>Non-sliding window bound to grant, record revision, policy, and auth hash</dd></div>
                <div><dt>Per-Op Vault Gate</dt><dd>Protected credentials never open a window—fresh Face ID per call</dd></div>
                <div><dt>Pre-Dispatch Primary</dt><dd>Fresh D1 <code>first-primary</code> admission check before every outbound fetch</dd></div>
                <div><dt>At-Most-Once Safety</dt><dd>Idempotent <code>operationID</code> + durable <code>unknown</code> state prevents blind replay</dd></div>
              </dl>
            </div>
            <div class="auvren-split-media">
              <div class="auvren-phone-bezel auvren-phone-bezel-feature">
                <video data-src="/project-homepage/auvren/demo-agent-access.mp4" poster="/project-homepage/auvren/demo-agent-access.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Live Auvren Agent Access demo showing a Google OAuth Desktop Client request sheet opening on iPhone and confirming with Face ID"></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 02: Unified 5-Entity Credential Graph -->
      <section class="auvren-section auvren-surface auvren-part" id="part-graph" aria-labelledby="part-2-title">
        <div class="auvren-container">
          <div class="auvren-section-header">
            <div>
              <p class="auvren-eyebrow">02 · Unified Credential Graph</p>
              <h2 id="part-2-title" class="auvren-section-title">Logins, keys, wallets, cards, and subscriptions modeled as one encrypted graph</h2>
              <p class="auvren-section-desc">Instead of five disconnected flat lists, every entity in Auvren participates in typed, individually AES-256-GCM encrypted graph relationships—so you can trace SSO chains, linked API keys, paying bank cards, and active renewals from a single place.</p>
            </div>
          </div>

          ${renderGraphExplorer()}
        </div>
      </section>

      <!-- 03: Native SwiftUI & Logos Visual Unity (Demo Assets 2 & 3: Logins List + Chexy Detail) -->
      <section class="auvren-section auvren-band-tinted auvren-surface auvren-part" id="part-ui" aria-labelledby="part-3-title">
        <div class="auvren-container">
          <div class="auvren-section-header">
            <div>
              <p class="auvren-eyebrow">03 · Native SwiftUI &amp; Logos Unity</p>
              <h2 id="part-3-title" class="auvren-section-title">System-native calm powered by standardized vector brand identity</h2>
              <p class="auvren-section-desc">A credential manager should disappear into iOS—not compete for attention with decorative chrome. Auvren pairs strict native SwiftUI ergonomics with optically calibrated vector SVGs from <a href="/projects/logos/">Logos</a> for crisp, uniform recognition across every login and connected asset.</p>
            </div>
          </div>

          <div class="auvren-demo-pair">
            <article class="auvren-phone-tile">
              <div class="auvren-phone-bezel">
                <img src="/project-homepage/auvren/ui-logins.webp" alt="Auvren Logins list displaying crisp unified Logos vector icons for Figma, GitHub, Google, and Hugging Face alongside live green inline TOTP capsules and the five-tab Liquid Glass bar" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="auvren-tile-meta">
                <span class="auvren-tile-badge">Vault List · Logos SVGs</span>
                <h3>Consistent Identity &amp; Inline TOTP</h3>
                <p>Every brand icon is rendered from standardized Logos SVGs with live green 2FA countdown capsules and a calm five-tab native Liquid Glass navigation bar.</p>
              </div>
            </article>

            <article class="auvren-phone-tile">
              <div class="auvren-phone-bezel">
                <img src="/project-homepage/auvren/ui-chexy.webp" alt="Auvren Chexy login detail screen featuring artwork-matched vivid diffusion MeshGradient, circular Logos mark, and one-tap Username, Password, and Website Liquid Glass controls" width="660" height="1434" loading="lazy" decoding="async">
              </div>
              <div class="auvren-tile-meta">
                <span class="auvren-tile-badge">Native Detail · iOS 27</span>
                <h3>Restrained, Artwork-Led Detail</h3>
                <p>Subtle artwork-derived diffusion grounds native grouped forms and one-tap copy controls—keeping focus strictly on credentials without gimmicky widgets.</p>
              </div>
            </article>
          </div>

          <div class="auvren-sys-grid" aria-label="Native craft highlights">
            <article class="auvren-sys-card">
              <span class="auvren-sys-index">Brand Unity</span>
              <h3>Standardized Logos Pipeline</h3>
              <p>Replaces blurry, inconsistent favicons with optically centered vector Circle, Squircle, and Brand SVGs shared directly from <a href="/projects/logos/">Logos</a>.</p>
            </article>
            <article class="auvren-sys-card">
              <span class="auvren-sys-index">Native Discipline</span>
              <h3>Zero Custom Chrome Bloat</h3>
              <p>Built natively in Swift 6 and SwiftUI for iOS 27 and macOS 27—honoring system typography, Dynamic Type, Liquid Glass sheets, and native biometric prompts.</p>
            </article>
            <article class="auvren-sys-card">
              <span class="auvren-sys-index">Zero-Knowledge Sync</span>
              <h3>Per-Record AES-256-GCM AAD</h3>
              <p>Every record and relationship edge is encrypted individually with versioned associated data and biometric-gated Keychain keys before leaving the device.</p>
            </article>
            <article class="auvren-sys-card">
              <span class="auvren-sys-index">Read-Only Assets</span>
              <h3>15-Chain Watch Wallet</h3>
              <p>Tracks native and token balances across 15 blockchains inside the same vault graph—with zero private seed phrases or signing authority exposed.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 04: Personal Spending & Health Rating (Financial Health + Body Health) -->
      <section class="auvren-section auvren-surface auvren-part" id="part-spending" aria-labelledby="part-4-title">
        <div class="auvren-container">
          <div class="auvren-editorial-grid auvren-spending-grid">
            <div class="auvren-editorial-head">
              <p class="auvren-eyebrow">04 · Personal Spending &amp; Health Rating</p>
              <h2 id="part-4-title" class="auvren-section-title">A personal dual-lens rating across financial health and body health</h2>
              <p class="auvren-section-desc">Because Auvren links bank cards, recurring bills, and everyday spending context together, it pairs cash-flow tracking with a lightweight personal health rating across two complementary lenses: <strong>Financial Health</strong> and <strong>Body Health</strong>.</p>
              <p class="auvren-spending-note">Intentionally opinionated and personal—built as a calm self-reflection signal on spending balance and daily lifestyle habits rather than a clinical or formal accounting audit.</p>
            </div>
            <div>
              ${renderHealthRatingWidget()}
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="auvren-section auvren-band-tinted auvren-philosophy auvren-surface" id="philosophy" aria-labelledby="philosophy-title">
      <div class="auvren-container auvren-philosophy-inner">
        <p class="auvren-eyebrow">Engineering Philosophy</p>
        <h2 id="philosophy-title" class="auvren-section-title">Calm on the surface. Zero-exposure underneath.</h2>
        <p class="auvren-philosophy-lead">Auvren treats personal identity and agent authorization as one coherent infrastructure problem. Keep the human interface quiet and strictly native to Apple platforms, unify every account, key, wallet, card, and bill into one encrypted graph, and isolate every credentialed AI request behind dual-worker Decrypt &amp; Inject boundaries—so autonomous agents can act on your behalf without ever seeing a secret.</p>
        <div class="auvren-philosophy-tags" aria-label="Core engineering themes">
          <span>Dual-Worker Decrypt &amp; Inject</span>
          <span>1,499 Pre-Configured Providers</span>
          <span>5-Entity Encrypted Graph</span>
          <span>Logos Vector Unity</span>
          <span>Native iOS 27 SwiftUI</span>
        </div>
      </div>
    </section>
  </main>

  <dialog class="auvren-lightbox" id="auvren-lightbox" aria-label="Auvren diagram full view">
    <div class="auvren-lightbox-bar">
      <span id="auvren-lightbox-title">Auvren Agent Access Architecture</span>
      <button type="button" class="diagram-close" id="auvren-lightbox-close" aria-label="Close diagram">Close</button>
    </div>
    <div class="auvren-lightbox-stage">
      <img id="auvren-lightbox-img" src="${auvrenSystemArchDiagram}" alt="Auvren Agent Access Architecture full view" width="2092" height="774">
    </div>
  </dialog>

  <footer class="footer auvren-footer">
    <a class="brand" href="/" aria-label="ZJZ home">ZJZ</a>
    <div class="auvren-footer-links">
      <a class="nav-link" href="/projects/logos/">Logos <span aria-hidden="true">↗</span></a>
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
