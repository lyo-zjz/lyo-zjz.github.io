import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';

// This is the public JS SDK configuration served to browsers by the map owner.
const url='https://restaurant.zjz.world/michelin/amap-config.json';
const output=new URL('../../../site/vuelibre/cartofolio/chinois/amap-config.json',import.meta.url);
for(let attempt=1; ; attempt++) {
  let response;
  try { response=await fetch(url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Junze-Pages-Mirror/1.0','Accept':'application/json'}}); }
  catch(err){ if(attempt>=4)throw err; }
  if(response?.ok){
    const {key}=await response.json();
    assert.match(key,/^[a-f0-9]{32}$/i);
    await writeFile(output,JSON.stringify({key}));
    break;
  }
  if(response && (attempt>=4 || (response.status<500 && response.status!==429))) throw Error('Public map configuration returned HTTP '+response.status);
  await delay(attempt*1500);
}
