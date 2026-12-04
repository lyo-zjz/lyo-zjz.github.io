export function recording(sources, poster, label, loop) {
  return `<div class="wave-one-demo"><video data-src="${sources.compact}" data-hd="${sources.hd}" data-av1="${sources.av1}"
    poster="${poster}" width="1280" height="720" muted${loop ? ' loop' : ''} playsinline preload="none" aria-label="${label}"></video></div>`;
}
