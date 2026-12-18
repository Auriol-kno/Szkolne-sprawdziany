import {browserKV,type KV} from './storage';
export const BUDGET=900000;
export const CLOCK_KEY='ku-web-minutes-v1';
export const STORE_URL='https://apps.apple.com/pl/app/klasaup-4/id6841369480';
export function webOnly(protocol:string,cap?:{isNativePlatform?:()=>boolean;getPlatform?:()=>string}){
  if(!/^https?:$/.test(protocol))return false;
  return !(cap?.isNativePlatform?.()||['ios','android'].includes(cap?.getPlatform?.()||''));
}
export function localDay(now:number){const d=new Date(now);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
// Charge the union of visible intervals. A second tab adds only the part not
// yet covered by the first. Refresh never charges time spent with the site shut.
export function account(store:KV,from:number,now:number){
  const day=localDay(now);
  let rec;
  try {rec=JSON.parse(store.getItem(CLOCK_KEY)||'null')}catch{}
  const valid=rec?.day===day && Number.isFinite(rec.used)&&Number.isFinite(rec.until);
  const old=valid?Math.max(0,rec.used):0;
  const start=Math.max(day,from,valid?Math.min(now,rec.until):day);
  const used=Math.min(BUDGET,old+Math.max(0,now-start));
  if(used!==old||!valid)store.setItem(CLOCK_KEY,JSON.stringify({day,used,until:now}));
  return BUDGET-used;
}
function gate(){
  const el=document.createElement('dialog');
  el.className='time-gate';
  el.setAttribute('aria-labelledby','gate-title');
  el.innerHTML='<div class="time-art"><img src="icon-512.png" alt="KlasaUp 4"><strong>15 / 15 min</strong></div>'+
    '<section><h1 id="gate-title">Na dziś to już wszystko!</h1><p>Dzisiejsze 15 minut w wersji web dobiegło końca. Po północy możesz wrócić na kolejne 15 minut.</p>'+
    '<p class="gate-save">Zapisane postępy czekają w tej przeglądarce.</p>'+
    '<div class="time-ios"><h2>Chcesz uczyć się dalej?</h2><p>W aplikacji na iOS możesz korzystać z KlasaUp 4 bez dziennego limitu wersji web.</p>'+
    '<a href="'+STORE_URL+'" target="_blank" rel="noopener noreferrer">Pobierz w App Store ↗</a></div></section>';
  el.addEventListener('cancel',e=>e.preventDefault());
  document.body.append(el);
  return el;
}
export function startWebTime(boot:()=>void){
  if(!webOnly(location.protocol,(window as any).Capacitor)){boot();return}
  let from=Date.now(), visible=!document.hidden, started=false;
  let dialog:HTMLDialogElement|undefined;
  const clock=document.createElement('span');
  clock.className='ku-clock';clock.setAttribute('role','timer');
  const paint=(ms:number)=>{
    const seconds=Math.ceil(ms/1000);
    clock.textContent='Web · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    clock.classList.toggle('urgent',seconds<=60);
    const slot=document.getElementById('web-clock-slot');
    if(slot&&!slot.contains(clock))slot.append(clock);
  };
  function tick(active=!document.hidden){
    const now=Date.now();
    let remaining=0,error=false;
    try{remaining=account(browserKV(),visible&&!dialog?from:now,now)}catch{error=true}
    from=now;visible=active;
    paint(remaining);
    if(!remaining){
      if(!dialog){
        document.dispatchEvent(new Event('ku-time-save'));
        dialog=gate();
        if(error)dialog.innerHTML='<section><h1 id="gate-title">Włącz zapis w przeglądarce</h1><p>Aby zachować postępy i czas nauki, zezwól na zapis danych tej witryny i odśwież stronę.</p></section>';
        document.documentElement.classList.add('ku-locked');
        dialog.showModal();
      }
      return;
    }
    if(dialog){dialog.close();dialog.remove();dialog=undefined;document.documentElement.classList.remove('ku-locked')}
    if(!started){started=true;boot()}
  }
  tick();
  setInterval(()=>{if(!document.hidden)tick()},1000);
  document.addEventListener('visibilitychange',()=>tick());
  window.addEventListener('pagehide',()=>tick(false));
  window.addEventListener('pageshow',()=>tick());
  window.addEventListener('storage',e=>{if(e.key!==CLOCK_KEY||!e.newValue)return;try{if(JSON.parse(e.newValue)?.used>=BUDGET)tick()}catch{}});
}
