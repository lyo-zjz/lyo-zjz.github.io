import { openMap } from '/vuelibre/cartofolio/chinois/map.mjs?ui=64ddd8caad1bbe4bd0e2';
import { distance } from '/vuelibre/cartofolio/chinois/map-policy.mjs?ui=64ddd8caad1bbe4bd0e2';
import { brands, brandKey, chainOrder, luxuryOrder, guideArt, distinctionCount } from '/vuelibre/cartofolio/chinois/artwork.mjs?ui=64ddd8caad1bbe4bd0e2';
import { one, element, photo, openPreview, rate, setupPanelResize, setupMobileBleed, setupSegmentedControls, installFilterMenus } from '/vuelibre/cartofolio/chinois/chrome.mjs?ui=64ddd8caad1bbe4bd0e2';
import { initGlassChrome, mountGlass, unmountGlassWithin, syncGlassTheme, refreshGlass } from '/vuelibre/cartofolio/chinois/glass.mjs?ui=64ddd8caad1bbe4bd0e2';

const base = '/vuelibre/cartofolio/chinois/';
const embedShowcase = new URLSearchParams(location.search).get('embed') === 'showcase';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const SHOWCASE_WIDTH = 1710;
function fitShowcaseStage() {
  if (!embedShowcase) return;
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const scale = w / SHOWCASE_WIDTH;
  document.documentElement.style.setProperty('--showcase-scale', String(scale));
  one('main').style.height = Math.max(1, Math.round(h / scale)) + 'px';
}
if (embedShowcase) {
  document.documentElement.dataset.embed = 'showcase';
  fitShowcaseStage();
  window.addEventListener('resize', fitShowcaseStage);
}
const guides = {
  michelin: {
    'three-stars': '3 stars',
    'two-stars': '2 stars',
    'one-star': '1 star',
    'bib-gourmand': 'Bib Gourmand',
    selected: 'Selected',
  },
  'black-pearl': { 'three-stars': '3 diamonds', 'two-stars': '2 diamonds', 'one-star': '1 diamond' },
};
const tiers = { T0: 'Level 3', T1: 'Level 2', T2: 'Level 1' };
const bands = {
  hotels: [
    [0, 500],
    [500, 1000],
    [1000, 1500],
    [1500, Infinity],
  ],
  dining: [
    [0, 50],
    [50, 100],
    [100, 200],
    [200, 500],
    [500, 1000],
    [1000, Infinity],
  ],
};
const sections = ['hotels', 'dining', 'culture'];
const controls = Object.fromEntries(
  ['city', 'price', 'brand', 'level', 'category', 'tier', 'search'].map((id) => [id, one('#' + id)]),
);
const results = one('.results'),
  list = one('#places'),
  status = one('#result-status');
const closeMenus = installFilterMenus();
const feeds = new Map();
let hotelEdition;
const regionOf = (p) => p.region || p.city;
const regionLabel = (p) =>
  p.regionName ||
  (p.region
    ? p.region.replace(/(^|-)([a-z])/g, (_, sep, ch) => (sep ? ' ' : '') + ch.toUpperCase())
    : cityName(p));
const distinctions = ['three-stars', 'two-stars', 'one-star', 'bib-gourmand', 'selected'];
const categoryOrder = [
  'museum_exhibition',
  'art_center',
  'performance_center',
  'large_park',
  'animal_aquarium',
  'exhibition_event',
];
let withinViewport, userPosition, nearbyPlace, searchTimer, searchRequest;
const selectedValues = (select) => [...select.selectedOptions].map((o) => o.value).filter(Boolean);
function rankFor(a, b, section) {
  let delta;
  if (section === 'dining' && nearbyPlace && a.position && b.position) {
    delta = distance(nearbyPlace.position, a.position) - distance(nearbyPlace.position, b.position);
    if (Math.abs(delta) > 0.01) return delta;
  }
  if (section === 'hotels') {
    delta = (b.rate || 0) - (a.rate || 0);
    if (Math.abs(delta) > 1) return delta;
  } else if (section === 'dining') {
    delta =
      distinctions.indexOf(a.level) - distinctions.indexOf(b.level) ||
      (a.price ?? Infinity) - (b.price ?? Infinity);
    if (delta) return delta;
  } else {
    delta =
      (a.tier || 'Z').localeCompare(b.tier || 'Z') ||
      categoryOrder.indexOf(a.categoryCode) - categoryOrder.indexOf(b.categoryCode) ||
      (b.score || 0) - (a.score || 0);
    if (delta) return delta;
  }
  const origin = nearbyPlace?.position || userPosition || (section === 'hotels' ? [104.195397, 35.86166] : null);
  if (origin && section !== 'dining' && a.position && b.position) {
    delta = distance(origin, a.position) - distance(origin, b.position);
    if (Math.abs(delta) > 0.01) return delta;
  }
  return a.name.localeCompare(b.name, undefined, { numeric: true });
}
const rank = (a, b) => rankFor(a, b, tab);
const selectedBrands = {
  chains: new Set(chainOrder),
  luxury: new Set(
    luxuryOrder.filter(
      (id, i) =>
        i >= luxuryOrder.indexOf('Small Luxury Hotels of the World') ||
        ['The Ritz-Carlton', 'St. Regis', 'Banyan Tree'].includes(id),
    ),
  ),
};
let tab = 'hotels',
  guide = 'michelin',
  mode = 'chains',
  loaded = [],
  visible = [],
  selected,
  map;
let generation = 0,
  loading = false,
  nextCamera = 'region';
let rowHeights = new Float32Array(0);
let windowNodes = new Map();
let windowStart = 0,
  windowEnd = 0,
  windowFrame = 0;
let candidatePlaces = [];
const cameras = new Map();
const regions = new Map();
const scope = () => (tab === 'hotels' ? tab + ':' + mode : tab === 'dining' ? tab + ':' + guide : tab);
const initialCity = () =>
  tab === 'culture' ? 'beijing' : tab === 'hotels' && mode === 'luxury' ? '' : 'shanghai';
function remember() {
  if (loading) return;
  regions.set(scope(), controls.city.value);
  if (map) cameras.set(scope(), map.snapshot());
}

for (const img of document.querySelectorAll('[data-art]')) img.src = guideArt[img.dataset.art];

async function readPlaces(section = tab, edition = guide) {
  const endpoint =
    section === 'dining'
      ? edition === 'black-pearl'
        ? 'api/black-pearl/restaurants'
        : 'api/restaurants'
      : 'api/' + section;
  if (!feeds.has(endpoint)) {
    feeds.set(
      endpoint,
      fetch(base + endpoint + '.json')
        .then(async (response) => {
          if (!response.ok) throw Error('The catalog could not be loaded.');
          const data = await response.json();
          if (section === 'hotels') hotelEdition = data.edition;
          return (data.places || data.restaurants).map((place) => ({
            ...place,
            tab: section,
            guide: section === 'dining' ? edition : null,
            key: section + ':' + place.id,
          }));
        })
        .catch((error) => {
          feeds.delete(endpoint);
          throw error;
        }),
    );
  }
  return feeds.get(endpoint);
}

function labelOf(place) {
  return guides[place.guide]?.[place.level] || place.category || place.brand || '';
}
function cityName(place) {
  if (place.tab !== 'dining' && place.cityName) return place.cityName;
  return (
    { xian: 'Xi’an', 'hong-kong': 'Hong Kong' }[place.city] ||
    place.city
      .split('-')
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
      .join(' ')
  );
}
function urlFor(place) {
  const url = new URL(base, location.origin);
  if (tab !== 'hotels') url.searchParams.set('tab', tab);
  if (tab === 'dining' && guide !== 'michelin') url.searchParams.set('guide', guide);
  if (tab === 'hotels' && mode === 'luxury') url.searchParams.set('mode', mode);
  const city = controls.city.value;
  if (city !== initialCity()) url.searchParams.set('city', city || 'all');
  if (place) url.searchParams.set('place', place.id);
  return url;
}
function syncURL() {
  if (embedShowcase) return;
  history.replaceState(null, '', urlFor(selected));
}
function options(id, initial, values, chosen = '') {
  controls[id].replaceChildren(
    new Option(initial, ''),
    ...values.map(([value, label]) => new Option(label, value)),
  );
  const selected = Array.isArray(chosen) ? chosen : [chosen];
  for (const option of controls[id].options) option.selected = selected.includes(option.value);
  if (!controls[id].selectedOptions.length) controls[id].value = '';
}
const unique = (places, field) =>
  [...new Set(places.map((p) => p[field]).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'en'))
    .map((v) => [v, v]);
function optionsForCity() {
  const places = controls.city.value ? loaded.filter((p) => regionOf(p) === controls.city.value) : loaded;
  if (tab === 'hotels')
    options(
      'brand',
      'All brands',
      unique(places.filter(matchesRail), 'brand'),
      selectedValues(controls.brand),
    );
  if (tab === 'culture')
    options('category', 'All types', unique(places, 'category'), selectedValues(controls.category));
}
function railKey(place) {
  if (mode === 'chains') return brandKey(place.chain);
  const brand = brandKey(place.brand);
  return luxuryOrder.includes(brand) ? brand : brandKey(place.chain);
}
function matchesRail(place) {
  return selectedBrands[mode].has(railKey(place));
}
const rail = one('#rail');
function railFadeSpan() {
  const first = rail.children[0];
  const second = rail.children[1];
  const step = first && second ? Math.max(36, second.offsetLeft - first.offsetLeft) : 45;
  return { step, span: Math.min(step * 2, Math.floor(rail.clientWidth * 0.42)) };
}
function railButtonMask(left, width, viewW, fadeL, fadeR) {
  const stops = [0, fadeL - left, viewW - fadeR - left, width].filter((x) => x > 0 && x < width);
  const xs = [...new Set([0, ...stops, width])].sort((a, b) => a - b);
  const alpha = (x) => {
    const gx = left + x;
    let a = 1;
    if (fadeL > 0 && gx < fadeL) a = Math.min(a, Math.max(0, gx / fadeL));
    if (fadeR > 0 && gx > viewW - fadeR) a = Math.min(a, Math.max(0, (viewW - gx) / fadeR));
    return a;
  };
  return `linear-gradient(to right, ${xs.map((x) => `rgb(0 0 0 / ${alpha(x).toFixed(3)}) ${x.toFixed(1)}px`).join(', ')})`;
}
function updateRailFade() {
  if (!rail || rail.hidden) return;
  const viewW = rail.clientWidth;
  const maxScroll = Math.max(0, rail.scrollWidth - viewW);
  const { step, span } = railFadeSpan();
  const fadeL = maxScroll > 1 ? Math.min(span, (rail.scrollLeft / step) * span) : 0;
  const fadeR = maxScroll > 1 ? Math.min(span, ((maxScroll - rail.scrollLeft) / step) * span) : 0;
  rail.dataset.fadeL = String(Math.round(fadeL));
  rail.dataset.fadeR = String(Math.round(fadeR));
  for (const btn of rail.children) {
    const left = btn.offsetLeft - rail.scrollLeft;
    const width = btn.offsetWidth;
    if ((fadeL > 0 && left < fadeL) || (fadeR > 0 && left + width > viewW - fadeR)) {
      const mask = railButtonMask(left, width, viewW, fadeL, fadeR);
      btn.style.webkitMaskImage = mask;
      btn.style.maskImage = mask;
    } else if (btn.style.maskImage || btn.style.webkitMaskImage) {
      btn.style.webkitMaskImage = '';
      btn.style.maskImage = '';
    }
  }
}
rail.addEventListener('scroll', updateRailFade, { passive: true });
rail.addEventListener(
  'wheel',
  (e) => {
    if (rail.scrollWidth <= rail.clientWidth + 1) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      rail.scrollLeft += e.deltaY;
      updateRailFade();
      e.preventDefault();
    }
  },
  { passive: false },
);
new ResizeObserver(updateRailFade).observe(rail);

function renderRail() {
  if (embedShowcase) {
    rail.hidden = false;
    if (rail.childElementCount) {
      updateRailFade();
      return;
    }
  } else {
    unmountGlassWithin(rail);
    rail.hidden = tab !== 'hotels';
    if (rail.hidden) return;
    rail.replaceChildren();
  }
  for (const key of mode === 'chains' ? chainOrder : luxuryOrder) {
    if (!brands[key]?.rail) continue;
    const selectedSet = selectedBrands[mode],
      active = selectedSet.has(key);
    const button = element('button');
    button.type = 'button';
    button.title = key;
    button.setAttribute('aria-label', key);
    button.setAttribute('aria-pressed', String(active));
    if (active) {
      button.className = 'glass-surface';
      button.dataset.glass = 'circle';
    }
    const img = photo(brands[key].rail);
    img.loading = 'eager';
    if (brands[key].railScale) img.style.transform = 'scale(' + brands[key].railScale + ')';
    button.append(img);
    let timer, held;
    const change = (solo) => {
      if (solo) {
        selectedSet.clear();
        selectedSet.add(key);
      } else if (selectedSet.has(key)) selectedSet.delete(key);
      else selectedSet.add(key);
      renderRail();
      optionsForCity();
      filter();
    };
    button.onpointerdown = () => {
      held = false;
      timer = setTimeout(() => {
        held = true;
        change(true);
      }, 450);
    };
    button.onpointerup = button.onpointercancel = button.onpointerleave = () => clearTimeout(timer);
    button.onclick = () => {
      if (!held) change(false);
    };
    rail.append(button);
    if (active) mountGlass(button);
  }
  updateRailFade();
  requestAnimationFrame(updateRailFade);
}

function setSearch(open) {
  one('.search-wrap').hidden = !open;
  one('#filters').hidden = open;
  one('#search-toggle').setAttribute('aria-expanded', String(open));
  one('#search-toggle').setAttribute('aria-label', open ? 'Close search' : 'Search places');
  one('#search-toggle use').setAttribute('href', open ? '#close-icon' : '#search-icon');
  if (open) {
    one('#search-clear').hidden = !controls.search.value;
    refreshGlass(one('.search-field'));
    controls.search.focus({ preventScroll: true });
  } else {
    controls.search.value = '';
    one('#search-clear').hidden = true;
    controls.search.blur();
    nearbyPlace = null;
    dismissSuggestions();
    refreshGlass();
  }
}
function chrome() {
  closeMenus();
  one('#brand-title').textContent = { hotels: 'Hotels', dining: 'Dining', culture: 'Culture' }[tab] || 'Hotels';
  const columns = {
    hotels: ['Hotel', 'Rate', 'Chain', 'Room'],
    dining: ['Restaurant', 'Price', guide === 'black-pearl' ? 'Diamonds' : 'Stars', 'Signature dishes'],
    culture: ['Venue', 'Type', 'Tier', 'Events'],
  };
  one('.columns').replaceChildren(...columns[tab].map((name) => element('span', name)));
  document.body.dataset.section = tab;
  document.body.dataset.guide = tab === 'dining' ? guide : '';
  for (const btn of document.querySelectorAll('[data-tab]')) {
    if (btn.dataset.tab === tab) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  }
  if (embedShowcase) {
    one('#hotel-bar').hidden = false;
    one('#hotel-modes').hidden = false;
    one('.guides').hidden = false;
  } else {
    one('#hotel-bar').hidden = tab !== 'hotels';
    one('#hotel-modes').hidden = tab !== 'hotels';
    one('.guides').hidden = tab !== 'dining';
  }
  for (const btn of document.querySelectorAll('[data-mode]'))
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode));
  for (const btn of document.querySelectorAll('button[data-guide]'))
    btn.setAttribute('aria-pressed', String(btn.dataset.guide === guide));
  for (const label of document.querySelectorAll('[data-filter]'))
    label.hidden = !label.dataset.filter.split(' ').includes(tab);
  controls.search.placeholder = {
    hotels: 'Search hotels',
    dining: 'Search restaurants',
    culture: 'Search culture',
  }[tab];
  renderRail();
  setSearch(false);
  syncSegments();
  syncGlassTheme();
}
function filterLabels() {
  for (const select of document.querySelectorAll('.filter-slot select')) {
    select.parentElement.querySelector('.filter-value').textContent =
      [...select.selectedOptions].map((option) => option.text).join(', ') || '—';
  }
}
function preview(place) {
  if (place) openPreview(place, labelOf(place), urlFor(place).href, mode);
}
function estimateRowHeight() {
  if (panel.isCompact()) return 68;
  return tab === 'dining' ? 92 : 82;
}
function resetVirtualList() {
  cancelAnimationFrame(windowFrame);
  windowFrame = 0;
  windowNodes.clear();
  windowStart = 0;
  windowEnd = 0;
  rowHeights = new Float32Array(visible.length);
  rowHeights.fill(estimateRowHeight());
  list.replaceChildren();
  list.style.paddingTop = '0px';
  list.style.paddingBottom = '0px';
}
function rowOffset(index) {
  let y = 0;
  for (let i = 0; i < index; i++) y += rowHeights[i];
  return y;
}
function renderWindow() {
  windowFrame = 0;
  const total = visible.length;
  if (!total) {
    list.style.paddingTop = '0px';
    list.style.paddingBottom = '0px';
    return;
  }
  const overscan = 320;
  const viewTop = Math.max(0, results.scrollTop - overscan);
  const viewBottom = results.scrollTop + (results.clientHeight || 680) + overscan;
  let y = 0;
  let start = 0;
  while (start < total && y + rowHeights[start] < viewTop) {
    y += rowHeights[start];
    start++;
  }
  const padTop = y;
  let end = start;
  while (end < total && y < viewBottom) {
    y += rowHeights[end];
    end++;
  }
  if (end === start && total > 0) end = Math.min(total, start + 1);
  let padBottom = 0;
  for (let i = end; i < total; i++) padBottom += rowHeights[i];

  if (start === windowStart && end === windowEnd && windowNodes.size === end - start) {
    list.style.paddingTop = padTop + 'px';
    list.style.paddingBottom = padBottom + 'px';
    return;
  }

  for (const [idx, node] of [...windowNodes.entries()]) {
    if (idx < start || idx >= end) {
      node.remove();
      windowNodes.delete(idx);
    }
  }
  const fragment = document.createDocumentFragment();
  for (let i = start; i < end; i++) {
    let node = windowNodes.get(i);
    if (!node) {
      node = makeRow(visible[i]);
      if (selected?.key === visible[i].key) node.querySelector('button')?.setAttribute('aria-current', 'true');
      windowNodes.set(i, node);
    }
    fragment.append(node);
  }
  list.replaceChildren(fragment);
  list.style.paddingTop = padTop + 'px';
  list.style.paddingBottom = padBottom + 'px';
  windowStart = start;
  windowEnd = end;

  // Measure rendered row heights once so variable-height dining/culture rows never drift.
  let changed = false;
  for (let i = start; i < end; i++) {
    const h = windowNodes.get(i)?.offsetHeight;
    if (h && Math.abs(rowHeights[i] - (h + 2)) > 1) {
      rowHeights[i] = h + 2;
      changed = true;
    }
  }
  if (changed) {
    let nextBottom = 0;
    for (let i = end; i < total; i++) nextBottom += rowHeights[i];
    list.style.paddingBottom = nextBottom + 'px';
  }
}
function scheduleWindow() {
  if (!windowFrame) windowFrame = requestAnimationFrame(renderWindow);
}

function select(place, fromMap = false) {
  if (!place) return;
  if (selected?.key === place.key) {
    preview(place);
    return;
  }
  list.querySelector('[aria-current]')?.removeAttribute('aria-current');
  selected = place;
  const index = visible.indexOf(place);
  if (fromMap && index >= 0) {
    const targetTop = rowOffset(index);
    const targetBottom = targetTop + rowHeights[index];
    if (targetTop < results.scrollTop || targetBottom > results.scrollTop + results.clientHeight) {
      results.scrollTop = Math.max(0, targetTop - Math.round(results.clientHeight / 3));
    }
    renderWindow();
  }
  const btn = windowNodes.get(index)?.querySelector('button');
  btn?.setAttribute('aria-current', 'true');
  if (fromMap) btn?.scrollIntoView({ block: 'nearest' });
  map?.focus(place.key, !fromMap);
  syncURL();
}
function makeRow(place) {
  const row = one('#place-row').content.firstElementChild.cloneNode(true);
  const btn = row.querySelector('button');
  btn.setAttribute('aria-label', place.name);
  const thumb = row.querySelector('.thumb');
  const img = thumb.querySelector('img');
  img.loading = 'eager';
  img.decoding = 'async';
  const cover = place.coverThumbUrl || place.coverImageUrl || (place.tab === 'hotels' ? base + 'art/hotel-placeholder.png' : '');
  const showInitial = () => thumb.replaceChildren(document.createTextNode(place.name.slice(0, 1)));
  if (cover) {
    img.onerror = () => {
      if (place.coverThumbUrl && img.src.includes(place.coverThumbUrl) && place.coverImageUrl) {
        img.src = place.coverImageUrl;
      } else showInitial();
    };
    img.src = cover;
  } else showInitial();
  row.querySelector('strong').textContent = place.name;
  row.querySelector('.place-text small').textContent = place.district || cityName(place);
  const price = row.querySelector('.price-cell');
  const level = row.querySelector('.level-cell');
  const detail = row.querySelector('.detail-cell');
  if (place.tab === 'hotels') {
    price.textContent = rate(place) || '—';
    level.textContent = place.chain || place.brand || '—';
    const room = place.rooms?.find((r) => r.thumb || r.image) || place.rooms?.[0];
    const roomImg = room?.thumb || room?.image;
    const roomText = room ? [room.type, room.area && room.area + '\u00A0m²'].filter(Boolean).join(' · ') : '—';
    if (roomImg) {
      const media = element('span', '', 'detail-media');
      const pic = photo(roomImg, 'room-thumb');
      pic.loading = 'eager';
      media.append(pic, element('span', roomText, 'detail-text'));
      detail.append(media);
    } else {
      detail.textContent = roomText;
    }
  } else if (place.tab === 'culture') {
    price.textContent = place.category || '—';
    level.textContent = tiers[place.tier] || '—';
    const activity = place.activities?.[0];
    const actImg = activity?.thumb || activity?.image;
    const actText = activity?.name || activity?.title || place.startDate || '—';
    if (actImg) {
      const media = element('span', '', 'detail-media');
      const pic = photo(actImg, 'activity-poster');
      pic.loading = 'eager';
      media.append(pic, element('span', actText, 'detail-text'));
      detail.append(media);
    } else {
      detail.textContent = actText;
    }
  } else {
    price.textContent = place.price ? '¥' + place.price : '—';
    const id =
      place.guide === 'black-pearl'
        ? 'black-pearl-diamond-gold'
        : place.level === 'bib-gourmand'
          ? 'michelin-bib-gold'
          : place.level === 'selected'
            ? 'restaurant-selected-gray'
            : 'michelin-star-red';
    level.setAttribute('aria-label', labelOf(place));
    level.title = labelOf(place);
    for (let i = 0; i < distinctionCount(place); i++) level.append(photo(guideArt[id]));
    detail.textContent = place.dishes?.join(' / ') || '—';
  }
  const opener = row.querySelector('.open-detail');
  opener.setAttribute('aria-label', 'Open details for ' + place.name);
  opener.onclick = () => {
    if (selected?.key !== place.key) select(place);
    preview(place);
  };
  btn.onclick = () => select(place);
  btn.oncontextmenu = (e) => {
    e.preventDefault();
    if (selected?.key !== place.key) select(place);
    preview(place);
  };
  let timer;
  btn.onpointerdown = () => {
    timer = setTimeout(() => {
      if (selected?.key !== place.key) select(place);
      preview(place);
    }, 450);
  };
  btn.onpointerup = btn.onpointerleave = btn.onpointercancel = () => clearTimeout(timer);
  return row;
}
results.addEventListener('scroll', scheduleWindow, { passive: true });
new ResizeObserver(scheduleWindow).observe(results);
function filter(camera, placeId) {
  if (loading) return;
  const { city, price, brand, category, level, tier, search } = controls;
  if (camera) withinViewport = undefined;
  const query = nearbyPlace ? '' : search.value.trim().toLocaleLowerCase();
  const selectedFilters = [brand, level, category, tier].map((select) => new Set(selectedValues(select)));
  const [brands, levels, types, tiers] = selectedFilters;
  const band = price.value !== '' && bands[tab]?.[Number(price.value)];
  const matches = loaded.filter((p) => {
    if (nearbyPlace && (!p.position || distance(nearbyPlace.position, p.position) > 5)) return false;
    if (tab === 'hotels' && (!matchesRail(p) || (brands.size && !brands.has(p.brand)))) return false;
    if (tab === 'dining' && levels.size && !levels.has(p.level)) return false;
    if (tab === 'culture' && ((types.size && !types.has(p.category)) || (tiers.size && !tiers.has(p.tier))))
      return false;
    if (band) {
      const amount = tab === 'hotels' ? p.rate : p.price;
      if (!amount || amount < band[0] || amount >= band[1]) return false;
    }
    return (
      !query ||
      [
        p.name,
        p.cityName,
        cityName(p),
        p.brand,
        p.chain,
        p.category,
        p.cuisine,
        p.district,
        p.address,
        ...(p.dishes || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase()
        .includes(query)
    );
  });
  candidatePlaces = matches;
  const regional = city.value ? matches.filter((p) => regionOf(p) === city.value) : matches;
  visible = (
    withinViewport ? regional.filter((p) => p.position && withinViewport(p.position)) : regional
  ).sort(rank);
  const previous = selected;
  selected = null;
  results.scrollTop = 0;
  resetVirtualList();
  renderWindow();
  status.classList.toggle('sr-only', visible.length > 0);
  status.textContent = visible.length
    ? visible.length.toLocaleString('en') + ' places'
    : 'No places match these filters.';
  filterLabels();
  if (camera) nextCamera = camera;
  map?.setPlaces(visible, null, camera, mapContext(), matches);
  const active = visible.find((p) => (placeId ? p.id === placeId : p.key === previous?.key));
  if (active) select(active, true);
  syncURL();
}
function mapContext() {
  return { tab, mode, guide, city: controls.city.value, saved: cameras.get(scope()) };
}
async function activate(city = regions.get(scope()) ?? initialCity(), placeId) {
  one('#catalog-edition').hidden = true;
  const ticket = ++generation;
  loading = true;
  withinViewport = undefined;
  loaded = [];
  visible = [];
  selected = null;
  resetVirtualList();
  status.classList.remove('sr-only');
  status.textContent = 'Loading places…';
  map?.setPlaces([], null, null, mapContext());
  chrome();
  options('level', 'All distinctions', Object.entries(guides[guide]));
  options(
    'price',
    'Any price',
    (bands[tab] || []).map(([lo, hi], i) => [
      String(i),
      lo === 0 ? 'Under ¥' + hi : !Number.isFinite(hi) ? '¥' + lo + '+' : '¥' + lo + '–' + (hi - 1),
    ]),
  );
  options('tier', 'All tiers', Object.entries(tiers));
  options('brand', 'All brands', []);
  options('category', 'All types', []);
  try {
    const data = await readPlaces();
    if (ticket !== generation) return;
    loaded = data;
    const archive = one('#catalog-edition');
    archive.hidden = !(tab === 'hotels' && hotelEdition?.kind === 'archive');
    if (!archive.hidden) {
      const month = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(hotelEdition.publishedAt));
      archive.textContent = month + ' hotel archive';
    }
    loading = false;
    const cities = [...new Map(loaded.map((p) => [regionOf(p), regionLabel(p)])).entries()].sort((a, b) =>
      a[1].localeCompare(b[1], 'en'),
    );
    const shared = placeId && loaded.find((p) => p.id === placeId);
    if (shared && tab === 'hotels') {
      selectedBrands[mode].add(railKey(shared));
      renderRail();
    }
    options(
      'city',
      'All regions',
      cities,
      shared ? regionOf(shared) : loaded.find((p) => p.city === city)?.region || city,
    );
    optionsForCity();
    filter(cameras.has(scope()) && !placeId ? 'restore' : 'region', placeId);
    if (shared) {
      map?.focus(shared.key, true);
      preview(shared);
    }
  } catch {
    if (ticket !== generation) return;
    loading = false;
    status.textContent = 'Places are unavailable. ';
    const retry = element('button', 'Try again');
    retry.onclick = () => activate(city, placeId);
    status.append(retry);
  }
}
function restore() {
  if (embedShowcase) {
    tab = 'hotels';
    guide = 'michelin';
    mode = 'chains';
    return activate('shanghai');
  }
  const p = new URL(location.href).searchParams;
  tab = sections.includes(p.get('tab')) ? p.get('tab') : 'hotels';
  guide = Object.hasOwn(guides, p.get('guide')) ? p.get('guide') : 'michelin';
  mode = p.get('mode') === 'luxury' ? 'luxury' : 'chains';
  return activate(p.get('city') === 'all' ? '' : p.get('city') || initialCity(), p.get('place'));
}
for (const b of document.querySelectorAll('[data-tab]'))
  b.onclick = () => {
    if (b.dataset.tab !== tab) {
      remember();
      tab = b.dataset.tab;
      activate();
    }
  };
for (const b of document.querySelectorAll('button[data-guide]'))
  b.onclick = () => {
    if (b.dataset.guide !== guide) {
      const city = controls.city.value;
      remember();
      guide = b.dataset.guide;
      activate(regions.get(scope()) ?? city);
    }
  };
for (const b of document.querySelectorAll('[data-mode]'))
  b.onclick = () => {
    if (b.dataset.mode !== mode) {
      remember();
      mode = b.dataset.mode;
      activate();
    }
  };
for (const [id, control] of Object.entries(controls))
  if (id !== 'search')
    control.onchange = () => {
      if (id === 'city') {
        nearbyPlace = null;
        controls.search.value = '';
        optionsForCity();
      }
      filter(id === 'city' ? 'region' : null);
    };
one('#search-toggle').onclick = () => {
  const open = one('.search-wrap').hidden;
  setSearch(open);
  if (!open) filter();
};
one('#search-clear').onclick = () => {
  controls.search.value = '';
  one('#search-clear').hidden = true;
  nearbyPlace = null;
  dismissSuggestions();
  filter();
  controls.search.focus({ preventScroll: true });
};
function dismissSuggestions() {
  clearTimeout(searchTimer);
  searchRequest?.abort();
  const box = one('#search-places');
  box.hidden = true;
  box.replaceChildren();
}
controls.search.oninput = () => {
  dismissSuggestions();
  nearbyPlace = null;
  one('#search-clear').hidden = !controls.search.value;
  filter();
  const query = controls.search.value.trim();
  if (!query) return;
  searchTimer = setTimeout(async () => {
    const request = new AbortController();
    searchRequest = request;
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const url = new URL('https://api.zjz.one/omni-carte/poi-search');
      url.searchParams.set('query', query);
      const bias = loaded.find((p) => regionOf(p) === controls.city.value);
      if (bias) url.searchParams.set('city', regionLabel(bias));
      const response = await fetch(url, { signal: request.signal });
      if (!response.ok) return;
      const data = await response.json();
      if (request.signal.aborted) return;
      const box = one('#search-places');
      for (const poi of data.results || []) {
        if (!Number.isFinite(poi.longitude) || !Number.isFinite(poi.latitude)) continue;
        const button = element('button');
        button.type = 'button';
        button.append(
          element('b', poi.name),
          element('small', [poi.city, poi.address].filter(Boolean).join(' · ')),
        );
        button.onclick = () => {
          dismissSuggestions();
          nearbyPlace = { position: [poi.longitude, poi.latitude] };
          controls.search.value = poi.name;
          one('#search-clear').hidden = false;
          controls.city.value = '';
          withinViewport = undefined;
          optionsForCity();
          filter();
          map?.nearby(nearbyPlace.position);
        };
        box.append(button);
      }
      box.hidden = !box.childElementCount;
      if (!box.hidden) refreshGlass(box);
    } catch {
      /* The local catalog search stays available if the POI service is offline. */
    } finally {
      clearTimeout(timeout);
    }
  }, 250);
};
controls.search.onkeydown = (e) => {
  if (e.key === 'Escape') {
    setSearch(false);
    filter();
    one('#search-toggle').focus();
  }
};
window.addEventListener('popstate', restore);
window.addEventListener('resize', filterLabels);
setupMobileBleed();
const syncSegments = setupSegmentedControls();
const panel = setupPanelResize(() => {
  if (!visible.length) return;
  resetVirtualList();
  renderWindow();
});
initGlassChrome();
const initialRestore = restore();
const showcasePreload = embedShowcase
  ? Promise.all([readPlaces('hotels', 'michelin'), readPlaces('dining', 'michelin')])
  : null;
openMap(
  one('#map'),
  (key) =>
    select(
      visible.find((p) => p.key === key),
      true,
    ),
  preview,
  (region, bounds) => {
    if (loading || nearbyPlace) return;
    if (region !== undefined && controls.city.value !== region) {
      controls.city.value = region;
      optionsForCity();
    }
    withinViewport = bounds;
    filter();
  },
)
  .then((instance) => {
    map = instance;
    one('#map').classList.add('map-ready');
    one('#map-state').hidden = true;
    map.setPlaces(visible, selected?.key, nextCamera, mapContext(), candidatePlaces);
    if (selected) map.focus(selected.key, true);
    if (embedShowcase) startShowcaseLoop();
    one('#zoom-in').onclick = () => map.zoom(1);
    one('#zoom-out').onclick = () => map.zoom(-1);
    one('#fit').onclick = () => map.fit();
    one('#locate').onclick = async () => {
      const status = one('#map-state');
      status.hidden = true;
      try {
        userPosition = await map.locate();
        filter();
      } catch (error) {
        status.textContent =
          error.code === 1 ? 'Location access is off.' : error.message || 'Location unavailable.';
        status.hidden = false;
      }
    };
  })
  .catch(() => {
    one('#map-state').textContent = 'Map unavailable. Places are available below.';
  });

function warmShowcaseThumbs(places) {
  const seen = new Set();
  for (const place of places.slice(0, 12)) {
    const cover = place.coverThumbUrl || place.coverImageUrl;
    if (cover && !seen.has(cover)) {
      seen.add(cover);
      const img = new Image();
      img.decoding = 'async';
      img.src = cover;
      img.decode?.().catch(() => {});
    }
    const room = place.rooms?.find((r) => r.thumb || r.image) || place.rooms?.[0];
    const roomImg = room?.thumb || room?.image;
    if (roomImg && !seen.has(roomImg)) {
      seen.add(roomImg);
      const img = new Image();
      img.decoding = 'async';
      img.src = roomImg;
      img.decode?.().catch(() => {});
    }
  }
}

function startShowcaseLoop() {
  const allowedOrigins = new Set([location.origin, 'https://zjz.one']);
  const INITIAL_DWELL_MS = 3000;
  const DWELL_MS = 4200;
  const DISSOLVE_MS = 1150;
  const accents = { hotels: '#006fc9', dining: '#d3072b' };
  const dirBody = one('#directory-body');
  const masthead = one('.masthead');
  const titleEl = one('#brand-title');
  let showcaseActive = window.self === window.top;
  let parentControlled = false;
  let readyLayers = false;
  let transitioning = false;
  let hasSwitched = false;
  let dwellTimer = 0;
  let settleTimer = 0;
  let dissolveFrame = 0;
  let showcaseFeeds = null;
  let showcaseRegional = null;

  const shouldRun = () => readyLayers && showcaseActive && !reducedMotion.matches && !document.hidden;

  function clearGhosts() {
    cancelAnimationFrame(dissolveFrame);
    dissolveFrame = 0;
    for (const node of document.querySelectorAll('.showcase-dir-ghost, .showcase-title-ghost, .showcase-copy-ghost')) {
      node.remove();
    }
    delete dirBody.dataset.showcaseLive;
    delete titleEl.dataset.showcaseLive;
    for (const node of document.querySelectorAll('[data-showcase-live]')) delete node.dataset.showcaseLive;
  }

  function clearTimers() {
    clearTimeout(dwellTimer);
    clearTimeout(settleTimer);
    dwellTimer = settleTimer = 0;
    clearGhosts();
  }

  function scheduleNext(delay = DWELL_MS) {
    clearTimeout(dwellTimer);
    dwellTimer = 0;
    if (!shouldRun() || transitioning) return;
    dwellTimer = setTimeout(() => {
      dwellTimer = 0;
      if (!shouldRun() || transitioning) return;
      transitionTo(tab === 'hotels' ? 'dining' : 'hotels');
    }, delay);
  }

  function syncLoop() {
    if (shouldRun()) {
      if (!transitioning && !dwellTimer) scheduleNext(hasSwitched ? 1800 : INITIAL_DWELL_MS);
    } else if (!transitioning) {
      clearTimeout(dwellTimer);
      dwellTimer = 0;
    }
  }

  function transitionTo(nextTab) {
    if (transitioning || !map || !showcaseFeeds || nextTab === tab) return;
    transitioning = true;
    clearGhosts();
    try {
      const prevTab = tab;
      const prevAccent = accents[prevTab] || '#006fc9';

      // 1. Capture lightweight non-glass outgoing snapshots before swapping live DOM.
      const dirGhost = document.createElement('div');
      dirGhost.className = 'showcase-dir-ghost';
      dirGhost.setAttribute('aria-hidden', 'true');
      dirGhost.style.setProperty('--accent', prevAccent);
      const clonedCols = one('#directory-body > .columns').cloneNode(true);
      const clonedResults = results.cloneNode(true);
      dirGhost.append(clonedCols, clonedResults);
      for (const node of dirGhost.querySelectorAll('[id]')) node.removeAttribute('id');

      const titleGhost = document.createElement('span');
      titleGhost.className = 'showcase-title-ghost';
      titleGhost.setAttribute('aria-hidden', 'true');
      titleGhost.textContent = titleEl.textContent;
      titleGhost.style.color = prevAccent;
      titleGhost.style.left = titleEl.offsetLeft + 'px';
      titleGhost.style.top = titleEl.offsetTop + 'px';

      const prevCopy = one(`.filter-slot[data-filter="${prevTab}"] .filter-copy`);
      const copyGhost = prevCopy ? prevCopy.cloneNode(true) : null;
      if (copyGhost) {
        copyGhost.className = 'showcase-copy-ghost';
        copyGhost.setAttribute('aria-hidden', 'true');
      }

      // 2. Swap live DOM into incoming section while holding incoming live layers at opacity 0.
      dirBody.dataset.showcaseLive = 'enter';
      titleEl.dataset.showcaseLive = 'enter';

      const nextData = showcaseFeeds[nextTab];
      const nextRegional = showcaseRegional[nextTab];
      tab = nextTab;
      guide = 'michelin';
      mode = 'chains';
      loaded = nextData;
      candidatePlaces = nextData;
      visible = nextRegional;
      selected = null;
      withinViewport = undefined;
      chrome();
      const cities = [...new Map(loaded.map((p) => [regionOf(p), regionLabel(p)])).entries()].sort((a, b) =>
        a[1].localeCompare(b[1], 'en'),
      );
      options('city', 'All regions', cities, 'shanghai');
      options('level', 'All distinctions', Object.entries(guides[guide]));
      options(
        'price',
        'Any price',
        (bands[tab] || []).map(([lo, hi], i) => [
          String(i),
          lo === 0 ? 'Under ¥' + hi : !Number.isFinite(hi) ? '¥' + lo + '+' : '¥' + lo + '–' + (hi - 1),
        ]),
      );
      options('tier', 'All tiers', Object.entries(tiers));
      options('brand', 'All brands', []);
      options('category', 'All types', []);
      optionsForCity();
      results.scrollTop = 0;
      resetVirtualList();
      renderWindow();
      status.classList.toggle('sr-only', visible.length > 0);
      status.textContent = visible.length ? visible.length.toLocaleString('en') + ' places' : '';
      filterLabels();

      // 3. Mount outgoing ghosts directly over incoming live layers.
      dirBody.append(dirGhost);
      masthead.append(titleGhost);
      const nextCopy = one(`.filter-slot[data-filter="${nextTab}"] .filter-copy`);
      if (copyGhost && nextCopy) {
        nextCopy.dataset.showcaseLive = 'enter';
        copyGhost.style.left = nextCopy.offsetLeft + 'px';
        copyGhost.style.top = nextCopy.offsetTop + 'px';
        copyGhost.style.width = nextCopy.offsetWidth + 'px';
        nextCopy.parentElement.append(copyGhost);
      }

      // 4. Commit initial dissolve frame, then cross-dissolve pins + UI simultaneously.
      void dirBody.offsetWidth;
      map.setShowcaseLayer(nextTab);
      dissolveFrame = requestAnimationFrame(() => {
        dissolveFrame = 0;
        dirGhost.dataset.fading = 'out';
        titleGhost.dataset.fading = 'out';
        if (copyGhost) copyGhost.dataset.fading = 'out';
        delete dirBody.dataset.showcaseLive;
        delete titleEl.dataset.showcaseLive;
        if (nextCopy) delete nextCopy.dataset.showcaseLive;
      });

      settleTimer = setTimeout(() => {
        settleTimer = 0;
        clearGhosts();
        hasSwitched = true;
        transitioning = false;
        scheduleNext(DWELL_MS);
      }, DISSOLVE_MS);
    } catch {
      clearGhosts();
      transitioning = false;
      scheduleNext(DWELL_MS);
    }
  }

  window.addEventListener('message', (event) => {
    if (!allowedOrigins.has(event.origin)) return;
    if (event.data?.type === 'logos-showcase') {
      parentControlled = true;
      showcaseActive = Boolean(event.data.active);
      syncLoop();
    }
  });
  if (window.self !== window.top) {
    try {
      const parentOrigin = document.referrer ? new URL(document.referrer).origin : 'https://zjz.one';
      if (allowedOrigins.has(parentOrigin)) {
        window.parent.postMessage({ type: 'logos-showcase-ready' }, parentOrigin);
      }
    } catch {}
    // Auto-activate on detail pages that embed the showcase without a scroll-visibility controller.
    setTimeout(() => {
      if (!parentControlled) {
        showcaseActive = true;
        syncLoop();
      }
    }, 450);
  }
  document.addEventListener('visibilitychange', syncLoop);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) clearTimers();
    syncLoop();
  });
  window.addEventListener('pagehide', clearTimers);

  Promise.all([initialRestore, showcasePreload])
    .then(async ([, [hotels, dining]]) => {
      const shHotels = hotels.filter((p) => regionOf(p) === 'shanghai').sort((a, b) => rankFor(a, b, 'hotels'));
      const shDining = dining.filter((p) => regionOf(p) === 'shanghai').sort((a, b) => rankFor(a, b, 'dining'));
      warmShowcaseThumbs(shHotels);
      warmShowcaseThumbs(shDining);
      showcaseFeeds = { hotels, dining };
      showcaseRegional = { hotels: shHotels, dining: shDining };
      await map.setupShowcaseLayers(
        {
          hotels: { places: shHotels, context: { tab: 'hotels', mode: 'chains', guide: 'michelin', city: 'shanghai' } },
          dining: { places: shDining, context: { tab: 'dining', mode: 'chains', guide: 'michelin', city: 'shanghai' } },
        },
        'hotels',
      );
      readyLayers = true;
      syncLoop();
    })
    .catch(() => {});
}
