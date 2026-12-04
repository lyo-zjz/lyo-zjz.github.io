import '/project-homepage/editorial-detail.mjs?ui=dae8e0f0610ad20eefa0';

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
