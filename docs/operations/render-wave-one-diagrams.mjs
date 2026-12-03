// Coordinates are SVG user units. Each edge starts and ends on a named node.
import { readFile, writeFile } from 'node:fs/promises';

const publicRoot = new URL('../../src/public/project-homepage/', import.meta.url);
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const icon = (await readFile(new URL('viarc/app-icon.png', publicRoot))).toString('base64');

function drawing(title) {
  const regions = [], shapes = [], paths = [], captions = [];
  const nodes = new Map();
  function region(x, y, w, h, label) {
    regions.push(`<g class="region"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="0" fill="#fcfcfc" stroke="#888888" stroke-width="1"/><text x="${x+w/2}" y="${y+24}" font-size="22" font-weight="600">${escape(label)}</text></g>`);
  }
  function node(id, x, y, w, title, lines = [], { image = false, height = 72 } = {}) {
    const h = height;
    nodes.set(id, {x,y,w,h});
    const top = y - (lines.length * 21)/2 + (image ? 30 : 0);
    shapes.push(`<g class="node" id="${id}"><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="0" fill="#eeeeee" stroke="#999999" stroke-width="1"/>
      ${image ? `<image x="${x-26}" y="${top-67}" width="52" height="52" href="data:image/png;base64,${icon}"/>` : ''}
      <text x="${x}" y="${top}" font-size="18" font-weight="600">${escape(title)}</text>
      ${lines.map((s,i)=>`<text x="${x}" y="${top+21*(i+1)}" font-size="15">${escape(s)}</text>`).join('\n')}</g>`);
  }
  function port(id, side, offset) {
    const {x,y,w,h} = nodes.get(id);
    return {l:[x-w/2,y+offset],r:[x+w/2,y+offset],t:[x+offset,y-h/2],b:[x+offset,y+h/2]}[side];
  }
  function edge(from, to, { start='r', end='l', startOffset=0, endOffset=0, via=[], dashed=false, label } = {}) {
    const points=[port(from,start,startOffset), ...via, port(to,end,endOffset)];
    let path='M '+points[0].join(' ');
    for(let i=1;i<points.length;i++) {
      const [x,y]=points[i], [px,py]=points[i-1];
      if(x===px && y===py) continue;
      if(x!==px && y!==py) throw Error('Diagonal: '+from+' → '+to);
      path+=y===py?' H '+x:' V '+y;
    }
    paths.push(`<path class="edge" data-from="${from}" data-to="${to}" d="${path}" fill="none" stroke="#666666" stroke-width="1.4" ${dashed?'stroke-dasharray="6 5"':''} marker-end="url(#arrow)"/>`);
    if(label) {
      const [x,y,text]=label,w=text.length*8+16;
      captions.push(`<g class="edge-label"><rect x="${x-w/2}" y="${y-10}" width="${w}" height="20" fill="#ffffff"/><text x="${x}" y="${y}" font-size="14">${escape(text)}</text></g>`);
    }
  }
  async function save(name) {
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2120" height="860" viewBox="0 0 2120 860" role="img" aria-labelledby="title">
<title id="title">${escape(title)}</title><rect width="2120" height="860" fill="#ffffff"/>
<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#444444"/></marker></defs>
<g font-family="Arial, sans-serif" text-anchor="middle" dominant-baseline="central" fill="#222222">
${[...regions,...paths,...shapes,...captions].join('\n')}
</g></svg>\n`;
    await writeFile(new URL('project-'+name+'-architecture.svg',publicRoot),svg.replace(/^[ \t]+$/gm, ''));
  }
  return {region,node,edge,save};
}

async function archives() {
  const {region,node,edge,save}=drawing('Student Archives · decoding, classification and archival handoff');
  region(22,20,2076,263,'Black Hole · Fixed-Width Decoder');
  region(22,306,2076,530,'Saved Paper Files · Template Classification');
  node('dat',180,146,262,'Legacy DAT / Tabular Inputs');
  node('parser',555,146,284,'Format-Specific Layout Parser',['Student headers · course rows']);
  node('identity',941,146,264,'Identity Reconciliation',['Surname + given name + DOB']);
  node('sidecar',941,235,264,'Unparsed Line Sidecar');
  node('export',1344,146,250,'Structured Export',['DOCX · CSV']);
  node('batch',1800,146,348,'Multi-File CSV Batch Integration',['Validate field count across inputs']);
  edge('dat','parser'); edge('parser','identity'); edge('identity','export'); edge('export','batch',{label:[1563,146,'CSV files']});
  edge('parser','sidecar',{start:'b',via:[[555,235]],dashed:true,label:[705,235,'unparsed']});
  node('samples',155,425,216,'Representative PDFs');
  node('study',446,425,220,'Template Study',['Create or append samples']);
  node('features',728,425,214,'Feature Extraction',['Page layout signals']);
  node('library',1033,425,284,'Named Typed Template Library');
  node('scans',155,604,236,'Paper & Microfiche Scans');
  node('prep',446,604,220,'PDF Preparation',['Rasterize · crop · clean']);
  node('classifier',1033,604,268,'Template Classifier',['Acceptance margin ≥ 1.15']);
  node('matched',1390,510,232,'Matched Template');
  node('low',1390,604,232,'Low-Confidence Review');
  node('unknown',1390,700,232,'Unknown Hold');
  node('receipt',1033,768,268,'Classification Receipt',['Folder · candidate · margin · error']);
  node('archive',1830,510,322,'Receive & Final Archive',['Reviewed files · selected template']);
  node('external',1830,735,322,'External Automation Handoff',['Document Intelligence → Power Platform']);
  edge('samples','study');edge('study','features');edge('features','library');
  edge('library','classifier',{start:'b',end:'t',label:[1033,505,'studied models']});
  edge('scans','prep');edge('prep','classifier',{label:[727,604,'prepared PDF']});
  edge('classifier','matched',{via:[[1220,604],[1220,510]]});
  edge('classifier','low');edge('classifier','unknown',{via:[[1220,604],[1220,700]]});
  edge('classifier','receipt',{start:'b',end:'t',label:[1033,687,'log each result']});
  edge('matched','archive');edge('low','archive',{via:[[1595,604],[1595,510]],dashed:true,label:[1595,585,'after review']});
  edge('unknown','archive',{via:[[1640,700],[1640,510]],dashed:true,label:[1600,700,'manual filing']});
  edge('archive','external',{start:'b',end:'t',dashed:true,label:[1830,630,'external handoff']});
  await save('student-archives');
}

async function viarc() {
  const {region,node,edge,save}=drawing('Viarc · private mesh, remote control and host-backed location');
  region(298,20,1798,188,'Private Mesh');
  region(298,232,1798,324,'Remote Control');
  region(298,580,1798,254,'Host-Backed Location');
  node('viarc',125,355,176,'Viarc',[],{image:true,height:134});
  node('packet',480,127,275,'Packet Tunnel',['IPv4 / IPv6']);
  node('engine',922,127,310,'Embedded Tailscale Engine',['Routes · MTU · split DNS']);
  node('mesh',1400,127,252,'Encrypted Mesh');
  node('peers',1860,127,254,'Admitted Peers');
  node('admit',480,355,275,'Remote Admission',['Owner-scoped lease']);
  node('link',922,355,310,'Private Remote Link',['App-contained transport']);
  node('host',1590,355,340,'Moonlight / Sunshine Host',['Encrypted media · return input']);
  node('picker',480,488,224,'Window Picker');
  node('broker',817,488,240,'Workspace Broker');
  node('portrait',1154,488,235,'Portrait Display');
  node('keyframe',1491,488,237,'Keyframe Capture');
  node('restore',1850,488,254,'Restore on Exit');
  node('map',480,700,250,'MapKit',['Set / Restore']);
  node('https',808,700,237,'Pinned HTTPS');
  node('ota',1140,700,246,'Paired iOS OTA Host',['Intent retention']);
  node('location',1492,700,249,'Developer Location Service');
  node('readback',1850,700,294,'iPhone Core Location Readback');
  edge('viarc','packet',{via:[[255,355],[255,127]]}); edge('viarc','admit');
  edge('viarc','map',{via:[[255,355],[255,700]]});
  edge('packet','engine');edge('engine','mesh');edge('mesh','peers');
  edge('admit','link');edge('link','host',{label:[1258,355,'leased session']});
  edge('admit','picker',{start:'b',end:'t',dashed:true,label:[480,422,'Phone Window Mode · demo']});
  edge('picker','broker',{dashed:true});edge('broker','portrait',{dashed:true});edge('portrait','keyframe',{dashed:true});edge('keyframe','restore',{dashed:true});
  edge('host','keyframe',{start:'b',end:'t',via:[[1590,416],[1491,416]],dashed:true});
  edge('map','https');edge('https','ota');edge('ota','location');edge('location','readback');
  edge('readback','map',{start:'b',end:'b',via:[[1850,792],[480,792]],dashed:true,label:[1100,792,'fresh device observation']});
  await save('viarc');
}

async function ota() {
  const {region,node,edge,save}=drawing('iOS OTA · one paired bridge for install, control and debugging');
  region(690,36,1084,200,'Remote Installation');
  region(690,310,1084,202,'Remote Control');
  region(690,577,1084,206,'Live Debugging');
  node('bundle',145,149,244,'Signed App Bundle');
  node('plan',145,429,244,'Signed XCTest / Test Plan');
  node('request',145,704,244,'Diagnostic Request');
  node('bridge',460,429,314,'Paired macOS Bridge Daemon',['Owner-only Unix socket','Serialized queue','Persistent RemotePairing tunnel'],{height:138});
  node('validator',843,149,231,'Bundle Validator');
  node('install',1175,149,258,'AFC + InstallationProxy');
  node('identity',1574,149,309,'Verified Identity Readback',['Bundle identifier · version · build']);
  node('dispatch',843,429,232,'XCTest Dispatcher');
  node('runner',1175,429,256,'Native XCTest Runner',['Tap · swipe · scroll']);
  node('report',1574,429,309,'PNG Frames & JUnit Report');
  node('instruments',817,704,219,'Instruments Client');
  node('pid',1070,704,207,'PID Resolution');
  node('stream',1340,704,252,'Bounded JSON Stream',['CPU · RAM · FPS · network']);
  node('summary',1630,704,254,'Coverage & Drop Summary');
  node('phone',1940,429,266,'Paired iPhone',['Verified device identity'],{height:116});
  edge('bundle','bridge',{end:'t',via:[[460,149]]});edge('plan','bridge');edge('request','bridge',{end:'b',via:[[460,704]]});
  edge('bridge','validator',{via:[[651,429],[651,149]]});edge('bridge','dispatch');
  edge('bridge','instruments',{via:[[651,429],[651,704]]});
  edge('validator','install');edge('dispatch','runner');edge('instruments','pid');edge('pid','stream');edge('stream','summary');
  edge('install','phone',{start:'t',end:'t',endOffset:84,via:[[1175,93],[2024,93]],label:[1590,93,'install request']});
  edge('phone','identity',{start:'t',end:'r',startOffset:20,via:[[1960,149]],dashed:true,label:[1818,149,'readback']});
  edge('runner','phone',{start:'t',end:'t',endOffset:-60,via:[[1175,365],[1880,365]],label:[1550,365,'execute test']});
  edge('phone','report',{start:'l',end:'r',dashed:true});
  edge('pid','phone',{start:'t',end:'b',endOffset:-52,via:[[1070,637],[1888,637]],label:[1530,637,'subscribe to metric']});
  edge('phone','stream',{start:'b',end:'b',startOffset:75,via:[[2015,750],[1340,750]],dashed:true,label:[1630,750,'device samples']});
  await save('ios-ota');
}

await archives();
await viarc();
await ota();
