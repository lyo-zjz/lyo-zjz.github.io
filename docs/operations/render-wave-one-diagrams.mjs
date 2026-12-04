// Coordinates are SVG user units. Each edge starts and ends on a named node.
import { readFile, writeFile } from 'node:fs/promises';

const publicRoot = new URL('../../src/public/project-homepage/', import.meta.url);
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const icon = (await readFile(new URL('viarc/app-icon.png', publicRoot))).toString('base64');

function drawing(title, height = 860) {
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
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2120" height="${height}" viewBox="0 0 2120 ${height}" role="img" aria-labelledby="title">
<title id="title">${escape(title)}</title><rect width="2120" height="${height}" fill="#ffffff"/>
<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#444444"/></marker></defs>
<g font-family="OpenAI Sans" text-anchor="middle" dominant-baseline="central" fill="#222222">
${[...regions,...paths,...shapes,...captions].join('\n')}
</g></svg>\n`;
    await writeFile(new URL('project-'+name+'-architecture.svg',publicRoot),svg.replace(/^[ \t]+$/gm, ''));
  }
  return {region,node,edge,save};
}

async function paperClassifier() {
  const {region,node,edge,save}=drawing('How Saved Paper Files classifies a page',648);
  region(20,20,550,350,'01 · Page fingerprint');
  region(590,20,615,350,'02 · Template comparison');
  region(1225,20,875,350,'03 · File and record');
  region(20,390,2080,236,'04 · Discover unfamiliar layouts');
  node('page',154,190,220,'One PDF page',['Standardize page size']);
  node('fingerprint',435,190,226,'Layout fingerprint',['Ink · edges · geometry','4,230 normalized values'],{height:90});
  node('rank',740,190,230,'Rank templates',['Nearest example per layout','Cosine distance'],{height:90});
  node('library',740,308,230,'Studied examples',['Named template library']);
  node('margin',1040,190,252,'Compare the best two',['Runner-up ÷ best distance']);
  node('matched',1514,106,358,'Named template',['Medium ≥ 1.15 · high ≥ 1.30']);
  node('low',1514,204,358,'Low confidence',['Named candidate · margin < 1.15']);
  node('unknown',1514,302,358,'Unknown',['No usable candidate']);
  node('receipt',1943,204,252,'Move PDF and log',['Append one CSV receipt']);
  node('distant',1040,510,300,'Check rejected pages',['Nearest known distance ≥ 0.06']);
  node('cluster',1460,510,322,'Group similar pages',['Nearest member distance ≤ 0.06']);
  node('study',1884,510,328,'Human review at five pages',['Study examples or dismiss']);
  edge('page','fingerprint'); edge('fingerprint','rank'); edge('rank','margin');
  edge('library','rank',{start:'t',end:'b'});
  edge('margin','matched',{startOffset:-15,via:[[1260,175],[1260,106]]});
  edge('margin','low',{via:[[1280,190],[1280,204]]});
  edge('margin','unknown',{startOffset:15,via:[[1240,205],[1240,302]]});
  edge('low','receipt');
  edge('matched','receipt',{endOffset:-14,via:[[1765,106],[1765,190]]});
  edge('unknown','receipt',{endOffset:14,via:[[1765,302],[1765,218]]});
  edge('margin','distant',{start:'b',end:'l',dashed:true,startOffset:-95,via:[[945,260],[877,260],[877,510]]});
  edge('distant','cluster'); edge('cluster','study');
  edge('study','library',{start:'b',end:'l',dashed:true,via:[[1884,590],[390,590],[390,308]],label:[1210,590,'Approved samples join the library']});
  await save('paper-classifier');
}

async function blackHole() {
  const {region,node,edge,save}=drawing('Black Hole',440);
  region(20,18,1050,400,'Decode school records');
  region(1090,18,1010,400,'Check and export');
  node('source',160,150,230,'Source records',['DAT · CSV · spreadsheet']);
  node('clean',490,150,300,'Clean DAT',['Blank rows · row prefixes','Birth dates → DDMMYY'],{height:92});
  node('parser',870,150,300,'Read school layout',['Student headers · course rows']);
  node('rules',870,305,320,'Normalize fields',['Spacing · course codes','Letter and numeric grades'],{height:92});
  node('merge',1300,305,310,'Merge repeated students',['Surname + given name + DOB','Within one input'],{height:92});
  node('exceptions',1300,150,310,'Review unparsed lines',['Original text retained']);
  node('docx',1620,305,236,'Transcript DOCX');
  node('individual',1935,150,258,'Per-student transcripts');
  node('csv',1935,305,258,'Integrated CSV',['Check 11 fields per row']);
  edge('source','clean'); edge('clean','parser');
  edge('source','parser',{start:'t',end:'t',via:[[160,78],[870,78]],label:[680,96,'tabular inputs']});
  edge('parser','exceptions',{dashed:true});
  edge('parser','rules',{start:'b',end:'t'});edge('rules','merge');edge('merge','docx');edge('docx','csv');
  edge('docx','individual',{start:'t',via:[[1620,150]]});
  await save('student-archives');
}

async function microfiche() {
  const {region,node,edge,save}=drawing('Microfiche',500);
  region(20,18,955,458,'Detect overlap');
  region(995,18,1105,458,'Crop and review');
  node('pdf',155,230,220,'Scanned PDF');
  node('sample',485,125,300,'Sample alternate pages',['Even-numbered pages']);
  node('baseline',795,125,282,'Estimate normal width',['Trim outliers · lower 85%']);
  node('body',485,325,300,'Measure each page',['Exclude dark scan margins']);
  node('detect',795,325,282,'Compare body width',['Overlap if > baseline × 1.03']);
  node('crop',1200,325,310,'Crop flagged pages',['Trim edges ≥ 85% dark','Ratio 2.242 or fine inset'],{height:92});
  node('preview',1585,325,310,'Review page previews',['Check for clipped content']);
  node('ready',1585,125,310,'Approved batch');
  node('ocr',1925,125,270,'Document Intelligence',['OCR → structured fields']);
  edge('pdf','sample',{start:'t',via:[[155,125]]});edge('pdf','body',{start:'b',via:[[155,325]]});
  edge('sample','baseline');edge('body','detect');edge('baseline','detect',{start:'b',end:'t'});
  edge('detect','crop');edge('crop','preview');edge('preview','ready',{start:'t',end:'b'});
  edge('preview','crop',{start:'b',end:'b',via:[[1585,421],[1200,421]],dashed:true,label:[1395,402,'adjust crop']});
  edge('detect','ready',{start:'r',startOffset:-17,end:'l',via:[[967,308],[967,215],[1375,215],[1375,125]],label:[1180,196,'clean pages']});
  edge('ready','ocr');
  await save('microfiche');
}

async function savedPaperFiles() {
  const {region,node,edge,save}=drawing('Saved Paper Files',750);
  region(20,20,2080,214,'Template study');
  region(20,262,2080,290,'Page classification');
  region(20,580,2080,144,'Review and rescan');
  node('seed',200,140,284,'Seed common layouts',['Choose examples by hand']);
  node('library',825,140,310,'Template library',['Add or extend a layout']);
  node('review',1260,140,334,'Review samples',['Study or dismiss']);
  node('discover',1775,140,365,'Candidate for study',['5 similar unfamiliar pages']);
  node('batch',150,408,222,'School files');
  node('split',450,408,244,'Split PDF',['One file per page']);
  node('source',825,408,235,'Source pages');
  node('classify',1150,408,270,'Compare layouts',['Match margin ≥ 1.15']);
  node('matched',1530,350,248,'Matched template');
  node('unknown',1530,480,248,'Unknown hold',['No usable match']);
  node('archive',1900,350,305,'Receive and file',['Document Intelligence OCR']);
  node('low',1510,662,300,'Low-confidence pages');
  node('return',835,662,340,'Return to source',['Reclassify after study']);
  edge('seed','library');edge('discover','review',{start:'l',end:'r'});edge('review','library',{start:'l',end:'r',label:[1038,118,'study']});
  edge('batch','split');edge('split','source');edge('source','classify');
  edge('library','classify',{start:'b',end:'t',via:[[825,337],[1150,337]]});
  edge('classify','discover',{start:'t',startOffset:75,end:'b',via:[[1225,310],[1775,310]],dashed:true,label:[1470,294,'group similar rejects']});
  edge('classify','matched',{via:[[1350,408],[1350,350]]});edge('matched','archive');
  edge('classify','unknown',{via:[[1350,408],[1350,480]],dashed:true});
  edge('classify','low',{start:'b',startOffset:55,end:'l',via:[[1205,662]]});
  edge('low','return',{start:'l',end:'r',startOffset:14,endOffset:14});
  edge('return','source',{start:'t',end:'b',endOffset:10});
  await save('saved-paper-files');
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
  node('host',1590,355,340,'Remote Streaming Host',['Encrypted media · return input']);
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
  const {region,node,edge,save}=drawing('iOS OTA · paired device services and live screen feedback', 940);
  region(600,24,1100,166,'Remote Installation');
  region(600,208,1100,306,'Remote Control');
  region(600,544,1100,161,'Selected Recording Export');
  region(600,735,1100,173,'Live Debugging');

  node('bundle',132,125,224,'Signed app bundle');
  node('plan',132,319,224,'Operator or agent',['Installed XCTest runner']);
  node('request',132,843,224,'Diagnostic request');
  node('bridge',409,319,252,'Paired macOS bridge',['Owner-only socket','RemotePairing over Tailscale'],{height:108});
  node('phone',1920,365,262,'Paired iPhone',['System UI and device services'],{height:92});
  node('macfile',1920,642,247,'Recording on the Mac',['Original MOV attachment']);

  node('validator',766,125,238,'Validate signed build');
  node('install',1130,125,252,'AFC + InstallationProxy');
  node('identity',1500,125,286,'Verify installed identity',['Bundle ID · version · build']);
  node('dispatch',766,319,238,'Dispatch XCTest');
  node('runner',1130,319,252,'Signed UI runner',['Installed on the phone']);
  node('gesture',1500,319,286,'Apply native input',['Tap · swipe · Home']);
  node('observation',1500,448,286,'Capture current screen',['Full-frame PNG']);
  node('operator',1130,448,252,'Inspect the new screen');
  node('next',766,448,238,'Choose one gesture');
  node('picker',766,642,238,'System Photos picker');
  node('movie',1130,642,252,'Load selected recording');
  node('attachment',1500,642,286,'Return XCTest attachment');
  node('instruments',766,843,238,'Instruments services');
  node('pid',1130,843,252,'Choose metric scope',['PID or whole device']);
  node('stream',1500,843,286,'Bounded sample stream',['Coverage and dropped samples']);

  edge('bundle','bridge',{end:'t',via:[[409,125]]});edge('plan','bridge');
  edge('request','bridge',{end:'b',via:[[409,843]]});
  edge('bridge','validator',{startOffset:-16,via:[[556,303],[556,125]]});edge('bridge','dispatch');
  edge('bridge','instruments',{startOffset:16,via:[[550,335],[550,843]]});
  edge('validator','install');
  edge('install','phone',{start:'t',end:'t',via:[[1130,79],[1920,79]],label:[1452,79,'install request']});
  edge('phone','identity',{start:'t',end:'r',startOffset:55,via:[[1975,125]],dashed:true,label:[1766,125,'readback']});
  edge('dispatch','runner');edge('runner','gesture');
  edge('gesture','phone',{endOffset:-18,via:[[1756,319],[1756,347]]});
  edge('phone','observation',{start:'l',end:'r',startOffset:18,via:[[1775,383],[1775,448]],dashed:true});
  edge('observation','operator',{start:'l',end:'r'});edge('operator','next',{start:'l',end:'r'});
  edge('next','runner',{start:'t',end:'b',via:[[766,383],[1130,383]],label:[937,383,'runtime command']});
  edge('phone','picker',{start:'b',end:'t',via:[[1920,591],[766,591]],label:[1432,591,'user-selected media']});
  edge('picker','movie');edge('movie','attachment');edge('attachment','macfile',{dashed:true});
  edge('instruments','pid');edge('pid','stream');
  edge('phone','stream',{start:'r',end:'r',via:[[2085,365],[2085,843]],dashed:true,label:[1814,843,'device samples']});
  await save('ios-ota');
}

if (process.argv[2] === 'ios-ota') {
  await ota();
} else {
  await blackHole();
  await paperClassifier();
  await microfiche();
  await savedPaperFiles();
  await viarc();
  await ota();
}
