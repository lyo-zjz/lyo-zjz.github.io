import { detailMap } from '/vuelibre/cartofolio/chinois/map.mjs?ui=f20bab06a84464f2b317';
import { mountGlass, unmountGlass, refreshGlass } from '/vuelibre/cartofolio/chinois/glass.mjs?ui=f20bab06a84464f2b317';
export const one = (selector) => document.querySelector(selector);
export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function symbolIcon(id, className) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  if (className) svg.setAttribute('class', className);
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#' + id);
  svg.append(use);
  return svg;
}
export function photo(src, className) {
  if (src?.startsWith("/cartofolio/chinois/")) src = "https://vuelibre.com" + src;
  const img = element('img', '', className);
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.src = src;
  img.addEventListener(
    'error',
    () => {
      img.hidden = true;
    },
    { once: true },
  );
  return img;
}

export function setupPanelResize(onCompactChange) {
  const MAX_WIDTH = 0.4;
  const MIN_WIDTH = MAX_WIDTH * 0.618;
  const COMPACT_PX = 464;
  const directory = one('.directory');
  const resizer = one('#panel-resize');
  let fraction = MAX_WIDTH;
  let compact = false;

  function applyWidth(next) {
    fraction = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next));
    document.documentElement.style.setProperty('--dir-width', (fraction * 100).toFixed(3) + '%');
    resizer.setAttribute('aria-valuenow', String(Math.round((fraction / MAX_WIDTH) * 100)));
  }

  function syncCompact(notify = true) {
    const width = directory.clientWidth;
    if (!width) return;
    const next = width <= COMPACT_PX;
    if (next !== compact) {
      compact = next;
      directory.classList.toggle('is-compact', compact);
      if (notify) onCompactChange?.(compact);
    }
  }

  let dragging = false;
  let startX = 0;
  let startPx = 0;
  resizer.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    resizer.setPointerCapture(e.pointerId);
    dragging = true;
    startX = e.clientX;
    startPx = directory.getBoundingClientRect().width;
    document.documentElement.classList.add('is-resizing');
    resizer.dataset.dragging = '';
  });
  resizer.addEventListener('pointermove', (e) => {
    if (!dragging || !window.innerWidth) return;
    const nextPx = startPx + (startX - e.clientX);
    applyWidth(nextPx / window.innerWidth);
  });
  function stopDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (resizer.hasPointerCapture(e.pointerId)) resizer.releasePointerCapture(e.pointerId);
    document.documentElement.classList.remove('is-resizing');
    resizer.removeAttribute('data-dragging');
    refreshGlass();
  }
  resizer.addEventListener('pointerup', stopDrag);
  resizer.addEventListener('pointercancel', stopDrag);
  resizer.addEventListener('dblclick', () => {
    applyWidth(fraction > (MAX_WIDTH + MIN_WIDTH) / 2 ? MIN_WIDTH : MAX_WIDTH);
    refreshGlass();
  });
  resizer.addEventListener('keydown', (e) => {
    const step = (MAX_WIDTH - MIN_WIDTH) * 0.1;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      applyWidth(fraction + step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      applyWidth(fraction - step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      applyWidth(MIN_WIDTH);
    } else if (e.key === 'End') {
      e.preventDefault();
      applyWidth(MAX_WIDTH);
    }
  });

  new ResizeObserver(() => syncCompact(true)).observe(directory);
  syncCompact(false);

  return {
    isCompact: () => compact || directory.clientWidth <= COMPACT_PX,
    setRatio(ratio) {
      applyWidth(MAX_WIDTH * ratio);
    },
  };
}

export function setupMobileBleed() {
  const TOP_BLEED = 120;
  if (document.documentElement?.dataset?.embed === 'showcase') return;
  if (!CSS.supports?.('-webkit-touch-callout', 'none')) return;
  const portrait = matchMedia('(max-width: 760px) and (pointer: coarse)');
  const landscape = matchMedia('(max-width: 960px) and (max-height: 520px)');
  const standalone = matchMedia('(display-mode: standalone)');
  let timer;

  const isActive = () =>
    portrait.matches && !landscape.matches && !standalone.matches && !navigator.standalone;

  function anchor() {
    if (!isActive()) return;
    if (document.activeElement?.matches?.('input, textarea, select')) return;
    if (one('#preview')?.open || one('#gallery')?.open) return;
    if (Math.abs(window.scrollY - TOP_BLEED) > 4) window.scrollTo(0, TOP_BLEED);
  }

  function sync() {
    const on = isActive();
    document.documentElement.classList.toggle('ios-bleed', on);
    if (on) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      anchor();
      requestAnimationFrame(anchor);
      setTimeout(anchor, 120);
    } else if (window.scrollY) {
      window.scrollTo(0, 0);
    }
  }

  function scheduleAnchor() {
    if (!isActive()) return;
    clearTimeout(timer);
    timer = setTimeout(anchor, 160);
  }

  portrait.addEventListener('change', sync);
  landscape.addEventListener('change', sync);
  standalone.addEventListener('change', sync);
  window.addEventListener('scroll', scheduleAnchor, { passive: true });
  window.addEventListener('pageshow', sync);
  document.addEventListener('focusout', (e) => {
    if (e.target?.matches?.('input, textarea, select')) {
      clearTimeout(timer);
      timer = setTimeout(anchor, 140);
    }
  });
  sync();
}

export function setupSegmentedControls() {
  const controllers = [];
  for (const group of document.querySelectorAll('.sections, .segments')) {
    const thumb = element('span', '', 'seg-thumb');
    thumb.setAttribute('aria-hidden', 'true');
    group.prepend(thumb);

    const buttons = () => [...group.querySelectorAll(':scope > button')];
    const activeButton = () =>
      buttons().find((b) => b.hasAttribute('aria-current') || b.getAttribute('aria-pressed') === 'true') ||
      buttons()[0];

    let needsInstant = true;
    let pointerId = null;
    let startX = 0;
    let dragOffset = 0;
    let dragging = false;
    let previewBtn = null;
    let suppressClick = false;

    function place(target, instant = false) {
      if (group.hidden || !target || !target.offsetWidth) {
        needsInstant = true;
        return;
      }
      const immediate = instant || needsInstant;
      needsInstant = false;
      if (immediate) group.setAttribute('data-instant', '');
      group.style.setProperty('--seg-x', target.offsetLeft + 'px');
      thumb.style.width = target.offsetWidth + 'px';
      if (immediate) {
        void thumb.offsetWidth;
        requestAnimationFrame(() => group.removeAttribute('data-instant'));
      }
    }

    function setPreview(next) {
      if (previewBtn === next) return;
      previewBtn?.removeAttribute('data-seg-preview');
      previewBtn = next;
      previewBtn?.setAttribute('data-seg-preview', '');
    }

    group.addEventListener(
      'click',
      (e) => {
        if (suppressClick && e.isTrusted) {
          e.stopImmediatePropagation();
          e.preventDefault();
          suppressClick = false;
        }
      },
      true,
    );

    group.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const btn = e.target.closest('button');
      if (!btn || !group.contains(btn)) return;
      const current = activeButton();
      if (!current) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      const rect = group.getBoundingClientRect();
      dragOffset = btn === current ? e.clientX - (rect.left + current.offsetLeft) : current.offsetWidth / 2;
      dragging = false;
      previewBtn = current;
    });

    group.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) < 4) return;
      const list = buttons();
      if (!list.length) return;
      if (!dragging) {
        dragging = true;
        group.setPointerCapture(e.pointerId);
        group.setAttribute('data-dragging', '');
      }
      const rect = group.getBoundingClientRect();
      const first = list[0];
      const last = list[list.length - 1];
      const curW = parseFloat(thumb.style.width) || first.offsetWidth;
      const minX = first.offsetLeft;
      const maxX = last.offsetLeft + last.offsetWidth - curW;
      const rawX = e.clientX - rect.left - dragOffset;
      let x = rawX;
      if (rawX < minX) x = minX + (rawX - minX) * 0.18;
      else if (rawX > maxX) x = maxX + (rawX - maxX) * 0.18;

      const center = x + curW / 2;
      let hovered = list[0];
      let bestDist = Infinity;
      for (const b of list) {
        const bc = b.offsetLeft + b.offsetWidth / 2;
        const d = Math.abs(center - bc);
        if (d < bestDist) {
          bestDist = d;
          hovered = b;
        }
      }
      setPreview(hovered);
      if (hovered.offsetWidth !== curW) thumb.style.width = hovered.offsetWidth + 'px';
      group.style.setProperty('--seg-x', x.toFixed(1) + 'px');
    });

    function finishDrag(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (!dragging) {
        previewBtn = null;
        return;
      }
      if (group.hasPointerCapture(e.pointerId)) group.releasePointerCapture(e.pointerId);
      dragging = false;
      group.removeAttribute('data-dragging');
      const target = previewBtn || activeButton();
      setPreview(null);
      const current = activeButton();
      if (target && target !== current) {
        suppressClick = true;
        setTimeout(() => {
          suppressClick = false;
        }, 0);
        target.click();
      } else {
        place(current, false);
      }
    }

    group.addEventListener('pointerup', finishDrag);
    group.addEventListener('pointercancel', finishDrag);
    new ResizeObserver(() => {
      if (!dragging) place(activeButton(), true);
    }).observe(group);

    controllers.push((instant) => {
      if (!dragging) place(activeButton(), instant);
    });
  }

  const sync = (instant = false) => {
    for (const fn of controllers) fn(instant);
  };
  document.fonts?.ready?.then(() => sync(true));
  return sync;
}

const dates = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
function dateRange(item) {
  const values = [...new Set([item.startDate, item.endDate].filter(Boolean))]
    .map((v) => new Date(v))
    .filter((v) => Number.isFinite(v.valueOf()));
  return values.map((v) => dates.format(v)).join(' – ');
}
export function rate(place) {
  if (!(Number(place.rate) > 0)) return '';
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: place.currency || 'CNY',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(place.rate);
}
const dialog = one('#preview');
let disposeMap;
dialog.addEventListener('close', () => {
  disposeMap?.();
  disposeMap = null;
});
one('#preview-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog && !e.target.closest('.preview-scroll')) dialog.close();
});

const galleryDialog = one('#gallery');
const pages = one('.gallery-pages');
one('#gallery-close').onclick = () => galleryDialog.close();
galleryDialog.addEventListener('close', () => pages.replaceChildren());
galleryDialog.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  pages.scrollBy({ left: pages.clientWidth * (event.key === 'ArrowRight' ? 1 : -1), behavior: 'smooth' });
});

function connectGallery(content) {
  const pictures = [...content.querySelectorAll('img')].filter((img) => !img.closest('.detail-map'));
  if (!pictures.length) return;
  for (const img of pictures) {
    if (img.closest('.photo-zoom')) continue;
    const opener = element('button', '', 'photo-zoom');
    opener.setAttribute('aria-label', 'Enlarge photo');
    img.replaceWith(opener);
    opener.append(img);
    opener.onclick = () => {
      const urls = [...new Set([...content.querySelectorAll('.photo-zoom img')].map((img) => img.src))];
      pages.replaceChildren(...urls.map((url) => photo(url)));
      galleryDialog.showModal();
      pages.scrollLeft = urls.indexOf(img.src) * pages.clientWidth;
    };
  }
}

function appendRoomsAndGallery(container, place, content) {
  for (const room of place.rooms || []) {
    const group = element('div', '', 'room-pair');
    const figure = element('figure');
    if (room.image) figure.append(photo(room.image));
    figure.append(
      element(
        'figcaption',
        [
          room.type,
          room.name,
          room.area && room.area + ' m²',
          rate({ rate: room.rate, currency: place.currency }),
        ]
          .filter(Boolean)
          .join(' · '),
      ),
    );
    group.append(figure);
    if (room.bathroom && room.bathroom !== room.image) {
      const bath = element('figure');
      bath.append(photo(room.bathroom), element('figcaption', 'Bathroom'));
      group.append(bath);
    }
    container.append(group);
  }
  if (place.gallery?.length) {
    const gallery = element('div', '', 'gallery-strip');
    for (const image of new Set(place.gallery))
      if (image !== place.coverImageUrl) gallery.append(photo(image));
    if (gallery.childElementCount) container.append(gallery);
  }
  connectGallery(content);
}

export function openPreview(place, label, url, mode) {
  const content = one('#preview-content');
  disposeMap?.();
  disposeMap = null;
  content.replaceChildren();
  const hero = element('header', '', 'preview-hero');
  if (place.coverImageUrl || place.tab === 'hotels')
    hero.append(
      photo(place.coverImageUrl || '/vuelibre/cartofolio/chinois/art/hotel-placeholder.png', 'preview-image'),
    );
  const title = element('div', '', 'preview-title');
  title.append(
    element('h1', place.name),
    element('small', [label, place.cityName, rate(place)].filter(Boolean).join(' · ')),
  );
  hero.append(title);
  content.append(hero);
  const body = element('div', '', 'preview-body');
  content.append(body);
  const lines = [dateRange(place), place.address, place.hours, place.description];
  for (const [i, line] of lines.entries())
    if (line) body.append(element('p', line, i === 0 ? 'preview-meta' : ''));
  if (place.dishes?.length)
    body.append(element('h2', 'Recommended dishes'), element('p', place.dishes.join(' · ')));
  if (place.tab === 'dining' && place.dishes?.length) {
    const photos = element('div', '', 'gallery-strip');
    body.append(photos);
    fetch('https://vuelibre.com/cartofolio/chinois/api/dining-media?' + new URLSearchParams({ id: place.id }))
      .then((response) => (response.ok ? response.json() : []))
      .then((dishes) => {
        if (!photos.isConnected) return;
        for (const dish of dishes) {
          const image = photo(dish.image);
          image.alt = dish.name || '';
          photos.append(image);
        }
        connectGallery(content);
      })
      .catch(() => photos.remove());
  }
  const detailSlot = element('div', '', 'preview-detail-slot');
  body.append(detailSlot);
  if (place.tab === 'hotels' && !place._detailLoaded) {
    appendRoomsAndGallery(detailSlot, place, content);
    fetch('https://vuelibre.com/cartofolio/chinois/api/hotel-detail?' + new URLSearchParams({ id: place.id }))
      .then((response) => (response.ok ? response.json() : null))
      .then((detail) => {
        if (!detail || !detailSlot.isConnected) return;
        Object.assign(place, {
          description: detail.description,
          openingDate: detail.openingDate,
          rooms: detail.rooms || place.rooms,
          gallery: detail.gallery || [],
          _detailLoaded: true,
        });
        detailSlot.replaceChildren();
        if (detail.description) detailSlot.append(element('p', detail.description));
        appendRoomsAndGallery(detailSlot, place, content);
      })
      .catch(() => {});
  } else {
    appendRoomsAndGallery(detailSlot, place, content);
  }
  for (const a of place.activities || []) {
    if (a.name) body.append(element('h2', a.name));
    if (a.image) body.append(photo(a.image, 'preview-image'));
    if (dateRange(a)) body.append(element('p', dateRange(a)));
  }
  const insetMap = element('div', '', 'detail-map');
  const actions = element('div', '', 'preview-actions');
  let nav;
  if (place.position) {
    nav = new URL('https://uri.amap.com/marker');
    nav.search = new URLSearchParams({
      position: place.position.join(','),
      name: place.name,
      coordinate: 'gaode',
      src: 'cartofolio',
      callnative: '0',
    });
  }
  for (const [name, href] of [
    ['Open in AMap', nav],
    [place.tab === 'dining' ? 'Guide' : 'Website', place.sourceUrl],
    ['Dianping', place.reviewUrl],
  ]) {
    if (!href) continue;
    const a = element('a', name);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(symbolIcon('arrow-up-right', 'sf-fill'));
    actions.append(a);
  }
  const share = element('button', 'Copy link');
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      share.textContent = 'Link copied';
    } catch {
      const field = element('input');
      field.type = 'url';
      field.readOnly = true;
      field.value = url;
      actions.append(field);
      field.select();
    }
  };
  actions.append(share);
  body.append(actions);
  connectGallery(content);
  if (!dialog.open) dialog.showModal();
  refreshGlass(one('#preview-close'));
  dialog.scrollTop = 0;
  if (window.AMap?.Map && place.position) {
    body.insertBefore(insetMap, actions);
    disposeMap = detailMap(insetMap, place, mode);
  }
}

export function installFilterMenus() {
  let popup, owner;
  function close(returnFocus = false) {
    if (!popup) return;
    unmountGlass(popup);
    popup.remove();
    popup = null;
    owner.setAttribute('aria-expanded', 'false');
    if (returnFocus) owner.focus();
    owner = null;
  }
  function open(select, trigger) {
    if (owner === trigger) {
      close(true);
      return;
    }
    close();
    owner = trigger;
    const rect = trigger.getBoundingClientRect();
    popup = element('div', '', 'filter-popup glass-surface');
    popup.dataset.glass = 'menu';
    popup.setAttribute('role', 'listbox');
    if (select.multiple) popup.setAttribute('aria-multiselectable', 'true');
    popup.setAttribute('aria-label', select.getAttribute('aria-label'));
    const width = Math.max(168, rect.width);
    popup.style.width = width + 'px';
    popup.style.left = Math.max(8, Math.min(innerWidth - width - 8, rect.left)) + 'px';
    popup.style.top = rect.bottom + 6 + 'px';
    for (const option of select.options) {
      const button = element('button');
      button.type = 'button';
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', String(option.selected));
      button.append(element('span', option.textContent), symbolIcon('check-icon', 'option-check'));
      button.onclick = () => {
        if (select.multiple && option.value) {
          button.focus({ preventScroll: true });
          option.selected = !option.selected;
          select.options[0].selected = ![...select.selectedOptions].some((o) => o.value);
          [...popup.children].forEach((node, i) =>
            node.setAttribute('aria-selected', String(select.options[i].selected)),
          );
        } else {
          select.value = option.value;
          close(true);
        }
        select.dispatchEvent(new Event('change', { bubbles: true }));
      };
      popup.append(button);
    }
    document.body.append(popup);
    mountGlass(popup);
    trigger.setAttribute('aria-expanded', 'true');
    popup.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true });
    const active = popup.querySelector(':focus');
    if (active) popup.scrollTop = Math.max(0, active.offsetTop - popup.clientHeight / 2);
    popup.onkeydown = (e) => {
      const buttons = [...popup.children],
        index = buttons.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key === 'Tab') {
        close(true);
        return;
      }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        buttons[
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? buttons.length - 1
              : Math.min(buttons.length - 1, Math.max(0, index + (e.key === 'ArrowDown' ? 1 : -1)))
        ].focus();
      }
    };
  }
  for (const select of document.querySelectorAll('.filter-slot select')) {
    const trigger = select.previousElementSibling;
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.onclick = () => open(select, trigger);
    trigger.onkeydown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open(select, trigger);
      }
    };
  }
  document.addEventListener('keydown', (e) => {
    if (popup && e.key === 'Escape') {
      e.preventDefault();
      close(true);
    }
  });
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (popup && !popup.contains(e.target) && e.target !== owner && !e.target.closest('.filter')) close();
    },
    true,
  );
  window.addEventListener('resize', () => close());
  return close;
}
