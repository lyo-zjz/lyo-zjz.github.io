import Lenis from '/project-homepage/lenis.mjs?ui=fdd5ca84f5577cb6e9d8';
import '/project-homepage/media-loader.mjs?ui=fdd5ca84f5577cb6e9d8';
import '/project-homepage/project-viewer.mjs?ui=fdd5ca84f5577cb6e9d8';

const rows = [...document.querySelectorAll('.project-directory .project-item')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let motion, frame = 0, timer = 0, input, touching = false, captured;

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}

function render(time) {
  frame = 0;
  motion?.raf(time);
  if (motion?.isScrolling === 'smooth') schedule();
}

function align() {
  if (!input || touching || !motion) return;
  const landing = input === 'wheel' ? motion.targetScroll : scrollY;
  input = undefined;
  const height = document.documentElement.clientHeight;
  const radius = Math.min(96, height * .1);
  let nearest, distance = Infinity;
  for (const row of rows) {
    const rect = row.getBoundingClientRect();
    if (rect.height > height) continue;
    const center = rect.top + scrollY + (rect.height - height) / 2;
    const target = Math.max(0, Math.min(motion.limit, center));
    const gap = Math.abs(target - landing);
    if (gap < distance) {
      nearest = {row, target};
      distance = gap;
    }
  }
  if (distance > radius) { captured = undefined; return; }
  if (!nearest || captured?.row === nearest.row) return;
  captured = {...nearest, radius};
  if (motion.isScrolling !== 'smooth') motion.raf(performance.now());
  motion.scrollTo(nearest.target, {duration:.42, easing:t => 1 - (1 - t) ** 3});
  schedule();
}

function waitForInputToSettle() {
  clearTimeout(timer);
  timer = setTimeout(align, 160);
}

function cancel() {
  clearTimeout(timer);
  input = captured = undefined;
  if (motion?.isScrolling === 'smooth') {
    motion.stop();
    motion.start();
  }
}

function configure() {
  cancel();
  motion?.destroy();
  motion = reduced.matches ? null : new Lenis();
  motion?.on('virtual-scroll', ({event, deltaY}) => {
    if (event.type !== 'wheel' || event.ctrlKey || !deltaY) return;
    input = 'wheel';
    if (motion.isScrolling !== 'smooth') motion.raf(performance.now());
    waitForInputToSettle();
    schedule();
  });
  schedule();
}

addEventListener('scroll', () => {
  if (touching && motion) input = 'touch';
  if (captured && Math.abs(scrollY - captured.target) > captured.radius && input) captured = undefined;
  if (input === 'touch' && !touching) waitForInputToSettle();
  schedule();
}, {passive:true});
addEventListener('touchstart', () => {
  const previous = captured;
  cancel();
  captured = previous;
  touching = true;
}, {passive:true});
addEventListener('touchend', event => {
  touching = event.touches.length > 0;
  if (!touching && input === 'touch') waitForInputToSettle();
}, {passive:true});
addEventListener('touchcancel', () => { touching = false; cancel(); }, {passive:true});
addEventListener('pointerdown', event => { if (event.pointerType !== 'touch') cancel(); }, {passive:true});
addEventListener('keydown', cancel);
for (const event of ['hashchange', 'popstate', 'pagehide']) addEventListener(event, cancel);
addEventListener('resize', () => { cancel(); schedule(); });
addEventListener('pageshow', schedule);
reduced.addEventListener('change', configure);
configure();
document.fonts.ready.then(schedule);

const embeds = [...document.querySelectorAll('.project-preview-embed')];
if (embeds.length) {
  const visible = new WeakMap();
  const ready = new WeakSet();
  const syncEmbed = frame => {
    if (!ready.has(frame)) return;
    try {
      const targetOrigin = new URL(frame.src, location.href).origin;
      frame.contentWindow?.postMessage(
        { type: 'logos-showcase', active: Boolean(visible.get(frame)) && !reduced.matches },
        targetOrigin
      );
    } catch {}
  };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      visible.set(entry.target, entry.isIntersecting);
      syncEmbed(entry.target);
    }
  }, { threshold: 0.15 });
  for (const frame of embeds) {
    visible.set(frame, false);
    observer.observe(frame);
  }
  const allowedEmbedOrigins = new Set(embeds.map(frame => new URL(frame.src, location.href).origin));
  addEventListener('message', event => {
    if (!allowedEmbedOrigins.has(event.origin)) return;
    if (event.data?.type === 'logos-showcase-ready') {
      for (const frame of embeds) {
        if (frame.contentWindow === event.source) {
          ready.add(frame);
          syncEmbed(frame);
        }
      }
    }
  });
  reduced.addEventListener('change', () => embeds.forEach(syncEmbed));
}
