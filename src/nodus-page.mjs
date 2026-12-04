import { projectFlowchart } from './project-flowchart.mjs';
import { projectPhilosophy } from './project-philosophy.mjs';
export const nodusSystemMap = '/project-homepage/nodus/system-architecture.html';
export const nodusSystemArchDiagram = '/project-homepage/project-nodus-arch.svg';
export const nodusAppMap = '/project-homepage/nodus/app-architecture.html';
export const nodusAppPreview = '/project-homepage/nodus/app-architecture.svg';

export const nodusDiagramPaths = [
  nodusSystemArchDiagram,
  '/project-homepage/project-nodus-thread-sync.svg',
];

export const nodusMediaPaths = [
  ...nodusDiagramPaths,
  nodusSystemMap,
  nodusAppMap,
  nodusAppPreview,
  '/project-homepage/nodus/app-icon.png',
  '/project-homepage/nodus/ui-thread.webp',
  '/project-homepage/nodus/ui-sidebar.webp',
  '/project-homepage/nodus/ui-model-slider.webp',
  '/project-homepage/nodus/ui-context-menu.webp',
  '/project-homepage/nodus/ui-devices.webp',
  '/project-homepage/nodus/ui-settings.webp',
  '/project-homepage/nodus/ui-projects.webp',
  '/project-homepage/nodus/demo-ui-motion.mp4',
  '/project-homepage/nodus/demo-ui-motion-av1.mp4',
  '/project-homepage/nodus/demo-ui-motion.webp',
  '/project-homepage/nodus/demo-events.mp4',
  '/project-homepage/nodus/demo-events-av1.mp4',
  '/project-homepage/nodus/demo-events.webp',
  '/project-homepage/nodus/demo-files.mp4',
  '/project-homepage/nodus/demo-files-av1.mp4',
  '/project-homepage/nodus/demo-files.webp',
  '/project-homepage/nodus/demo-usage.mp4',
  '/project-homepage/nodus/demo-usage-av1.mp4',
  '/project-homepage/nodus/demo-usage.webp',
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
      ${link('#systems', 'Systems')}
    </div>
    <div class="top-bar-group">
      ${link('#philosophy', 'Philosophy')}
      ${link('/projects/', 'Projects')}
    </div>
  </nav>`;
}

export function renderNodusDetail(project) {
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
  <script type="module" src="/project-homepage/editorial-detail.mjs"></script>
</head>
<body class="nodus-page">
  <a class="skip-link" href="#main">Skip to content</a>

  ${topBarNav()}

  <main id="main">
    <section class="nodus-hero nodus-surface" aria-labelledby="project-name">
      <div class="nodus-container">
        <nav class="nodus-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Homepage</a>
          <span aria-hidden="true">/</span>
          <a href="/projects/">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Nodus</span>
        </nav>

        <div class="nodus-title-lockup">
          <img class="nodus-hero-icon" src="/project-homepage/nodus/app-icon.png" alt="Nodus app icon" width="512" height="512" decoding="async">
          <h1 id="project-name">${esc(project.name)}</h1>
        </div>
        <p class="nodus-hero-lead">A desk-free mobile control plane for personal distributed compute—built on native Codex, Claude, and Antigravity harnesses, with per-turn block sync, a refined event stream, full-lifecycle usage tracking, and tokenized project management.</p>

        <div class="nodus-hero-actions">
          <a class="nodus-btn nodus-btn-primary" href="#architecture">Inspect architecture <span aria-hidden="true">↓</span></a>
          <a class="nodus-btn nodus-btn-secondary" href="#systems">Explore systems <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>

    <section class="nodus-section nodus-band-tinted nodus-surface" id="overview" aria-labelledby="overview-title">
      <div class="nodus-container">
        <div class="nodus-editorial-grid">
          <div class="nodus-editorial-head">
            <p class="nodus-eyebrow">01 · Motivation</p>
            <h2 id="overview-title" class="nodus-section-title">Built because existing agent clients and Codex remote control fall short</h2>
          </div>
          <div class="nodus-editorial-body">
            <ul class="nodus-bullets">
              <li><strong>Cluttered, inconsistent interfaces.</strong> I want software that feels minimal, calm, and native to iOS. Every third-party client I tried crammed too many controls onto the screen and broke visual consistency with the system.</li>
              <li><strong>Painfully slow thread and turn sync.</strong> Across third-party apps—and even Codex’s own first-party remote control—the longer a thread grows, the slower it loads. Broken sync and caching turn mobile review into waiting.</li>
              <li><strong>Missing workflows across third-party and vendor apps.</strong> Deep, everyday work with coding agents exposed capabilities neither third-party clients nor model vendors build—structured event-stream monitoring, real project management, and full-lifecycle token tracking.</li>
            </ul>
            <p class="nodus-thesis"><strong>I never wanted software engineering to keep me tied to a desk.</strong> Following that conviction—and refusing to settle for those three gaps—I built a complete mobile control plane for distributed personal compute.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="nodus-section nodus-surface nodus-arch-section" id="architecture" aria-labelledby="arch-title">
      <div class="nodus-container">
        <div class="nodus-section-header">
          <div>
            <p class="nodus-eyebrow">02 · System Architecture</p>
            <h2 id="arch-title" class="nodus-section-title">Direct mobile control over native harnesses and independent authorities</h2>
          </div>
        </div>
      </div>

      ${projectFlowchart({
        title: 'Nodus system architecture', src: nodusSystemArchDiagram, width: 2280, height: 1470,
        alt: 'Nodus connects to Core over a private network. Core routes commands to agent runtimes and returns verified turn blocks. Files System opens local volumes, S3 object storage and Cloud Drive. Separate action, event, usage and session journals retain different records. Session Archive verifies native session packages and sealed runtime segments on NAS. An API gateway connects clients and hosts to shared cloud services.',
      })}

      <div class="nodus-container">
        <div class="nodus-arch-footnotes">
          <div>
            <strong>Direct Private Control</strong>
            <p>The mobile client connects directly to <code>Core</code> on the user-assigned compute host over an encrypted private network—zero central execution relay.</p>
          </div>
          <div>
            <strong>Independent Journals</strong>
            <p>Core records command outcomes in its action journal. Event and Usage keep separate delivery logs. The Claude runtime seals session WAL segments for verified NAS storage.</p>
          </div>
          <div>
            <strong>Centralized Cloud Services</strong>
            <p>An authenticated <code>API Gateway</code> connects clients and compute hosts to Cloud Server services for <code>Device Management</code>, <code>Shared</code> sync, <code>iOS OTA</code>, <code>Event Stream</code>, <code>Project Tracker</code>, and <code>Usage Ledger</code>.</p>
          </div>
        </div>
      </div>
    </section>

    <div id="systems" class="nodus-parts-root">
      <svg class="nodus-screen-geometry" width="0" height="0" aria-hidden="true" focusable="false">
        <defs><clipPath id="nodus-screen-outline" clipPathUnits="objectBoundingBox">
          <path d="M .20 0 H .80 C .948 0 1 .024 1 .092 V .908 C 1 .976 .948 1 .80 1 H .20 C .052 1 0 .976 0 .908 V .092 C 0 .024 .052 0 .20 0 Z"/>
        </clipPath></defs>
      </svg>
      <!-- 01: Thread Runtime Sync & Per-Turn Block Caching (Scroll-driven Horizontal Glide) -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part nodus-part-sync" id="part-sync" aria-labelledby="part-1-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">01 · Thread Sync &amp; Block Cache</p>
              <h2 id="part-1-title" class="nodus-section-title">Per-turn block sync that loads history in under 3 seconds</h2>
            </div>
          </div>
        </div>

        <div data-diagram-track id="nodus-sync-scroll">
          <div data-diagram-pin>
            <div class="nodus-sync-viewport" data-diagram-pan role="region" tabindex="0" aria-label="Thread walkthrough and block sync diagram">
              <div class="nodus-sync-track" id="nodus-sync-track">
                <!-- Slide 1: Static Live Thread UI -->
                <div class="nodus-sync-split">
                  <figure class="nodus-phone-card nodus-phone-card-lg">
                    <div class="nodus-phone-bezel">
                      <img src="/project-homepage/nodus/ui-thread.webp" alt="Nodus live thread operations view displaying 31 reasoning, shell command, file read, and file edit operations inside a single active Turn" width="660" height="1434" loading="lazy" decoding="async">
                    </div>
                  </figure>
                  <div class="nodus-sync-notes">
                    <h3>Latest Turn first. Zero blank screens.</h3>
                    <dl class="nodus-spec-list">
                      <div><dt>Latest-Turn Open</dt><dd><code>page_limit = 1</code> · 512-frame / 8 MiB replay ring</dd></div>
                      <div><dt>Delta Coalescer</dt><dd>100 ms flush window · 32 KiB wire chunks</dd></div>
                      <div><dt>Priority Preemption</dt><dd>4 slots (1/thread) · P0 newest 8 Turns preempt P2/P3</dd></div>
                      <div><dt>Codex Native Quantum</dt><dd>1 Item per RPC keeps interactive Turns unblocked</dd></div>
                      <div><dt>Transport QoS</dt><dd>4 FIFO Core lanes · RTT-paced 64–512 KiB bulk window</dd></div>
                    </dl>
                  </div>
                </div>

                <!-- Slide 2: Full-Bleed Per-Turn Block Sync Horizontal Notion Mermaid SVG -->
                <div class="nodus-sync-slide nodus-sync-slide-diagram">
                  <img class="flowchart-image" draggable="false" src="/project-homepage/project-nodus-thread-sync.svg" alt="Per-turn block sync architecture diagram showing Selected Live Lane timeline/v5, Priority Block Scheduler history-cache/v2, Core 4 FIFO lanes and Codex 1-item quantum, and RFC 8785 JCS SHA-256 SQLite v20 stop-and-wait commits" width="2280" height="760" loading="lazy" decoding="async">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 02: User Interface -->
      <section class="nodus-section nodus-surface nodus-part" id="part-ui" aria-labelledby="part-2-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">02</p>
              <h2 id="part-2-title" class="nodus-section-title">User Interface</h2>
            </div>
          </div>
        </div>

        <div class="nodus-gallery-track" data-diagram-track>
          <div id="ui-rail" data-diagram-pin data-diagram-pan role="region" tabindex="0" aria-label="Nodus UI static and dynamic showcase">
            <div class="nodus-h-rail">
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <video data-src="/project-homepage/nodus/demo-ui-motion.mp4" data-av1="/project-homepage/nodus/demo-ui-motion-av1.mp4" poster="/project-homepage/nodus/demo-ui-motion.webp" width="828" height="1800" muted loop playsinline preload="none" aria-label="Live interaction demo of Nodus conversation and discrete model and reasoning slider"></video>
                </div>
                <figcaption>Fluid Liquid Glass transitions between transcript review and tactile effort controls.</figcaption>
              </figure>
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-sidebar.webp" alt="Nodus project sidebar showing Codex, Antigravity, and Claude threads grouped by project with active spinning orbs" width="660" height="1434" loading="lazy" decoding="async">
                </div>
                <figcaption>Codex, Antigravity, and Claude sessions grouped cleanly by project with live running orbs.</figcaption>
              </figure>
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-model-slider.webp" alt="Nodus Liquid Glass popover for selecting Gemini 4 Neon model tier and High reasoning effort" width="660" height="1434" loading="lazy" decoding="async">
                </div>
                <figcaption>Stepped tactile sliders for model family, reasoning depth, and speed tier right above the keyboard.</figcaption>
              </figure>
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-context-menu.webp" alt="Nodus native context menu on a thread offering Info, Copy Deep Link, Rename, Fork, Move to Project, and Archive" width="660" height="1434" loading="lazy" decoding="async">
                </div>
                <figcaption>Fork conversations natively, move across projects, or copy deep links straight from the sidebar.</figcaption>
              </figure>
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-devices.webp" alt="Nodus Devices sheet showing Mac mini, MacBook Air, Oracle Chicago, and Win Desktop with concentric CPU, Memory, and Storage rings" width="660" height="1434" loading="lazy" decoding="async">
                </div>
                <figcaption>Live CPU, Memory, and Storage rings alongside throughput, latency, and runtime versions across 4 nodes.</figcaption>
              </figure>
              <figure class="nodus-ui-demo">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-settings.webp" alt="Nodus Global Settings view showing Current Device, Lyo Account, Provider Settings, Provider Credentials, Events and Projects, Devices, Shared, Voice, and Module Health" width="660" height="1434" loading="lazy" decoding="async">
                </div>
                <figcaption>One control surface for auto-renewing credentials, Shared <code>AGENTS.md</code>, Voice, and Module Health.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <!-- 03: Event & Projects -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part" id="part-events-project" aria-labelledby="part-3-title">
        <div class="nodus-container">
          <div class="nodus-section-header">
            <div>
              <p class="nodus-eyebrow">03 · Event &amp; Projects</p>
              <h2 id="part-3-title" class="nodus-section-title">Follow agent activity and project progress</h2>
            </div>
          </div>
        </div>

        <div class="nodus-gallery-track" data-diagram-track>
          <div id="hub-rail" data-diagram-pin data-diagram-pan role="region" tabindex="0" aria-label="Event and Projects demonstrations">
            <div class="nodus-hub-demos">
              <figure class="nodus-hub-figure">
                <div class="nodus-phone-bezel">
                  <video data-src="/project-homepage/nodus/demo-events.mp4" data-av1="/project-homepage/nodus/demo-events-av1.mp4" poster="/project-homepage/nodus/demo-events.webp" width="828" height="1800" muted loop playsinline preload="none" aria-label="Live Nodus Event Hub stream showing 3-tier User, Agent, and Subagent progress across Auvren, Nodus, and Viarc with long-press Thread Focus"></video>
                </div>
                <figcaption>
                  <h3>Refined 3-Tier Event Hub</h3>
                  <p>Follow user, agent and subagent milestones without tool-call noise. Long-press to focus on a thread or jump into its chat.</p>
                </figcaption>
              </figure>
              <figure class="nodus-hub-figure">
                <div class="nodus-phone-bezel">
                  <img src="/project-homepage/nodus/ui-projects.webp" width="1320" height="2868" loading="lazy" decoding="async" alt="Auvren’s Projects view with completion rings for modules, components and atoms, a Git Pulse commit calendar and recent activity">
                </div>
                <figcaption>
                  <h3>Projects</h3>
                  <p>Read completion rings for modules, components and atoms. Git Pulse shows commits alongside recent project activity.</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <!-- 04: Remote Filesystem (Files Video Demo) -->
      <section class="nodus-section nodus-surface nodus-part" id="part-files" aria-labelledby="part-4-title">
        <div class="nodus-container">
          <div class="nodus-split-demo">
            <div class="nodus-split-copy">
              <p class="nodus-eyebrow">04 · Remote Filesystem</p>
              <h2 id="part-4-title" class="nodus-section-title">Browse device files, S3 buckets and Cloud Drive</h2>
              <dl class="nodus-spec-list">
                <div><dt>File Sources</dt><dd>Local volumes, S3 buckets and cloud drives.</dd></div>
                <div><dt>Miller Columns</dt><dd>Browse parent and child folders side by side.</dd></div>
                <div><dt>On-Demand Thumbnails</dt><dd>Load previews as you browse.</dd></div>
                <div><dt>Native Readers</dt><dd>Open documents, images, audio and video in the app.</dd></div>
                <div><dt>Safe Remote Editing</dt><dd>Read, write, copy and paste text in remote files.</dd></div>
              </dl>
            </div>
            <div class="nodus-split-media">
              <div class="nodus-phone-bezel nodus-phone-bezel-feature">
                <video data-src="/project-homepage/nodus/demo-files.mp4" data-av1="/project-homepage/nodus/demo-files-av1.mp4" poster="/project-homepage/nodus/demo-files.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Nodus Files recording navigating Oracle Chicago directories in Miller columns and rendering live WebP image thumbnails"></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 05: Full-Lifecycle Usage Telemetry (Usage Video Demo) -->
      <section class="nodus-section nodus-band-tinted nodus-surface nodus-part" id="part-usage" aria-labelledby="part-5-title">
        <div class="nodus-container">
          <div class="nodus-split-demo nodus-split-demo-reverse">
            <div class="nodus-split-media">
              <div class="nodus-phone-bezel nodus-phone-bezel-feature">
                <video data-src="/project-homepage/nodus/demo-usage.mp4" data-av1="/project-homepage/nodus/demo-usage-av1.mp4" poster="/project-homepage/nodus/demo-usage.webp" width="660" height="1434" muted loop playsinline preload="none" aria-label="Nodus Usage recording exploring activity bar charts, Pulse request heatmap, 25-model breakdown, and per-event financial cost log"></video>
              </div>
            </div>
            <div class="nodus-split-copy">
              <p class="nodus-eyebrow">05 · Full-Lifecycle Usage</p>
              <h2 id="part-5-title" class="nodus-section-title">Clear token and cost accounting across every harness</h2>
              <dl class="nodus-spec-list">
                <div><dt>Every Source Unified</dt><dd>Codex rollouts + Zstd NAS archives, Claude SDK transcripts, Antigravity SQLite, and Orvia OpenAI API calls</dd></div>
                <div><dt>Cache &amp; Reasoning Split</dt><dd>Separates inclusive input, cached input, cache writes, output, and reasoning tokens with zero double-counting</dd></div>
                <div><dt>Usage · Detail · Account</dt><dd>Activity trends, Pulse heatmap, 25-model rankings, per-request cost rows linking straight back to the Thread, plus live quotas</dd></div>
                <div><dt>Resilient Ingestion</dt><dd>The collector commits usage observations to its local delivery WAL before advancing the source cursor. Acknowledged batches can then leave the queue.</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="nodus-section nodus-band-tinted" id="app-architecture" aria-labelledby="app-architecture-title">
      <div class="nodus-container">
        <div class="nodus-section-header">
          <div>
            <h2 class="nodus-section-title" id="app-architecture-title">Inside the Nodus app</h2>
          </div>
        </div>
      </div>
      ${projectFlowchart({
        title: 'App architecture overview', src: nodusAppPreview, width: 1097, height: 800, lazy: true,
        alt: 'Nodus for iOS connects Device and Files to Nodus Core on the selected machine. Core dispatches to agent runtimes and file sources. The iPhone caches thread history in SQLite. Hub and Usage read the Event and Usage APIs and Orvia. Fleet supplies scoped access.',
      })}
    </section>
    ${projectPhilosophy(
      `More than a feature set, Nodus reflects a way of building shaped across <strong>$175,000+ in equivalent token consumption</strong>—breaking complex software into tokenized, plugin-scale units (<code>Modules → Components → Atoms</code>), refusing to let a desk define where engineering happens, and knowing when to trust native harnesses versus when to build clean personal infrastructure from first principles.`,
      'nodus-surface'
    )}
  </main>

  <footer class="footer nodus-footer">
    <a class="brand" href="/">Homepage</a>
    <div class="nodus-footer-links">
      <a class="nav-link" href="/projects/">All projects <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</body>
</html>
`;
}
