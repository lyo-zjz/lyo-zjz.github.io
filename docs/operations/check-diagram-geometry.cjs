// Pass this function to Playwright's page.evaluate after opening a standalone SVG.
module.exports = async function checkDiagramGeometry() {
  await document.fonts.ready;
  const svg = document.documentElement;
  const texts = [...svg.querySelectorAll('text')].map(el => ({
    name: el.textContent, box: el.getBBox(), parent: el.parentElement.querySelector('rect').getBBox(),
  }));
  const nodes = [...svg.querySelectorAll('.node > rect')].map(el => ({
    name: el.parentElement.id, box: el.getBBox(),
  }));
  const errors = [];
  const intersects = (a,b) => a.x < b.x+b.width && b.x < a.x+a.width && a.y < b.y+b.height && b.y < a.y+a.height;
  const contains = (a,b) => a.x <= b.x && a.y <= b.y && a.x+a.width >= b.x+b.width && a.y+a.height >= b.y+b.height;
  for (const [index,text] of texts.entries()) {
    if (!contains(text.parent,text.box) || !contains(svg.viewBox.baseVal,text.box)) errors.push('Outside frame: '+text.name);
    for (const other of texts.slice(index+1)) {
      if (intersects(text.box,other.box)) errors.push('Text overlap: '+text.name+' / '+other.name);
    }
  }
  // Check every painted path, including the wider animated copies. Marker
  // definitions use their own local coordinate system and are not connectors.
  const paths = [...svg.querySelectorAll('path')].filter(path => !path.closest('defs'));
  for (const path of paths) {
    const data = path.getAttribute('d');
    if (!/^M\s*-?[\d.]+\s+-?[\d.]+(?:\s+L\s+-?[\d.]+\s+-?[\d.]+)+$/.test(data)) throw Error('Unsupported connector geometry: '+data);
    const coords = data.match(/-?[\d.]+/g).map(Number);
    const radius = Number(getComputedStyle(path).strokeWidth.replace('px',''))/2;
    for(let i=2;i<coords.length;i+=2) {
      const [x,y,X,Y] = coords.slice(i-2,i+2);
      if (x!==X && y!==Y) throw Error('Diagonal: '+data);
      const segment = {x:Math.min(x,X), y:Math.min(y,Y), width:Math.abs(X-x), height:Math.abs(Y-y)};
      const ink = {x:segment.x-radius,y:segment.y-radius,width:segment.width+2*radius,height:segment.height+2*radius};
      for (const text of texts) if (intersects(ink,text.box)) errors.push((path.id || 'pulse')+' intersects text '+text.name);
      for (const node of nodes) if (intersects(segment,node.box)) errors.push((path.id || 'pulse')+' enters '+node.name);
    }
  }
  return { labels:texts.length, paths:paths.length, errors:[...new Set(errors)] };
};

if (require.main === module) {
  const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
  const { pathToFileURL } = require('node:url');
  const path = require('node:path');
  (async () => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
    try {
      const page = await browser.newPage();
      for (const name of ['cartofolio-architecture','swiftui-ios-architecture','cards-architecture','rag']) {
        const file = path.join(__dirname,'../../src/public/project-homepage','project-'+name+'.svg');
        await page.goto(pathToFileURL(file).href);
        const result = await page.evaluate(module.exports);
        console.log(name, result);
        if (result.errors.length) process.exitCode = 1;
      }
    } finally { await browser.close(); }
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
