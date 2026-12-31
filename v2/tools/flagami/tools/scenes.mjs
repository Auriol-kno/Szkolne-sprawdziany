/* Podgląd ilustracji: node tools/scenes.mjs wynik.png jp pl …   (CHROMIUM_PATH, NODE_PATH z playwright) */
import fs from 'node:fs';
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)(process.env.PW || '/opt/npm-tools/node_modules/playwright');
const [out, ...codes] = process.argv.slice(2), read = f => fs.readFileSync(f, 'utf8');
const cs = Object.fromEntries(JSON.parse(read('src/countries.json')).map(c => [c.id, c])), atlas = JSON.parse(read('src/atlas.json'));
const cols = Math.min(codes.length, codes.length > 30 ? 8 : codes.length > 4 ? 3 : 2), W = codes.length > 30 ? 236 : codes.length > 4 ? 460 : 620;
const html = `<!doctype html><style>body{margin:0;background:#fff3df;font:800 20px sans-serif;color:#0b268c;display:grid;grid-template-columns:repeat(${cols},${W}px);gap:14px;padding:10px;width:max-content}.b{position:relative;aspect-ratio:4/3;border-radius:16px;overflow:hidden;background:#99d7ef}.b>*{position:absolute;inset:0;width:100%;height:100%}</style><svg width="0" height="0" style="position:absolute"><defs>${read('scenes/_kit.svg')}</defs></svg>
${codes.map(k => `<div>${k} ${cs[k].name}<div class="b"><canvas id="c-${k}" width="1200" height="900"></canvas><svg viewBox="0 0 400 300">${fs.existsSync(`scenes/${k}.svg`) ? read(`scenes/${k}.svg`) : ''}${read('scenes/_front.svg')}</svg></div></div>`).join('')}
<script>const atlas=${JSON.stringify(atlas)},V=${JSON.stringify(Object.fromEntries(codes.map(k => [k, [...cs[k].view, cs[k].small]])))};
const geo=Object.entries(atlas).map(([k,s])=>[k,new Path2D(s)]);
for(const k in V){const c=document.getElementById('c-'+k).getContext('2d'),[x,y,h,small]=V[k];c.fillStyle='#8fd0ea';c.fillRect(0,0,1200,900);c.translate(450,300);const s=600/h;c.scale(s*Math.cos(y*Math.PI/180),s);c.translate(-x,y);c.lineWidth=1.6/s;c.strokeStyle='#cbb7a1';c.lineJoin='round';c.shadowColor='#612d1b55';c.shadowBlur=9;c.shadowOffsetY=4;c.fillStyle='#fff3dc';for(const [i,p] of geo)if(i!==k){c.fill(p,'evenodd');c.stroke(p)}c.fillStyle='#f03a26';for(const [i,p] of geo)if(i===k)c.fill(p,'evenodd');if(small){c.resetTransform();c.shadowColor='transparent';c.strokeStyle='#132d81';c.lineWidth=6;c.beginPath();c.arc(450,300,58,0,7);c.stroke();c.fillStyle='#f03a26';c.beginPath();c.arc(450,300,8,0,7);c.fill()}}</script>`;
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/google-chrome'}), p = await b.newPage({viewport: {width: cols * (W + 14) + 20, height: 500}});
p.on('pageerror', e => console.log('BŁĄD', e)); await p.setContent(html); await p.waitForTimeout(300); await p.screenshot({path: out, fullPage: true}); await b.close();
