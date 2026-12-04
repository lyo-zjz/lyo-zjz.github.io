// Cartofolio's MapPinRenderToken, MapPinShadowDensityToken and MapLayoutAwareRegionToken.
// Coordinates use [longitude, latitude], distances use kilometers, and screen units are CSS pixels.
export const pinSize = 29.59375 * 0.88;
export const containerSize = 44 * 0.88;
export const chinaBounds = [
  [73.4, 3.5],
  [135.2, 53.6],
];
const nationalCenter = [118.5, 30.75];
const radians = Math.PI / 180;
// CoordinateTransforms.gcj02Coordinate(fromWgs84:) from the app's location provider.
export function gcjPosition(lon, lat) {
  if (lon < 72.004 || lon > 137.8347 || lat < 0.8293 || lat > 55.8271) return [lon, lat];
  const x = lon - 105,
    y = lat - 35,
    root = Math.sqrt(Math.abs(x));
  const wave = (n) => Math.sin(Math.PI * n);
  const shared = 20 * (wave(6 * x) + wave(2 * x));
  const dLat =
    -100 +
    2 * x +
    3 * y +
    0.2 * y * y +
    0.1 * x * y +
    0.2 * root +
    ((shared + 20 * wave(y) + 40 * wave(y / 3) + 160 * wave(y / 12) + 320 * wave(y / 30)) * 2) / 3;
  const dLon =
    300 +
    x +
    2 * y +
    0.1 * x * x +
    0.1 * x * y +
    0.1 * root +
    ((shared + 20 * wave(x) + 40 * wave(x / 3) + 150 * wave(x / 12) + 300 * wave(x / 30)) * 2) / 3;
  const axis = 6378245,
    eccentricity = 0.006693421622965943;
  const phi = lat * radians,
    magic = 1 - eccentricity * Math.sin(phi) ** 2;
  return [
    lon + (dLon * Math.sqrt(magic)) / (axis * Math.cos(phi) * radians),
    lat + (dLat * magic * Math.sqrt(magic)) / (axis * (1 - eccentricity) * radians),
  ];
}
export function distance(a, b) {
  const halfLat = ((b[1] - a[1]) * radians) / 2,
    halfLon = ((b[0] - a[0]) * radians) / 2;
  const h =
    Math.sin(halfLat) ** 2 + Math.cos(a[1] * radians) * Math.cos(b[1] * radians) * Math.sin(halfLon) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
}
function average(points) {
  const total = points.reduce(([x, y], p) => [x + p[0], y + p[1]], [0, 0]);
  return total.map((v) => v / points.length);
}
function denseCenter(points, diameter) {
  let best = [],
    bestDistance = Infinity;
  for (const start of points) {
    const members = [];
    let total = 0;
    for (const p of points) {
      const d = distance(start, p);
      if (d <= diameter / 2) {
        members.push(p);
        total += d;
      }
    }
    if (members.length > best.length || (members.length === best.length && total < bestDistance - 0.001)) {
      best = members;
      bestDistance = total;
    }
  }
  return average(best);
}
const shanghaiCamera = { center: [121.4718, 31.2233], km: 5.8 };
const diningRegions = {
  shanghai: [shanghaiCamera.center, shanghaiCamera.km],
  'hong-kong': [[114.168, 22.293], 7],
  macau: [[113.5628, 22.1495], 3.6],
  taizhou: [[121.416215, 28.660445], 18],
  wenzhou: [[120.71, 28.01], 15],
};
export function regionCamera(tab, city, places) {
  if (!city) return tab === 'dining' ? { bounds: chinaBounds } : { center: nationalCenter, km: 760 };
  if (tab === 'dining' && diningRegions[city]) {
    const [center, km] = diningRegions[city];
    return { center, km };
  }
  if (tab === 'culture' && city === 'beijing')
    return { center: [116.407396, 39.9042], km: 5.6 * 0.94, offsetY: 135 };
  if (city === 'shanghai') return { center: shanghaiCamera.center, km: shanghaiCamera.km };
  const points = places.map((p) => p.position).filter(Array.isArray);
  if (!points.length) return null;
  if (tab === 'dining')
    return { center: average(points), km: ['beijing', 'chengdu', 'guangzhou'].includes(city) ? 10 : 6 };
  const km = { macau: 1, 'hong-kong': 2, beijing: 6, tianjin: 6, chongqing: 6 }[city] || 30;
  return { center: denseCenter(points, km), km };
}
export function cameraForFocus({ center, km, offsetY = 0 }, view) {
  const { width, height, top, right, bottom } = view;
  const scaleWidth = Math.max(1, right * (width <= 760 ? 0.92 : 1));
  const lonPerPixel = km / (111.32 * Math.max(0.2, Math.cos(center[1] * radians)) * scaleWidth);
  const zoom = Math.min(20, Math.max(3.8, Math.log2(360 / (256 * lonPerPixel))));
  const lonStep = 360 / (256 * 2 ** zoom);
  const x = right / 2,
    y = (top + bottom) / 2 + offsetY;
  const mercator = Math.asinh(Math.tan(center[1] * radians));
  return {
    zoom,
    center: [
      center[0] + (width / 2 - x) * lonStep,
      Math.atan(Math.sinh(mercator + (y - height / 2) * lonStep * radians)) / radians,
    ],
  };
}
export function cameraDuration(from, to, oldZoom, zoom) {
  const progress = Math.min(1, Math.max(Math.sqrt(distance(from, to) / 900), Math.abs(zoom - oldZoom) / 5));
  return 420 * (1 + progress * 2.2);
}
export function spatialIndex(places) {
  const cells = new Map();
  places.forEach((p, i) => {
    if (!Array.isArray(p.position)) return;
    const key = p.position.map(Math.floor).join(',');
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  });
  return (sw, ne) => {
    const west = Math.floor(sw[0]),
      east = Math.floor(ne[0]),
      south = Math.floor(sw[1]),
      north = Math.floor(ne[1]);
    if (places.length <= 72 || (east - west + 1) * (north - south + 1) > 4096) return places;
    const ids = [];
    for (let x = west; x <= east; x++)
      for (let y = south; y <= north; y++) {
        const bucket = cells.get(x + ',' + y);
        if (bucket) ids.push(...bucket);
      }
    return ids.sort((a, b) => a - b).map((i) => places[i]);
  };
}
export function visiblePins(places, project, width, height, density) {
  const limit = Math.max(36, Math.min(96, Math.floor((width * height) / (containerSize * 1.9) ** 2)));
  const candidates = [];
  for (const [i, place] of places.entries()) {
    if (!place.position) continue;
    const [x, y] = project(place.position);
    if (!(x >= 0 && x < width && y >= 0 && y < height)) continue;
    const [lon, lat] = place.position;
    const seed =
      Math.imul(Math.round(lat * 100000), 73856093) ^
      Math.imul(Math.round(lon * 100000), 19349663) ^
      Math.imul(i, 83492791);
    candidates.push({ place, x, y, penalty: 0, jitter: ((seed & 1023) / 1024 - 0.5) * 0.35 });
    if (density && candidates.length >= Math.max(144, 3 * limit)) break;
  }
  if (!density || candidates.length <= limit) return candidates;
  const chosen = [],
    windowSize = Math.ceil(limit * 1.5),
    squaredRadius = (containerSize * 1.85) ** 2;
  while (chosen.length < limit) {
    let best = 0,
      score = Infinity;
    for (let i = 0; i < Math.min(candidates.length, windowSize); i++) {
      const c = candidates[i],
        s = i + c.penalty + c.jitter;
      if (s < score) {
        score = s;
        best = i;
      }
    }
    const [next] = candidates.splice(best, 1);
    chosen.push(next);
    for (const c of candidates) {
      const d = (c.x - next.x) ** 2 + (c.y - next.y) ** 2;
      if (d < squaredRadius) c.penalty += 8 * (1 - d / squaredRadius) ** 2;
    }
  }
  return chosen;
}
export function shadowScales(items) {
  const radius = pinSize * 0.72,
    buckets = new Map();
  const key = (x, y) => x + ',' + y;
  for (const item of items) {
    const k = key(Math.floor(item.x / radius), Math.floor(item.y / radius));
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(item);
  }
  return items.map((item) => {
    const col = Math.floor(item.x / radius),
      row = Math.floor(item.y / radius);
    let count = 0;
    for (let x = col - 1; x <= col + 1; x++)
      for (let y = row - 1; y <= row + 1; y++) {
        for (const other of buckets.get(key(x, y)) || []) {
          const t = Math.max(0, 1 - ((item.x - other.x) ** 2 + (item.y - other.y) ** 2) / radius ** 2);
          count += t * t * (3 - 2 * t);
        }
      }
    const opacity = 0.14 + (0.06 * (Math.min(5, count) - 1)) / 4;
    return Math.min(1, (1 - (1 - opacity) ** (1 / Math.max(1, count))) / 0.14);
  });
}
