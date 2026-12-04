import report from './expenditure-sample.json' with { type: 'json' };

const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const amount = cents => report.currencySymbol + format.format(cents / 100);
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
    const title = `<title>${name} · ${amount(cents)}</title>`;
    if (cents === total) return hole
      ? `<circle r="${(radius+hole)/2}" fill="none" stroke="#${color}" stroke-width="${radius-hole}">${title}</circle>`
      : `<circle r="${radius}" fill="#${color}">${title}</circle>`;
    const arc = cents > total / 2 ? 1 : 0;
    const inner = hole ? `L ${point(hole,offset)} A ${hole} ${hole} 0 ${arc} 0 ${point(hole,start)}` : 'L 0 0';
    return `<path d="M ${point(radius,start)} A ${radius} ${radius} 0 ${arc} 1 ${point(radius,offset)} ${inner} Z" fill="#${color}">${title}</path>`;
  }).join('');
}

const ringRadius = 160;
const diningToRingRatio = 0.618;

function labels(rows, ring, plotRadius) {
  const total = sum(rows);
  let fraction = 0;
  const points = rows.filter(row => row.cents > 0).map(row => {
    const share = row.cents / total;
    const angle = (fraction + share / 2) * Math.PI * 2;
    fraction += share;
    return { name: row.name, share, x: Math.sin(angle), y: -Math.cos(angle) };
  });
  const percentages = ring ? '' : points.filter(p => p.share >= .06).map(p =>
    `<text x="${p.x*plotRadius*.65}" y="${p.y*plotRadius*.65}" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="10">${Math.round(p.share*100)}%</text>`).join('');
  return percentages + [-1,1].map(side => {
    const entries = points.filter(p => (p.x >= 0) === (side > 0)).sort((a,b) => a.y-b.y);
    let previous = -178;
    return entries.map((p,index) => {
      const y = Math.min(166-(entries.length-index-1)*18, Math.max(previous+18,p.y*(plotRadius+7)));
      previous = y;
      const shoulder = Math.max(Math.abs(p.x)*plotRadius, Math.sqrt(Math.max(0,plotRadius**2-y**2)))+4;
      const labelX = side*(shoulder+9);
      const words = p.name.split(' ');
      const wrap = !ring && words.length > 2;
      const top = wrap ? words[0] : p.name;
      const bottom = ring ? (p.share*100).toFixed(1)+'%' : wrap ? words.slice(1).join(' ') : '';
      return `<polyline points="${p.x*plotRadius},${p.y*plotRadius} ${side*shoulder},${y} ${side*(shoulder+7)},${y}" fill="none" stroke="#888" stroke-width=".65"/>
        <text x="${labelX}" y="${y-1}" text-anchor="${side>0?'start':'end'}">${top}${bottom ? `<tspan x="${labelX}" dy="10">${bottom}</tspan>` : ''}</text>`;
    }).join('');
  }).join('');
}

function amountChart(title, rows, ring) {
  const plotRadius = ring ? ringRadius : ringRadius * diningToRingRatio;
  return `<figure class="ex-amount" data-ex-chart="${ring ? 'doughnut' : 'pie'}">
    <figcaption><strong>${title}</strong><span>${amount(sum(rows))}</span></figcaption>
    <svg viewBox="-228 -180 456 360" role="img" aria-label="${title}: ${rows.map(r => r.name + ' ' + amount(r.cents)).join(', ')}">
      ${sectors(rows,plotRadius,ring ? plotRadius*.67 : 0)}${labels(rows,ring,plotRadius)}</svg>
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

function taxonomy() {
  const slots = groups.reduce((n, group) => n + group.classes.length + 1, 0);
  const step = 2 * Math.PI / slots;
  let start = -Math.PI / 2;
  const branches = groups.map(group => {
    const mid = start + (group.classes.length - 1) * step / 2;
    const parent = polar(108, mid);
    const twigs = group.classes.map((entry, index) => {
      const angle = start + index * step;
      const leaf = polar(177, angle);
      return `${link(parent, leaf)}<g class="ex-node" data-ex-class="${entry.name}">${dot(leaf, 2.8)}${treeLabel(entry.name, angle, 183, false)}</g>`;
    }).join('');
    start += (group.classes.length + 1) * step;
    return `<g color="#${group.color}" data-ex-branch="${group.name}">${link(polar(12, mid), parent)}
      <g class="ex-node">${dot(parent, 4)}${treeLabel(group.name, mid, 67, true)}</g>${twigs}</g>`;
  }).join('');
  const description = groups.map(group => group.name + ': ' + group.classes.map(row => row.name).join(', ')).join('. ');
  return `<svg class="ex-tree" viewBox="-296 -292 562 546" role="img" aria-labelledby="ex-taxonomy-title ex-taxonomy-desc">
    <desc id="ex-taxonomy-desc">${description}</desc>${branches}${dot([0, 0], 6)}</svg>`;
}

export function expenditureTracker() {
  const mealRows = meals.map((row,index) => ({ ...row, color: report.classPalette[index] }));
  return `<section class="auvren-section auvren-surface auvren-part" id="part-spending" aria-labelledby="part-4-title">
    <header class="auvren-container ex-heading"><p class="auvren-eyebrow">04 · Personal Expenditure</p>
      <h2 class="auvren-section-title" id="part-4-title">Expenditure Tracker</h2></header>
    <div class="ex-report" id="ex-report">
      <section class="ex-taxonomy" aria-labelledby="ex-taxonomy-title">
        <h3 id="ex-taxonomy-title">Category &amp; Class</h3>
        ${taxonomy()}
      </section>
      <p class="ex-sample">Sample amounts · ${report.currencySymbol}</p>
      <div class="ex-charts">${amountChart('Expenditure',groups,true)}${amountChart('Dining',mealRows,false)}</div>
    </div>
  </section>`;
}
