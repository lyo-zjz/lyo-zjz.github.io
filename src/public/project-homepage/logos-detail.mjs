import Lenis from './lenis.mjs';
import { nativeRim } from '/project-homepage/glasswork/refract.mjs';
import { mountTopBar } from './top-bar.mjs';

const topBar = document.querySelector('.top-bar');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let frame = 0;
let wheelScroll;
const updateTopBar = topBar ? mountTopBar(topBar, schedule, nativeRim) : () => {};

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
    // Start the damping clock at the input, including after an idle period.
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
