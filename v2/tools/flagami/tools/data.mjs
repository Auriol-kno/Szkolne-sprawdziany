/* Generuje src/{countries,questions,atlas,levels}.json i brakujące flagi.
   node tools/data.mjs <katalog z node_modules: world-countries, world-atlas, topojson-client, topojson-simplify, svgo, sharp>
   Treść: levels.txt, content/NN.txt, flag-descriptions.txt. Nie jest potrzebne do zwykłego budowania. */
import fs from 'node:fs';
import {createRequire} from 'node:module';
const dir = process.argv[2] + '/', req = createRequire(dir);
const world = req('world-countries'), {feature} = req('topojson-client'), {presimplify, simplify} = req('topojson-simplify'), {optimize} = req('svgo'), sharp = req('sharp');
const read = f => fs.readFileSync(f, 'utf8'), out = (f, x, s) => fs.writeFileSync('src/' + f + '.json', JSON.stringify(x, null, s) + '\n');

const levels = [], list = [];
for (const l of read('levels.txt').split('\n')) {
  if (l.startsWith('= ')) levels.push(l.slice(2));
  else if (/^[a-z]{2}\|/.test(l)) { const [id, short, capital, alias] = l.split('|'); list.push({id, short, name: alias ? `${short} (${alias})` : short, capital, level: levels.length}); }
}
const by = Object.fromEntries(list.map(c => [c.id, c]));
const src = Object.fromEntries(world.map(c => [c.cca2.toLowerCase(), c]));

/* ---- flagi ---- */
for (const {id} of list) {
  if (['svg', 'webp'].some(e => fs.existsSync(`assets/flags/${id}.${e}`))) continue;
  // Syria (od 2025), Afganistan (flaga używana w ONZ) i Kirgistan (od 2023): nowsze rysunki z flag-icons
  const raw = read(['sy', 'af', 'kg'].includes(id) ? `${dir}node_modules/flag-icons/flags/4x3/${id}.svg` : `${dir}node_modules/world-countries/data/${src[id].cca3.toLowerCase()}.svg`);
  const svg = optimize(raw, {multipass: true, plugins: [{name: 'preset-default', params: {overrides: {cleanupIds: {minify: true}}}}]}).data;
  if (svg.length < 9000) fs.writeFileSync(`assets/flags/${id}.svg`, svg);
  else await sharp(Buffer.from(raw), {density: 300}).resize({width: 640}).webp({quality: 88, alphaQuality: 90}).toFile(`assets/flags/${id}.webp`);
}

for (const f of fs.readdirSync('assets/flags')) { // bardzo złożone herby: obraz zamiast ścieżek
  const p = 'assets/flags/' + f; if (!f.endsWith('.svg') || fs.statSync(p).size < 30000) continue;
  await sharp(p, {density: 200}).resize({width: 640}).webp({quality: 90}).toFile(p.replace('.svg', '.webp')); fs.unlinkSync(p);
}
/* ---- mapa ---- */
const g50 = req('world-atlas/countries-50m.json'), g10 = req('world-atlas/countries-10m.json');
/* uproszczenie na topologii: wspólne granice sąsiadów zostają bez szpar; małe kraje bez uproszczenia */
const thin = simplify(presimplify(g50), .004), fine = Object.fromEntries(feature(g50, g50.objects.countries).features.map(f => [f.properties.name, f]));
const fc = feature(thin, thin.objects.countries).features;
const num = Object.fromEntries(list.map(c => [c.id === 'xk' ? 'Kosovo' : src[c.id].ccn3, c.id]));
const size = r => { const xs = r.map(p => p[0]), ys = r.map(p => p[1]); return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); };
/* pierścienie przecinające 180. południk: rozwinięte i narysowane po obu stronach mapy */
const jump = r => r.some((p, i) => i && Math.abs(p[0] - r[i - 1][0]) > 180);
const unwrap = p => {
  if (!jump(p[0])) return [p];
  if (p[0].some(([, y]) => y < -80)) { const r = p[0].slice(0, -1), i = r.findIndex((q, k) => k && Math.abs(q[0] - r[k - 1][0]) > 180), a = [...r.slice(i), ...r.slice(0, i)], e = a.at(-1)[0] > 0 ? 180 : -180; return [[[...a, [e, a.at(-1)[1]], [e, -90], [-e, -90], [-e, a[0][1]], a[0]]]]; }
  const right = p.map(r => r.map(([x, y]) => [x < 0 ? x + 360 : x, y])); return [right, right.map(r => r.map(([x, y]) => [x - 360, y]))];
};
const polys = g => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).flatMap(unwrap);
const geo = {}, extra = [];
const put = (id, ps) => (geo[id] ||= []).push(...ps);
for (const f of fc) {
  const n = f.properties.name, id = num[n === 'Kosovo' ? n : f.id] || (n === 'N. Cyprus' ? 'cy' : n === 'Somaliland' ? 'so' : null);
  if (id) { const full = polys(fine[n].geometry); put(id, Math.max(...full.map(p => size(p[0]))) < 3 ? full : polys(f.geometry)); }
  else extra.push(polys(f.geometry));
}
for (const f of feature(g10, g10.objects.countries).features) { const id = num[f.id]; if (id && !geo[id]) put(id, polys(f.geometry)); }
const inside = ([x, y], ring) => { let r = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
/* Krym należy do Ukrainy (granice uznane międzynarodowo) */
const crimea = geo.ru.filter(p => inside([34.2, 45.2], p[0])); if (crimea.length) { geo.ru = geo.ru.filter(p => !crimea.includes(p)); put('ua', crimea); }
if (!geo.ua.some(p => inside([34.2, 45.2], p[0]))) throw Error('Krym');
const area = r => Math.abs(r.reduce((s, [x, y], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * y; }, 0) / 2);
const path = (ps, min) => ps.filter(p => area(p[0]) >= min).map(p => p.map(r => 'M' + r.slice(0, -1).map(([x, y]) => +x.toFixed(2) + ',' + +(-y).toFixed(2)).join(' ') + 'Z').join('')).join('');
const atlas = {};
for (const {id} of list) atlas[id] = path(geo[id], Math.min(.003, Math.max(...geo[id].map(p => area(p[0]))) / 40));
extra.forEach((ps, i) => { const s = path(ps, .003); if (s) atlas['x' + i] = s; });
const fixed = {jp: [137, 36, 26], nz: [172, -41, 20], it: [12, 42, 16], dk: [10, 56, 8], gr: [23, 38, 12], no: [15, 64, 23], gb: [-3, 54, 15], ca: [-100, 59, 57], cl: [-72, -36, 53], au: [134, -27, 46], us: [-99, 39, 45], se: [16, 62, 20], pt: [-8, 39, 11], fr: [2, 46, 16], hr: [16, 45, 9], ma: [-7, 31, 16], is: [-19, 65, 8],
  ru: [98, 62, 60], fj: [178, -17.8, 16], ki: [173, 1.5, 40], id: [118, -2, 32], my: [109, 4, 18], ph: [122, 12, 22], pg: [146, -6, 18], sb: [160, -9, 12], vu: [167.5, -16.5, 18], bs: [-76, 24, 10], cv: [-24, 16, 20], mv: [73.2, 3.3, 22], sc: [55.5, -4.6, 24], mh: [169, 8.5, 30], fm: [156, 7, 30], pw: [134.4, 7.3, 26], to: [-175, -20, 22], tv: [178.5, -8, 26], ec: [-79, -1.5, 13], es: [-3.5, 40, 15], nl: [5.4, 52.2, 7], gq: [10, 2, 8], st: [7, .9, 12], mu: [57.6, -20.3, 24], km: [43.8, -12.1, 14], kn: [-62.7, 17.3, 9], ag: [-61.8, 17.3, 9], vc: [-61.2, 13, 9], tt: [-61.2, 10.6, 9], nr: [166.9, -.5, 26], ws: [-172.1, -13.8, 22], gd: [-61.7, 12.1, 9], lc: [-61, 13.9, 9], bb: [-59.6, 13.2, 9], dm: [-61.4, 15.4, 9]};
const view = id => {
  if (fixed[id]) return fixed[id];
  const r = geo[id].map(p => p[0]).sort((a, b) => area(b) - area(a))[0], xs = r.map(p => p[0]), ys = r.map(p => p[1]);
  const x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys), cy = (y1 + y2) / 2;
  return [(x1 + x2) / 2, cy, Math.max(7, (y2 - y1) * 1.5, (x2 - x1) * Math.cos(cy * Math.PI / 180) * .8)].map(v => +v.toFixed(2));
};
const mark = Object.fromEntries(list.map(({id}) => [id, (() => { const s = geo[id].reduce((a, p) => a + area(p[0]), 0), h = view(id)[2]; return s / (h * h) < .006 ? 1 : 0; })()]));

/* ---- karty ---- */
const region = c => c.id === 'cy' || c.id === 'ru' || c.id === 'xk' ? 'Europa' : ['tr', 'ge', 'am', 'az'].includes(c.id) ? 'Azja'
  : ({Europe: 'Europa', Asia: 'Azja', Africa: 'Afryka', Oceania: 'Australia i Oceania', Americas: src[c.id].subregion === 'South America' ? 'Ameryka Południowa' : 'Ameryka Północna'})[src[c.id].region];
const curName = new Intl.DisplayNames('pl', {type: 'currency'}), langName = new Intl.DisplayNames('pl', {type: 'language', languageDisplay: 'standard'});
const CUR = {bg: ['EUR'], hr: ['EUR'], bt: ['BTN'], kh: ['KHR'], zw: ['ZWG'], sv: ['USD'], ps: ['ILS'], sl: ['SLE'], mr: ['MRU'], st: ['STN'], ve: ['VES'], tl: ['USD'], cu: ['CUP'], ls: ['LSL', 'ZAR'], na: ['NAD', 'ZAR'], by: ['BYN'], pa: ['PAB', 'USD'], ki: ['AUD'], tv: ['AUD'], nr: ['AUD'], ec: ['USD'], me: ['EUR'], xk: ['EUR'], ht: ['HTG'], fm: ['USD'], mh: ['USD'], pw: ['USD'], li: ['CHF']};
const CNAME = {LSL: 'loti', SZL: 'lilangeni', ZWG: 'zig (złoto Zimbabwe)', SLE: 'leone', MRU: 'ouguiya', STN: 'dobra', VES: 'boliwar', BAM: 'marka zamienna', XCD: 'dolar wschodniokaraibski', XOF: 'frank CFA', XAF: 'frank CFA', GBP: 'funt szterling', CHF: 'frank szwajcarski', PAB: 'balboa', BYN: 'rubel białoruski'};
const LANG = {bo: ['hiszpański', 'keczua', 'ajmara i 34 inne'], za: ['zulu', 'xhosa', 'afrikaans', 'angielski i inne'], zw: ['angielski', 'szona', 'ndebele i inne'], in: ['hindi', 'angielski'], ch: ['niemiecki', 'francuski', 'włoski', 'retoromański'], pl: ['polski'], cz: ['czeski'], gw: ['portugalski'], jm: ['angielski'], ar: ['hiszpański'], cd: ['francuski'], cg: ['francuski'], xk: ['albański', 'serbski'], ba: ['bośniacki', 'chorwacki', 'serbski'], me: ['czarnogórski'], nz: ['angielski', 'maoryski', 'nowozelandzki język migowy'], sg: ['malajski', 'angielski', 'mandaryński', 'tamilski'], va: ['włoski', 'łacina'], tl: ['portugalski', 'tetum'], pw: ['palauański', 'angielski'], ph: ['filipiński', 'angielski'], no: ['norweski'], rs: ['serbski'], lk: ['syngaleski', 'tamilski'], af: ['paszto', 'dari'], er: ['tigrinia', 'arabski', 'angielski'], et: ['amharski i inne'], ss: ['angielski'], mu: ['angielski', 'francuski'], ml: ['bambara i inne języki narodowe'], bf: ['języki narodowe, np. mossi'], ne: ['hausa i inne języki narodowe'], cy: ['grecki', 'turecki'], fi: ['fiński', 'szwedzki'], is: ['islandzki'], gb: ['angielski'], us: ['angielski'], mx: ['hiszpański'], pe: ['hiszpański', 'keczua', 'ajmara'], py: ['hiszpański', 'guarani'], ht: ['haitański kreolski', 'francuski'], ws: ['samoański', 'angielski'], to: ['tongijski', 'angielski'], tv: ['tuwalski', 'angielski'], ki: ['kiribati', 'angielski'], nr: ['nauruański', 'angielski'], mh: ['marszalski', 'angielski'], vu: ['bislama', 'angielski', 'francuski'], fj: ['fidżyjski', 'hindi fidżyjskie', 'angielski'], pg: ['angielski', 'tok pisin', 'hiri motu'], sb: ['angielski'], fm: ['angielski'], sc: ['kreolski seszelski', 'angielski', 'francuski'], km: ['komoryjski', 'arabski', 'francuski'], mg: ['malgaski', 'francuski'], cf: ['sango', 'francuski'], bi: ['kirundi', 'francuski', 'angielski'], rw: ['kinyarwanda', 'angielski', 'francuski', 'suahili'], tz: ['suahili', 'angielski'], ke: ['suahili', 'angielski'], ug: ['angielski', 'suahili'], bw: ['angielski'], na: ['angielski'], zm: ['angielski'], mw: ['angielski'], ls: ['sotho', 'angielski'], sz: ['suazi', 'angielski'], cm: ['francuski', 'angielski'], gq: ['hiszpański', 'francuski', 'portugalski'], td: ['francuski', 'arabski'], dj: ['francuski', 'arabski'], so: ['somalijski', 'arabski'], sd: ['arabski', 'angielski'], ma: ['arabski', 'tamazight'], dz: ['arabski', 'tamazight'], mr: ['arabski'], il: ['hebrajski'], ps: ['arabski'], iq: ['arabski', 'kurdyjski'], lb: ['arabski'], kz: ['kazachski', 'rosyjski'], kg: ['kirgiski', 'rosyjski'], tj: ['tadżycki'], uz: ['uzbecki'], tm: ['turkmeński'], pk: ['urdu', 'angielski'], bn: ['malajski'], my: ['malajski'], mt: ['maltański', 'angielski'], ie: ['irlandzki', 'angielski'], by: ['białoruski', 'rosyjski'], lu: ['luksemburski', 'francuski', 'niemiecki'], be: ['niderlandzki', 'francuski', 'niemiecki'], at: ['niemiecki'], de: ['niemiecki'], li: ['niemiecki'], mk: ['macedoński', 'albański'], ca: ['angielski', 'francuski'], cn: ['chiński (mandaryński)'], nl: ['niderlandzki'], sr: ['niderlandzki'], bz: ['angielski'], bt: ['dzongkha'], np: ['nepalski'], mm: ['birmański'], la: ['laotański'], kh: ['khmerski'], mv: ['malediwski (dhivehi)'], ir: ['perski'], bd: ['bengalski'], ge: ['gruziński'], am: ['ormiański'], az: ['azerski']};
const alts = Object.fromEntries(read('flag-descriptions.txt').split('\n').filter(Boolean).map(r => [r.slice(0, 2), r.slice(3)]));
const old = Object.fromEntries(read('countries.txt').split('\n').filter(Boolean).map((r, i) => [read('codes').split(/\s+/).filter(Boolean)[i], r.split('|')]));
const content = {};
for (let n = 1; n <= 20; n++) {
  const f = `content/${String(n).padStart(2, '0')}.txt`; if (!fs.existsSync(f)) { console.warn('brak', f); continue; }
  for (const l of read(f).split('\n').filter(Boolean)) { const [id, k, t, ...q] = l.split('|').map(s => s.trim()); (content[id] ||= []).push({k, t, q}); }
}
const CAP2 = {il: 'Jerozolima (status sporny)', ps: 'Ramallah (siedziba władz)', nr: 'bez oficjalnej; władze: Yaren', za: 'Pretoria, Kapsztad, Bloemfontein', bo: 'Sucre (rząd: La Paz)', nl: 'Amsterdam (rząd: Haga)'};
const land = c => c.id === 'lk' ? [] : (src[c.id].borders || []).map(a => world.find(w => w.cca3 === a)?.cca2.toLowerCase()).filter(k => by[k]).map(k => by[k].short).sort((a, b) => a.localeCompare(b, 'pl'));
const countries = list.map(c => ({id: c.id, name: c.name, short: c.short, capital: c.capital, region: region(c), level: c.level, view: view(c.id), small: mark[c.id], flagAlt: alts[c.id] || 'Flaga do rozpoznania.',
  lang: LANG[c.id] || Object.keys(src[c.id].languages).map(k => langName.of(k)),
  cur: (CUR[c.id] || Object.keys(src[c.id].currencies)).map(k => CNAME[k] || curName.of(k)), near: land(c), cap2: CAP2[c.id],
  facts: (content[c.id] || []).map(({k, t}) => ({k, t})), unesco: old[c.id]?.[2]}));

/* ---- pytania ---- */
/* flagi bliźniacze nigdy nie są dla siebie błędną odpowiedzią; stolica podobna do nazwy kraju albo sporna – bez pytań o stolicę */
const TWINS = [['id', 'mc'], ['ro', 'td'], ['nl', 'lu'], ['ml', 'gn'], ['ie', 'ci'], ['sn', 'ml'], ['au', 'nz']];
const twin = (a, b) => TWINS.some(t => t.includes(a) && t.includes(b));
const plain = s => s.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase();
const noCap = c => ['il', 'ps', 'nr'].includes(c.id) || plain(c.capital).slice(0, 4) === plain(c.name).slice(0, 4);
const qs = [];
for (const c of list) {
  const lv = list.filter(x => x.level === c.level), at = lv.indexOf(c), rot = [...lv.slice(at + 1), ...lv.slice(0, at)];
  const near = rot.filter(x => region(x) === region(c)), pool = [...new Set([...near, ...rot])];
  const pick = (ok, f, s) => { const p = pool.filter(ok); return [p[s % p.length], p[(s + 1 + (p.length > 4 ? 2 : 0)) % p.length]].map(f); };
  const add = (kind, prompt, answer, wrong) => qs.push({id: c.id + '-' + kind, country: c.id, kind, prompt, answer, wrong});
  add('flag', 'Do którego kraju należy ta flaga?', c.name, pick(x => !twin(x.id, c.id), x => x.name, 0));
  if (!noCap(c)) { add('capital', 'Które miasto jest stolicą tego kraju?', c.capital, pick(x => x.id !== 'nr', x => x.capital, 1)); add('reverse', 'Który kraj ma tę stolicę?', c.name, pick(() => true, x => x.name, 2)); }
  (content[c.id] || []).slice(0, 3).forEach((f, i) => add('fact' + (i + 1), f.q[0], f.q[1], f.q.slice(2, 4)));
}
out('levels', levels); out('countries', countries, 1); out('questions', qs, 1); out('atlas', atlas);
console.log(countries.length, 'krajów', qs.length, 'pytań', Object.keys(atlas).length, 'map');
