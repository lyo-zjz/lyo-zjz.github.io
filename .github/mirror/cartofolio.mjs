import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import path from 'node:path';

const origin = 'https://vuelibre.com';
const route = '/cartofolio/chinois/';
export const cartofolioPath = '/vuelibre/cartofolio/chinois/';
const assets = ['','style.css','app.mjs','map.mjs','map-policy.mjs','artwork.mjs','chrome.mjs','glass.mjs','favicon.svg',
  'glasswork/material.css','glasswork/lens.mjs','glasswork/refract.mjs',
  ...['regular','medium','semibold','bold'].map(w=>'fonts/openai-sans-v2-'+w+'.woff2'),
  ...['shanghai.png','hotel-placeholder.png','app-icon.png','cartofolio.svg','web-map-pin.svg','web-tag.svg','web-check.svg','web-external-link.svg','museum-exhibition.png','performance-center.png','art-center.png','animal-aquarium.png','large-park.png'].map(n=>'art/'+n)];
const feeds = ['hotels','culture','restaurants','black-pearl/restaurants'];

function places(feed) {
  const rows = feed.places ?? feed.restaurants;
  assert(Array.isArray(rows) && rows.length > 0 && rows.length === feed.count);
  for (const row of rows) assert(typeof row.id === 'string' && typeof row.name === 'string');
  return rows;
}

export async function cartofolio({bytes,save,pool,current,mirror}) {
  const available = new Set();
  const artwork = new Map();
  const media = new Set();
  const ids = new Map();
  function localMedia(payload) {
    return JSON.stringify(payload, (_key,value) => {
      if (typeof value !== 'string') return value;
      const prefix = [origin+route, route, cartofolioPath].find(p => value.startsWith(p));
      if (!prefix) return value;
      const name=value.slice(prefix.length);
      if (!/^(?:media\/hotels\/[a-z0-9-]+\/[a-z0-9-]+|thumbs\/[a-f0-9]{24})\.webp$/.test(name)) return value;
      media.add(name);
      return cartofolioPath+name;
    });
  }
  await pool(feeds,async (name) => {
    const dest=cartofolioPath+'api/'+name+'.json';
    let feed;
    try {
      feed=JSON.parse(await bytes(origin+route+'api/'+name));
      places(feed);
    } catch (upstream) {
      try {
        feed=JSON.parse(await readFile(path.join(current,dest.slice(1))));
        places(feed);
      } catch {
        console.warn('Cartofolio source unavailable:',name);
        // The explorer shows its existing error state, never an artificial zero count.
        await save(dest,JSON.stringify({error:'Catalogue temporarily unavailable'}));
        return;
      }
      console.warn('Retaining last valid Cartofolio edition:',name);
    }
    available.add(name);
    ids.set(name,new Set(places(feed).map(row=>row.id)));
    await save(dest,localMedia(feed));
    console.log('Cartofolio',name,feed.count);
  });
  assert(available.size,'No Cartofolio catalogue could be verified');
  if (ids.has('hotels')) {
    const batch=JSON.parse(await bytes(origin+route+'api/hotel-details'));
    const expected=ids.get('hotels');
    assert.equal(batch.count,batch.details.length);
    assert.deepEqual(new Set(batch.details.map(row=>row.id)),expected,'Hotel details and list must describe the same edition');
    await pool(batch.details,async row=>{
      assert.match(row.id,/^[a-z0-9-]+$/);
      await save(cartofolioPath+'api/hotel-detail/'+row.id+'.json',localMedia(row));
    });
  }
  const photosPath=cartofolioPath+'api/dining-photos.json';
  let dishes;
  try {
    const batch=JSON.parse(await bytes(origin+route+'api/dining-photos'));
    assert.equal(batch.count,batch.photos.length);
    dishes=Object.fromEntries(batch.photos.map(row=>[row.id,row.photos]));
  } catch {
    try { dishes=JSON.parse(await readFile(path.join(current,photosPath.slice(1)))); }
    catch { dishes={}; }
  }
  await save(photosPath,localMedia(dishes));
  const home=String(await bytes(origin+route));
  const revision=home.match(/name="vuelibre-ui-revision" content="([a-f0-9]+)"/)[1];
  await pool(assets,async name=>{
    let body=name ? await bytes(origin+route+name+'?ui='+revision) : home;
    if (!name || /\.(css|mjs)$/.test(name)) {
      let s=String(body).replaceAll(origin+route,cartofolioPath).replaceAll(/(?<!\/vuelibre)\/cartofolio\/chinois\//g,cartofolioPath);
      if (!name) s=s.replace('rel="canonical" href="'+cartofolioPath,'rel="canonical" href="'+mirror+cartofolioPath);
      if (name==='app.mjs') {
        assert(s.includes('fetch(base + endpoint)'));
        s=s.replace('fetch(base + endpoint)',"fetch(base + endpoint + '.json')");
        if (!available.has('hotels') && available.has('restaurants')) {
          s=s.replace("tab = sections.includes(p.get('tab')) ? p.get('tab') : 'hotels';","tab = sections.includes(p.get('tab')) ? p.get('tab') : 'dining';");
        }
      }
      if (name==='artwork.mjs') {
        const localArt = /["'](\/vuelibre\/cartofolio\/chinois\/art\/[\w.@/-]+\.(?:png|webp|svg))(?:\?v=([a-f0-9]+))?["']/g;
        for (const match of s.matchAll(localArt)) {
          artwork.set(match[1].slice(cartofolioPath.length),match[2]);
        }
      }
      if (name==='chrome.mjs') {
        const hotel = "fetch('"+cartofolioPath+"api/hotel-detail?' + new URLSearchParams({ id: place.id }))";
        const dining = "fetch('"+cartofolioPath+"api/dining-media?' + new URLSearchParams({ id: place.id }))";
        assert(s.includes(hotel) && s.includes(dining));
        s=s.replace(hotel,"fetch('"+cartofolioPath+"api/hotel-detail/'+encodeURIComponent(place.id)+'.json')");
        const position=s.indexOf(dining);
        const after=s.indexOf('.then((dishes) =>',position);
        assert(after>position);
        s=s.slice(0,position)+"fetch('"+photosPath+"').then(r => r.json()).then(byId => byId[place.id] ?? [])\n      "+s.slice(after);
      }
      body=s;
    }
    await save(cartofolioPath+(name||'index.html'),body);
  });
  await pool([...media],async name=>{
    const dest=cartofolioPath+name;
    let body;
    try { body=await readFile(path.join(current,dest.slice(1))); }
    catch(e){ if(e.code!=='ENOENT')throw e; body=await bytes(origin+route+name); }
    assert(body.subarray(8,12).toString()==='WEBP',name);
    await save(dest,body);
  });
  await pool([...artwork],async ([name,digest])=>{
    const body=await bytes(origin+route+name+(digest?'?v='+digest:''));
    if(digest) assert(createHash('sha256').update(body).digest('hex').startsWith(digest),name);
    await save(cartofolioPath+name,body);
  });
}
