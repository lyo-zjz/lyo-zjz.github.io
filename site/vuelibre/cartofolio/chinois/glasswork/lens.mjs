/* Glasswork, pinned 4f0b6744b898b3a9b98fbd913ab24fdb83c53162
MIT License

Copyright (c) 2026 Kubai087

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Local adaptations: class-based hidden definitions for CSP; explicit resource cleanup.
*/
/*
 * The rim lens of Lumno's liquid glass, as a standalone module.
 *
 *   import { liquidGlass } from './lens.js';
 *   const lens = liquidGlass(element, { rim: 40, edge: 1.1, power: 2.6, dispersion: 0.15 });
 *   lens.update({ rim: 32 });   // change any option later
 *   lens.destroy();
 *
 * The wallpaper behind a surface's rim bends inward, the way the edge of a
 * thick glass slab refracts, and splits slightly into its colors there. An
 * SVG displacement map drives the bend through `backdrop-filter: url(#…)`,
 * on Chromium. With an explicit scene element, other engines use that same
 * map in a bounded SVG filter on the scene. Without a scene they retain
 * the CSS material. The direct backdrop path uses:
 *
 *   backdrop-filter: blur(2px) saturate(180%) var(--glass-lens,);
 *
 * Ported from lumno-extension (src/domain/liquid-glass-lens.ts and
 * src/newtab/dom/liquid-glass.ts). The map is a nine-slice lens: only the
 * rim bends, and a rim depends on the corner's radius and shape and the
 * rim's width alone, so a lens is four corner tiles and four one-pixel edge
 * strips (stretched along the sides) over a flat middle. The tiles are built
 * and decoded once per rim and shared by every surface; a surface that
 * resizes only moves its tiles.
 */

export const LENS_DEFAULTS = {
  // The rim reaches at most the centre of the shortest side.
  rim: 40,
  // How far inward the very edge samples the scene, in rim widths.
  edge: 1.1,
  // How fast the bend falls off across the rim: (1 - d / rim) ^ power.
  power: 2.6,
  // Red bends this much further and blue this much less; 0 for one pass.
  dispersion: 0.15,
  // The corner's radius in pixels and its superellipse exponent (2 is a
  // circle, 2^k is CSS superellipse(k)); read from the element when null.
  radius: null,
  corner: null,
  // Turns the lens off without destroying it.
  enabled: true,
  // The custom property the filter goes in.
  property: '--glass-lens',
};

// A circular corner's exponent (CSS corner-shape: round).
export const ROUND_CORNER = 2;

// Too small a surface has no flat middle to look through.
const LENS_MIN_PX = 32;

// While the rim keeps changing (a slider being dragged, a window being
// resized), the lens already there bends to the new width and the new
// tiles are built once it has been still this long.
const SETTLE_MS = 140;

const SVG = 'http://www.w3.org/2000/svg';

// Only Chromium draws url() in backdrop-filter. Firefox parses it and draws
// nothing; Safari (and every browser on iOS) draws none of it either.
export function isLensSupported() {
  if (typeof CSS === 'undefined' || !CSS.supports?.('backdrop-filter', 'url(#a)')) return false;
  const ua = navigator.userAgent;
  return /Chrome\//.test(ua) && !/Firefox\//.test(ua);
}

// The superellipse exponent of a computed CSS corner-shape. round is a
// circle and squircle is superellipse(2); anything else reads as round.
export function cornerExponent(shape) {
  const value = String(shape || '').trim();
  if (value === 'squircle') return 4;
  const match = /^superellipse\(\s*([^)\s]+)\s*\)$/.exec(value);
  const k = match ? Number(match[1]) : Number.NaN;
  return Number.isFinite(k) && k >= 0 ? 2 ** k : ROUND_CORNER;
}

// ---------- The map ----------

// How much of the rim's bend a point keeps, `depth` of the way across it.
function rimStrength(depth, power) {
  return depth >= 1 ? 0 : (1 - Math.max(0, depth)) ** power;
}

// The rim's contours run from the outline (depth 0) to the rim's inner edge
// (depth 1), each the outline inset by that share of the rim. A corner
// tighter than the rim widens its inner contours toward one as wide as the
// rim, so the bend turns the corner smoothly instead of snapping along the
// diagonal (a seam the color split would light).
function contourRadius(depth, radius, bezel) {
  if (radius >= bezel) return radius - depth * bezel;
  return (1 - depth) * (radius + (bezel - radius) * depth * (2 - depth));
}

function isWithinContour(x, y, depth, radius, bezel, corner) {
  const inset = depth * bezel;
  if (x < inset || y < inset) return false;
  const curve = contourRadius(depth, radius, bezel);
  const center = inset + curve;
  if (x >= center || y >= center) return true;
  return ((center - x) / curve) ** corner + ((center - y) / curve) ** corner <= 1;
}

// The inward bend at a point `x` and `y` from a corner's two edges.
function bendNearCorner(x, y, radius, bezel, corner, power) {
  if (isWithinContour(x, y, 1, radius, bezel, corner)) return [0, 0];
  let depth = 0;
  if (isWithinContour(x, y, 0, radius, bezel, corner)) {
    // The contours are nested, so the depth a point lies at is found by halving.
    let low = 0;
    let high = 1;
    // 14 halvings place a point within 1/16000 of the rim: finer than a pixel.
    for (let step = 0; step < 14; step += 1) {
      const middle = (low + high) / 2;
      if (isWithinContour(x, y, middle, radius, bezel, corner)) low = middle;
      else high = middle;
    }
    depth = low;
  }
  const strength = rimStrength(depth, power);
  const curve = contourRadius(depth, radius, bezel);
  const center = depth * bezel + curve;
  if (x < center && y < center && curve > 0) {
    // Across the corner's curve: along its normal.
    const nx = Math.max(0, (center - x) / curve) ** (corner - 1);
    const ny = Math.max(0, (center - y) / curve) ** (corner - 1);
    const length = Math.hypot(nx, ny) || 1;
    return [(nx / length) * strength, (ny / length) * strength];
  }
  return x < y ? [strength, 0] : [0, strength];
}

// Inward offset at a point: unit direction times strength (1 at the rim's
// outer edge, 0 in the flat middle).
export function rimDisplacement(x, y, width, height, { bezel, radius, corner = ROUND_CORNER, power = LENS_DEFAULTS.power }) {
  const rim = Math.min(bezel, height / 2, width / 2);
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  const [inwardX, inwardY] = bendNearCorner(Math.min(x, width - x), Math.min(y, height - y), r, rim, corner, power);
  if (inwardX === 0 && inwardY === 0) return [0, 0];
  return [x < width / 2 ? inwardX : -inwardX, y < height / 2 ? inwardY : -inwardY];
}

// Where each tile sits on a surface of this size: corners (top left, top
// right, bottom left, bottom right) then edges (top, bottom, left, right).
function lensLayout(width, height, size, overlap = 0) {
  const across = Math.max(1, width - size * 2);
  const down = Math.max(1, height - size * 2);
  const start = size - overlap;
  return [
    [0, 0, size, size],
    [width - size, 0, size, size],
    [0, height - size, size, size],
    [width - size, height - size, size, size],
    [start, 0, across + 2 * overlap, size],
    [start, height - size, across + 2 * overlap, size],
    [0, start, size, down + 2 * overlap],
    [width - size, start, size, down + 2 * overlap],
  ];
}

// The tiles' pixels, read off a probe surface one pixel wider than two
// tiles. Red is the sideways bend and green the vertical one, 128 none.
function tilePixels(radius, bezel, corner, power, reflection, scale) {
  const size = Math.max(1, Math.ceil(Math.max(radius, bezel)));
  const probe = size * 2 + 1;
  const geometry = { bezel, radius, corner, power };
  return {
    size,
    tiles: lensLayout(probe, probe, size).map(([left, top, w, h]) => {
      const width = w * scale, height = h * scale;
      const data = new Uint8ClampedArray(width * height * 4);
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const sx = left + (x + .5) / scale;
          const sy = top + (y + .5) / scale;
          const px = Math.min(sx, probe - sx), py = Math.min(sy, probe - sy);
          const [dx, dy] = rimDisplacement(sx, sy, probe, probe, geometry);
          const i = (y * width + x) * 4;
          data[i] = Math.round(128 + dx * 127);
          data[i + 1] = Math.round(128 + dy * 127);
          data[i + 2] = reflection ? reflection.profile.sample(px, py, radius, scale, reflection.bevel, reflection.light) : 128;
          data[i + 3] = isWithinContour(px, py, 0, radius, bezel, corner) ? 255 : 0;
        }
      }
      return { width, height, data };
    }),
  };
}

// Tiles for one rim, as decoded PNG data URLs: a filter whose images are
// still decoding draws without its blur, so no surface points at one early.
const tileCache = new Map();
const TILE_CACHE_MAX = 48;

function lensTiles(radius, bezel, corner, power, reflection, scale, overlap) {
  const key = `${radius}:${bezel}:${corner.toFixed(3)}:${power.toFixed(3)}:${scale}:${reflection?.light}:${reflection?.bevel}:${overlap}`;
  let entry = tileCache.get(key);
  if (entry) {
    // Most recently used last.
    tileCache.delete(key);
    tileCache.set(key, entry);
    return entry;
  }
  const { size, tiles } = tilePixels(radius, bezel, corner, power, reflection, scale);
  // Encoded with toBlob, which compresses off the main thread, and kept as
  // GC-managed data URLs: eviction releases unused map bytes, including while resizing.
  entry = Promise.all(tiles.map((tile) => {
    const canvas = document.createElement('canvas');
    canvas.width = tile.width;
    canvas.height = tile.height;
    const context = canvas.getContext('2d');
    const image = context.createImageData(tile.width, tile.height);
    image.data.set(tile.data);
    context.putImageData(image, 0, 0);
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png')).then(async (blob) => {
      if (!blob) throw new Error('Glasswork map encoding failed');
      const url = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });
      const decoded = new Image();
      decoded.src = url;
      await decoded.decode().catch(() => {});
      return url;
    });
  })).then((urls) => ({ size, urls, overlap }));
  tileCache.set(key, entry);
  while (tileCache.size > TILE_CACHE_MAX) tileCache.delete(tileCache.keys().next().value);
  return entry;
}

// ---------- The filter ----------

function node(tag, attrs, parent) {
  const el = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent?.append(el);
  return el;
}

function lightSurface(filter, region, face, reflection, relief) {
  function primitive(tag, attributes) {
    const element = node(tag, attributes, filter);
    region.push(element);
    return element;
  }
  if (relief) {
    const gain = 1 / (relief.full - relief.start);
    const luma = [.213, .715, .072].map(weight => weight * gain).join(' ');
    primitive('feColorMatrix', { in: face, type: 'matrix', result: 'bright',
      values: `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${luma} 0 ${-relief.start * gain}` });
  }
  if (reflection) {
    primitive('feColorMatrix', { in: face, type: 'matrix', values: reflection.transfer, result: 'transmitted' });
    let transmitted = 'transmitted';
    if (relief) {
      // Keep the paper's own colour when the Clear transmission would clip to white.
      primitive('feComposite', { in: face, in2: 'bright', operator: 'in', result: 'paper' });
      transmitted = 'paperFace';
      primitive('feComposite', { in: 'paper', in2: 'transmitted', operator: 'over', result: transmitted });
    }
    primitive('feColorMatrix', { in: 'map', type: 'matrix', result: 'rimLight',
      values: '0 0 1 0 0  0 0 1 0 0  0 0 1 0 0  0 0 0 1 0' });
    face = 'lit';
    primitive('feComposite', { in: transmitted, in2: 'rimLight', operator: 'arithmetic',
      ...reflection.profile.composite, result: face });
  }
  if (relief) {
    // The signed vertical bend in the map follows the capsule's curved ends.
    primitive('feColorMatrix', { in: 'map', type: 'matrix', result: 'normal',
      values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 1 0 0 0' });
    const bevel = primitive('feComponentTransfer', { in: 'normal', result: 'bevel' });
    node('feFuncA', { type: 'table', tableValues: relief.shade.join(' ') }, bevel);
    primitive('feComposite', { in: 'bevel', in2: 'bright', operator: 'in', result: 'contact' });
    primitive('feComposite', { in: 'contact', in2: face, operator: 'over' });
  }
}

let filterCount = 0;

// The lens tiles over a flat flood make the map; the backdrop is displaced
// by it once, or once per color channel by its own share of the bend, the
// three added back together (screen on single channels is a sum). Each
// filter gets an <svg> of its own: adding one to an <svg> that holds others
// can make Chrome reload all their images, and a backdrop naming a filter
// whose images are reloading drops its blur.
function buildFilter(width, height, tiles, split, onScene, blur, localScene, reflection, relief) {
  const id = `liquid-glass-lens-${++filterCount}`;
  const host = node('svg', {
    'aria-hidden': 'true', width: 0, height: 0,
    class: 'glass-lens-defs',
  });
  const filter = node('filter', {
    id, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB', x: 0, y: 0, width, height,
  }, host);
  if (localScene) {
    filter.setAttribute('filterUnits', 'objectBoundingBox');
    filter.setAttribute('primitiveUnits', 'objectBoundingBox');
  }
  const flat = node('feFlood', { 'flood-color': 'rgb(128,128,128)', result: 'flat' }, filter);
  const rects = lensLayout(width, height, tiles.size);
  const pieces = rects.map(([x, y, w, h], index) => node('feImage', {
    href: tiles.urls[index], preserveAspectRatio: 'none', x, y, width: w, height: h, result: `t${index}`,
  }, filter));
  const merge = node('feMerge', { result: 'map' }, filter);
  node('feMergeNode', { in: 'flat' }, merge);
  rects.forEach((_, index) => node('feMergeNode', { in: `t${index}` }, merge));
  // A small paint source can sit anywhere in the viewport. WebKit resolves
  // absolute SVG primitive regions against a different origin on HTML layers.
  // Normalize both axes so one CSS pixel of displacement is isotropic.
  const components = localScene ? node('feComponentTransfer', {in:'map', result:'vectors'}, filter) : null;
  const axes = components ? ['feFuncR','feFuncG'].map(tag => node(tag, {type:'linear'}, components)) : null;
  const preblur = onScene && blur > 0
    ? node('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: blur, result: 'backdrop' }, filter)
    : null;
  const passes = [];
  const pass = () => {
    passes.push({
      el: node('feDisplacementMap', { in: preblur ? 'backdrop' : 'SourceGraphic', in2: localScene ? 'vectors' : 'map', xChannelSelector: 'R', yChannelSelector: 'G', scale: 0 }, filter),
    });
  };
  const frost = relief && !reflection;
  if (split && !frost) {
    ['r', 'g', 'b'].forEach((name, channel) => {
      pass();
      // Keeps this channel and alpha: a 1 on the 4x5 matrix's diagonal.
      const keep = Array.from({ length: 20 }, (_, cell) => Number(cell === channel * 6 || cell === 18)).join(' ');
      node('feColorMatrix', { type: 'matrix', values: keep, result: name }, filter);
    });
    node('feBlend', { in: 'r', in2: 'g', mode: 'screen' }, filter);
    node('feBlend', { in2: 'b', mode: 'screen' }, filter);
  } else if (!frost) {
    pass();
  }
  // WebKit supports displacement of SourceGraphic in a regular CSS filter.
  // Composite the refracted aperture over the original viewport. Keep every
  // displacement primitive bounded to the control, including during resize.
  const region = [merge, ...passes.map(p => p.el)];
  let face = preblur ? 'backdrop' : 'SourceGraphic';
  if (!frost) {
    face = 'sampled';
    filter.lastElementChild.setAttribute('result', face);
  }
  if (reflection || relief) lightSurface(filter, region, face, reflection, relief);
  if (onScene) {
    filter.lastElementChild.setAttribute('result', 'refraction');
    region.push(node('feComposite', { in: 'refraction', in2: 'map', operator: 'in', result: 'aperture' }, filter));
    const output = node('feMerge', {}, filter);
    node('feMergeNode', { in: 'SourceGraphic' }, output);
    node('feMergeNode', { in: 'aperture' }, output);
  }
  document.body.append(host);
  return { id, host, filter, pieces, passes, tiles, onScene, region, flat, preblur, blur, axes, scaleUnit:1 };
}

function placeFilter(lens, width, height, x, y, viewport) {
  const unitX = lens.axes ? viewport.width : 1;
  const unitY = lens.axes ? viewport.height : 1;
  function setRect(node, left, top, w, h) {
    node.setAttribute('x', left / unitX);
    node.setAttribute('y', top / unitY);
    node.setAttribute('width', w / unitX);
    node.setAttribute('height', h / unitY);
  }
  setRect(lens.filter, 0, 0, viewport?.width ?? width, viewport?.height ?? height);
  if (lens.axes) {
    lens.scaleUnit = Math.min(unitX, unitY);
    lens.axes.forEach((axis, i) => {
      const slope = lens.scaleUnit / (i === 0 ? unitX : unitY);
      axis.setAttribute('slope', slope);
      axis.setAttribute('intercept', (1 - slope) / 2);
    });
    lens.preblur?.setAttribute('stdDeviation', [lens.blur / unitX, lens.blur / unitY].join(' '));
  }
  const size = lens.tiles.size;
  // Object-bounding-box SVG images may snap opposite sides of a shared edge
  // to different device pixels. Overlap just the straight slices at each join.
  const overlap = lens.axes ? lens.tiles.overlap : 0;
  if (lens.onScene) {
    if (lens.preblur) {
      const pad = Math.ceil(lens.blur * 4);
      setRect(lens.preblur, x - pad, y - pad, width + 2 * pad, height + 2 * pad);
    }
    for (const primitive of lens.region) setRect(primitive, x, y, width, height);
    setRect(lens.flat, x + size - overlap, y + size - overlap, Math.max(1, width - size * 2) + 2 * overlap, Math.max(1, height - size * 2) + 2 * overlap);
  }
  lensLayout(width, height, size, overlap).forEach(([left, top, w, h], index) => {
    setRect(lens.pieces[index], x + left, y + top, w, h);
  });
}

// ---------- A surface ----------

/*
 * Gives `el` a rim lens in its --glass-lens property and keeps it fitted as
 * the element resizes. Returns { supported, bezel, update(options),
 * refresh(), destroy() }.
 */
export function liquidGlass(el, options = {}, scene = null) {
  let opts = { ...LENS_DEFAULTS, ...options };
  const direct = isLensSupported();
  const onScene = Boolean(!direct && scene && CSS.supports('filter', 'url(#a)'));
  const supported = Boolean(direct || onScene);
  const target = onScene ? scene : el;
  const property = onScene ? 'filter' : opts.property;
  let tracking = false;
  let current = null; // { key, lens, width, height }
  let token = 0;
  let frame = 0;
  let lastChange = 0;
  let settle = 0;
  let observer = null;
  const api = {
    supported,
    onScene,
    bezel: 0,
    update(next = {}) {
      opts = { ...opts, ...next };
      schedule();
    },
    refresh: () => schedule(),
    destroy,
  };
  if (!supported) {
    // Nothing to draw: every call is a no-op.
    api.update = () => {};
    api.refresh = () => {};
    api.destroy = () => {};
    return api;
  }

  function clear() {
    token += 1;
    target.style.removeProperty(property);
    current?.lens.host.remove();
    current = null;
  }

  function setScale(lens, bezel) {
    const scale = 2 * opts.edge * bezel;
    const split = lens.passes.length > 1;
    lens.passes.forEach((p, channel) => {
      const share = split ? 1 + (1 - channel) * opts.dispersion : 1;
      p.el.setAttribute('scale', String(scale * share / lens.scaleUnit));
    });
  }

  async function fit() {
    cancelAnimationFrame(frame);
    frame = 0;
    const bounds = el.getBoundingClientRect();
    const origin = onScene ? scene.getBoundingClientRect() : null;
    if (onScene) opts.layoutScene?.(bounds, origin);
    const x = onScene ? bounds.left - origin.left : 0;
    const y = onScene ? bounds.top - origin.top : 0;
    const width = Math.round(bounds.width);
    const height = Math.round(bounds.height);
    if (!opts.enabled || Math.min(width, height) < (opts.minSize ?? LENS_MIN_PX)) {
      clear();
      return;
    }
    const style = getComputedStyle(el);
    const cssRadius = Number.parseFloat(style.borderTopLeftRadius) || 0;
    const radius = Math.round(Math.min(opts.radius ?? cssRadius, width / 2, height / 2));
    const corner = opts.corner ?? cornerExponent(style.getPropertyValue('corner-top-left-shape'));
    const bezel = Math.min(opts.rim ?? radius, width / 2, height / 2);
    const split = opts.dispersion > 0;
    const blur = onScene ? opts.blur ?? 0 : 0;
    const reflection = opts.rimLight ? {
      profile: opts.rimLight, bevel: opts.bevel, light: opts.light, transfer: opts.rimLight.transmission(opts),
    } : null;
    const relief = opts.brightRelief;
    const lit = reflection || relief;
    const scale = lit ? Math.max(1, Math.min(3, Math.ceil(devicePixelRatio))) : 1;
    const key = `${radius}:${bezel}:${corner.toFixed(3)}:${opts.power.toFixed(3)}:${split}:${blur}:${scale}:${reflection?.bevel}:${reflection?.light}:${reflection?.transfer}:${relief ? [relief.start, relief.full, ...relief.shade].join(',') : ''}`;
    const mine = ++token;
    api.bezel = bezel;
    if (current && (current.width !== width || current.height !== height || current.x !== x || current.y !== y || current.sceneWidth !== origin?.width || current.sceneHeight !== origin?.height)) {
      placeFilter(current.lens, width, height, x, y, origin);
      Object.assign(current, {width, height, x, y, sceneWidth: origin?.width, sceneHeight: origin?.height});
    }
    if (current?.key === key) {
      setScale(current.lens, bezel);
      return;
    }
    const now = performance.now();
    const settling = current && now - lastChange < SETTLE_MS;
    lastChange = now;
    if (settling) {
      setScale(current.lens, bezel);
      clearTimeout(settle);
      settle = setTimeout(schedule, SETTLE_MS);
      return;
    }
    const tiles = await lensTiles(radius, bezel, corner, opts.power, reflection, scale, lit ? 1 / scale : 0);
    if (mine !== token) return;
    const lens = buildFilter(width, height, tiles, split, onScene, blur, onScene && opts.localScene, reflection, relief);
    placeFilter(lens, width, height, x, y, origin);
    setScale(lens, bezel);
    const previous = current;
    current = { key, lens, width, height, x, y, sceneWidth: origin?.width, sceneHeight: origin?.height };
    target.style.setProperty(property, `url(#${lens.id})`);
    // Let the new filter draw before the old one goes.
    if (previous) requestAnimationFrame(() => requestAnimationFrame(() => previous.lens.host.remove()));
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(fit);
  }

  // Width changes notify ResizeObserver. Keyboard inset transitions can move
  // the lens without resizing it, so sample its position until they finish.
  let motionFrame = 0;
  const followPosition = () => {
    if (!tracking) return;
    fit();
    motionFrame = requestAnimationFrame(followPosition);
  };
  function transition(event) {
    if (event.target !== el || event.propertyName !== 'bottom') return;
    tracking = event.type === 'transitionrun';
    cancelAnimationFrame(motionFrame);
    if (tracking) followPosition();
    else schedule();
  }
  const transitions = ['transitionrun', 'transitionend', 'transitioncancel'];
  if (onScene) {
    for (const type of transitions) el.addEventListener(type, transition);
    window.visualViewport?.addEventListener('scroll', schedule);
    window.visualViewport?.addEventListener('resize', schedule);
  }
  if (opts.rimLight || opts.brightRelief) window.addEventListener('resize', schedule);
  observer = new ResizeObserver(fit);
  if (onScene) observer.observe(scene);
  observer.observe(el);

  function destroy() {
    tracking = false;
    cancelAnimationFrame(motionFrame);
    if (onScene) {
      for (const type of transitions) el.removeEventListener(type, transition);
      window.visualViewport?.removeEventListener('scroll', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
    }
    window.removeEventListener('resize', schedule);
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(settle);
    clear();
  }

  return api;
}

export function releaseGlassMaps() { tileCache.clear(); }
