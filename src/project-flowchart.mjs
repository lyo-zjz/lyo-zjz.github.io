export function projectFlowchart({ title, src, width, height, alt, lazy = false }) {
  return `<div data-diagram-track>
    <div data-diagram-pin data-diagram-pan role="region" tabindex="0" aria-label="${title}">
      <img class="flowchart-image" src="${src}" width="${width}" height="${height}"
        alt="${alt}" draggable="false" decoding="async"${lazy ? ' loading="lazy"' : ''}>
    </div>
  </div>`;
}
