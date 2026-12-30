import {BONUS,OPEN,PAIR,pair,redeem,dayKey,isOpen,openDay} from './bonus'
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
  const limit=isOpen(store,now)?Infinity:BUDGET+(store.getItem(BONUS)===dayKey(now)?1800000:0);
  const used=Math.min(limit,old+Math.max(0,now-start));
  if(used!==old||!valid)store.setItem(CLOCK_KEY,JSON.stringify({day,used,until:now}));
  return limit-used;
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
  const store=browserKV()
  if(store.getItem(BONUS)===dayKey(Date.now())){
    el.querySelector('strong')!.textContent='45 / 45 min'
    el.querySelector('p')!.textContent='Wykorzystano 15 minut i dodatkowe 30 minut. Wróć jutro lub wpisz kod dostępu.'
  }
  const form=document.createElement('form')
  form.className='stack web-plus'
  form.innerHTML='<label>Kod<input type="password" maxlength="16" autocomplete="off" required></label><button class="primary">Odblokuj</button><small role="status"></small><small>Kod dostępu albo kod rodzica (+30 min). Przed pierwszym użyciem kodu rodzica otwórz na tym urządzeniu link z panelu rodzica → Wersja web.</small>'
  const msg=form.querySelector('small')!
  form.onsubmit=async e=>{
    e.preventDefault()
    const field=form.querySelector('input')!, value=field.value
    field.value=''
    try{
      if(openDay(store,value,Date.now())){document.dispatchEvent(new Event('ku-plus'));return}
      if(!store.getItem(PAIR)){msg.textContent='Nieprawidłowy kod. Kod rodzica zadziała po połączeniu przeglądarki linkiem.';return}
      if(await redeem(store,value,Date.now())){document.dispatchEvent(new Event('ku-plus'));return}
      msg.textContent='Kod nie pasuje do tej przeglądarki.'
    }catch{msg.textContent='Nie można zapisać dodatkowego czasu.'}
  }
  el.querySelector('.time-ios')!.before(form)
  el.addEventListener('cancel',e=>e.preventDefault());
  document.body.append(el);
  return el;
}
export function startWebTime(boot:()=>void){
  if(!webOnly(location.protocol,(window as any).Capacitor)){boot();return}
  function connect(){
    try{if(pair(browserKV(),location.hash))history.replaceState(null,'',location.pathname+location.search)}catch{}
  }
  connect()
  window.addEventListener('hashchange',connect)
  let from=Date.now(), visible=!document.hidden, started=false;
  let dialog:HTMLDialogElement|undefined;
  const clock=document.createElement('span');
  clock.className='ku-clock';clock.setAttribute('role','timer');
  const paint=(ms:number)=>{
    const seconds=Math.ceil(ms/1000);
    clock.textContent=ms===Infinity?'Web · bez limitu':'Web · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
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
  document.addEventListener('ku-plus',()=>tick())
  window.addEventListener('storage',e=>{if(e.key===BONUS||e.key===OPEN)tick()})
  tick();
  setInterval(()=>{if(!document.hidden)tick()},1000);
  document.addEventListener('visibilitychange',()=>tick());
  window.addEventListener('pagehide',()=>tick(false));
  window.addEventListener('pageshow',()=>tick());
  window.addEventListener('storage',e=>{if(e.key!==CLOCK_KEY||!e.newValue)return;try{if(JSON.parse(e.newValue)?.used>=BUDGET)tick()}catch{}});
}
