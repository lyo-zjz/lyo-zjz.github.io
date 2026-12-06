// Let native horizontal gestures reach the figure while Lenis handles the page.
export function pageWheel({ deltaX, deltaY, event }) {
  return !event.target.closest?.('[data-diagram-pan]') ||
    !(event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY));
}

function enableDirectPan(frame) {
  let drag;
  frame.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || frame.scrollWidth <= frame.clientWidth) return;
    if (event.target.closest('button, a, input, select, textarea')) return;
    drag = { x: event.clientX, left: frame.scrollLeft };
  });
  frame.addEventListener('pointermove', event => {
    if (!drag || event.pointerType !== 'mouse') return;
    if (!(event.buttons & 1)) { drag = null; return; }
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) < 5 && !frame.hasPointerCapture(event.pointerId)) return;
    frame.setPointerCapture(event.pointerId);
    frame.setAttribute('data-panning', '');
    frame.scrollLeft = drag.left - delta;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    frame.addEventListener(type, () => {
      drag = null;
      frame.removeAttribute('data-panning');
    });
  }
  frame.addEventListener('keydown', event => {
    if (event.target !== frame) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (frame.scrollWidth <= frame.clientWidth) return;
    event.preventDefault();
    frame.scrollLeft += frame.clientWidth * (event.key === 'ArrowLeft' ? -.5 : .5);
  });
  frame.addEventListener('wheel', event => {
    if (!event.shiftKey || event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        frame.scrollWidth <= frame.clientWidth) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? frame.clientWidth : 1;
    frame.scrollLeft += event.deltaY * unit;
  }, { passive: false });
}

export function mountDiagramTracks(schedule, scrollPageTo) {
  const tracks = [...document.querySelectorAll('[data-diagram-track]')].map(track => {
    const pin = track.querySelector('[data-diagram-pin]');
    const frame = track.querySelector('[data-diagram-pan]');
    const image = frame.querySelector('.flowchart-image');
    if (image) image.style.setProperty('--diagram-aspect',
      image.getAttribute('width') / image.getAttribute('height'));

    let needsMeasure = true;
    let travel = 0;
    let inset = 0;
    let previous = -1;
    let rendered = frame.scrollLeft;

    function updatePanEdges() {
      const max = Math.max(0, frame.scrollWidth - frame.clientWidth);
      pin.toggleAttribute('data-pan-overflow', max > 2);
      pin.toggleAttribute('data-pan-left', max > 2 && frame.scrollLeft > 4);
      pin.toggleAttribute('data-pan-right', max > 2 && frame.scrollLeft < max - 4);
    }

    function measure() {
      travel = frame.scrollWidth - frame.clientWidth;
      track.style.setProperty('--diagram-travel', travel + 'px');
      pin.style.setProperty('--diagram-pin-height', pin.offsetHeight + 'px');
      inset = parseFloat(getComputedStyle(pin).top);
      previous = -1;
      needsMeasure = false;
      updatePanEdges();
    }
    function render() {
      if (needsMeasure) measure();
      if (!travel) return;
      const next = Math.max(0, Math.min(travel, inset - track.getBoundingClientRect().top));
      if (next === previous) return;
      previous = next;
      frame.scrollLeft = next;
      rendered = frame.scrollLeft;
      updatePanEdges();
    }

    frame.addEventListener('scroll', () => {
      updatePanEdges();
      const left = frame.scrollLeft;
      if (!travel || Math.abs(left - rendered) < 1) return;
      rendered = left;
      const distance = inset - track.getBoundingClientRect().top;
      if (distance >= -1 && distance <= travel + 1) scrollPageTo(scrollY - distance + left);
    }, { passive: true });
    enableDirectPan(frame);
    const observer = new ResizeObserver(() => {
      needsMeasure = true;
      schedule();
    });
    observer.observe(pin);
    if (frame !== pin) observer.observe(frame);
    observer.observe(frame.firstElementChild);
    if (image && image !== frame.firstElementChild) observer.observe(image);
    return render;
  });
  return () => { for (const render of tracks) render(); };
}
