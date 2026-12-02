const CX = 800;
const CY = 480;

const RX1 = 262;
const RY1 = 176;
const RX2 = 472;
const RY2 = 304;
const RX3 = 626;
const RY3 = 398;

const BRANCHES = [
  {
    id: 'codex',
    kind: 'harness',
    angle: -126,
    label: 'Codex',
    sub: 'Native Harness',
    detail: 'Singleton Nodus Codex Gateway coexisting with Codex Desktop—enforcing mobile access modes and 1-item preemptible reads.',
    components: [
      {
        angle: -136,
        label: 'Shared App Server',
        detail: 'One singleton codex app-server per host shared cleanly between Codex Desktop and Nodus Core.',
        atoms: [
          { angle: -141, label: 'singleton lock' },
          { angle: -131, label: 'access modes' },
        ],
      },
      {
        angle: -115,
        label: '1-Item Quantum',
        detail: 'Reads 1 Item per native RPC so deep history never blocks live interactive Turns.',
        atoms: [
          { angle: -120, label: 'preemptible RPC' },
          { angle: -110, label: 'subagent path' },
        ],
      },
    ],
  },
  {
    id: 'claude',
    kind: 'harness',
    angle: -90,
    label: 'Claude',
    sub: 'Native Harness',
    detail: 'Standalone Node/TypeScript Nodus Claude Runtime wrapping the pinned Claude Agent SDK over local ACP stdio.',
    components: [
      {
        angle: -99,
        label: 'ACP Stdio Bridge',
        detail: 'Native Agent SDK communication with source-only transcript forking and zero Remote Control dependency.',
        atoms: [
          { angle: -103, label: 'pinned SDK' },
          { angle: -95, label: 'source fork' },
        ],
      },
      {
        angle: -81,
        label: 'Realtime WAL',
        detail: 'Durable local event log powering instant attribution and autonomous continuations.',
        atoms: [
          { angle: -85, label: 'turn journal' },
          { angle: -77, label: 'continuation' },
        ],
      },
    ],
  },
  {
    id: 'antigravity',
    kind: 'harness',
    angle: -54,
    label: 'Antigravity',
    sub: 'Native Harness',
    detail: 'Managed Antigravity ACP Server isolating file-backed tokens while splitting history replay from live writer attachment.',
    components: [
      {
        angle: -65,
        label: 'File Token Store',
        detail: 'Strict file-backed credentials bypassing OS keyring friction with zero-turn quota probes.',
        atoms: [
          { angle: -70, label: 'no keyring' },
          { angle: -60, label: 'quota probe' },
        ],
      },
      {
        angle: -44,
        label: 'Replay / Resume',
        detail: 'Separates SQLite-revision-guarded session/load replay from live session/resume writing.',
        atoms: [
          { angle: -49, label: 'SQLite rev guard' },
          { angle: -39, label: 'session split' },
        ],
      },
    ],
  },
  {
    id: 'sync',
    kind: 'module',
    angle: -16,
    label: 'Thread Sync',
    sub: 'Module · <3s',
    detail: 'Two-lane runtime sync pairing non-blocking latest-Turn streaming with priority per-turn block backfill into SQLite v20.',
    components: [
      {
        angle: -26,
        label: 'Live Lane v5',
        detail: 'Atomic newest-Turn open fence (page_limit=1), 512-frame replay ring, and 100 ms delta coalescer.',
        atoms: [
          { angle: -31, label: 'page_limit = 1' },
          { angle: -21, label: '100ms coalescer' },
        ],
      },
      {
        angle: -5,
        label: 'Block Cache v2',
        detail: '4-slot priority scheduler (P0 newest 8 Turns preempt backfill) verified by RFC 8785 JCS SHA-256.',
        atoms: [
          { angle: -10, label: 'RFC 8785 JCS' },
          { angle: 0, label: 'SQLite v20 WAL' },
        ],
      },
    ],
  },
  {
    id: 'files',
    kind: 'module',
    angle: 24,
    label: 'Files',
    sub: 'Module · Space',
    detail: 'Golden-ratio 61.8% Miller-column browser uniting every physical Core host with Garage S3, IDrive e2, and Google Drive.',
    components: [
      {
        angle: 14,
        label: '61.8% Miller UI',
        detail: 'Parent-visible columns, Liquid Glass path switcher, 128 px thumbnails, and native Quick Look / code / EPUB readers.',
        atoms: [
          { angle: 9, label: '128px thumbs' },
          { angle: 19, label: 'native readers' },
        ],
      },
      {
        angle: 35,
        label: 'Cloud Broker',
        detail: 'Chicago Unix-socket credential broker mediating S3, IDrive e2, and Drive with zero raw keys on iPhone.',
        atoms: [
          { angle: 30, label: 'ETag write' },
          { angle: 40, label: 'Garage · e2 · Drive' },
        ],
      },
    ],
  },
  {
    id: 'usage',
    kind: 'module',
    angle: 66,
    label: 'Usage',
    sub: 'Module · Ledger',
    detail: 'Append-only 28-column PostgreSQL financial ledger collecting exact USD token costs across all hosts and Zstd NAS archives.',
    components: [
      {
        angle: 54,
        label: 'WAL Collectors',
        detail: 'Sealed 8 MiB per-host cursors reading Codex, Claude, Antigravity, Orvia, and Zstd archive byte offsets.',
        atoms: [
          { angle: 49, label: '8 MiB cursor' },
          { angle: 59, label: 'Zstd offsets' },
        ],
      },
      {
        angle: 78,
        label: 'Financial Ledger',
        detail: 'Exact numeric(30,18) USD valuation with cache/reasoning split and direct drilldown to originating Threads.',
        atoms: [
          { angle: 73, label: 'numeric(30,18)' },
          { angle: 83, label: 'thread drilldown' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    kind: 'module',
    angle: 114,
    label: 'Project Hub',
    sub: 'Module · Orvia',
    detail: 'Tokenized project blueprint breaking every repository into weighted Modules, Components, Atoms, and Git-verified Gates.',
    components: [
      {
        angle: 102,
        label: 'Concentric Rings',
        detail: 'Apple-Fitness-inspired Modules/Components/Atoms completion telemetry paired with 140-day Git Pulse heatmaps.',
        atoms: [
          { angle: 97, label: 'Git Pulse 140d' },
          { angle: 107, label: 'weighted atoms' },
        ],
      },
      {
        angle: 126,
        label: 'Orvia Audits',
        detail: 'Revision-pinned gpt-6.2-sol read-only source reviews and narrow Git object proofs—zero self-certification.',
        atoms: [
          { angle: 121, label: 'git_path proof' },
          { angle: 131, label: 'gpt-6.2-sol' },
        ],
      },
    ],
  },
  {
    id: 'events',
    kind: 'module',
    angle: 156,
    label: 'Event Hub',
    sub: 'Module · Stream',
    detail: 'Model-free 96-unit extractive stream showing User, Agent, and Subagent milestones in real time without raw code noise.',
    components: [
      {
        angle: 145,
        label: '96-Unit Extractor',
        detail: 'Deterministic fact-extract/v4 filtering out shell/tool noise to emit clean progress milestones at zero LLM cost.',
        atoms: [
          { angle: 140, label: 'zero-LLM filter' },
          { angle: 150, label: '3-tier roles' },
        ],
      },
      {
        angle: 166,
        label: 'LISTEN / NOTIFY',
        detail: 'Immutable schema-5 sequence numbers with live watermark push, Turn Focus isolation, and exact item deep-jumps.',
        atoms: [
          { angle: 161, label: 'Turn Focus' },
          { angle: 171, label: 'schema-5 seq' },
        ],
      },
    ],
  },
  {
    id: 'shared',
    kind: 'module',
    angle: 196,
    label: 'Shared & Fleet',
    sub: 'Module · Viarc',
    detail: 'Private Tailscale Viarc mesh, Chicago auto-renewing OAuth credentials with one-tap swap, and unified AGENTS.md + Skills sync.',
    components: [
      {
        angle: 185,
        label: 'OAuth Auto-Renew',
        detail: 'Hourly <24h Codex refresh, 7-day allowance auto-activation, and one-tap idle-lease credential switching.',
        atoms: [
          { angle: 180, label: '<24h refresh' },
          { angle: 190, label: '7d auto-activate' },
        ],
      },
      {
        angle: 206,
        label: 'Viarc mTLS Mesh',
        detail: 'Direct private TCP to loopback :8791 with auto-renewed P-256 certs and 10-second AGENTS.md propagation.',
        atoms: [
          { angle: 201, label: 'P-256 cert' },
          { angle: 211, label: '10s AGENTS.md' },
        ],
      },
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

function polar(rx, ry, deg) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((CX + rx * Math.cos(rad)).toFixed(1)),
    y: Number((CY + ry * Math.sin(rad)).toFixed(1)),
  };
}

function organicPath(p0, p1, bend = 0.08) {
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  // Gentle perpendicular organic curve mimicking neural dendrites
  const nx = -dy * bend;
  const ny = dx * bend;
  const c1x = (p0.x + dx * 0.36 + nx).toFixed(1);
  const c1y = (p0.y + dy * 0.36 + ny).toFixed(1);
  const c2x = (p0.x + dx * 0.68 - nx * 0.65).toFixed(1);
  const c2y = (p0.y + dy * 0.68 - ny * 0.65).toFixed(1);
  return `M${p0.x} ${p0.y} C${c1x} ${c1y} ${c2x} ${c2y} ${p1.x} ${p1.y}`;
}

function labelPlacement(angleDeg, pt, offset, twoLine = false) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  let anchor = 'middle';
  let x = pt.x + cos * offset;
  let y = pt.y + sin * offset;
  if (Math.abs(cos) > 0.24) {
    anchor = cos > 0 ? 'start' : 'end';
    x = pt.x + (cos > 0 ? offset : -offset);
    y = pt.y + sin * (offset * 0.35) + (twoLine ? -1.5 : 3.5);
  } else {
    y = pt.y + (sin < 0 ? -(offset + (twoLine ? 13 : 2)) : offset + 10);
  }
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), anchor };
}

export function renderNeuralArchitectureGraph() {
  const axonsL1 = [];
  const axonsL2 = [];
  const axonsL3 = [];
  const nodesL1 = [];
  const nodesL2 = [];
  const nodesL3 = [];
  const pulses = [];

  BRANCHES.forEach((branch, bi) => {
    const p1 = polar(RX1, RY1, branch.angle);
    const startRad = (branch.angle * Math.PI) / 180;
    const somaEdge = {
      x: Number((CX + 74 * Math.cos(startRad)).toFixed(1)),
      y: Number((CY + 74 * Math.sin(startRad)).toFixed(1)),
    };
    const bend1 = bi % 2 === 0 ? 0.09 : -0.09;
    const d1 = organicPath(somaEdge, p1, bend1);
    const kindClass = branch.kind === 'harness' ? 'nc-kind-harness' : 'nc-kind-mod';

    axonsL1.push(
      `<path class="nc-axon nc-axon-l1 ${kindClass}" data-branch="${branch.id}" d="${d1}"/>`
    );

    const dur = (8.5 + (bi % 4) * 1.4).toFixed(1);
    const begin = (bi * 0.85).toFixed(2);
    pulses.push(
      `<circle class="nc-pulse ${kindClass}" data-branch="${branch.id}" r="3.4">
        <animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d1}"/>
      </circle>`
    );

    // Ring 1 label offset outward cleanly
    const l1Offset = branch.kind === 'harness' ? 25 : 26;
    const lp1 = labelPlacement(branch.angle, p1, l1Offset, true);
    nodesL1.push(
      `<g class="nc-node nc-node-l1 ${kindClass}" data-branch="${branch.id}" data-title="${esc(branch.label)} · ${esc(branch.sub)}" data-detail="${esc(branch.detail)}" tabindex="0" role="button" aria-label="${esc(branch.label)}: ${esc(branch.detail)}">
        <circle class="nc-halo" cx="${p1.x}" cy="${p1.y}" r="22"/>
        <circle class="nc-orb" cx="${p1.x}" cy="${p1.y}" r="14"/>
        <circle class="nc-core-dot" cx="${p1.x}" cy="${p1.y}" r="4.5"/>
        <text class="nc-l1-title" x="${lp1.x}" y="${lp1.y}" text-anchor="${lp1.anchor}">${esc(branch.label)}</text>
        <text class="nc-l1-sub" x="${lp1.x}" y="${(lp1.y + 13.5).toFixed(1)}" text-anchor="${lp1.anchor}">${esc(branch.sub)}</text>
      </g>`
    );

    branch.components.forEach((comp, ci) => {
      const p2 = polar(RX2, RY2, comp.angle);
      const d2 = organicPath(p1, p2, ci === 0 ? 0.11 : -0.11);
      axonsL2.push(
        `<path class="nc-axon nc-axon-l2" data-branch="${branch.id}" d="${d2}"/>`
      );

      const lp2 = labelPlacement(comp.angle, p2, 16);
      nodesL2.push(
        `<g class="nc-node nc-node-l2" data-branch="${branch.id}" data-title="${esc(comp.label)} · Component (${esc(branch.label)})" data-detail="${esc(comp.detail)}" tabindex="0" role="button" aria-label="${esc(comp.label)}: ${esc(comp.detail)}">
          <circle class="nc-halo-l2" cx="${p2.x}" cy="${p2.y}" r="14.5"/>
          <circle class="nc-orb-l2" cx="${p2.x}" cy="${p2.y}" r="8.5"/>
          <circle class="nc-core-dot-l2" cx="${p2.x}" cy="${p2.y}" r="3"/>
          <text class="nc-l2-title" x="${lp2.x}" y="${lp2.y}" text-anchor="${lp2.anchor}">${esc(comp.label)}</text>
        </g>`
      );

      comp.atoms.forEach((atom, ai) => {
        const p3 = polar(RX3, RY3, atom.angle);
        const d3 = organicPath(p2, p3, ai === 0 ? 0.12 : -0.12);
        axonsL3.push(
          `<path class="nc-axon nc-axon-l3" data-branch="${branch.id}" d="${d3}"/>`
        );

        const lp3 = labelPlacement(atom.angle, p3, 10.5);
        nodesL3.push(
          `<g class="nc-node nc-node-l3" data-branch="${branch.id}" data-title="${esc(atom.label)} · Atom (${esc(comp.label)})" data-detail="${esc(comp.detail)}" tabindex="0" role="button" aria-label="Atom ${esc(atom.label)} in ${esc(comp.label)}">
            <circle class="nc-halo-l3" cx="${p3.x}" cy="${p3.y}" r="9"/>
            <circle class="nc-orb-l3" cx="${p3.x}" cy="${p3.y}" r="4.5"/>
            <text class="nc-l3-title" x="${lp3.x}" y="${lp3.y}" text-anchor="${lp3.anchor}">${esc(atom.label)}</text>
          </g>`
        );
      });
    });
  });

  return `<svg class="nc-svg" id="nodus-neural-svg" viewBox="0 0 1600 960" role="img" aria-labelledby="nc-svg-title nc-svg-desc">
    <title id="nc-svg-title">Nodus Neural-Cell System Architecture</title>
    <desc id="nc-svg-desc">Radial neural architecture radiating from central Nodus Core through 3 native harnesses (Codex, Claude, Antigravity) and 6 core modules into 18 components and 36 verifiable atoms.</desc>
    <defs>
      <radialGradient id="nc-soma-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#5C6BFA" stop-opacity="0.16"/>
        <stop offset="55%" stop-color="#B85CF2" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="nc-icon-clip">
        <rect x="777" y="432" width="46" height="46" rx="10.5"/>
      </clipPath>
    </defs>

    <!-- Concentric biological membrane rings -->
    <g class="nc-membranes" aria-hidden="true">
      <circle cx="${CX}" cy="${CY}" r="142" fill="url(#nc-soma-aura)"/>
      <ellipse class="nc-ring nc-ring-1" cx="${CX}" cy="${CY}" rx="${RX1}" ry="${RY1}"/>
      <ellipse class="nc-ring nc-ring-2" cx="${CX}" cy="${CY}" rx="${RX2}" ry="${RY2}"/>
      <ellipse class="nc-ring nc-ring-3" cx="${CX}" cy="${CY}" rx="${RX3}" ry="${RY3}"/>
    </g>

    <!-- Synaptic layer 3 (Atoms) -->
    <g class="nc-layer-3">
      ${axonsL3.join('\n      ')}
      ${nodesL3.join('\n      ')}
    </g>

    <!-- Dendrite layer 2 (Components) -->
    <g class="nc-layer-2">
      ${axonsL2.join('\n      ')}
      ${nodesL2.join('\n      ')}
    </g>

    <!-- Primary axon layer 1 (Harnesses + Modules) -->
    <g class="nc-layer-1">
      ${axonsL1.join('\n      ')}
      ${pulses.join('\n      ')}
      ${nodesL1.join('\n      ')}
    </g>

    <!-- Central Soma: Nodus Core -->
    <g class="nc-soma" id="nc-soma" data-branch="core" data-title="Nodus Core · Central Execution Soma" data-detail="Direct mTLS control plane connecting the iOS 27 app to 3 native harnesses (Codex, Claude, Antigravity) and 6 modular subsystems across your personal Tailscale fleet." tabindex="0" role="button" aria-label="Nodus Core central soma">
      <circle class="nc-soma-outer" cx="${CX}" cy="${CY}" r="88"/>
      <circle class="nc-soma-shell" cx="${CX}" cy="${CY}" r="74"/>
      <image href="/project-homepage/nodus/app-icon.png" x="777" y="432" width="46" height="46" clip-path="url(#nc-icon-clip)" preserveAspectRatio="xMidYMid slice"/>
      <rect class="nc-icon-rim" x="777" y="432" width="46" height="46" rx="10.5"/>
      <text class="nc-soma-title" x="${CX}" y="500" text-anchor="middle">Nodus Core</text>
      <text class="nc-soma-sub" x="${CX}" y="515" text-anchor="middle">iOS App · Direct mTLS</text>
    </g>
  </svg>`;
}
