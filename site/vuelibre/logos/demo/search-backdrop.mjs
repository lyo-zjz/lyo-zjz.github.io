// iOS composites an overflow scrollport independently of its ancestor's SVG
// filter. Give the lens a paint source in viewport coordinates. Only the text
// blocks touching the aperture are painted; the real controls stay in main.
export function catalogueBackdrop(main, refresh) {
  const aperture = document.createElement('div');
  aperture.className = 'demo-search-aperture';
  aperture.inert = true;
  aperture.setAttribute('aria-hidden', 'true');
  const surface = document.createElement('div');
  surface.className = 'demo-scene';
  aperture.append(surface);
  document.getElementById('demoGlassBar').before(aperture);

  // Isolate decorative copies from catalogue queries and reuse the actual
  // stylesheet for line wrapping, active weights and link underlines.
  const paint = surface.attachShadow({ mode: 'closed' });
  const sheet = document.querySelector('link[href*="/vuelibre/logos/demo/style.css?ui=fdcae2c6bbf2d248ddfc"]').cloneNode();
  paint.append(sheet);
  const brands = main.querySelector('.brands');
  const fixedBlocks = ['.intro h1', '.caption', '.load-state'].map(s => main.querySelector(s));
  const copies = new Map();
  let changed = true;
  let lastClip = '';

  function layout(rect, origin) {
    const clip = `inset(${rect.top - origin.top}px ${origin.right - rect.right}px ${origin.bottom - rect.bottom}px ${rect.left - origin.left}px round ${rect.height / 2}px)`;
    if (clip !== lastClip) aperture.style.clipPath = lastClip = clip;
    // Include the small neighbourhood used by the pre-refraction Gaussian.
    const pad = 6;
    const visible = new Set();
    function place(source) {
      const box = source.getBoundingClientRect();
      if (!box.width || !box.height || box.right < rect.left - pad || box.left > rect.right + pad ||
          box.bottom < rect.top - pad || box.top > rect.bottom + pad) return;
      visible.add(source);
      let copy = copies.get(source);
      if (changed || !copy) {
        const next = source.cloneNode(true);
        if (copy) copy.replaceWith(next);
        else paint.append(next);
        copies.set(source, copy = next);
        Object.assign(copy.style, { position: 'absolute', margin: '0', pointerEvents: 'none' });
      }
      Object.assign(copy.style, {
        left: `${box.left - origin.left}px`, top: `${box.top - origin.top}px`, width: `${box.width}px`,
      });
    }
    fixedBlocks.forEach(place);
    const listBox = brands.getBoundingClientRect();
    const rows = brands.children;
    if (listBox.right >= rect.left - pad && listBox.left <= rect.right + pad) {
      let first = 0, end = rows.length;
      while (first < end) {
        const middle = Math.floor((first + end) / 2);
        if (rows[middle].getBoundingClientRect().bottom < rect.top - pad) first = middle + 1;
        else end = middle;
      }
      for (let i = first; i < rows.length && rows[i].getBoundingClientRect().top <= rect.bottom + pad; i++) {
        place(rows[i].firstElementChild);
      }
    }
    for (const [source, copy] of copies) {
      if (!visible.has(source)) { copy.remove(); copies.delete(source); }
    }
    changed = false;
  }

  const observer = new MutationObserver(() => { changed = true; refresh(); });
  observer.observe(main, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
  const resize = new ResizeObserver(refresh);
  resize.observe(main);
  fixedBlocks.forEach(el => resize.observe(el));
  main.addEventListener('scroll', refresh, { passive: true });
  sheet.addEventListener('load', refresh);
  document.fonts.addEventListener('loadingdone', refresh);
  return { surface, layout, destroy() {
    observer.disconnect(); resize.disconnect();
    main.removeEventListener('scroll', refresh);
    sheet.removeEventListener('load', refresh);
    document.fonts.removeEventListener('loadingdone', refresh);
    aperture.remove();
  } };
}
