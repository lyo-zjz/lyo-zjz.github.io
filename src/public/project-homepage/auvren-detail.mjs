import Lenis from './lenis.mjs';
import { mountLazyVideos } from './media-loader.mjs';
import { isLensSupported, liquidGlass } from '/project-homepage/glasswork/lens.mjs';
import { nativeMaterial, materialOptics, cssBackdrop, surfaceShadow, nativeRim } from '/project-homepage/glasswork/refract.mjs';
import { createBarBackdrop } from './bar-backdrop.mjs';

const topBar = document.querySelector('.top-bar');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let frame = 0;
let wheelScroll;

function mountPureLiquidBar(bar, onChange, rimLight) {
  const glass = bar.querySelector('.top-bar-glass');
  const brightRelief = rimLight?.brightRelief;
  const plain = matchMedia('(prefers-reduced-transparency: reduce), (forced-colors: active)');
  const links = [...bar.querySelectorAll('a[href^="#"]')];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));

  let lens = null;
  let sample = null;
  let height = null;
  let current = -1;

  function clear() {
    lens?.destroy();
    sample?.destroy();
    lens = null;
    sample = null;
    height = null;
    glass?.removeAttribute('style');
  }

  plain.addEventListener('change', () => { clear(); onChange(); });
  window.addEventListener('hashchange', onChange);
  document.addEventListener('focusin', onChange);

  return function update() {
    const page = document.scrollingElement;
    const distance = page.scrollHeight - page.clientHeight;
    const bounds = bar.getBoundingClientRect();
    const readingLine = bounds.bottom + 1;

    let index;
    if (distance - scrollY <= 1) {
      const focused = targets.indexOf(document.activeElement);
      index = focused >= 0 && targets[focused]?.matches(':target') && targets[focused].getBoundingClientRect().top >= readingLine
        ? focused : targets.length - 1;
    } else {
      index = Math.max(0, targets.findLastIndex((target) => target && target.getBoundingClientRect().top <=
        Math.max(readingLine, parseFloat(getComputedStyle(target).scrollMarginTop) + 1)));
    }
    if (index !== current && links[index]) {
      links[current]?.removeAttribute('aria-current');
      links[index].setAttribute('aria-current', 'location');
      current = index;
    }

    if (plain.matches || !glass || !bounds.height) return;
    if (!sample && !isLensSupported()) sample = createBarBackdrop(bar);
    sample?.draw();
    if (bounds.height === height) return;
    height = bounds.height;
    const optics = materialOptics(nativeMaterial, height);
    if (lens) lens.update(optics);
    else lens = liquidGlass(glass, { ...optics, minSize: 24, localScene: true, rimLight, brightRelief }, sample?.surface);

    const blur = lens.onScene ? 0 : optics.blur;
    const litLens = rimLight && lens.supported;
    const backing = litLens ? { opacity: 0, filter: `blur(${blur}px)` } : cssBackdrop({ ...nativeMaterial, blur }, optics);
    glass.style.setProperty('--glass-filter', backing.filter);
    glass.style.setProperty('--glass-tint', backing.opacity);
    if (!litLens) {
      glass.style.boxShadow = surfaceShadow(nativeMaterial, height);
      if (sample) sample.surface.parentElement.style.filter = backing.filter;
    }
  };
}

// 1. Interactive 5-Entity Credential Graph Explorer
const graphTabs = [...document.querySelectorAll('[data-graph-tab]')];
const graphPanels = [...document.querySelectorAll('[data-graph-panel]')];
const graphSvgNodes = [...document.querySelectorAll('[data-graph-svg-node]')];

function selectGraphEntity(id) {
  graphTabs.forEach((tab) => {
    const active = tab.dataset.graphTab === id;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  graphPanels.forEach((panel) => {
    const active = panel.dataset.graphPanel === id;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  graphSvgNodes.forEach((node) => {
    node.classList.toggle('is-selected', node.dataset.graphSvgNode === id);
  });
}

graphTabs.forEach((tab) => {
  tab.addEventListener('click', () => selectGraphEntity(tab.dataset.graphTab));
});
graphSvgNodes.forEach((node) => {
  node.addEventListener('click', () => selectGraphEntity(node.dataset.graphSvgNode));
});
if (graphTabs.length) selectGraphEntity(graphTabs[0].dataset.graphTab);

// 2. Interactive Personal Spending & Health Rating Lens Switcher
const healthTabs = [...document.querySelectorAll('[data-health-tab]')];
const healthPanels = [...document.querySelectorAll('[data-health-panel]')];

healthTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.healthTab;
    healthTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    healthPanels.forEach((panel) => {
      const active = panel.dataset.healthPanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});

// 3. Full-size SVG Lightbox
const lightbox = document.getElementById('auvren-lightbox');
const lightboxImg = document.getElementById('auvren-lightbox-img');
const lightboxTitle = document.getElementById('auvren-lightbox-title');
const closeZoom = document.getElementById('auvren-lightbox-close');

for (const trigger of document.querySelectorAll('[data-lightbox-src]')) {
  trigger.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    const imgInside = trigger.querySelector('img');
    lightboxImg.src = imgInside?.currentSrc || imgInside?.getAttribute('src') || trigger.dataset.lightboxSrc;
    lightboxImg.alt = trigger.dataset.lightboxTitle || 'Auvren diagram full view';
    if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.lightboxTitle || 'Auvren Agent Access Architecture';
    wheelScroll?.stop();
    lightbox.showModal();
  });
}
closeZoom?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('close', () => {
  wheelScroll?.start();
  schedule();
});
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

// 4. Lenis smooth scroll + unified RAF clock
const updateTopBar = topBar ? mountPureLiquidBar(topBar, schedule, nativeRim) : () => {};

function tick(time) {
  frame = 0;
  wheelScroll?.raf(time);
  updateTopBar();
  if (wheelScroll?.isScrolling === 'smooth') schedule();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function configureScrolling() {
  wheelScroll?.destroy();
  wheelScroll = reducedMotion.matches ? null : new Lenis();
  wheelScroll?.on('virtual-scroll', ({ event }) => {
    if (event.type !== 'wheel' || event.ctrlKey) return;
    if (wheelScroll.isScrolling !== 'smooth') wheelScroll.raf(performance.now());
    schedule();
  });
  schedule();
}

function cancelWheelMotion() {
  if (wheelScroll?.isScrolling !== 'smooth') return;
  wheelScroll.stop();
  wheelScroll.start();
}

topBar?.addEventListener('click', cancelWheelMotion);
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', cancelWheelMotion);
}
addEventListener('keydown', (event) => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
    cancelWheelMotion();
  }
});
addEventListener('popstate', cancelWheelMotion);
addEventListener('hashchange', cancelWheelMotion);
addEventListener('pagehide', cancelWheelMotion);
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', () => {
  wheelScroll?.resize();
  schedule();
}, { passive: true });
addEventListener('pageshow', () => {
  wheelScroll?.resize();
  schedule();
});

const pageSize = new ResizeObserver(() => {
  wheelScroll?.resize();
  schedule();
});
const main = document.querySelector('main');
if (main) pageSize.observe(main);

mountLazyVideos();
reducedMotion.addEventListener('change', configureScrolling);
configureScrolling();
await document.fonts.ready;
wheelScroll?.resize();
schedule();
