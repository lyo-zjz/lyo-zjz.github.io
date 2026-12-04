import { projectFlowchart } from './project-flowchart.mjs';
import { expenditureTracker } from './auvren-expenditure.mjs';
import { projectPhilosophy } from './project-philosophy.mjs';
import { topBarNav } from './editorial-navigation.mjs';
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

const recordTypes = [
  ['Logins', 'A login connects the credentials, wallets, cards, and bills that belong to an account. Accounts can also share a sign-in.'],
  ['API Keys', 'A key can link to its account. An agent can use it for an approved provider action without seeing the key.'],
  ['Digital Wallets', 'A wallet links a public address to an account so you can check its balance. Signing keys stay outside Auvren.'],
  ['Bank Cards', 'A card links to its issuing account and shows which subscriptions and bills it pays.'],
  ['Subscriptions & Bills', 'A recurring payment links the account where you manage it to the card that pays for it.'],
];

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderGraphExplorer() {
  const nodes = recordTypes.map(([name], index) =>
    `<button type="button" aria-controls="record-description-${index}" aria-pressed="${index === 0}">${esc(name)}</button>`
  ).join('');
  const descriptions = recordTypes.map(([, description], index) =>
    `<p id="record-description-${index}"${index ? ' hidden' : ''}>${esc(description)}</p>`
  ).join('');
  return `<div id="auvren-graph-explorer">
    <div class="graph-scroll">
      <div class="graph-map" role="group" aria-label="Credential relationships">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M100 60 V38 H300 V60 M100 38 V25 H500 V60 M100 25 V12 H700 V60 M100 12 V1 H900 V60 M700 87 V108 H900 V87"/>
        </svg>
        <div class="graph-nodes">${nodes}</div>
      </div>
    </div>
    ${descriptions}
  </div>`;
}

export function renderAuvrenDetail(project) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${esc(project.subtitle)}">
  <title>Junze - Projects - ${esc(project.name)}</title>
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
          <a href="/">Homepage</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Auvren</span>
        </nav>

        <div class="auvren-title-lockup">
          <img class="auvren-hero-icon" src="/project-homepage/auvren/app-icon.png" alt="Auvren app icon" width="512" height="512" decoding="async">
          <h1 id="project-name">${esc(project.name)}</h1>
        </div>
        <p class="auvren-hero-lead">A personal vault for credentials and everyday spending. Give an agent permission to use a saved credential for a specific action. The secret stays out of the conversation.</p>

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
            <p class="auvren-thesis"><strong>It is just a credential manager—it shouldn’t be flashy, noisy, or blind to how your accounts connect.</strong> I built Auvren to connect those records and let me decide when an agent can use them.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="auvren-section auvren-surface auvren-arch-section" id="architecture" aria-labelledby="arch-title">
      <div class="auvren-container">
        <div class="auvren-section-header">
          <div>
            <p class="auvren-eyebrow">02 · Agent Access Architecture</p>
            <h2 id="arch-title" class="auvren-section-title">How the Decrypt and Inject workers isolate credentials</h2>
          </div>
        </div>
      </div>

      ${projectFlowchart({
        title: 'Auvren system architecture', src: auvrenSystemArchDiagram, width: 2092, height: 774,
        alt: 'The MCP gateway receives the agent’s request. The Decrypt Worker checks approval, opens the encrypted record, and releases the approved fields. The Inject Worker applies provider authentication, checks the destination, and calls the API. The response passes through two redaction steps before the agent receives a receipt and the outcome is recorded.',
      })}

      <div class="auvren-container">
        <div class="auvren-arch-footnotes">
          <div>
            <strong>Separate worker privileges</strong>
            <p>The Decrypt Worker unwraps the owner’s vault key and opens the AES-256-GCM record. Only the approved fields pass to the Inject Worker over private RPC. Inject has no public route or access to the vault database. It makes the provider call.</p>
          </div>
          <div>
            <strong>Authenticated provider requests</strong>
            <p>The catalog covers 1,500 providers and 17,000 actions. The Inject Worker loads the action template on demand and isolates each operation with AsyncLocalStorage. It checks the approved origin, method, and path, resolves the host with DNS over HTTPS, and rejects non-public addresses and redirects.</p>
          </div>
          <div>
            <strong>Two-pass redaction and audit</strong>
            <p>The Inject Worker removes credentials and derived tokens from the provider’s response. The Decrypt Worker checks the result again and writes a redacted audit entry. The default response is a receipt. Supported actions can also return selected JSON fields through a bounded JSONPath projection.</p>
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
              <h2 id="part-1-title" class="auvren-section-title">Approve an agent’s request</h2>
              <dl class="auvren-spec-list">
                <div><dt>MCP Tools</dt><dd>Discover credentials and provider actions, execute an approved request, and look up its receipt by operation ID.</dd></div>
                <div><dt>Limited Window</dt><dd>Face ID approval applies to the reviewed credential, action scope, and destination for a limited time.</dd></div>
                <div><dt>Protected Credentials</dt><dd>Each use needs a new approval.</dd></div>
                <div><dt>Fresh Database Admission</dt><dd>Before dispatch, Auvren checks the current grant, credential revision, and approval in the database.</dd></div>
                <div><dt>Operation Receipt</dt><dd>The same operation ID returns the existing outcome. An uncertain result can be checked without replaying the request.</dd></div>
              </dl>
            </div>
            <div class="auvren-split-media">
              <div class="phone-demo">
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
              <p class="auvren-eyebrow">02 · Credential Graph</p>
              <h2 id="part-2-title" class="auvren-section-title">How your records connect</h2>
            </div>
          </div>

          ${renderGraphExplorer()}
        </div>
      </section>

      <!-- 03: User Interface -->
      <section class="auvren-section auvren-band-tinted auvren-surface auvren-part" id="part-ui" aria-labelledby="part-3-title">
        <div class="auvren-container">
          <div class="auvren-section-header">
            <div>
              <p class="auvren-eyebrow">03</p>
              <h2 id="part-3-title" class="auvren-section-title">User Interface</h2>
            </div>
          </div>
        </div>

        <div class="auvren-demo-pair">
          <article class="auvren-phone-tile">
            <div class="phone-demo">
              <img src="/project-homepage/auvren/ui-logins.webp" alt="Login list with service icons and one-time verification codes" width="660" height="1434" loading="lazy" decoding="async">
            </div>
            <div class="auvren-tile-meta">
              <h3>Logins</h3>
              <p>See each account and its verification code at a glance.</p>
            </div>
          </article>

          <article class="auvren-phone-tile">
            <div class="phone-demo">
              <img src="/project-homepage/auvren/ui-chexy.webp" alt="Login details for Chexy with username, password, and website controls" width="660" height="1434" loading="lazy" decoding="async">
            </div>
            <div class="auvren-tile-meta">
              <h3>Login Detail</h3>
              <p>Open an account to copy a username or password, or visit its website.</p>
            </div>
          </article>
        </div>

      </section>

      ${expenditureTracker()}
    </div>

    ${projectPhilosophy(
      `A lot of the software we use every day could work better. Managing personal credentials, bills, and everyday expenses matters, yet people still keep track of what they spend by hand. With Auvren, I want to automate as much of that work as possible and make it accessible to any agent a person chooses to authorize. I think credential and expense management get overlooked because they don’t look especially profitable. I’ve never chosen what to build based on what it might earn. I care about whether a tool can genuinely help people in their daily lives. That’s the kind of project I want to keep building.

When I looked into Android, what interested me was the possibility of customizing the system to log an expense as soon as I pay. If every payment went straight into my spending log, I could keep a complete record without entering each purchase by hand. On my iPhone, I haven’t found a way to do that across all the ways I pay. Even with the shortcut I built, I still have to enter expenses myself, and that gets tedious. I find that limitation frustrating, though I also like the stability that comes with iOS being a more closed system. I’ve built a complete system for rating my spending, and I think it could help other people understand their own spending habits, too. Since I can’t make recording expenses fully automatic on iOS, the tracker is an experimental feature I use for myself.`,
      'auvren-surface auvren-band-tinted'
    )}
  </main>

  <footer class="footer auvren-footer">
    <a class="brand" href="/">Homepage</a>
    <div class="auvren-footer-links">
      <a class="nav-link" href="/projects/logos/">Logos <span aria-hidden="true">↗</span></a>
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
