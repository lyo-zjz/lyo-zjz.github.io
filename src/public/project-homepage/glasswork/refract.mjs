/* Adapted from Kubai Glasswork, commit 4f0b6744b898b3a9b98fbd913ab24fdb83c53162.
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

*/
// Both profiles use the measured Clear colour transfer. Native owns the
// radius-following lens calibrated on the VueLibre search control.
const clearTransmission = Object.freeze({
  tint: '#ffffff', ink: '#15151b', opacity: 12.5,
  saturate: 1.11, brightness: 1.09, contrast: 1,
  dispersion: 0, light: .8, bevel: 1.5,
});
export const clearMaterial = Object.freeze({
  ...clearTransmission, blur: 1, rim: 22, edge: .9, power: 2, shadow: 18,
});
export const nativeMaterial = Object.freeze({
  ...clearTransmission, blur: 1.3, rim: 'auto', edge: 1, power: 4, shadow: 0,
});

export function materialOptics(state, height) {
  const {rim,edge,power,blur,saturate,brightness,contrast,dispersion,radius,bevel,light,opacity,tint} = state;
  const rgb = tint.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255);
  const alpha = opacity / 100;
  // Native Regular has a stronger midtone response on larger surfaces.
  // A near-clear, low-blur material transmits the same colour at either size.
  const scattering = Math.min(1,blur/14) * Math.min(1,alpha/.52);
  const extent = Math.max(0,Math.min(1,(height-64)/116));
  const density = alpha + (1-alpha)*.04*extent*scattering;
  const toneLift = scattering*(.045 + .175*extent);
  return {rim: rim === 'auto' ? null : rim,edge,power,blur,saturate,brightness,contrast,dispersion,radius,bevel,light,toneLift,tint:[...rgb,density]};
}
// Larger native panels cast a broader shadow than compact capsules.
export function surfaceShadow({light, bevel, shadow}, height) {
  const elevation = Math.max(0, Math.min(1, (height - 64) / 116));
  const opacity = shadow / 100 * (.12 + .88 * elevation);
  const contact = Math.min(1, bevel / 1.5) * light;
  const outline = `0 0 0 .5px rgb(0 0 0 / ${contact * .25})`;
  const bevelShade = `inset 0 ${bevel * 3}px ${bevel * 6}px rgb(0 0 0 / ${contact * .035})`;
  const reflection = `inset 0 ${bevel * .7}px 1px rgb(255 255 255 / ${contact})`;
  // CSS renders the edge when used alone. WebGL supplies its curved profile.
  const edge = `var(--glass-edge, ${reflection}, ${bevelShade}, ${outline})`;
  return `${edge}, 0 ${3 + 4 * elevation}px ${12 + 24 * elevation}px rgb(0 0 0 / ${opacity})`;
}

// Factor a neutral tint into standard CSS filters so saturation takes effect
// before final display clipping even when WebGL is unavailable.
export function cssBackdrop(s, optics) {
  const [red, green, blue, alpha] = optics.tint;
  const gain = (1 - alpha) * s.brightness + 2 * alpha * red;
  const slope = (1 - alpha) * s.brightness * s.contrast;
  if (red === green && green === blue && gain >= 1 && slope <= gain) {
    return {opacity:0, filter:`blur(${s.blur}px) contrast(${slope/gain}) saturate(${s.saturate}) brightness(${gain})`};
  }
  return {opacity:alpha, filter:`blur(${s.blur}px) saturate(${s.saturate}) contrast(${s.contrast}) brightness(${s.brightness})`};
}

// The two measured falloffs describe the Clear lip in units of bevel width.
const clearLip = { narrow: 2.1, broad: .6, broadWeight: .32, base: .36, gain: .15 };
export function clearReflection(depth, channel) {
  return (clearLip.base + clearLip.gain * channel) *
    (Math.exp(-clearLip.narrow * depth) + clearLip.broadWeight * Math.exp(-clearLip.broad * depth));
}

// Encode directional light in the displacement map's spare blue channel.
// Its neutral value (128) leaves the transmitted backdrop untouched. Positive
// values add reflected light to the already tinted backdrop.
const rimRange = 100;
const nativeLip = {base: .34, gain: .45};
export const nativeRim = Object.freeze({
  brightRelief: {
    start: .74, full: .95,
    // Opacity around the bevel, from the lower lip through the face to the upper lip.
    shade: [0, .16, .12, .055, .018, .012, .016, .026, .042, .070, 0],
  },
  sample(x, y, radius, scale, bevel, light) {
    const dx = Math.max(0, radius - x);
    const dy = Math.max(0, radius - y);
    const curve = Math.hypot(dx, dy);
    const depth = curve ? radius - curve : Math.min(x, y);
    const vertical = curve ? (dy / curve) ** 2 : Number(y < x);
    const t = Math.max(0, depth) / bevel;
    // SwiftUI Clear has a one-point bright lip and a broader exponential tail.
    const lipCoverage = Math.max(0, Math.min(1, .5 + (bevel * 2 / 3 - depth) * scale));
    const glint = Math.max(0, 1 - 1.2 * t) * lipCoverage + .4 * Math.exp(-.85 * t);
    // Integrate the half-pixel contact at the ends over a device pixel.
    const contact = Math.max(0, Math.min(1, .5 + (.5 - depth) * scale));
    return Math.round(128 + rimRange * light * (vertical * glint - (1 - vertical) * contact));
  },
  transmission({tint, saturate, brightness, contrast}) {
    const density = tint[3];
    const slope = (1 - density) * brightness * contrast;
    const rows = tint.slice(0, 3).flatMap((channel, i) => [
      ...[.213, .715, .072].map((weight, j) => slope * ((1 - saturate) * weight + (i === j ? saturate : 0))),
      0, density * channel + (1 - density) * brightness * (1 - contrast) / 2,
    ]);
    return [...rows, 0, 0, 0, 1, 0].join(' ');
  },
  // feComposite arithmetic computes c + (base + gain * c) * signedLight.
  composite: {
    k1: nativeLip.gain * 255 / rimRange, k2: 1 - nativeLip.gain * 128 / rimRange,
    k3: nativeLip.base * 255 / rimRange, k4: -nativeLip.base * 128 / rimRange,
  },
});

/*
 * The glass's backdrop drawn in WebGL, for browsers that can't put an SVG
 * filter in backdrop-filter (Safari and every browser on iOS, Firefox).
 *
 * One canvas lies over the wallpaper and under the glass. It draws the
 * wallpaper again inside each glass surface only, as the material would
 * show it: the rim bending the scene inward (the same curve as lens.js:
 * the edge looks edge x rim x (1 - d / rim) ^ power inward), red bent a
 * little further than blue, then blur, saturation, contrast and
 * brightness. The shader integrates the directional inner reflection and
 * subpixel outer rim. The shader mixes tint before display clipping. The DOM supplies shadow and ink.
 *
 *   const refraction = createRefraction(canvas, { source, surfaces });
 *   refraction.wake();   // present the updated surface
 *
 * source() returns the wallpaper element to draw (a video, an image or a
 * canvas), whether it moves, and whether something else says when it has
 * a new frame (frame(), for a canvas drawn elsewhere); surfaces() returns,
 * for each glass surface, its box in the canvas's CSS pixels and how to
 * draw it.
 *
 * It draws when the wallpaper has a new frame, so the glass never lags the
 * wallpaper around it: a video's own frames (requestVideoFrameCallback),
 * or frame() for a canvas. A static source draws once, synchronously with its DOM surface.
 * Moving sources retain their frame-driven lifecycle.
 */

const MAX = 8;

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform highp sampler2D uTex;
uniform vec2 uRes;
uniform float uScale;
uniform vec4 uCover;
uniform int uCount;
uniform vec4 uRect[${MAX}];
uniform vec4 uShape[${MAX}];
uniform vec4 uTone[${MAX}];
uniform vec4 uTint[${MAX}];
uniform vec4 uMore[${MAX}];
out vec4 outColor;

// Signed distance to a rounded box (negative inside).
float box(vec2 p, vec2 hb, float r) {
  vec2 q = abs(p) - hb + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// The wallpaper at a point in CSS pixels, laid out as object-fit: cover.
vec3 scene(vec2 p, float lod) {
  return textureLod(uTex, clamp(p * uCover.xy + uCover.zw, 0.0, 1.0), lod).rgb;
}

// A symmetric Gaussian with area-filtered taps. Smaller mip footprints
// preserve the stroke density of type and rules on otherwise white paper.
vec3 blurred(vec2 p, float radius) {
  float density = float(textureSize(uTex, 0).x) * uCover.x;
  float footprint = max(1.0 / uScale, radius * 0.65);
  float lod = max(0.0, log2(footprint * density));
  if (radius < 0.6) return scene(p, lod);
  const float weight[5] = float[5](0.0625, 0.25, 0.375, 0.25, 0.0625);
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 5; ++y) {
    for (int x = 0; x < 5; ++x) {
      vec2 offset = vec2(float(x - 2), float(y - 2)) * radius;
      sum += weight[x] * weight[y] * scene(p + offset, lod);
    }
  }
  return sum;
}

vec3 saturateBy(vec3 c, float s) {
  return vec3(
    (0.213 + 0.787 * s) * c.r + (0.715 - 0.715 * s) * c.g + (0.072 - 0.072 * s) * c.b,
    (0.213 - 0.213 * s) * c.r + (0.715 + 0.285 * s) * c.g + (0.072 - 0.072 * s) * c.b,
    (0.213 - 0.213 * s) * c.r + (0.715 - 0.715 * s) * c.g + (0.072 + 0.928 * s) * c.b);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale;
  vec4 composite = vec4(0.0);
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uCount) break;
    vec4 rect = uRect[i];
    vec2 hb = rect.zw * 0.5;
    vec2 local = p - rect.xy - hb;
    float radius = min(uShape[i].x, min(hb.x, hb.y));
    float d = box(local, hb, radius);
    if (d > 0.5 + 0.5 / uScale) continue;
    // Inward, across the rim.
    float e = 0.5;
    vec2 grad = vec2(
      box(local + vec2(e, 0.0), hb, radius) - box(local - vec2(e, 0.0), hb, radius),
      box(local + vec2(0.0, e), hb, radius) - box(local - vec2(0.0, e), hb, radius));
    vec2 inward = -grad / max(length(grad), 1e-5);
    float rim = uShape[i].y;
    float depth = clamp(-d / max(rim, 0.00001), 0.0, 1.0);
    float amount = uShape[i].z * rim * pow(1.0 - depth, uShape[i].w);
    float split = uMore[i].x;
    vec4 tone = uTone[i];
    vec3 c;
    if (amount * split > max(0.05 / uScale, tone.x * 0.015)) {
      c.r = blurred(p + inward * amount * (1.0 + split), tone.x).r;
      c.g = blurred(p + inward * amount, tone.x).g;
      c.b = blurred(p + inward * amount * (1.0 - split), tone.x).b;
    } else {
      c = blurred(p + inward * amount, tone.x);
    }
    c = saturateBy(c, tone.y);
    c = (c - 0.5) * tone.z + 0.5;
    c *= tone.w;
    c += uMore[i].w * c * (1.0 - clamp(c,-1.0,1.0));
    // The lip reflects a directional light field even on a uniform source.
    // Opposing faces have different reflection widths around the rounded edge.
    float bevel = uMore[i].y;
    float light = uMore[i].z * smoothstep(0.0, 0.6, bevel);
    float t = max(0.0, -d) / max(bevel, 0.05);
    float sky = max(inward.y, 0.0);
    float side = abs(inward.x);
    float fromUpperBand = (t - 6.0) / 4.8;
    float upperBand = exp(-fromUpperBand * fromUpperBand);
    float sideBand = exp(-pow(t / 5.0, 2.0));
    float clarity = 1.0 - smoothstep(0.13,0.52,uTint[i].a);
    float reflection = (1.0 - clarity) * (sky * upperBand + side * sideBand);
    c *= 1.0 - 0.048 * light * reflection;
    float glint = (0.18 + 0.82 * abs(inward.y)) * exp(-t * 2.8);
    c = mix(c, vec3(1.0), glint * light * (1.0 - clarity));
    // Saturation can push channels below zero or above one. They still
    // contribute to the optical mixture until it reaches the display.
    c = mix(c, uTint[i].rgb, uTint[i].a);
    // Clear glass has a narrow additive reflection on both axial edges.
    float specular = clarity * light * inward.y * inward.y;
    c += specular * (${clearLip.base} + ${clearLip.gain} * clamp(c,0.0,1.0)) * (exp(-${clearLip.narrow}*t) + ${clearLip.broadWeight}*exp(-${clearLip.broad}*t));
    c = clamp(c, 0.0, 1.0);
    float a = clamp(0.5 - d * uScale, 0.0, 1.0);
    // Integrate the subpixel outer edge separately from the glass face.
    float outside = clamp(0.5 - (d - 0.5) * uScale, 0.0, 1.0) - a;
    float outline = mix(0.14 * (1.0 - clarity), 0.43, side * side) * light;
    // Surfaces arrive front to back. At a nested capsule's antialiased
    // rim the remaining coverage belongs to the glass underneath.
    composite += (1.0 - composite.a) * vec4(c * a, a + outside * outline);
    if (composite.a >= 1.0) break;
  }
  outColor = composite;
}`;

// How long a wake keeps drawing every display frame (a glide, a drag).
const AWAKE_MS = 800;

export function createRefraction(canvas, { source, surfaces }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const compile = (type, text) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { const error = gl.getShaderInfoLog(shader); gl.deleteShader(shader); throw new Error(error); }
    return shader;
  };
  const program = gl.createProgram();
  const shaders = [];
  try {
    shaders.push(compile(gl.VERTEX_SHADER, VERT));
    shaders.push(compile(gl.FRAGMENT_SHADER, FRAG));
    for (const shader of shaders) gl.attachShader(program, shader);
    gl.bindAttribLocation(program, 0, 'aPos');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  } catch (error) {
    gl.deleteProgram(program);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    throw error;
  } finally { for (const shader of shaders) gl.deleteShader(shader); }
  gl.useProgram(program);
  const at = (name) => gl.getUniformLocation(program, name);
  const u = {
    res: at('uRes'), scale: at('uScale'), cover: at('uCover'), count: at('uCount'),
    rect: at('uRect'), shape: at('uShape'), tone: at('uTone'), more: at('uMore'), tint: at('uTint'),
  };

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const rect = new Float32Array(MAX * 4);
  const shape = new Float32Array(MAX * 4);
  const tone = new Float32Array(MAX * 4);
  const more = new Float32Array(MAX * 4);
  const tint = new Float32Array(MAX * 4);

  let enabled = false;
  let destroyed = false;
  let frame = 0;
  let awakeUntil = 0;
  let hooked = null; // the video whose frames draw the glass
  let uploaded = null; // the still source last uploaded
  let failed = false;

  // A frame of the wallpaper into the texture: every frame for one that
  // moves, once for a still one. A wallpaper from another site without
  // CORS can't be read, and the page falls back to the CSS glass.
  function upload(el, moving) {
    if (!moving && uploaded === el) return true;
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
      gl.generateMipmap(gl.TEXTURE_2D);
      uploaded = el;
      return true;
    } catch {
      return false;
    }
  }

  // fresh: the wallpaper has a new frame, so upload it even if it isn't
  // playing (a paused video that was seeked).
  function draw(fresh = false) {
    const { el, moving } = source() || {};
    const width = el && (el.videoWidth || el.naturalWidth || el.width);
    const height = el && (el.videoHeight || el.naturalHeight || el.height);
    const ready = width && height && !(el.readyState !== undefined && el.readyState < 2);
    if (!ready) return;
    if (!upload(el, moving || fresh)) {
      failed = true;
      canvas.dispatchEvent(new Event('refractionfailed'));
      return;
    }
    const scale = Math.min(devicePixelRatio || 1, 2);
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    const w = Math.max(1, Math.round(cssWidth * scale));
    const h = Math.max(1, Math.round(cssHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    // object-fit: cover, centred.
    const cover = Math.max(cssWidth / width, cssHeight / height);
    const dw = width * cover;
    const dh = height * cover;
    const list = surfaces().slice(0, MAX);
    list.forEach((s, i) => {
      rect.set([s.x, s.y, s.w, s.h], i * 4);
      shape.set([s.radius, s.rim, s.edge, s.power], i * 4);
      tone.set([s.blur, s.saturate, s.contrast, s.brightness], i * 4);
      more.set([s.dispersion, s.bevel, s.light, s.toneLift], i * 4);
      tint.set(s.tint, i * 4);
    });
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u.res, w, h);
    gl.uniform1f(u.scale, scale);
    gl.uniform4f(u.cover, 1 / dw, 1 / dh, -(cssWidth - dw) / 2 / dw, -(cssHeight - dh) / 2 / dh);
    gl.uniform1i(u.count, list.length);
    gl.uniform4fv(u.rect, rect);
    gl.uniform4fv(u.shape, shape);
    gl.uniform4fv(u.tone, tone);
    gl.uniform4fv(u.more, more);
    gl.uniform4fv(u.tint, tint);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Each new frame of a playing video draws the glass, in step with it.
  function hookVideo(video) {
    if (hooked === video || !video.requestVideoFrameCallback) return;
    hooked = video;
    const onFrame = () => {
      if (hooked !== video || !enabled) return;
      draw(true);
      video.requestVideoFrameCallback(onFrame);
    };
    video.requestVideoFrameCallback(onFrame);
  }

  function loop(now) {
    frame = 0;
    if (!enabled || destroyed || failed || document.hidden) return;
    const src = source();
    const video = src?.el?.tagName === 'VIDEO' && src.el.requestVideoFrameCallback ? src.el : null;
    if (video) hookVideo(video);
    else hooked = null;
    // Moving wallpapers that say when they have a frame draw then; the rest
    // (a video without frame callbacks) draw on every display frame.
    const timed = Boolean(video) || src?.external;
    const awake = now < awakeUntil;
    if (awake || (src?.moving && !timed)) draw();
    if (awake || (src?.moving && !timed)) frame = requestAnimationFrame(loop);
  }

  function wake() {
    if (destroyed || failed || document.hidden) return;
    if (!source()?.moving) {
      if (enabled) draw();
      return;
    }
    awakeUntil = performance.now() + AWAKE_MS;
    if (!frame && enabled) frame = requestAnimationFrame(loop);
  }

  document.addEventListener('visibilitychange', wake);

  return {
    get failed() {
      return failed;
    },
    setEnabled(on) {
      if (destroyed) return;
      enabled = on;
      if (!on) { cancelAnimationFrame(frame); frame = 0; hooked = null; }
      canvas.hidden = !on;
      if (on) {
        failed = false;
        uploaded = null;
        wake();
      }
    },
    // The wallpaper (a canvas drawn elsewhere) has a new frame.
    frame() {
      if (enabled && !document.hidden) draw(true);
    },
    // A new wallpaper: upload it afresh.
    reset() {
      uploaded = null;
      failed = false;
      wake();
    },
    wake,
    destroy() {
      if (destroyed) return;
      destroyed = true; enabled = false; hooked = null;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', wake);
      gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.hidden = true;
    },
  };
}
