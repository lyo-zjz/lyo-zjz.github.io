import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const response=await fetch('https://vuelibre.com/cartofolio/chinois/amap-config.json',{signal:AbortSignal.timeout(15000)});
assert(response.ok,'Public AMap browser configuration is unavailable');
const {key}=await response.json();
assert.match(key,/^[a-f0-9]{32}$/i);
await writeFile(new URL('../../site/vuelibre/cartofolio/chinois/amap-config.json',import.meta.url), JSON.stringify({key}));
