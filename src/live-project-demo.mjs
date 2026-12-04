export function liveProjectDemo({ title, url, caption, frameId, linkText, allowLocation = false }) {
  return `<figure class="live-demo-shell">
    <div class="detail-demo-frame live-demo-frame">
      <iframe id="${frameId}" class="project-preview-embed" src="${url}" title="${title}" loading="lazy"${allowLocation ? ' allow="geolocation"' : ''}></iframe>
    </div>
    <figcaption class="live-demo-caption">
      <span>${caption}</span>
      <a href="${url}" target="_blank" rel="noopener noreferrer">${linkText} <span aria-hidden="true">↗</span></a>
    </figcaption>
  </figure>`;
}
