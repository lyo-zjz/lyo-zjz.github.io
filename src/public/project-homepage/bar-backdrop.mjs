// WebKit composites scrolling containers separately from their SVG filters.
// Paint only the backgrounds and content that intersect this small aperture,
// at their actual viewport positions. Both filters sample the same geometry.
const fields = [
  ['.opening-painting, .index-painting, .about, .vision-human, .scene--vision, .vision-frame, .vision-frame > img, .vision-frame > video, .projects, .project-preview, .project-thumbnail, .story, .index-panel, .logos-surface, .logos-specimen-stage, .logos-workflow-frame, .nodus-surface, .nodus-arch-stage, .nodus-diagram-card, .auvren-surface, .auvren-arch-stage, .editorial-surface, .editorial-arch-stage', 'surface'],
  ['.opening-line, .about-stencil, .about-copy, .vision-masthead h2, .vision-caption span, .vision-macro, .vision-micro, .vision-copy p, .projects-title, .project-name, .project-subtitle, .project-detail, .project-additional h3, .project-more, .story-title, .story-act-pill, .story-year, .story-body, .story-closing p, .index-link-label, .logos-hero h1, .logos-hero-lead, .logos-section-title, .logos-metric-value, .nodus-hero h1, .nodus-hero-lead, .nodus-section-title, .auvren-hero h1, .auvren-hero-lead, .auvren-section-title, .editorial-hero h1, .editorial-hero-lead, .editorial-section-title', 'content'],
];
const paintProperties = [
  'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing',
  'text-align', 'text-indent', 'text-transform', 'white-space', 'color', 'display', 'background-color',
  'background-image', 'object-fit', 'object-position', 'border-radius', 'overflow',
  'align-items', 'justify-content', 'padding', 'border', 'box-sizing', 'fill',
];

function sampleLayer(parent) {
  const clip = document.createElement('div');
  clip.className = 'top-bar-sample';
  const surface = document.createElement('div');
  surface.className = 'top-bar-source';
  const paint = surface.attachShadow({mode:'closed'});
  clip.append(surface);
  parent.prepend(clip);
  return {clip, surface, paint};
}

function paintCopy(source, isSurface) {
  let copy;
  if (isSurface && source.localName === 'video' && source.poster) {
    copy = document.createElement('img');
    copy.src = source.poster;
  } else {
    copy = isSurface && source.localName !== 'img' ? document.createElement('div') : source.cloneNode(true);
  }
  const rootOnly = isSurface || source.localName === 'svg';
  const originals = rootOnly ? [source] : [source, ...source.querySelectorAll('*')];
  const copies = rootOnly ? [copy] : [copy, ...copy.querySelectorAll('*')];
  copies.forEach((node, i) => {
    const style = getComputedStyle(originals[i]);
    node.removeAttribute('style');
    for (const property of paintProperties) node.style.setProperty(property, style.getPropertyValue(property));
  });
  Object.assign(copy.style, {position:'absolute', margin:'0', display:'block', boxSizing:'border-box'});
  return copy;
}

export function createBarBackdrop(bar) {
  const frostHost = bar.querySelector('.top-bar-frost-mask');
  const frost = frostHost ? sampleLayer(frostHost) : null;
  const native = sampleLayer(bar.querySelector('.top-bar-glass-mask'));
  const layers = frost ? [frost, native] : [native];
  const selector = fields.map(([selectors]) => selectors).join(',');
  const content = [...document.querySelector('main').querySelectorAll(selector)].map((element, order) => ({
    element, order, isSurface:element.matches(fields[0][0]), clip:element.closest('.project-item'), copies:null,
  }));
  let width, height;
  function draw() {
    const region = native.surface.getBoundingClientRect();
    const resized = width !== innerWidth || height !== innerHeight;
    width = innerWidth;
    height = innerHeight;
    for (const item of content) {
      const rect = item.element.getBoundingClientRect();
      const bounds = item.clip?.getBoundingClientRect();
      if (bounds) {
        const crop = parseFloat(item.clip.style.getPropertyValue('--mobile-crop')) || 0;
        bounds.y += crop;
        bounds.height -= crop;
      }
      const visible = rect.width && rect.height && rect.right > region.left && rect.left < region.right &&
        rect.bottom > region.top && rect.top < region.bottom && (!bounds || bounds.bottom > region.top && bounds.top < region.bottom);
      if (!visible || resized) {
        item.copies?.forEach(copy => copy.remove());
        item.copies = null;
      }
      if (!visible) continue;
      item.copies ??= layers.map(layer => {
        const copy = paintCopy(item.element, item.isSurface);
        copy.style.zIndex = item.order;
        layer.paint.append(copy);
        return copy;
      });
      for (const copy of item.copies) {
        Object.assign(copy.style, {left:(rect.left - region.left) + 'px', top:(rect.top - region.top) + 'px',
          width:rect.width + 'px', height:rect.height + 'px'});
        if (item.element.localName === 'svg') {
          const letters = item.element.querySelector('text');
          const sampled = copy.querySelector('text');
          sampled.setAttribute('x', letters.getAttribute('x'));
          sampled.setAttribute('y', letters.getAttribute('y'));
        }
        if (bounds) copy.style.clipPath = 'inset(' + [bounds.top-rect.top, rect.right-bounds.right,
          rect.bottom-bounds.bottom, bounds.left-rect.left].map(v => Math.max(0,v)+'px').join(' ') + ')';
      }
    }
  }
  bar.classList.add('top-bar-sampled');
  return {surface:native.surface, frostSurface:frost?.surface ?? null, draw, destroy() {
    bar.classList.remove('top-bar-sampled');
    layers.forEach(layer => layer.clip.remove());
  }};
}
