import { isLensSupported, liquidGlass } from '/project-homepage/glasswork/lens.mjs?ui=47025fa4b88d8a63d660';
import { nativeMaterial, materialOptics, cssBackdrop, surfaceShadow } from '/project-homepage/glasswork/refract.mjs?ui=47025fa4b88d8a63d660';
import { createBarBackdrop } from '/project-homepage/bar-backdrop.mjs?ui=47025fa4b88d8a63d660';

function mountGlass(bar, schedule, rimLight) {
  const glass = bar.querySelector('.top-bar-glass');
  const frost = bar.querySelector('.top-bar-frost');
  const brightRelief = rimLight?.brightRelief;
  const plain = matchMedia('(prefers-reduced-transparency: reduce), (forced-colors: active)');
  let lens, frostLens, sample, height;
  function clear() {
    lens?.destroy();
    frostLens?.destroy();
    sample?.destroy();
    lens = frostLens = sample = height = null;
    glass.removeAttribute('style');
  }
  function update(bounds, progress) {
    if (plain.matches) return;
    if (!sample && !isLensSupported()) sample = createBarBackdrop(bar);
    sample?.draw();
    if (brightRelief && !frostLens) {
      frostLens = liquidGlass(frost, {rim: null, edge: 0, dispersion: 0, power: nativeMaterial.power, blur: 12,
        minSize: 24, localScene: true, brightRelief}, sample?.frostSurface);
    }
    if (!progress || bounds.height === height) return;
    height = bounds.height;
    const optics = materialOptics(nativeMaterial, height);
    if (lens) lens.update(optics);
    else lens = liquidGlass(glass, {...optics, minSize: 24, localScene: true, rimLight, brightRelief}, sample?.surface);

    const blur = lens.onScene ? 0 : optics.blur;
    const litLens = rimLight && lens.supported;
    const backing = litLens ? {opacity: 0, filter: `blur(${blur}px)`} : cssBackdrop({...nativeMaterial, blur}, optics);
    glass.style.setProperty('--glass-filter', backing.filter);
    glass.style.setProperty('--glass-tint', backing.opacity);
    if (!litLens) {
      glass.style.boxShadow = surfaceShadow(nativeMaterial, height);
      if (sample) sample.surface.parentElement.style.filter = backing.filter;
    }
  }
  plain.addEventListener('change', () => { clear(); schedule(); });
  return update;
}

export function mountTopBar(bar, schedule, rimLight) {
  const updateGlass = mountGlass(bar, schedule, rimLight);
  const links = [...bar.querySelectorAll('a[href^="#"]')];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  window.addEventListener('hashchange', schedule);
  document.addEventListener('focusin', schedule);
  let current = -1;
  return function update() {
    const page = document.scrollingElement;
    const distance = page.scrollHeight - page.clientHeight;
    const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
    const bounds = bar.getBoundingClientRect();
    const readingLine = bounds.bottom + 1;
    let index;
    if (distance - scrollY <= 1) {
      // A short last section can share the previous fragment’s scroll position.
      const focused = targets.indexOf(document.activeElement);
      index = focused >= 0 && targets[focused].matches(':target') && targets[focused].getBoundingClientRect().top >= readingLine
        ? focused : targets.length - 1;
    } else {
      index = Math.max(0, targets.findLastIndex(target => target.getBoundingClientRect().top <=
        Math.max(readingLine, parseFloat(getComputedStyle(target).scrollMarginTop) + 1)));
    }
    if (index !== current) {
      links[current]?.removeAttribute('aria-current');
      links[index].setAttribute('aria-current', 'location');
      current = index;
    }
    bar.style.setProperty('--bar-fill', bounds.width * progress + 'px');
    updateGlass(bounds, progress);
  };
}
