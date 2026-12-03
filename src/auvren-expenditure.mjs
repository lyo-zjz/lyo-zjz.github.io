import report from './expenditure-sample.json' with { type: 'json' };

const format = new Intl.NumberFormat('en-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const amount = cents => format.format(cents / 100);
const sum = rows => rows.reduce((total, row) => total + row.cents, 0);
const groups = report.categories.map(group => ({ ...group, cents: sum(group.classes) }));
const meals = groups.find(group => group.name === 'Food').classes.filter(row => report.mealClasses.includes(row.name));

function swatch(color) {
  return `<svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4" fill="#${color}"/></svg>`;
}

function table(title, column, rows) {
  return `<table><caption>${title}</caption><thead><tr><th scope="col">${column}</th><th scope="col">${report.currency}</th></tr></thead>
    <tbody>${rows.map(row => `<tr><th scope="row">${row.color ? swatch(row.color) : ''}${row.name}</th><td>${amount(row.cents)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">Total</th><td>${amount(sum(rows))}</td></tr></tfoot></table>`;
}

function sectors(rows, radius, hole = 0) {
  const total = sum(rows);
  let offset = 0;
  const point = (r, angle) => [r * Math.sin(angle), -r * Math.cos(angle)].map(n => n.toFixed(3)).join(' ');
  return rows.filter(row => row.cents > 0).map(({ name, cents, color }) => {
    const start = offset;
    offset += 2 * Math.PI * cents / total;
    const title = `<title>${name} · CNY ${amount(cents)}</title>`;
    if (cents === total) return `<circle r="${radius}" fill="#${color}">${title}</circle>`;
    const arc = cents > total / 2 ? 1 : 0;
    const inner = hole ? `L ${point(hole,offset)} A ${hole} ${hole} 0 ${arc} 0 ${point(hole,start)}` : 'L 0 0';
    return `<path d="M ${point(radius,start)} A ${radius} ${radius} 0 ${arc} 1 ${point(radius,offset)} ${inner} Z" fill="#${color}">${title}</path>`;
  }).join('');
}

function labels(rows, outside) {
  const total = sum(rows);
  let fraction = 0;
  const points = rows.filter(row => row.cents > 0).map(row => {
    const share = row.cents / total;
    const angle = (fraction + share / 2) * Math.PI * 2;
    fraction += share;
    return { name: row.name, share, x: Math.sin(angle), y: -Math.cos(angle) };
  });
  if (!outside) return points.filter(p => p.share >= .06).map(p =>
    `<text x="${p.x*43}" y="${p.y*43}" text-anchor="middle" dominant-baseline="middle" fill="white">${Math.round(p.share*100)}%</text>`).join('');
  return [-1,1].map(side => {
    const entries = points.filter(p => (p.x >= 0) === (side > 0)).sort((a,b) => a.y-b.y);
    let previous = -128;
    return entries.map((p,index) => {
      const y = Math.min(116-(entries.length-index-1)*16, Math.max(previous+16,p.y*109));
      previous = y;
      return `<polyline points="${p.x*100},${p.y*100} ${side*115},${y} ${side*126},${y}" fill="none" stroke="#888" stroke-width=".65"/>
        <text x="${side*128}" y="${y-1}" text-anchor="${side>0?'start':'end'}">${p.name}<tspan x="${side*128}" dy="8">${(p.share*100).toFixed(1)}%</tspan></text>`;
    }).join('');
  }).join('');
}

export function expenditureTracker() {
  const panels = groups.map((group, index) => {
    const rows = (group.name === 'Food' ? meals : group.classes).map((row, i) => ({
      ...row, color: report.classPalette[i % report.classPalette.length],
    }));
    return `<div class="ex-breakdown" data-ex-group="${index}"${index === 0 ? '' : ' hidden'}>
      <svg class="ex-chart" viewBox="-180 -128 360 256" role="img" aria-label="All categories around ${group.name === 'Food' ? 'seven dining classes' : group.name + ' classes'}">
        <use href="#ex-category-ring"/>${sum(rows) ? sectors(rows, 60) + labels(rows, false) : '<text text-anchor="middle" dominant-baseline="middle" font-size="8">CNY 0.00</text>'}</svg>
      <div><h4>${group.name === 'Food' ? 'Dining' : group.name} classes</h4><ul>${rows.map(row => `<li><span>${swatch(row.color)}${row.name}</span><span>${amount(row.cents)}</span></li>`).join('')}</ul>
      ${index === 0 ? '<p>Food includes coffee and beverages. Dining covers the seven meal classes.</p>' : ''}</div></div>`;
  }).join('');
  return `<section class="auvren-section auvren-surface auvren-part" id="part-spending" aria-labelledby="part-4-title">
    <div class="auvren-container"><header class="ex-heading"><div><p class="auvren-eyebrow">04 · Personal Expenditure</p>
      <h2 class="auvren-section-title" id="part-4-title">Expenditure Tracker</h2></div>
      <button id="ex-open" class="auvren-btn auvren-btn-primary" type="button" aria-haspopup="dialog">Open Expenditure Tracker</button></header>
    <div id="ex-inline"><div class="ex-report" id="ex-report"><p class="ex-sample">Sample amounts · CNY</p>
      <div class="ex-tables">${table('Expenditure','Category',groups)}${table('Dining','Class',meals)}</div>
      <label class="ex-selector">Category <select id="ex-category">${groups.map((group,i) => `<option value="${i}">${group.name}</option>`).join('')}</select></label>
      <svg class="ex-defs" width="0" height="0" aria-hidden="true"><defs><g id="ex-category-ring">${sectors(groups, 100, 67)}${labels(groups, true)}</g></defs></svg>
      ${panels}</div></div>
    <dialog class="ex-sheet" id="ex-sheet" aria-labelledby="ex-sheet-title" data-lenis-prevent>
      <header><h3 id="ex-sheet-title">Expenditure Tracker</h3><button type="button" id="ex-done">Done</button></header>
      <div id="ex-sheet-body"></div></dialog></div></section>`;
}
