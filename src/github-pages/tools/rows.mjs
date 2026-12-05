// Pages serves immutable catalogue slices. Search indexes only brand and domain,
// the two fields used by the public catalogue. Load product metadata on demand.
const root = new URL('../data/', import.meta.url);
async function read(file, signal) {
  const response = await fetch(new URL(file, root), {signal});
  if (!response.ok) throw new Error('Catalogue request failed');
  return response.json();
}
let index;
export async function loadRows(params, signal) {
  index ??= await read('index.json', signal);
  const page = Number(params.get('page'));
  const query = (params.get('q') || '').trim().slice(0, 200).toLowerCase();
  const {limit, catalogueTotal, names} = index;
  const begin = page * limit;
  if (!query) {
    const rows = begin < names.length ? await read(page + '.json', signal) : [];
    return {ok:true, page, limit, total:names.length, catalogueTotal, rows};
  }
  const matches = [];
  names.forEach(([brand, domain], i) => {
    if (brand.includes(query) || domain.includes(query)) matches.push(i);
  });
  const selected = matches.slice(begin, begin + limit);
  const slices = new Map(await Promise.all([...new Set(selected.map(i => Math.floor(i / limit)))].map(async n =>
    [n, await read(n + '.json', signal)])));
  return {ok:true, page, limit, total:matches.length, catalogueTotal,
    rows:selected.map(i => slices.get(Math.floor(i / limit))[i % limit])};
}
