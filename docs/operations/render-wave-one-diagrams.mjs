import { writeFile } from 'node:fs/promises';
import { waveOneContent } from '../../src/wave-one-content.mjs';

const width = 1600;
const rowHeight = 152;
const nodeWidth = 232;
const xPositions = [46, 365, 684, 1003, 1322];
const edgeLabels = {
  'student-archives': [
    ['read', 'parse', 'export', 'merge'],
    ['prepare', 'extract', 'route', 'review'],
    ['sample', 'measure', 'save', 'load'],
    ['prepare', 'transfer', 'extract', 'route'],
  ],
  viarc: [
    ['configure', 'packets', 'route', 'deliver'],
    ['sign in', 'admit', 'connect', 'stream'],
    ['select', 'fit', 'switch', 'close'],
    ['request', 'verify', 'apply', 'observe'],
  ],
  'ios-ota': [
    ['build', 'submit', 'stage', 'verify'],
    ['select', 'dispatch', 'exercise', 'report'],
    ['request', 'open', 'emit', 'summarize'],
  ],
};

const xml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

for (const { media, architecture, lanes } of Object.values(waveOneContent)) {
  const height = 24 + rowHeight * lanes.length;
  const rows = lanes.map(([label, ...steps], row) => {
    const y = 16 + row * rowHeight;
    const nodes = steps.map(([title, subtitle], col) => {
      const x = xPositions[col];
      const center = x + nodeWidth / 2;
      return `<g class="node">
      <rect x="${x}" y="${y + 49}" width="${nodeWidth}" height="64" rx="0" fill="#eeeeee" stroke="#999999" stroke-width="1"/>
      <text x="${center}" y="${y + 72}" dominant-baseline="central" font-size="17" font-weight="600">${xml(title)}</text>
      <text x="${center}" y="${y + 91}" dominant-baseline="central" font-size="14">${xml(subtitle)}</text>
    </g>`;
    });
    const edges = edgeLabels[media][row].map((text, col) => {
      const from = xPositions[col] + nodeWidth;
      const to = xPositions[col + 1] - 2;
      const center = (from + to) / 2;
      return `<g class="edge">
      <path d="M ${from} ${y + 81} H ${to}" fill="none" stroke="#666666" stroke-width="1" marker-end="url(#arrow)"/>
      <rect x="${center - 34}" y="${y + 61}" width="68" height="15" fill="#ffffff"/>
      <text x="${center}" y="${y + 68.5}" dominant-baseline="central" font-size="12">${xml(text)}</text>
    </g>`;
    });
    return `<g class="lane">
    <rect x="22" y="${y}" width="1556" height="134" rx="0" fill="#fcfcfc" stroke="#888888" stroke-width="1"/>
    <text x="800" y="${y + 25}" dominant-baseline="central" font-size="18" font-weight="600">${xml(label)}</text>
    ${nodes.join('\n    ')}
    ${edges.join('\n    ')}
  </g>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${xml(architecture)}</title>
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" markerWidth="8" markerHeight="8" refX="9" refY="5" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#444444"/>
    </marker>
  </defs>
  <g font-family="Arial, sans-serif" text-anchor="middle" fill="#222222">
  ${rows.join('\n  ')}
  </g>
</svg>
`;
  await writeFile(new URL(`../../src/public/project-homepage/project-${media}-architecture.svg`, import.meta.url), svg);
}
