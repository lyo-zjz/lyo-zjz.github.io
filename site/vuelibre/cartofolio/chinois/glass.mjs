import { isLensSupported, liquidGlass, releaseGlassMaps } from '/vuelibre/cartofolio/chinois/glasswork/lens.mjs?ui=6697aa853f92f00bb36c';
import { nativeRim, materialOptics } from '/vuelibre/cartofolio/chinois/glasswork/refract.mjs?ui=6697aa853f92f00bb36c';

// Unified Clear Liquid Glass matching the right directory panel across every
// floating surface (panel, capsules, circles, and transient menus), paired
// with unified Dark Plum glass for Black Pearl dining mode.
export const lightGlassMaterial = Object.freeze({
  tint: '#ffffff',
  ink: '#15151b',
  opacity: 4.5,
  saturate: 1.18,
  brightness: 1.03,
  contrast: 1,
  dispersion: 0,
  light: 0.9,
  bevel: 1.4,
  blur: 0.8,
  rim: 'auto',
  edge: 1.05,
  power: 3.6,
  shadow: 0,
});
const clearBrightRelief = Object.freeze({
  start: 0.8,
  full: 0.97,
  shade: [0, 0.055, 0.035, 0.015, 0.004, 0, 0.004, 0.008, 0.014, 0.025, 0],
});
export const blackPearlGlassMaterial = Object.freeze({
  tint: '#1f1827',
  ink: '#edddcc',
  opacity: 52,
  saturate: 1.32,
  brightness: 0.72,
  contrast: 1.02,
  dispersion: 0,
  light: 0.9,
  bevel: 1.4,
  blur: 2.5,
  rim: 'auto',
  edge: 1.05,
  power: 3.6,
  shadow: 18,
});

const mounted = new Map();
const reducedTransparency = matchMedia('(prefers-reduced-transparency: reduce)');
const forcedColors = matchMedia('(forced-colors: active)');

let initialized = false;

function isPlainMode() {
  return reducedTransparency.matches || forcedColors.matches;
}

function isBlackPearl() {
  return document.body?.dataset?.guide === 'black-pearl';
}

function activeMaterial() {
  return isBlackPearl() ? blackPearlGlassMaterial : lightGlassMaterial;
}

function fallbackBacking(material, dark) {
  // Match the right directory panel tint and blur uniformly across every
  // Liquid Glass surface when using the CSS backdrop path (Safari/WebKit & showcase).
  if (dark) {
    return {
      opacity: .56,
      filter: `blur(4px) saturate(${material.saturate}) contrast(${material.contrast}) brightness(${material.brightness})`,
    };
  }
  return {
    opacity: .10,
    filter: `blur(2.2px) saturate(${material.saturate}) brightness(${material.brightness})`,
  };
}

function rgbTriplet(hex) {
  return hex.slice(1).match(/../g).map((part) => parseInt(part, 16)).join(' ');
}

function clearElementStyles(el) {
  el.style.removeProperty('--glass-filter');
  el.style.removeProperty('--glass-tint');
  el.style.removeProperty('--glass-rgb');
  el.style.removeProperty('--glass-lens');
  el.removeAttribute('data-glass-lit');
}

function isShowcaseEmbed() {
  return document.documentElement?.dataset?.embed === 'showcase';
}

function applySurface(entry) {
  const { el, options } = entry;
  if (!el.isConnected || isPlainMode()) {
    entry.lens?.destroy();
    entry.lens = null;
    clearElementStyles(el);
    return;
  }
  const dark = isBlackPearl();
  const material = activeMaterial();
  // Use a single panel reference height so every control and menu matches the
  // right directory panel's optical transmission identically.
  const optics = materialOptics(material, 200);
  const showcase = isShowcaseEmbed();
  let lit = false;
  if (showcase) {
    entry.lens?.destroy();
    entry.lens = null;
  } else {
    const lensOpts = {
      ...optics,
      minSize: options.minSize ?? 24,
      rimLight: nativeRim,
      brightRelief: dark ? null : clearBrightRelief,
    };
    if (entry.lens) entry.lens.update(lensOpts);
    else entry.lens = liquidGlass(el, lensOpts);
    lit = Boolean(entry.lens.supported);
  }
  const backing = lit
    ? { opacity: 0, filter: `blur(${optics.blur}px)` }
    : fallbackBacking(material, dark);

  el.style.setProperty('--glass-rgb', rgbTriplet(material.tint));
  el.style.setProperty('--glass-filter', backing.filter);
  el.style.setProperty('--glass-tint', String(backing.opacity));
  el.toggleAttribute('data-glass-lit', lit);
}

export function mountGlass(el, options = {}) {
  if (!el) return () => {};
  ensureGlobalListeners();
  const existing = mounted.get(el);
  if (existing) {
    existing.options = { ...existing.options, ...options };
    applySurface(existing);
    return () => unmountGlass(el);
  }
  const entry = { el, options, lens: null };
  mounted.set(el, entry);
  applySurface(entry);
  return () => unmountGlass(el);
}

export function unmountGlass(el) {
  const entry = mounted.get(el);
  if (!entry) return;
  entry.lens?.destroy();
  clearElementStyles(el);
  mounted.delete(el);
}

export function unmountGlassWithin(container) {
  if (!container) return;
  for (const el of [...mounted.keys()]) {
    if (container.contains(el)) unmountGlass(el);
  }
}

export function refreshGlass(el) {
  if (el) {
    mounted.get(el)?.lens?.refresh();
    return;
  }
  for (const entry of mounted.values()) entry.lens?.refresh();
}

export function syncGlassTheme() {
  for (const entry of [...mounted.values()]) {
    if (!entry.el.isConnected) {
      entry.lens?.destroy();
      mounted.delete(entry.el);
      continue;
    }
    applySurface(entry);
  }
}

export function disposeAllGlass() {
  for (const entry of mounted.values()) {
    entry.lens?.destroy();
    entry.lens = null;
  }
  releaseGlassMaps();
}

function ensureGlobalListeners() {
  if (initialized) return;
  initialized = true;
  document.documentElement.classList.toggle('glass-lens', isLensSupported());
  const onPreferenceChange = () => syncGlassTheme();
  reducedTransparency.addEventListener('change', onPreferenceChange);
  forcedColors.addEventListener('change', onPreferenceChange);
  window.addEventListener('pagehide', disposeAllGlass);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncGlassTheme();
  });
}

export function initGlassChrome() {
  ensureGlobalListeners();
  const selectors = [
    '.sections',
    '#search-toggle',
    '.filter',
    '.search-field',
    '#search-places',
    '#hotel-modes',
    '.guides',
    '.map-controls',
    '#directory-body',
    '#preview-close',
    '#gallery-close',
  ];
  for (const selector of selectors) {
    for (const el of document.querySelectorAll(selector)) mountGlass(el);
  }
}
