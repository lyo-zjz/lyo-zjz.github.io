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

const report = document.getElementById('ex-report');
const sheet = document.getElementById('ex-sheet');
const category = document.getElementById('ex-category');
category.addEventListener('change', () => {
  for (const panel of report.querySelectorAll('[data-ex-group]')) {
    panel.toggleAttribute('hidden', panel.dataset.exGroup !== category.value);
  }
});
report.querySelector('.ex-tree[data-ex-group="all"]').addEventListener('click', event => {
  const branch = event.target.closest('[data-ex-branch]');
  if (branch) {
    category.value = branch.dataset.exBranch;
    category.dispatchEvent(new Event('change'));
  }
});
document.getElementById('ex-open').addEventListener('click', () => {
  document.getElementById('ex-sheet-body').append(report);
  sheet.showModal();
});
document.getElementById('ex-done').addEventListener('click', () => sheet.close());
sheet.addEventListener('close', () => {
  document.getElementById('ex-inline').append(report);
  document.getElementById('ex-open').focus({ preventScroll: true });
});
