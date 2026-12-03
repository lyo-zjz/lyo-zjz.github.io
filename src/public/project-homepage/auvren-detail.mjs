import './editorial-detail.mjs';

// 1. Interactive 5-Entity Credential Graph Explorer
const graphTabs = [...document.querySelectorAll('[data-graph-tab]')];
const graphPanels = [...document.querySelectorAll('[data-graph-panel]')];
const graphSvgNodes = [...document.querySelectorAll('[data-graph-svg-node]')];

function selectGraphEntity(id) {
  graphTabs.forEach((tab) => {
    const active = tab.dataset.graphTab === id;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  graphPanels.forEach((panel) => {
    const active = panel.dataset.graphPanel === id;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  graphSvgNodes.forEach((node) => {
    node.classList.toggle('is-selected', node.dataset.graphSvgNode === id);
  });
}

graphTabs.forEach((tab) => {
  tab.addEventListener('click', () => selectGraphEntity(tab.dataset.graphTab));
});
graphSvgNodes.forEach((node) => {
  node.addEventListener('click', () => selectGraphEntity(node.dataset.graphSvgNode));
});
if (graphTabs.length) selectGraphEntity(graphTabs[0].dataset.graphTab);

// 2. Interactive Personal Spending & Health Rating Lens Switcher
const healthTabs = [...document.querySelectorAll('[data-health-tab]')];
const healthPanels = [...document.querySelectorAll('[data-health-panel]')];

healthTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.healthTab;
    healthTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    healthPanels.forEach((panel) => {
      const active = panel.dataset.healthPanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});
