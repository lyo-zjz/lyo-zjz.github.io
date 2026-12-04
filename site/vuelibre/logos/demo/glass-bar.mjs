import { nativeMaterial, materialOptics, clearReflection, cssBackdrop } from '/vuelibre/logos/glasswork/refract.mjs?ui=fdcae2c6bbf2d248ddfc';
import { isLensSupported, liquidGlass, releaseGlassMaps } from '/vuelibre/logos/glasswork/lens.mjs?ui=fdcae2c6bbf2d248ddfc';

// The cap and its one-pixel middle slice are stretched by CSS as the
// search opens. Only a change of diameter needs a new reflection profile.
function fitReflection(bar, optics) {
  let previous = 0;
  const fit = () => {
    const height = bar.getBoundingClientRect().height;
    if (!height) return;
    const scale = Math.min(devicePixelRatio, 3);
    const diameter = Math.max(2, 2 * Math.round(height * scale / 2));
    if (diameter === previous) return;
    previous = diameter;
    const radius = diameter / 2;
    const tile = document.createElement('canvas');
    tile.width = diameter + 1; tile.height = diameter;
    const ctx = tile.getContext('2d');
    const pixels = ctx.createImageData(tile.width, tile.height);
    for (let y = 0; y < tile.height; y++) {
      const dy = y + .5 - radius;
      for (let x = 0; x < tile.width; x++) {
        const dx = Math.max(0, Math.abs(x - radius) - .5);
        const distance = Math.hypot(dx, dy);
        const depth = (radius - distance) * height / diameter;
        if (depth <= 0 || distance === 0) continue;
        const normalY = dy / distance;
        const strength = optics.light * normalY ** 2 * clearReflection(depth / optics.bevel, .5);
        const i = (y * tile.width + x) * 4;
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 255;
        pixels.data[i + 3] = Math.round(255 * strength);
      }
    }
    ctx.putImageData(pixels,0,0);
    bar.style.setProperty('--glass-reflection', `url("${tile.toDataURL()}")`);
    bar.style.setProperty('--glass-slice', radius);
  };
  fit();
  const observer = new ResizeObserver(fit);
  observer.observe(bar);
  return observer;
}

// Search state belongs to app.mjs; this module owns only the glass control.
export class DemoGlassBar {
  constructor({ onOpenChange, onDismiss, createBackdrop }) {
    this.onOpenChange = onOpenChange;
    this.onDismiss = onDismiss;
    this.createBackdrop = createBackdrop;
    this.bar = document.getElementById('demoGlassBar');
    this.search = document.getElementById('search');
    this.toggle = document.getElementById('searchToggle');
    this.field = document.getElementById('searchField');
    this.reducedTransparency = matchMedia('(prefers-reduced-transparency: reduce)');
    this.forcedColors = matchMedia('(forced-colors: active)');
    this.toggle.addEventListener('click', () => this.openSearch(!this.bar.hasAttribute('data-search-open')));
    this.search.addEventListener('input', () => this.updateSearch());
    this.bar.addEventListener('keydown', event => {
      if (event.key === 'Escape' && this.bar.hasAttribute('data-search-open')) {
        event.preventDefault(); this.openSearch(false);
      }
    });
    document.addEventListener('pointerdown', event => {
      if (!this.bar.contains(event.target)) this.openSearch(false);
    });
    for (const media of [this.reducedTransparency, this.forcedColors]) media.addEventListener('change', () => this.mountGlass());
    window.addEventListener('pagehide', () => this.disposeGlass());
    window.addEventListener('pageshow', event => { if (event.persisted) this.mountGlass(); });
    this.updateSearch(); this.openSearch(false, false); this.mountGlass();
  }
  openSearch(open, focus = true) {
    const wasOpen = this.bar.hasAttribute('data-search-open');
    if (wasOpen === open && focus) return;
    if (!open && wasOpen) this.onDismiss();
    this.onOpenChange(open);
    if (!open && this.bar.contains(document.activeElement)) document.activeElement.blur();
    this.bar.toggleAttribute('data-search-open', open);
    this.toggle.setAttribute('aria-expanded', String(open));
    this.toggle.setAttribute('aria-label', open ? 'Close search' : 'Open search');
    this.field.inert = !open;
    this.search.tabIndex = open ? 0 : -1;
    if (open && focus) this.search.focus({ preventScroll: true });
  }
  updateSearch() {
    const active = Boolean(this.search.value.trim());
    this.toggle.title = active ? `Search: ${this.search.value.trim()}` : 'Search';
  }
  mountGlass() {
    this.disposeGlass();
    if (this.reducedTransparency.matches || this.forcedColors.matches) return;
    const height = this.bar.offsetHeight;
    const optics = materialOptics(nativeMaterial, height);
    this.backdrop = isLensSupported() ? null : this.createBackdrop?.(() => this.lens?.refresh());
    this.lens = liquidGlass(this.bar, { ...optics, layoutScene: this.backdrop?.layout }, this.backdrop?.surface);
    const backdrop = cssBackdrop({ ...nativeMaterial, blur: this.lens.onScene ? 0 : optics.blur }, optics);
    this.bar.style.setProperty('--glass-filter', backdrop.filter);
    this.bar.style.setProperty('--glass-tint', backdrop.opacity);
    this.reflection = fitReflection(this.bar, optics);
    this.bar.style.setProperty('--glass-light', optics.light);
  }
  disposeGlass() {
    this.reflection?.disconnect();
    this.bar.style.removeProperty('--glass-reflection');
    this.lens?.destroy();
    this.lens = null;
    this.backdrop?.destroy();
    this.backdrop = null;
    releaseGlassMaps();
  }
}
