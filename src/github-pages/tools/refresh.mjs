import {cartofolio, cartofolioPath} from './cartofolio.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile, mkdtemp, rm, rename, lstat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const next = await mkdtemp(path.join(root, '.mirror-'));
const current = path.join(root, 'site');
const home = 'https://zjz.one';
const logos = 'https://vuelibre.com';
const mirror = 'https://lyo-zjz.github.io';
const prefix = '/vuelibre/logos/';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const file = (dir, name) => {
  assert.match(name, /^\/(?:[\w.-]+\/)*[\w.@-]+$/);
  assert(!name.split('/').some(s => s === '..' || s === '.'));
  return path.join(dir, name);
};
async function save(name, bytes) {
  const target = file(next, name);
  await mkdir(path.dirname(target), {recursive:true});
  await writeFile(target, bytes);
}
async function bytes(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(url, {signal:AbortSignal.timeout(45000), headers:{'User-Agent':'Junze-Pages-Mirror/1.0'}});
      if (!r.ok) throw new Error(r.status + ' ' + url);
      return Buffer.from(await r.arrayBuffer());
    } catch (err) {
      if (attempt >= 2) throw err;
      await new Promise(done => setTimeout(done, 1000 * (attempt + 1)));
    }
  }
}
const json = async url => JSON.parse(await bytes(url));
async function pool(items, fn) {
  const iterator = items.entries();
  await Promise.all(Array.from({length:8}, async () => {
    for (const [i, item] of iterator) await fn(item, i);
  }));
}
async function verified(url, name, digest, seed) {
  assert.match(digest, /^[0-9a-f]{64}$/);
  for (const source of [file(current, name), seed].filter(Boolean)) {
    try {
      const cached = await readFile(source);
      if (sha(cached) === digest) return cached;
    } catch (err) { if (err.code !== 'ENOENT') throw err; }
  }
  const value = await bytes(url);
  assert.equal(sha(value),digest,'Origin edition changed or content differs: ' + name);
  return value;
}
function replaceRequired(text, old, value) {
  assert(text.includes(old), 'Unrecognized catalogue version at ' + old.slice(0,80));
  return text.replace(old, value);
}
async function homepage() {
  const url = home + '/project-homepage/mirror.json';
  const manifest = await json(url);
  await pool(Object.entries(manifest.assets),async ([name,digest]) => {
    assert(name.startsWith('/project-homepage/'));
    let body = await verified(home + name + (name.endsWith('.html') ? '?mirror=' : '?v=') + digest,name,digest);
    if (name.endsWith('.html')) {
      body = body.toString().replaceAll(logos + '/logos/',prefix).replaceAll(logos + '/cartofolio/chinois/',cartofolioPath)
        .replaceAll(home + '/',mirror + '/');
    }
    await save(name,body);
  });
  for (const [route,asset] of Object.entries(manifest.pages)) {
    assert(route.endsWith('/') && Object.hasOwn(manifest.assets,asset));
    await save(route + 'index.html',await readFile(file(next,asset)));
  }
  for (const [route,target] of Object.entries(manifest.redirects)) {
    assert(Object.hasOwn(manifest.pages,target));
    assert.match(target,/^\/[a-z0-9/-]+\/$/);
    await save(route+'index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Junze - Projects</title><script>location.replace('${target}'+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">Open project</a></html>\n`);
  }
  await save('/favicon.svg',await readFile(file(next,'/project-homepage/favicon.svg')));
  assert.deepEqual(await json(url),manifest,'Homepage changed during export');
  console.log(Object.keys(manifest.pages).length,'page routes');
}
const ui = ['','favicon.svg','demo/app.mjs','demo/viewport.mjs','demo/search-backdrop.mjs','demo/glass-bar.mjs',
  'demo/style.css','demo/glass-bar.css','glasswork/material.css','glasswork/lens.mjs','glasswork/refract.mjs',
  ...['regular','medium','semibold','bold'].map(w=>'fonts/openai-sans-v2-'+w+'.woff2'),
  'surface/circle.svg','surface/roundSquare.svg'];
async function catalogue() {
  await pool(ui,async name => {
    let body = await bytes(logos+'/logos/'+name);
    if (!name || /\.(mjs|css)$/.test(name)) {
      body = body.toString().replaceAll('/logos/',prefix);
      if (name === 'demo/app.mjs') {
        const old = body.match(/const response = await fetch\('[^']*\/rows\?' \+ params, \{signal: (.*?)\}\);\s*if \(!response.ok\) throw new Error\('Catalogue request failed'\);\s*const data = await response.json\(\);/);
        assert(old,'Catalogue request contract changed');
        body = "import {loadRows} from './rows.mjs';\n"+replaceRequired(body,old[0],`const data = await loadRows(params, ${old[1]});`);
        body = body.replaceAll("'https://zjz.one'",'location.origin');
      }
    }
    await save(prefix+(name || 'index.html'),body);
  });
  await save(prefix+'demo/rows.mjs',await readFile(new URL('./rows.mjs',import.meta.url)));
  const url = logos+'/logos/rows?page=';
  const first = await json(url+0);
  assert(first.ok && first.limit>0 && first.total>0);
  const slices = Array(Math.ceil(first.total/first.limit));
  await pool(Array.from(slices.keys()),async n => {
    const d = n === 0 ? first : await json(url+n);
    assert(d.ok && d.page === n && d.total === first.total && d.catalogueTotal === first.catalogueTotal);
    assert.equal(d.rows.length,Math.min(d.limit,d.total-n*d.limit));
    slices[n] = d.rows;
    await save(prefix+'data/'+n+'.json',JSON.stringify(d.rows));
  });
  const rows=slices.flat();
  const products=new Map();
  for (const [i,row] of rows.entries()) {
    assert(i===0 || row.rank>rows[i-1].rank,'Catalogue order changed');
    for (const slot of ['favicon:circle','favicon:roundSquare','brand-icon:rectangle']) {
      const p=row.products[slot];
      assert.match(p.sha256,/^[0-9a-f]{64}$/);
      assert.equal(p.key,'products/'+p.sha256+'.svg');
      products.set(p.key,p.sha256);
    }
  }
  await save(prefix+'data/index.json',JSON.stringify({limit:first.limit,catalogueTotal:first.catalogueTotal,
    names:rows.map(r=>[r.brand.toLowerCase(),r.domain.toLowerCase()])}));
  await pool([...products],async ([key,digest])=>{
    const name=prefix+'product/'+key;
    const seed=process.env.MIRROR_PRODUCT_CACHE ? path.join(process.env.MIRROR_PRODUCT_CACHE,key) : undefined;
    await save(name, await verified(logos+'/logos/product/'+key+'?v='+digest,name,digest,seed));
  });
  console.log(rows.length,'catalogue entries;',products.size,'distinct SVGs');
}
try {
  await homepage();
  await catalogue();
  await cartofolio({bytes,save,pool,current,mirror});
  execFileSync('python3',[fileURLToPath(new URL('./verify.py',import.meta.url)),next],{stdio:'inherit'});
  let exists=true;
  try { await lstat(current); } catch(e) { if(e.code!=='ENOENT')throw e; exists=false; }
  const old=next+'-previous';
  if(exists) await rename(current,old);
  try { await rename(next,current); } catch(e) { if(exists) await rename(old,current);throw e; }
  if(exists) await rm(old,{recursive:true});
} finally { await rm(next,{recursive:true,force:true}); }
