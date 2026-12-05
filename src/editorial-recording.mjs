export function recording(sources, poster, label, loop, handset) {
  return `<div class="wave-one-demo"${handset ? ` data-handset-film="${handset}"` : ''}><video data-src="${sources.compact}" data-hd="${sources.hd}" data-av1="${sources.av1}"
    poster="${poster}" width="1280" height="720" muted${loop ? ' loop' : ''} playsinline preload="none" aria-label="${label}"></video></div>`;
}
