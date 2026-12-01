import Lenis from './lenis.mjs';
import { mountLazyVideos } from './media-loader.mjs';
import { isLensSupported, liquidGlass } from '/project-homepage/glasswork/lens.mjs';
import { nativeMaterial, materialOptics, cssBackdrop, surfaceShadow, nativeRim } from '/project-homepage/glasswork/refract.mjs';
import { createBarBackdrop } from './bar-backdrop.mjs';

const topBar = document.querySelector('.top-bar');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const desktopMotion = matchMedia('(min-width: 960px)');

let frame = 0;
let wheelScroll;

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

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

// 1. Progressive Architecture Scroll-Zoom (Macro -> Detailed)
const archScroll = document.getElementById('nodus-arch-scroll');
const archViewport = document.getElementById('nodus-arch-viewport');
const archCaption = document.getElementById('nodus-arch-caption');
const archButtons = [...document.querySelectorAll('[data-arch-step]')];
let archStepManual = 0;

function setArchUI(isDetail) {
  archViewport?.classList.toggle('is-detail-active', isDetail);
  archButtons.forEach((btn) => {
    const active = (btn.dataset.archStep === '1') === isDetail;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (archCaption) {
    archCaption.textContent = isDetail
      ? 'Layer 02 · Detailed multi-device Core, harnesses & Oracle Chicago subsystems'
      : 'Layer 01 · High-level fleet & private mesh topology';
  }
}

function updateArchitecture() {
  if (!archScroll) return;
  if (!desktopMotion.matches || reducedMotion.matches) {
    archScroll.style.setProperty('--arch-p', String(archStepManual));
    setArchUI(archStepManual === 1);
    return;
  }
  const rect = archScroll.getBoundingClientRect();
  const stickyTop = (topBar?.getBoundingClientRect().bottom ?? 72) + 16;
  const travel = Math.max(1, rect.height - (window.innerHeight - stickyTop));
  const p = clamp01((stickyTop - rect.top) / travel);
  archScroll.style.setProperty('--arch-p', p.toFixed(4));
  setArchUI(p >= 0.5);
}

archButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetStep = Number(btn.dataset.archStep);
    archStepManual = targetStep;
    if (!desktopMotion.matches || reducedMotion.matches || !archScroll) {
      setArchUI(targetStep === 1);
      archScroll?.style.setProperty('--arch-p', String(targetStep));
      return;
    }
    cancelWheelMotion();
    const stickyTop = (topBar?.getBoundingClientRect().bottom ?? 72) + 16;
    const topY = archScroll.getBoundingClientRect().top + window.scrollY - stickyTop;
    const travel = Math.max(0, archScroll.offsetHeight - (window.innerHeight - stickyTop));
    window.scrollTo({ top: topY + (targetStep === 1 ? travel * 0.92 : 0), behavior: 'smooth' });
  });
});

// 2. Part 01 Scroll-Driven Horizontal Glide (Thread UI -> Per-Turn Block Cache Mermaid)
const syncScroll = document.getElementById('nodus-sync-scroll');
const syncViewport = syncScroll?.querySelector('.nodus-sync-viewport');
const syncButtons = [...document.querySelectorAll('[data-sync-step]')];

function setSyncButtons(isDiagram) {
  syncButtons.forEach((btn) => {
    const active = (btn.dataset.syncStep === '1') === isDiagram;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function updateSyncGlide() {
  if (!syncScroll) return;
  if (!desktopMotion.matches || reducedMotion.matches) {
    syncScroll.style.setProperty('--sync-p', '0');
    return;
  }
  const rect = syncScroll.getBoundingClientRect();
  const stickyTop = (topBar?.getBoundingClientRect().bottom ?? 72) + 16;
  const travel = Math.max(1, rect.height - (window.innerHeight - stickyTop));
  const raw = clamp01((stickyTop - rect.top) / travel);
  const p = clamp01((raw - 0.06) / 0.82);
  syncScroll.style.setProperty('--sync-p', p.toFixed(4));
  setSyncButtons(p >= 0.5);
}

syncButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const step = Number(btn.dataset.syncStep);
    if (!desktopMotion.matches || reducedMotion.matches || !syncScroll) {
      if (syncViewport) {
        syncViewport.scrollTo({ left: step === 1 ? syncViewport.clientWidth : 0, behavior: 'smooth' });
      }
      setSyncButtons(step === 1);
      return;
    }
    cancelWheelMotion();
    const stickyTop = (topBar?.getBoundingClientRect().bottom ?? 72) + 16;
    const topY = syncScroll.getBoundingClientRect().top + window.scrollY - stickyTop;
    const travel = Math.max(0, syncScroll.offsetHeight - (window.innerHeight - stickyTop));
    window.scrollTo({ top: topY + (step === 1 ? travel * 0.96 : 0), behavior: 'smooth' });
  });
});

syncViewport?.addEventListener('scroll', () => {
  if (desktopMotion.matches && !reducedMotion.matches) return;
  setSyncButtons(syncViewport.scrollLeft > syncViewport.clientWidth * 0.45);
}, { passive: true });

// 3. Horizontal gallery buttons (Part 02 & Part 03)
for (const btn of document.querySelectorAll('[data-rail-prev], [data-rail-next]')) {
  btn.addEventListener('click', () => {
    const isNext = 'railNext' in btn.dataset;
    const railId = isNext ? btn.dataset.railNext : btn.dataset.railPrev;
    const rail = document.getElementById(railId);
    if (!rail) return;
    const delta = Math.max(280, Math.round(rail.clientWidth * 0.68));
    rail.scrollBy({ left: isNext ? delta : -delta, behavior: 'smooth' });
  });
}

// 4. Interactive Simulated Project UI (Ring spotlight + Git Pulse range switcher)
const simPhone = document.getElementById('nodus-project-sim');
const simPct = document.getElementById('sim-rings-pct');
const simLabel = document.getElementById('sim-rings-label');
const simMetricBtns = [...document.querySelectorAll('[data-ring-focus]')];

simMetricBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!simPhone) return;
    const ring = btn.dataset.ringFocus;
    const already = simPhone.dataset.focusedRing === ring;
    simMetricBtns.forEach((b) => b.classList.remove('is-focused'));
    if (already) {
      delete simPhone.dataset.focusedRing;
      if (simPct) simPct.textContent = '80%';
      if (simLabel) simLabel.textContent = 'Complete';
    } else {
      simPhone.dataset.focusedRing = ring;
      btn.classList.add('is-focused');
      if (simPct) simPct.textContent = btn.dataset.pct;
      if (simLabel) simLabel.textContent = btn.dataset.label;
    }
  });
});

const rangeBtns = [...document.querySelectorAll('[data-heat-range]')];
const heatGrids = [...document.querySelectorAll('[data-heat-grid]')];
const pulseCommits = document.getElementById('sim-pulse-commits');
const pulseActive = document.getElementById('sim-pulse-active');

rangeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.heatRange;
    rangeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    heatGrids.forEach((g) => { g.hidden = g.dataset.heatGrid !== mode; });
    if (pulseCommits) pulseCommits.textContent = btn.dataset.commits;
    if (pulseActive) pulseActive.textContent = btn.dataset.active;
  });
});

// 5. Interactive Tokenized Decomposition Explorer (Modules -> Components -> Atoms)
const tokTabs = [...document.querySelectorAll('[data-tok-tab]')];
const tokPanels = [...document.querySelectorAll('[data-tok-panel]')];

tokTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.tokTab;
    tokTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    tokPanels.forEach((panel) => {
      const active = panel.dataset.tokPanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});

// 6. Full-size SVG Lightbox (supports all 3 Mermaid diagrams)
const lightbox = document.getElementById('nodus-lightbox');
const lightboxImg = document.getElementById('nodus-lightbox-img');
const lightboxTitle = document.getElementById('nodus-lightbox-title');
const closeZoom = document.getElementById('nodus-lightbox-close');

for (const trigger of document.querySelectorAll('[data-lightbox-src]')) {
  trigger.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    const imgInside = trigger.querySelector('img');
    lightboxImg.src = imgInside?.currentSrc || imgInside?.getAttribute('src') || trigger.dataset.lightboxSrc;
    lightboxImg.alt = trigger.dataset.lightboxTitle || 'Nodus diagram full view';
    if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.lightboxTitle || 'Nodus Architecture Diagram';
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

// 7. Lenis smooth scroll + unified RAF clock (exact Logos / zjz.one contract)
const updateTopBar = topBar ? mountPureLiquidBar(topBar, schedule, nativeRim) : () => {};

function tick(time) {
  frame = 0;
  wheelScroll?.raf(time);
  updateTopBar();
  updateArchitecture();
  updateSyncGlide();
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
desktopMotion.addEventListener('change', schedule);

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
