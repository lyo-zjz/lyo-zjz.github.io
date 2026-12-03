import './editorial-detail.mjs';

// 3. Horizontal gallery buttons (Part 02 & Part 03)
for (const btn of document.querySelectorAll('[data-rail-prev], [data-rail-next]')) {
  btn.addEventListener('click', () => {
    const isNext = 'railNext' in btn.dataset;
    const railId = isNext ? btn.dataset.railNext : btn.dataset.railPrev;
    const rail = document.getElementById(railId);
    if (!rail) return;
    const delta = Math.max(280, Math.round(rail.clientWidth * 0.68));
    rail.scrollBy({ left: isNext ? delta : -delta, behavior: 'smooth' });
  });
}

// 4. Interactive Simulated Project UI (Ring spotlight + Git Pulse range switcher)
const simPhone = document.getElementById('nodus-project-sim');
const simPct = document.getElementById('sim-rings-pct');
const simLabel = document.getElementById('sim-rings-label');
const simMetricBtns = [...document.querySelectorAll('[data-ring-focus]')];

simMetricBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!simPhone) return;
    const ring = btn.dataset.ringFocus;
    const already = simPhone.dataset.focusedRing === ring;
    simMetricBtns.forEach((b) => b.classList.remove('is-focused'));
    if (already) {
      delete simPhone.dataset.focusedRing;
      if (simPct) simPct.textContent = '80%';
      if (simLabel) simLabel.textContent = 'Complete';
    } else {
      simPhone.dataset.focusedRing = ring;
      btn.classList.add('is-focused');
      if (simPct) simPct.textContent = btn.dataset.pct;
      if (simLabel) simLabel.textContent = btn.dataset.label;
    }
  });
});

const rangeBtns = [...document.querySelectorAll('[data-heat-range]')];
const heatGrids = [...document.querySelectorAll('[data-heat-grid]')];
const pulseCommits = document.getElementById('sim-pulse-commits');
const pulseActive = document.getElementById('sim-pulse-active');

rangeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.heatRange;
    rangeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    heatGrids.forEach((g) => { g.hidden = g.dataset.heatGrid !== mode; });
    if (pulseCommits) pulseCommits.textContent = btn.dataset.commits;
    if (pulseActive) pulseActive.textContent = btn.dataset.active;
  });
});

// 5. Interactive Tokenized Decomposition Explorer (Modules -> Components -> Atoms)
const tokTabs = [...document.querySelectorAll('[data-tok-tab]')];
const tokPanels = [...document.querySelectorAll('[data-tok-panel]')];

tokTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.tokTab;
    tokTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    tokPanels.forEach((panel) => {
      const active = panel.dataset.tokPanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});
