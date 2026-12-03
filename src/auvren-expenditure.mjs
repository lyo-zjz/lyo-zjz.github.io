import report from './expenditure-sample.json' with { type: 'json' };

const format = new Intl.NumberFormat('en-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const amount = cents => format.format(cents / 100);
const sum = rows => rows.reduce((total, row) => total + row.cents, 0);
const groups = report.categories.map(group => ({ ...group, cents: sum(group.classes) }));
const meals = groups.find(group => group.name === 'Food').classes.filter(row => report.mealClasses.includes(row.name));

function sectors(rows, radius, hole = 0) {
  const total = sum(rows);
  let offset = 0;
  const point = (r, angle) => [r * Math.sin(angle), -r * Math.cos(angle)].map(n => n.toFixed(3)).join(' ');
  return rows.filter(row => row.cents > 0).map(({ name, cents, color }) => {
    const start = offset;
    offset += 2 * Math.PI * cents / total;
    const title = `<title>${name} · CNY ${amount(cents)}</title>`;
    if (cents === total) return hole
      ? `<circle r="${(radius+hole)/2}" fill="none" stroke="#${color}" stroke-width="${radius-hole}">${title}</circle>`
      : `<circle r="${radius}" fill="#${color}">${title}</circle>`;
    const arc = cents > total / 2 ? 1 : 0;
    const inner = hole ? `L ${point(hole,offset)} A ${hole} ${hole} 0 ${arc} 0 ${point(hole,start)}` : 'L 0 0';
    return `<path d="M ${point(radius,start)} A ${radius} ${radius} 0 ${arc} 1 ${point(radius,offset)} ${inner} Z" fill="#${color}">${title}</path>`;
  }).join('');
}

function labels(rows, ring) {
  const total = sum(rows);
  let fraction = 0;
  const points = rows.filter(row => row.cents > 0).map(row => {
    const share = row.cents / total;
    const angle = (fraction + share / 2) * Math.PI * 2;
    fraction += share;
    return { name: row.name, share, x: Math.sin(angle), y: -Math.cos(angle) };
  });
  const percentages = ring ? '' : points.filter(p => p.share >= .06).map(p =>
    `<text x="${p.x*65}" y="${p.y*65}" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="10">${Math.round(p.share*100)}%</text>`).join('');
  return percentages + [-1,1].map(side => {
    const entries = points.filter(p => (p.x >= 0) === (side > 0)).sort((a,b) => a.y-b.y);
    let previous = -128;
    return entries.map((p,index) => {
      const y = Math.min(116-(entries.length-index-1)*16, Math.max(previous+16,p.y*109));
      previous = y;
      return `<polyline points="${p.x*100},${p.y*100} ${side*115},${y} ${side*126},${y}" fill="none" stroke="#888" stroke-width=".65"/>
        <text x="${side*128}" y="${y-1}" text-anchor="${side>0?'start':'end'}">${p.name}${ring ? `<tspan x="${side*128}" dy="8">${(p.share*100).toFixed(1)}%</tspan>` : ''}</text>`;
    }).join('');
  }).join('');
}

function amountChart(title, rows, ring) {
  return `<figure class="ex-amount" data-ex-chart="${ring ? 'doughnut' : 'pie'}">
    <figcaption><strong>${title}</strong><span>${report.currency} ${amount(sum(rows))}</span></figcaption>
    <svg viewBox="-200 -128 400 256" role="img" aria-label="${title}: ${rows.map(r => r.name + ' ' + amount(r.cents)).join(', ')}">
      ${sectors(rows,100,ring ? 67 : 0)}${labels(rows,ring)}</svg>
  </figure>`;
}

const polar = (radius, angle) => [radius*Math.cos(angle), radius*Math.sin(angle)];
function link(from, to) {
  return `<line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" stroke="currentColor" stroke-width="1.4"/>`;
}
function dot([x,y], radius) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="currentColor"/>`;
}
function treeLabel(name, angle, radius, parent) {
  const [x,y] = polar(radius,angle);
  const left = Math.cos(angle) < -.00001;
  return `<text transform="translate(${x} ${y}) rotate(${angle*180/Math.PI+(left?180:0)})"
    text-anchor="${parent?'middle':left?'end':'start'}" y="${parent?-6:0}" dominant-baseline="${parent?'auto':'middle'}"
    font-size="${parent?14:12}" font-weight="${parent?600:400}" fill="#171717">${name}</text>`;
}

function taxonomy(focused) {
  const full = focused === undefined;
  const extent = full ? 308 : 181;
  const visible = full ? groups : [focused];
  const slots = groups.reduce((n,g) => n+g.classes.length+1,0);
  const step = Math.PI*2/slots;
  let start = -Math.PI/2;
  const branches = visible.map(group => {
    const mid = start + (group.classes.length-1)*step/2;
    const parent = full ? polar(108,mid) : [0,0];
    const trunk = full ? link(polar(12,mid),parent) + dot(parent,4) + treeLabel(group.name,mid,67,true) : '';
    const twigs = group.classes.map((entry,index) => {
      const angle = full ? start+index*step : index*2*Math.PI/group.classes.length-Math.PI/2;
      const radius = full ? 177 : 72;
      const leaf = polar(radius,angle);
      return `<g data-ex-class="${entry.name}"><title>${group.name} · ${entry.name} · CNY ${amount(entry.cents)}</title>
        ${link(full?parent:polar(26,angle),leaf)}${dot(leaf,2.8)}${treeLabel(entry.name,angle,radius+6,false)}</g>`;
    }).join('');
    start += (group.classes.length+1)*step;
    return `<g color="#${group.color}" data-ex-branch="${group.name}">${trunk}${twigs}</g>`;
  }).join('');
  const description = visible.map(g => g.name + ': ' + g.classes.map(r=>r.name).join(', ')).join('. ');
  return `<svg class="ex-tree" data-ex-group="${full?'all':focused.name}" ${full?'':'hidden'} viewBox="-${extent} -${extent} ${extent*2} ${extent*2}" role="img" aria-label="${description}">
    ${branches}${full ? dot([0,0],6) : `<text text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="600">${focused.name}</text>`}</svg>`;
}

export function expenditureTracker() {
  const mealRows = meals.map((row,index) => ({ ...row, color: report.classPalette[index] }));
  return `<section class="auvren-section auvren-surface auvren-part" id="part-spending" aria-labelledby="part-4-title">
    <div class="auvren-container"><header class="ex-heading"><div><p class="auvren-eyebrow">04 · Personal Expenditure</p>
      <h2 class="auvren-section-title" id="part-4-title">Expenditure Tracker</h2></div>
      <button id="ex-open" class="auvren-btn auvren-btn-primary" type="button" aria-haspopup="dialog">Open Expenditure Tracker</button></header>
    <div id="ex-inline"><div class="ex-report" id="ex-report"><p class="ex-sample">Sample amounts · CNY</p>
      <div class="ex-charts">${amountChart('Expenditure',groups,true)}${amountChart('Dining',mealRows,false)}</div>
      <section class="ex-taxonomy" aria-labelledby="ex-taxonomy-title">
        <div class="ex-tree-heading"><h3 id="ex-taxonomy-title">Category &amp; Class</h3>
        <select id="ex-category" aria-label="Category"><option value="all">All categories</option>${groups.map(g=>`<option>${g.name}</option>`).join('')}</select></div>
        ${taxonomy()}${groups.map(taxonomy).join('')}
      </section></div></div>
    <dialog class="ex-sheet" id="ex-sheet" aria-labelledby="ex-sheet-title" data-lenis-prevent>
      <header><h3 id="ex-sheet-title">Expenditure Tracker</h3><button type="button" id="ex-done">Done</button></header>
      <div id="ex-sheet-body"></div></dialog></div></section>`;
}
