import Lenis from './lenis.mjs';
import { isLensSupported, liquidGlass } from '/project-homepage/glasswork/lens.mjs';
import { nativeMaterial, materialOptics, cssBackdrop, surfaceShadow, nativeRim } from '/project-homepage/glasswork/refract.mjs';
import { createBarBackdrop } from './bar-backdrop.mjs';

const topBar = document.querySelector('.top-bar');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const workflow = document.getElementById('workflow');
const workflowPin = workflow.querySelector('.logos-workflow-pin');
const workflowFrame = workflow.querySelector('[data-workflow-pan]');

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

let workflowTravel = 0;
let workflowInset = 0;
let previousProgress = -1;
let renderedLeft = 0;

function layoutWorkflow() {
  workflowInset = parseFloat(getComputedStyle(workflowPin).top);
  const overflow = workflowFrame.scrollWidth - workflowFrame.clientWidth;
  if (overflow === workflowTravel) return;
  workflowTravel = overflow;
  workflow.style.setProperty('--workflow-travel', overflow + 'px');
  previousProgress = -1;
}

function renderWorkflow() {
  if (!workflowTravel) return;
  const distance = workflowInset - workflow.getBoundingClientRect().top;
  const progress = Math.max(0, Math.min(workflowTravel, distance));
  if (progress === previousProgress) return;
  previousProgress = progress;
  workflowFrame.scrollLeft = progress;
  renderedLeft = workflowFrame.scrollLeft;
}

// Keep direct horizontal input at the same point on the vertical scroll path.
workflowFrame.addEventListener('scroll', () => {
  const left = workflowFrame.scrollLeft;
  if (!workflowTravel || Math.abs(left - renderedLeft) < 1) return;
  renderedLeft = left;
  const distance = workflowInset - workflow.getBoundingClientRect().top;
  if (distance < -1 || distance > workflowTravel + 1) return;
  const top = scrollY - distance + left;
  if (wheelScroll) wheelScroll.scrollTo(top, { immediate: true });
  else window.scrollTo({ top, behavior: 'instant' });
}, { passive: true });

function tick(time) {
  frame = 0;
  wheelScroll?.raf(time);
  renderWorkflow();
  updateTopBar();
  if (wheelScroll?.isScrolling === 'smooth') schedule();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function configureScrolling() {
  wheelScroll?.destroy();
  wheelScroll = reducedMotion.matches ? null : new Lenis({
    virtualScroll: ({ deltaX, deltaY, event }) =>
      !event.target.closest?.('[data-workflow-pan]') || !(event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY)),
  });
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
  layoutWorkflow();
  wheelScroll?.resize();
  schedule();
});
const main = document.querySelector('main');
if (main) pageSize.observe(main);
pageSize.observe(workflowFrame);
layoutWorkflow();

reducedMotion.addEventListener('change', configureScrolling);
configureScrolling();
await document.fonts.ready;
wheelScroll?.resize();
schedule();

const catalog = document.getElementById('logos-live-catalog');
const interact = document.getElementById('logos-demo-interact');
interact.hidden = false;
interact.addEventListener('click', () => {
  catalog.inert = !catalog.inert;
  interact.textContent = catalog.inert ? 'Interact' : 'Done';
  if (!catalog.inert) catalog.focus({ preventScroll: true });
});

for (const stage of document.querySelectorAll('[data-workflow-pan]')) {
  let drag;
  let dragged = false;
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || stage.scrollWidth <= stage.clientWidth) return;
    drag = { x: event.clientX, left: stage.scrollLeft };
    dragged = false;
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !drag) return;
    if (!(event.buttons & 1)) { drag = null; return; }
    const dx = event.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 5) return;
    if (!dragged) {
      stage.setPointerCapture(event.pointerId);
      stage.setAttribute('data-dragging', '');
      dragged = true;
    }
    stage.scrollLeft = drag.left - dx;
  });
  function endDrag() {
    drag = null;
    stage.removeAttribute('data-dragging');
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('lostpointercapture', endDrag);
  stage.addEventListener('click', event => {
    if (dragged && event.detail) { event.preventDefault(); event.stopPropagation(); }
    dragged = false;
  }, true);
  stage.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stage.scrollLeft += stage.clientWidth * (event.key === 'ArrowLeft' ? -.5 : .5);
  });
  stage.addEventListener('wheel', event => {
    if (!event.shiftKey || event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientWidth : 1;
    stage.scrollLeft += event.deltaY * unit;
  }, { passive: false });
}
