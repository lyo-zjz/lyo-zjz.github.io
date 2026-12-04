import { markerArt } from '/vuelibre/cartofolio/chinois/artwork.mjs?ui=f20bab06a84464f2b317';

import {
  pinSize,
  chinaBounds,
  regionCamera,
  cameraForFocus,
  cameraDuration,
  gcjPosition,
  spatialIndex,
  visiblePins,
  shadowScales,
} from '/vuelibre/cartofolio/chinois/map-policy.mjs?ui=f20bab06a84464f2b317';

const style = 'amap://styles/653152ed110317541d8e1dabfa110aae';

async function loadSDK() {
  const response = await fetch('/vuelibre/cartofolio/chinois/amap-config.json');
  if (!response.ok) throw Error('Map config unavailable');
  const { key } = await response.json();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const url = new URL('https://webapi.amap.com/maps');
    url.search = new URLSearchParams({ v: '2.0', key });
    const timeout = setTimeout(() => reject(Error('Map unavailable')), 20000);
    script.src = url;
    script.onload = () => {
      clearTimeout(timeout);
      window.AMap?.Map ? resolve(window.AMap) : reject(Error('Map unavailable'));
    };
    script.onerror = () => {
      clearTimeout(timeout);
      reject(Error('Map unavailable'));
    };
    document.head.append(script);
  });
}

function face(place, mode) {
  const pin = document.createElement('span');
  pin.className = 'map-pin';
  pin.title = place.name;
  const art = markerArt(place, mode);
  pin.style.setProperty('--pin-fill', art.color);
  if (place.tab === 'culture') pin.style.setProperty('--pin-wash', '#ffffff3d');
  if (place.guide === 'black-pearl') pin.style.setProperty('--pin-border', '#d9bf92a0');
  if (art.symbol) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sf-fill pin-symbol');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.width = svg.style.height = art.scale * pinSize + 'px';
    svg.style.transform = 'translate(' + (art.dx || 0) * pinSize + 'px,' + (art.dy || 0) * pinSize + 'px)';
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + art.symbol);
    svg.append(use);
    pin.append(svg);
  } else if (art.src) {
    const image = document.createElement('img');
    image.alt = '';
    image.src = art.src;
    image.style.width = image.style.height = art.scale * pinSize + 'px';
    image.style.transform = 'translate(' + (art.dx || 0) * pinSize + 'px,' + (art.dy || 0) * pinSize + 'px)';
    if (art.white) image.style.filter = 'brightness(0) invert(1)';
    pin.append(image);
  } else pin.textContent = art.glyph || place.name.slice(0, 2);
  return pin;
}

export async function openMap(element, onSelect, onPreview, onViewport) {
  const AMap = await loadSDK();
  const coordinates = (value) => [value.getLng(), value.getLat()];
  const map = new AMap.Map(element, {
    center: [121.4718, 31.2233],
    zoom: 14.5,
    viewMode: '2D',
    mapStyle: style,
    features: ['bg', 'road'],
    showIndoorMap: false,
    isHotspot: false,
    zooms: [3.8, 20],
    pitchEnable: false,
    rotateEnable: false,
    resizeEnable: true,
  });
  map.setLimitBounds(new AMap.Bounds(...chinaBounds));
  const chrome = document.querySelector('.chrome'),
    directory = document.querySelector('.directory');
  const pins = new Map();
  let places = [],
    byKey = new Map(),
    candidates = spatialIndex([]),
    context = {},
    selectedKey;
  let allCandidates = spatialIndex([]),
    gesture = false,
    settleTimer;
  let density = false,
    batchTimer,
    viewportTimer,
    showcaseMountTimer,
    showcaseMode = false,
    lastDraw = 0,
    lastTarget;
  const showcaseLayers = new Map();
  const snapshot = () => ({ center: coordinates(map.getCenter()), zoom: map.getZoom() });
  function waveDelay(x, y, width, height) {
    const progress = Math.max(0, Math.min(1, (x / Math.max(1, width)) * 0.78 + (y / Math.max(1, height)) * 0.22));
    return Math.round(progress * 180) + 'ms';
  }
  function view() {
    const width = element.clientWidth,
      height = element.clientHeight;
    const mapRect = element.getBoundingClientRect();
    const scaleX = width && mapRect.width ? mapRect.width / width : 1;
    const scaleY = height && mapRect.height ? mapRect.height / height : 1;
    const rect = directory.getBoundingClientRect();
    const showcase = document.documentElement?.dataset?.embed === 'showcase';
    const side = showcase || matchMedia('(min-width:761px), (max-width:960px) and (max-height:520px)').matches;
    return {
      width,
      height,
      top: Math.max(0, (chrome.getBoundingClientRect().bottom - mapRect.top) / scaleY),
      right: side ? Math.max(0, (rect.left - mapRect.left) / scaleX) : width,
      bottom: !side ? Math.min(height, (rect.top - mapRect.top) / scaleY) : height,
    };
  }
  function move(to, immediate = false) {
    if (!to) return;
    gesture = false;
    clearTimeout(settleTimer);
    const from = snapshot();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    map.setZoomAndCenter(
      to.zoom,
      to.center,
      immediate || reduced,
      cameraDuration(from.center, to.center, from.zoom, to.zoom),
    );
  }
  function apply(target, immediate = false) {
    lastTarget = target;
    if (!target) return;
    if (target.bounds) {
      const frame = view();
      const bounds = new AMap.Bounds(...target.bounds);
      map.setBounds(bounds, immediate, [
        frame.top,
        frame.width - frame.right,
        frame.height - frame.bottom,
        0,
      ]);
    } else move(cameraForFocus(target, view()), immediate);
  }
  function reset(immediate = false) {
    apply(regionCamera(context.tab, context.city, places), immediate);
  }
  function updateSelection(item) {
    if (!item) return;
    const active = item.place.key === selectedKey;
    item.marker.setzIndex(active ? 90000 : 25);
    item.pin.toggleAttribute('data-active', active);
    const existing = item.pin.querySelector('.pin-label');
    if (!active) {
      existing?.remove();
      return;
    }
    if (existing) return;
    const label = document.createElement('button');
    label.className = 'pin-label';
    label.textContent = item.place.name;
    label.setAttribute('aria-label', 'Open details for ' + item.place.name);
    label.onclick = (e) => {
      e.stopPropagation();
      onPreview(item.place);
    };
    item.pin.append(label);
  }
  function create(place) {
    const pin = face(place, context.mode);
    const marker = new AMap.Marker({
      position: place.position,
      anchor: 'bottom-center',
      content: pin,
      bubble: false,
      zIndex: 25,
    });
    marker.on('click', () => (selectedKey === place.key ? onPreview(place) : onSelect(place.key)));
    const item = { place, pin, marker };
    pins.set(place.key, item);
    updateSelection(item);
    return item;
  }
  function project(position) {
    const pixel = map.lngLatToContainer(position);
    return [pixel.getX(), pixel.getY()];
  }
  function draw() {
    if (showcaseMode) return;
    clearTimeout(viewportTimer);
    viewportTimer = undefined;
    clearTimeout(batchTimer);
    lastDraw = performance.now();
    const bounds = map.getBounds();
    if (!bounds || !element.clientWidth) return;
    const rows = visiblePins(
      candidates(coordinates(bounds.getSouthWest()), coordinates(bounds.getNorthEast())),
      project,
      element.clientWidth,
      element.clientHeight,
      density,
    );
    const keep = new Set(rows.map(({ place }) => place.key));
    const selected = byKey.get(selectedKey);
    if (selected?.position && !keep.has(selectedKey)) {
      const [x, y] = project(selected.position);
      rows.unshift({ place: selected, x, y });
      keep.add(selectedKey);
    }
    for (const [key, item] of pins) {
      if (keep.has(key) || item.removing) continue;
      item.pin.dataset.leaving = '';
      item.removing = setTimeout(() => {
        map.remove(item.marker);
        pins.delete(key);
      }, 340);
    }
    const shadows = shadowScales(rows);
    function batch(first, count) {
      const add = [];
      for (let i = first; i < Math.min(first + count, rows.length); i++) {
        const { place } = rows[i];
        let item = pins.get(place.key);
        if (!item) {
          item = create(place);
          add.push(item.marker);
        }
        clearTimeout(item.removing);
        item.removing = null;
        item.pin.removeAttribute('data-leaving');
        item.pin.style.setProperty('--shadow-alpha', String(0.16 * shadows[i]));
      }
      if (add.length) map.add(add);
      if (first + count < rows.length) batchTimer = setTimeout(() => batch(first + count, 48), 45);
    }
    batch(0, 72);
  }
  function schedule() {
    if (viewportTimer === undefined)
      viewportTimer = setTimeout(draw, Math.max(0, 200 - (performance.now() - lastDraw)));
  }
  map.on('mapmove', schedule);
  map.on('zoomchange', schedule);
  map.on('moveend', draw);
  map.on('zoomend', draw);
  map.on('complete', draw);
  function startGesture() {
    gesture = true;
    lastTarget = null;
  }
  function settleGesture() {
    if (!gesture) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      if (!gesture) return;
      gesture = false;
      const f = view(),
        sw = coordinates(map.containerToLngLat(new AMap.Pixel(0, f.bottom)));
      const ne = coordinates(map.containerToLngLat(new AMap.Pixel(f.right, f.top)));
      const inside = ([x, y]) => x >= sw[0] && x <= ne[0] && y >= sw[1] && y <= ne[1];
      const ids = new Set(
        allCandidates(sw, ne)
          .filter((p) => p.position && inside(p.position))
          .map((p) => p.region || p.city),
      );
      if (ids.size > 1) onViewport('', inside);
      else if (ids.size === 1) onViewport(ids.values().next().value, undefined);
      else onViewport(undefined, undefined);
    }, 120);
  }
  map.on('dragstart', startGesture);
  map.on('moveend', settleGesture);
  map.on('zoomend', settleGesture);
  for (const event of ['wheel', 'touchmove', 'dblclick', 'keydown'])
    element.addEventListener(event, startGesture, { passive: true });
  let resizeFrame;
  const layoutObserver = new ResizeObserver(() => {
    if (showcaseMode) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (showcaseMode) return;
      if (lastTarget) apply(lastTarget, true);
      schedule();
    });
  });
  layoutObserver.observe(element);
  function focus(key, moveCamera) {
    const old = pins.get(selectedKey);
    selectedKey = key;
    if (old) updateSelection(old);
    const place = byKey.get(key);
    if (place?.position && moveCamera) apply({ center: place.position, km: 1 });
    if (key && !pins.has(key)) draw();
    updateSelection(pins.get(key));
  }
  let userMarker;
  async function locate() {
    const coords = await new Promise((resolve, reject) =>
      navigator.geolocation.getCurrentPosition((result) => resolve(result.coords), reject, {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      }),
    );
    if (
      coords.longitude < chinaBounds[0][0] ||
      coords.longitude > chinaBounds[1][0] ||
      coords.latitude < chinaBounds[0][1] ||
      coords.latitude > chinaBounds[1][1]
    )
      throw Error('Your location is outside this map.');
    const position = gcjPosition(coords.longitude, coords.latitude);
    if (!userMarker) {
      const dot = document.createElement('span');
      dot.className = 'user-location';
      dot.title = 'Your location';
      userMarker = new AMap.Marker({ position, content: dot, anchor: 'center', zIndex: 89000 });
      map.add(userMarker);
    } else userMarker.setPosition(position);
    apply({ center: position, km: 1 });
    return position;
  }
  return {
    snapshot,
    focus,
    locate,
    fit: reset,
    nearby: (center) => apply({ center, km: 5 }),
    setPlaces(next, key, camera, nextContext, all = next) {
      if (showcaseMode) return;
      allCandidates = spatialIndex(all);
      if (
        context.mode !== nextContext.mode ||
        context.tab !== nextContext.tab ||
        context.guide !== nextContext.guide
      ) {
        clearTimeout(batchTimer);
        for (const item of pins.values()) {
          clearTimeout(item.removing);
          map.remove(item.marker);
        }
        pins.clear();
      }
      const old = pins.get(selectedKey);
      context = nextContext;
      places = next;
      byKey = new Map(places.map((p) => [p.key, p]));
      candidates = spatialIndex(places);
      density = !context.city && new Set(places.map((p) => p.region || p.city)).size > 1;
      selectedKey = key;
      updateSelection(old);
      if (camera === 'restore' && context.saved) {
        lastTarget = null;
        move(context.saved, true);
      } else if (camera === 'region') reset(true);
      draw();
      updateSelection(pins.get(key));
    },
    setupShowcaseLayers(layersByTab, initialTab = 'hotels') {
      clearTimeout(batchTimer);
      clearTimeout(viewportTimer);
      viewportTimer = undefined;
      clearTimeout(showcaseMountTimer);
      showcaseMode = true;
      return new Promise((resolve) => {
        const init = () => {
          const bounds = map.getBounds();
          const width = element.clientWidth;
          const height = element.clientHeight;
          if (!bounds || !width || !height) {
            requestAnimationFrame(init);
            return;
          }
          const sw = coordinates(bounds.getSouthWest());
          const ne = coordinates(bounds.getNorthEast());
          const pendingMounts = [];

          for (const [layerKey, { places: layerPlaces, context: layerContext }] of Object.entries(layersByTab)) {
            const isInitial = layerKey === initialTab;
            const rows = visiblePins(spatialIndex(layerPlaces)(sw, ne), project, width, height, false);
            const shadows = shadowScales(rows);
            const items = [];
            const addNow = [];
            const addLater = [];
            const keptKeys = new Set();

            for (let i = 0; i < rows.length; i++) {
              const { place, x, y } = rows[i];
              let item = isInitial ? pins.get(place.key) : null;
              if (item) {
                keptKeys.add(place.key);
                clearTimeout(item.removing);
                item.removing = null;
                item.pin.removeAttribute('data-leaving');
              } else {
                const pin = face(place, layerContext.mode);
                const marker = new AMap.Marker({
                  position: place.position,
                  anchor: 'bottom-center',
                  content: pin,
                  bubble: false,
                  zIndex: isInitial ? 30 : 20,
                });
                item = { place, pin, marker };
                (isInitial ? addNow : addLater).push(marker);
              }
              item.pin.dataset.showcaseLayer = layerKey;
              item.pin.dataset.showcaseState = isInitial ? 'active' : 'hidden';
              item.pin.style.setProperty('--shadow-alpha', String(0.16 * shadows[i]));
              item.pin.style.setProperty('--dissolve-delay', waveDelay(x, y, width, height));
              item.marker.setzIndex(isInitial ? 30 : 20);
              items.push(item);
            }

            if (isInitial) {
              for (const [key, item] of pins) {
                if (!keptKeys.has(key)) {
                  clearTimeout(item.removing);
                  map.remove(item.marker);
                }
              }
              pins.clear();
              if (addNow.length) map.add(addNow);
            } else if (addLater.length) {
              pendingMounts.push(...addLater);
            }
            showcaseLayers.set(layerKey, items);
          }

          if (!pendingMounts.length) {
            resolve();
            return;
          }
          let offset = 0;
          const mountSlice = () => {
            const chunk = pendingMounts.slice(offset, offset + 48);
            if (chunk.length) map.add(chunk);
            offset += 48;
            if (offset < pendingMounts.length) {
              showcaseMountTimer = setTimeout(mountSlice, 40);
            } else {
              showcaseMountTimer = undefined;
              resolve();
            }
          };
          showcaseMountTimer = setTimeout(mountSlice, 60);
        };
        init();
      });
    },
    setShowcaseLayer(activeTab) {
      for (const [layerKey, items] of showcaseLayers) {
        const active = layerKey === activeTab;
        const state = active ? 'active' : 'hidden';
        const z = active ? 30 : 20;
        for (const item of items) {
          item.pin.dataset.showcaseState = state;
          item.marker.setzIndex(z);
        }
      }
    },
    zoom(by) {
      lastTarget = null;
      // Keep the map point in the uncovered area stationary as the zoom buttons step.
      const f = view(),
        x = f.right / 2,
        y = (f.top + f.bottom) / 2;
      const center = coordinates(map.containerToLngLat(new AMap.Pixel(x, y)));
      const z = Math.max(3.8, Math.min(20, map.getZoom() + by));
      const km =
        (360 / (256 * 2 ** z)) *
        111.32 *
        Math.max(0.2, Math.cos((center[1] * Math.PI) / 180)) *
        f.right *
        (f.width <= 760 ? 0.92 : 1);
      apply({ center, km });
      gesture = true;
    },
  };
}

export function detailMap(element, place, mode) {
  if (!window.AMap?.Map || !place.position) return;
  const map = new AMap.Map(element, {
    center: place.position,
    zoom: 14.5,
    viewMode: '2D',
    mapStyle: style,
    features: ['bg', 'road'],
    dragEnable: false,
    zoomEnable: false,
    keyboardEnable: false,
    isHotspot: false,
  });
  const marker = new AMap.Marker({
    position: place.position,
    content: face(place, mode),
    anchor: 'bottom-center',
  });
  map.add(marker);
  return () => map.destroy();
}
