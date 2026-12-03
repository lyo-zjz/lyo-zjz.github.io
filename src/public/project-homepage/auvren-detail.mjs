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

const overview = document.querySelector('.ex-tree[data-ex-group="all"]');
const subtrees = [...document.querySelectorAll('.ex-tree:not([data-ex-group="all"])')];
const back = document.querySelector('.ex-back');
let selectedBranch;

function openBranch(event) {
  const branch = event.target.closest('[data-ex-branch]');
  if (!branch) return;
  selectedBranch = branch;
  for (const tree of subtrees) {
    tree.toggleAttribute('hidden', tree.dataset.exGroup !== branch.dataset.exBranch);
  }
  overview.setAttribute('hidden', '');
  back.hidden = false;
  back.focus({ preventScroll: true });
}

overview.addEventListener('click', openBranch);
overview.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openBranch(event);
  }
});
back.addEventListener('click', () => {
  for (const tree of subtrees) tree.setAttribute('hidden', '');
  overview.removeAttribute('hidden');
  back.hidden = true;
  selectedBranch.focus({ preventScroll: true });
});
