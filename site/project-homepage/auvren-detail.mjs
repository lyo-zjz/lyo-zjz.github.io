import '/project-homepage/editorial-detail.mjs?ui=47025fa4b88d8a63d660';

const graph = document.querySelector('#auvren-graph-explorer');
const records = graph.querySelectorAll('button[aria-controls]');
for (const record of records) {
  record.addEventListener('click', () => {
    for (const item of records) {
      const selected = item === record;
      item.setAttribute('aria-pressed', String(selected));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}
