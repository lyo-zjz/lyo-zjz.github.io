import Lenis from './lenis.mjs';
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
for (const link of document.querySelectorAll('.logos-hero-actions a[href^="#"]')) {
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

reducedMotion.addEventListener('change', configureScrolling);
configureScrolling();
await document.fonts.ready;
wheelScroll?.resize();
schedule();

// Transient on-surface scroll hint for live demo frame
const demoFrame = document.getElementById('logos-demo-frame');
const scrollHint = document.getElementById('logos-scroll-hint');
if (demoFrame && scrollHint) {
  let shown = false;
  let hideTimer = 0;
  const hideHint = () => {
    clearTimeout(hideTimer);
    scrollHint.classList.remove('is-visible');
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (shown || !entry.isIntersecting) return;
    shown = true;
    observer.disconnect();
    scrollHint.classList.add('is-visible');
    hideTimer = window.setTimeout(hideHint, 3600);
  }, { threshold: 0.35 });
  observer.observe(demoFrame);
  demoFrame.addEventListener('pointerdown', hideHint, { once: true });
}

// Interactive Taxonomy class filter
const tabs = [...document.querySelectorAll('.logos-tab')];
const cards = [...document.querySelectorAll('.logos-specimen')];
const ruleTier = document.getElementById('logos-rule-tier');
const ruleText = document.getElementById('logos-rule-text');

function selectCategory(tab) {
  const category = tab.dataset.category;
  for (const item of tabs) {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', active ? 'true' : 'false');
  }
  for (const card of cards) {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  }
  if (ruleTier && tab.dataset.tier) ruleTier.textContent = tab.dataset.tier;
  if (ruleText && tab.dataset.rule) ruleText.textContent = tab.dataset.rule;
  wheelScroll?.resize();
  schedule();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectCategory(tab));
}

// Interactive Surface mode switcher (Favicon Pair vs Brand Lockup)
const modeButtons = [...document.querySelectorAll('.logos-mode-btn')];
function selectSurfaceMode(mode) {
  for (const btn of modeButtons) {
    const active = btn.dataset.surfaceMode === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }
  const showRect = mode === 'rect';
  for (const card of cards) {
    const pair = card.querySelector('.logos-surface-pair');
    const rect = card.querySelector('.logos-surface-rect');
    if (pair) pair.hidden = showRect;
    if (rect) rect.hidden = !showRect;
  }
  wheelScroll?.resize();
  schedule();
}

for (const btn of modeButtons) {
  btn.addEventListener('click', () => selectSurfaceMode(btn.dataset.surfaceMode));
}

// Workflow diagram full-size lightbox
const lightbox = document.getElementById('logos-lightbox');
const openZoom = document.getElementById('logos-workflow-zoom');
const closeZoom = document.getElementById('logos-lightbox-close');

if (lightbox && openZoom) {
  openZoom.addEventListener('click', () => {
    wheelScroll?.stop();
    lightbox.showModal();
  });
  closeZoom?.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => {
    wheelScroll?.start();
    schedule();
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
