import {loadRows} from './rows.mjs';
import { DemoGlassBar } from '/vuelibre/logos/demo/glass-bar.mjs?ui=fdcae2c6bbf2d248ddfc';
import { catalogueBackdrop } from '/vuelibre/logos/demo/search-backdrop.mjs?ui=fdcae2c6bbf2d248ddfc';
import { DemoViewport } from '/vuelibre/logos/demo/viewport.mjs?ui=fdcae2c6bbf2d248ddfc';

const query = new URLSearchParams(location.search);
const embedShowcase = query.get('embed') === 'showcase';
const filters = { q: embedShowcase ? '' : (query.get('q') || '') };
if (embedShowcase) {
  document.documentElement.dataset.embed = 'showcase';
  document.getElementById('demoGlassBar')?.remove();
} else {
  // Removed filters cannot keep a hidden restriction in a bookmarked Demo URL.
  const initialQuery = new URLSearchParams(filters.q ? {q: filters.q} : {});
  history.replaceState(null, '', location.pathname + (initialQuery.size ? '?' + initialQuery : ''));
}
const search = document.getElementById('search');
if (search) search.value = filters.q;
const main = document.querySelector('main');
let requestController = null;

const list = document.querySelector('.brands');
const catalogue = document.querySelector('.catalogue');
const preview = document.querySelector('.preview');
const artwork = preview.querySelector('.artwork');
const faviconRow = artwork.querySelector('.favicon-row');
const brandRow = artwork.querySelector('.brand-row');
let artworkSlot = artwork;
const caption = preview.querySelector('.caption');
const statusText = document.querySelector('.load-state span');
const retry = document.querySelector('.load-state button');
const trigger = document.querySelector('.load-trigger');
const surfaces = ['circle', 'square', 'brand'];
const documents = surfaces.map(name => preview.querySelector('.' + name));
const productSlots = ['favicon:circle', 'favicon:roundSquare', 'brand-icon:rectangle'];
const labels = ['Circle favicon', 'Square favicon', 'Brand'];
const rows = [];
const buttons = [];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let page = 0, total = 0, catalogueTotal = 0, loading = false, failed = false, active = -1, ticking = false;
let centres = [];
let browseSnapshot = null;
let searchTimer;

function fitArtwork() {
  if (preview.hidden) return;
  const scrollportTop = main.getBoundingClientRect().top;
  const visibleBottom = scrollportTop + main.clientHeight;
  const rect = preview.getBoundingClientRect();
  const previewStyle = getComputedStyle(preview);
  const previewTop = Math.max(rect.top, scrollportTop + parseFloat(previewStyle.top));
  const pairGap = parseFloat(getComputedStyle(faviconRow).columnGap);
  const brandStyle = getComputedStyle(brandRow);
  const brandRatio = parseFloat(brandStyle.aspectRatio);
  const brandGap = parseFloat(brandStyle.marginTop);
  const captionGap = parseFloat(getComputedStyle(caption).marginTop);
  const bottomSpace = parseFloat(previewStyle.paddingBottom);
  const available = visibleBottom - previewTop - bottomSpace - caption.getBoundingClientRect().height - captionGap - brandGap;
  const width = Math.max(pairGap, Math.min(rect.width, (available + pairGap / 2) / (0.5 + 1 / brandRatio)));
  // Round down so fractional layout pixels cannot push the caption out of view.
  const value = Math.floor(width * 100) / 100 + 'px';
  if (artworkSlot.style.width !== value) artworkSlot.style.width = value;
}

function measure() {
  const scrollportTop = main.getBoundingClientRect().top;
  centres = buttons.map(button => {
    const rect = button.getBoundingClientRect();
    return main.scrollTop + rect.top - scrollportTop + rect.height / 2;
  });
  const lastCentre = centres.at(-1);
  if (lastCentre == null) {
    catalogue.style.removeProperty('--scroll-end-space');
    return;
  }
  // The sticky preview is bounded by the grid, so the list's trailing space
  // belongs inside the grid. The loading trigger ends the unpadded list.
  const catalogueEnd = main.scrollTop + trigger.getBoundingClientRect().bottom - scrollportTop;
  const endSpace = Math.max(0, main.clientHeight - activationLine() - (catalogueEnd - lastCentre));
  catalogue.style.setProperty('--scroll-end-space', `${endSpace}px`);
}

function activationLine() {
  return Math.min(centres[0] ?? 0, main.clientHeight / 2);
}

function scrollToBrand(index) {
  measure();
  main.scrollTo({
    top: Math.max(0, centres[index] - activationLine()),
    behavior: reducedMotion.matches ? 'instant' : 'smooth'
  });
  schedule();
}

function activate(index) {
  if (index === active || !rows[index]) return;
  buttons[active]?.removeAttribute('aria-current');
  active = index;
  buttons[index].setAttribute('aria-current', 'true');
  const row = rows[index];
  documents.forEach((previous, i) => {
    const product = row.products[productSlots[i]];
    // A fresh native SVG document avoids image-context filter rasterization and
    // discards the previous document/load/history when the active brand changes.
    const object = document.createElement('object');
    object.className = 'product ' + surfaces[i];
    object.type = 'image/svg+xml';
    object.title = row.brand + ' — ' + labels[i];
    object.setAttribute('role', 'img');
    object.setAttribute('aria-label', object.title);
    object.tabIndex = -1;
    object.width = product.width;
    object.height = product.height;
    object.data = '/vuelibre/logos/product/' + product.key + '?v=' + product.sha256 + '&display=svg-document-1';
    previous.replaceWith(object);
    documents[i] = object;
  });
  caption.querySelector('.rank').textContent = 'Rank: ' + row.rank.toLocaleString('en-US') + ' out of ' + catalogueTotal.toLocaleString('en-US');
  caption.querySelector('.industry').textContent = 'Industry: ' + row.industry;
  caption.querySelector('.category').textContent = 'Category: ' + row.category;
  const domain = caption.querySelector('.domain');
  domain.textContent = row.domain;
  domain.href = 'https://' + row.domain;
  preview.hidden = false;
  fitArtwork();
  measure();
}

function update() {
  ticking = false;
  const midpoint = main.scrollTop + activationLine();
  let lo = 0, hi = centres.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (centres[mid] < midpoint) lo = mid + 1;
    else hi = mid;
  }
  let index = Math.min(lo, centres.length - 1);
  if (index > 0 && midpoint - centres[index - 1] < centres[index] - midpoint) index--;
  activate(index);
  fitArtwork();
  if (!failed && trigger.getBoundingClientRect().top - main.getBoundingClientRect().top < main.clientHeight * 3) loadMore();
}

function schedule() {
  if (!ticking) { ticking = true; requestAnimationFrame(update); }
}

async function loadMore() {
  if (loading || (page > 0 && rows.length >= total)) return;
  loading = true;
  failed = false;
  retry.hidden = true;
  statusText.textContent = 'Loading…';
  const controller = new AbortController();
  requestController = controller;
  const requestPage = page;
  const params = new URLSearchParams({ page: String(requestPage) });
  for (const [key, value] of Object.entries(filters)) if (value) params.set(key, value);
  try {
    const data = await loadRows(params, AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]));
    if (requestController !== controller) return;
    if (!data.ok || data.page !== page || !Array.isArray(data.rows) || !Number.isSafeInteger(data.total) || !Number.isSafeInteger(data.catalogueTotal) || data.catalogueTotal < data.total || (!data.rows.length && rows.length < data.total)) throw new Error('Invalid catalogue response');
    for (const row of data.rows) {
      if (typeof row.brand !== 'string' || productSlots.some(slot => !row.products?.[slot]?.key?.startsWith('products/') || !/^[a-f0-9]{64}$/.test(row.products[slot].sha256))) throw new Error('Incomplete logo suite');
    }
    total = data.total;
    catalogueTotal = data.catalogueTotal;
    const fragment = document.createDocumentFragment();
    for (const row of data.rows) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.className = 'brand-button';
      button.type = 'button';
      button.textContent = row.brand;
      button.title = row.domain;
      const index = buttons.length;
      button.addEventListener('click', () => scrollToBrand(index));
      item.append(button);
      fragment.append(item);
      rows.push(row);
      buttons.push(button);
    }
    list.append(fragment);
    page++;
    statusText.textContent = rows.length ? '' : 'No matching logos.';
    if (active < 0 && rows.length) activate(0);
    measure();
    schedule();
  } catch (error) {
    if (requestController !== controller || controller.signal.aborted) return;
    failed = true;
    statusText.textContent = 'Couldn’t load logos.';
    retry.hidden = false;
  } finally { if (requestController === controller) loading = false; }
}

function abortRequest() {
  requestController?.abort();
  requestController = null;
  loading = false;
}

function writeQuery() {
  const params = new URLSearchParams(filters.q ? {q: filters.q} : {});
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
}

function resetCatalogue() {
  abortRequest();
  failed = false; page = 0; total = 0; active = -1;
  rows.length = 0; buttons.length = 0; centres = [];
  list.replaceChildren();
  measure();
  preview.hidden = true;
  documents.forEach(object => object.removeAttribute('data'));
  writeQuery();
  main.scrollTo({top: 0, behavior: 'instant'});
  loadMore();
}

function rememberBrowse() {
  if (browseSnapshot || filters.q) return;
  // Save loaded pages as well as the position: restoration must not depend on
  // network speed, a first-page fetch, or a stale search response.
  browseSnapshot = {
    rows: [...rows], buttons: [...buttons], items: [...list.children],
    page, total, catalogueTotal, active, scrollTop: main.scrollTop
  };
}

function restoreBrowse() {
  clearTimeout(searchTimer);
  search.value = ''; filters.q = ''; glassBar.updateSearch();
  if (!browseSnapshot) { resetCatalogue(); return; }
  abortRequest();
  const saved = browseSnapshot;
  browseSnapshot = null;
  rows.splice(0, rows.length, ...saved.rows);
  buttons.splice(0, buttons.length, ...saved.buttons);
  list.replaceChildren(...saved.items);
  ({page, total, catalogueTotal} = saved);
  active = -1; failed = false;
  retry.hidden = true;
  statusText.textContent = '';
  // Restore the actual selection and scroll in one frame, before resuming
  // scroll-driven activation or pagination.
  preview.hidden = !rows.length;
  activate(saved.active);
  main.scrollTo({top: saved.scrollTop, behavior: 'instant'});
  measure(); writeQuery(); schedule();
}

function submitSearch() {
  clearTimeout(searchTimer);
  const value = search.value.trim();
  glassBar.updateSearch();
  if (value === filters.q) return;
  if (!value) { restoreBrowse(); return; }
  rememberBrowse();
  filters.q = value;
  resetCatalogue();
}

function dismissSearch() {
  clearTimeout(searchTimer);
  const unfinished = search.value.trim() !== filters.q || (!rows.length && (loading || failed));
  if ((browseSnapshot || filters.q) && (unfinished || !rows.length)) restoreBrowse();
  else { search.value = filters.q; glassBar.updateSearch(); }
}

// Keep the protected native documents above the sampled catalogue background.
function searchBackdrop(refresh) {
  if (!CSS.supports('position-anchor', '--demo-artwork')) return null;
  if (artworkSlot === artwork) {
    artworkSlot = document.createElement('div');
    artworkSlot.className = 'demo-artwork-slot';
    artworkSlot.setAttribute('aria-owns', artwork.id);
    artwork.before(artworkSlot);
    main.after(artwork);
    fitArtwork();
  }
  return catalogueBackdrop(main, refresh);
}

const viewport = new DemoViewport(main, () => { measure(); schedule(); });
const glassBar = embedShowcase ? null : new DemoGlassBar({
  createBackdrop: searchBackdrop,
  onOpenChange: open => viewport.setEditing(open),
  onDismiss: dismissSearch
});
if (!embedShowcase) {
  document.getElementById('searchForm').addEventListener('submit', event => { event.preventDefault(); submitSearch(); });
  search.addEventListener('input', event => {
    clearTimeout(searchTimer);
    if (!event.isComposing) {
      if (!search.value.trim()) submitSearch();
      else searchTimer = setTimeout(submitSearch, 200);
    }
  });
  search.addEventListener('compositionend', () => { clearTimeout(searchTimer); searchTimer = setTimeout(submitSearch, 200); });
}
retry.addEventListener('click', loadMore);
main.addEventListener('scroll', schedule, {passive: true});
window.addEventListener('resize', () => { measure(); schedule(); });
new ResizeObserver(schedule).observe(caption);
document.fonts.ready.then(() => { measure(); schedule(); });
loadMore();

if (embedShowcase) {
  const allowedOrigins = new Set([location.origin, location.origin]);
  const LOOP_BRANDS = 36;
  let showcaseActive = window.self === window.top;
  let showcaseFrame = 0;
  let showcaseLast = 0;
  let virtualScrollTop = 0;
  let holdUntil = performance.now() + 650;
  let resetting = false;

  const shouldRun = () => showcaseActive && !reducedMotion.matches && !document.hidden;

  function stepShowcase(now) {
    showcaseFrame = 0;
    if (!shouldRun()) { showcaseLast = 0; return; }
    if (!showcaseLast) showcaseLast = now;
    const dt = Math.min(0.1, (now - showcaseLast) / 1000);
    showcaseLast = now;
    if (!resetting && now >= holdUntil && centres.length > 1) {
      const targetIndex = Math.min(centres.length - 1, LOOP_BRANDS - 1);
      const maxTop = Math.max(0, Math.min(main.scrollHeight - main.clientHeight, centres[targetIndex] - activationLine()));
      if (maxTop > 0) {
        const speed = Math.max(22, 60 * (window.innerWidth / 1440));
        // Maintain a floating-point cursor so WebKit integer scrollTop truncation
        // cannot stall sub-pixel increments at 60/120 Hz.
        virtualScrollTop = Math.min(maxTop, virtualScrollTop + speed * dt);
        if (virtualScrollTop >= maxTop) {
          main.scrollTop = maxTop;
          schedule();
          resetting = true;
          setTimeout(() => {
            if (!embedShowcase) return;
            document.documentElement.dataset.showcaseReset = 'true';
            setTimeout(() => {
              virtualScrollTop = 0;
              main.scrollTop = 0;
              measure();
              update();
              delete document.documentElement.dataset.showcaseReset;
              resetting = false;
              holdUntil = performance.now() + 650;
              kickShowcase();
            }, 360);
          }, 800);
        } else {
          main.scrollTop = virtualScrollTop;
          schedule();
        }
      }
    }
    showcaseFrame = requestAnimationFrame(stepShowcase);
  }

  function kickShowcase() {
    if (shouldRun()) {
      if (!showcaseFrame) {
        showcaseLast = 0;
        showcaseFrame = requestAnimationFrame(stepShowcase);
      }
    } else if (showcaseFrame) {
      cancelAnimationFrame(showcaseFrame);
      showcaseFrame = 0;
      showcaseLast = 0;
    }
  }

  window.addEventListener('message', event => {
    if (!allowedOrigins.has(event.origin)) return;
    if (event.data?.type === 'logos-showcase') {
      const next = Boolean(event.data.active);
      if (next && !showcaseActive) holdUntil = Math.max(holdUntil, performance.now() + 350);
      showcaseActive = next;
      kickShowcase();
    }
  });
  if (window.self !== window.top) {
    try {
      const parentOrigin = document.referrer ? new URL(document.referrer).origin : location.origin;
      if (allowedOrigins.has(parentOrigin)) {
        window.parent.postMessage({ type: 'logos-showcase-ready' }, parentOrigin);
      }
    } catch {}
  }
  document.addEventListener('visibilitychange', kickShowcase);
  reducedMotion.addEventListener('change', kickShowcase);
  document.fonts.ready.then(() => { measure(); kickShowcase(); });
  kickShowcase();
}
